import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const businessProfileSchema = z.object({
  businessName: z.string().min(2, 'Business name must be at least 2 characters'),
  businessType: z.string().optional(),
  description: z.string().optional(),
  website: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  phone: z.string().optional(),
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

    if (session.user.accountType !== 'BUSINESS') {
      return NextResponse.json(
        { error: 'Business account required' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const data = businessProfileSchema.parse(body)

    // Check if business profile already exists
    const existingProfile = await prisma.businessProfile.findUnique({
      where: { userId: session.user.id }
    })

    if (existingProfile) {
      return NextResponse.json(
        { error: 'Business profile already exists' },
        { status: 409 }
      )
    }

    const businessProfile = await prisma.businessProfile.create({
      data: {
        userId: session.user.id,
        businessName: data.businessName,
        businessType: data.businessType,
        description: data.description,
        website: data.website || null,
        address: data.address,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
      }
    })

    // Update user phone if provided
    if (data.phone) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { phone: data.phone }
      })
    }

    return NextResponse.json(businessProfile)

  } catch (error) {
    console.error('Error creating business profile:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to create business profile' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    if (session.user.accountType !== 'BUSINESS') {
      return NextResponse.json(
        { error: 'Business account required' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const data = businessProfileSchema.parse(body)

    const businessProfile = await prisma.businessProfile.update({
      where: { userId: session.user.id },
      data: {
        businessName: data.businessName,
        businessType: data.businessType,
        description: data.description,
        website: data.website || null,
        address: data.address,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
      }
    })

    // Update user phone if provided
    if (data.phone) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { phone: data.phone }
      })
    }

    return NextResponse.json(businessProfile)

  } catch (error) {
    console.error('Error updating business profile:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update business profile' },
      { status: 500 }
    )
  }
}