import { NextRequest, NextResponse } from 'next/server'
import { createUser } from '@/lib/auth-utils'
import { z } from 'zod'

const signUpSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  accountType: z.enum(['PERSONAL', 'BUSINESS']).default('PERSONAL')
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, password, accountType } = signUpSchema.parse(body)

    const { user, verificationToken } = await createUser({
      name,
      email,
      password,
      accountType
    })

    // TODO: Send verification email with verificationToken
    console.log('Verification token:', verificationToken)

    return NextResponse.json({
      message: 'Account created successfully',
      userId: user.id,
      requiresVerification: true
    })

  } catch (error: any) {
    console.error('Signup error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    if (error.message === 'User with this email already exists') {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create account' },
      { status: 500 }
    )
  }
}