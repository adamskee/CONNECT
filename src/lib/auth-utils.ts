import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { randomBytes, createHash } from 'crypto'
import { AccountType } from '@prisma/client'

export interface CreateUserData {
  email: string
  password: string
  name: string
  accountType: AccountType
}

export interface CreateBusinessData {
  businessName: string
  businessType?: string
  description?: string
  website?: string
}

export async function createUser(data: CreateUserData) {
  const { email, password, name, accountType } = data

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email }
  })

  if (existingUser) {
    throw new Error('User with this email already exists')
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12)

  // Create user
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
      accountType,
      isVerified: false,
    }
  })

  // Generate email verification token
  const verificationToken = await generateVerificationToken(user.id)

  return { user, verificationToken }
}

export async function createBusinessProfile(userId: string, data: CreateBusinessData) {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  })

  if (!user) {
    throw new Error('User not found')
  }

  if (user.accountType !== 'BUSINESS') {
    throw new Error('User must have business account type')
  }

  const businessProfile = await prisma.businessProfile.create({
    data: {
      userId,
      businessName: data.businessName,
      businessType: data.businessType,
      description: data.description,
      website: data.website,
    }
  })

  return businessProfile
}

export async function generateVerificationToken(userId: string) {
  const token = randomBytes(32).toString('hex')
  const hashedToken = createHash('sha256').update(token).digest('hex')

  await prisma.verificationToken.create({
    data: {
      identifier: userId,
      token: hashedToken,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    }
  })

  return token
}

export async function verifyEmailToken(token: string) {
  const hashedToken = createHash('sha256').update(token).digest('hex')

  const verificationToken = await prisma.verificationToken.findUnique({
    where: {
      identifier_token: {
        identifier: '',
        token: hashedToken
      }
    }
  })

  if (!verificationToken || verificationToken.expires < new Date()) {
    throw new Error('Invalid or expired verification token')
  }

  // Get user ID from token identifier
  const userId = verificationToken.identifier

  // Update user as verified
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      isVerified: true,
      emailVerified: new Date(),
    }
  })

  // Delete the used token
  await prisma.verificationToken.delete({
    where: {
      identifier_token: {
        identifier: userId,
        token: hashedToken
      }
    }
  })

  return user
}

export async function generatePasswordResetToken(email: string) {
  const user = await prisma.user.findUnique({
    where: { email }
  })

  if (!user) {
    throw new Error('User not found')
  }

  const token = randomBytes(32).toString('hex')
  const hashedToken = createHash('sha256').update(token).digest('hex')

  // Delete any existing reset tokens for this user
  await prisma.verificationToken.deleteMany({
    where: { identifier: `reset_${user.id}` }
  })

  await prisma.verificationToken.create({
    data: {
      identifier: `reset_${user.id}`,
      token: hashedToken,
      expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
    }
  })

  return token
}

export async function resetPassword(token: string, newPassword: string) {
  const hashedToken = createHash('sha256').update(token).digest('hex')

  const resetToken = await prisma.verificationToken.findFirst({
    where: {
      token: hashedToken,
      identifier: { startsWith: 'reset_' },
      expires: { gt: new Date() }
    }
  })

  if (!resetToken) {
    throw new Error('Invalid or expired reset token')
  }

  const userId = resetToken.identifier.replace('reset_', '')
  const hashedPassword = await bcrypt.hash(newPassword, 12)

  // Update user password
  const user = await prisma.user.update({
    where: { id: userId },
    data: { password: hashedPassword }
  })

  // Delete the used token
  await prisma.verificationToken.delete({
    where: {
      identifier_token: {
        identifier: resetToken.identifier,
        token: hashedToken
      }
    }
  })

  return user
}

export async function switchAccountType(userId: string, newAccountType: AccountType) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { accountType: newAccountType }
  })

  // If switching to business, create a basic business profile
  if (newAccountType === 'BUSINESS') {
    const existingProfile = await prisma.businessProfile.findUnique({
      where: { userId }
    })

    if (!existingProfile) {
      await prisma.businessProfile.create({
        data: {
          userId,
          businessName: user.name || 'My Business',
        }
      })
    }
  }

  return user
}

// Rate limiting for authentication attempts
const attemptMap = new Map<string, { count: number; resetTime: number }>()

export function checkRateLimit(identifier: string, maxAttempts = 5, windowMs = 15 * 60 * 1000) {
  const now = Date.now()
  const attempt = attemptMap.get(identifier)

  if (!attempt || now > attempt.resetTime) {
    attemptMap.set(identifier, { count: 1, resetTime: now + windowMs })
    return true
  }

  if (attempt.count >= maxAttempts) {
    return false
  }

  attempt.count++
  return true
}

export function clearRateLimit(identifier: string) {
  attemptMap.delete(identifier)
}