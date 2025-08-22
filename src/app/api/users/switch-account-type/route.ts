import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const switchAccountSchema = z.object({
  accountType: z.enum(['PERSONAL', 'BUSINESS'])
})

export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { accountType } = switchAccountSchema.parse(body)

    // Update user account type
    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: { accountType },
      include: {
        businessProfile: true
      }
    })

    // If switching to business and no profile exists, create a basic one
    if (accountType === 'BUSINESS' && !updatedUser.businessProfile) {
      const businessProfile = await prisma.businessProfile.create({
        data: {
          userId: session.user.id,
          businessName: updatedUser.name || 'My Business',
        }
      })

      return NextResponse.json({
        ...updatedUser,
        businessProfile
      })
    }

    // Log the account switch
    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: 'ACCOUNT_TYPE_SWITCH',
        resource: 'USER',
        resourceId: session.user.id,
        newValues: { accountType },
        oldValues: { accountType: session.user.accountType }
      }
    })

    return NextResponse.json(updatedUser)

  } catch (error) {
    console.error('Error switching account type:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to switch account type' },
      { status: 500 }
    )
  }
}