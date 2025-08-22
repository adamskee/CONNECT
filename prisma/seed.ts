import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create categories
  const categories = [
    { name: 'Events & Experiences', slug: 'events-experiences', icon: '🎉', color: '#3B82F6' },
    { name: 'Food & Drink', slug: 'food-drink', icon: '🍽️', color: '#F59E0B' },
    { name: 'Workshops', slug: 'workshops', icon: '🛠️', color: '#10B981' },
    { name: 'Fitness & Wellness', slug: 'fitness-wellness', icon: '💪', color: '#EF4444' },
    { name: 'Arts & Culture', slug: 'arts-culture', icon: '🎨', color: '#8B5CF6' },
    { name: 'Sports & Recreation', slug: 'sports-recreation', icon: '⚽', color: '#06B6D4' },
    { name: 'Music & Entertainment', slug: 'music-entertainment', icon: '🎵', color: '#F97316' },
    { name: 'Business & Networking', slug: 'business-networking', icon: '💼', color: '#6B7280' },
    { name: 'Education & Learning', slug: 'education-learning', icon: '📚', color: '#059669' },
    { name: 'Community & Social', slug: 'community-social', icon: '👥', color: '#DC2626' },
    { name: 'Technology', slug: 'technology', icon: '💻', color: '#4F46E5' },
    { name: 'Travel & Adventure', slug: 'travel-adventure', icon: '✈️', color: '#0EA5E9' }
  ]

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category
    })
  }

  // Create system settings
  const systemSettings = [
    { key: 'platform_fee_percentage', value: '3.5', type: 'NUMBER', description: 'Platform fee percentage' },
    { key: 'stripe_fee_percentage', value: '2.9', type: 'NUMBER', description: 'Stripe fee percentage' },
    { key: 'stripe_fee_fixed', value: '0.30', type: 'NUMBER', description: 'Stripe fixed fee per transaction' },
    { key: 'max_file_size_mb', value: '10', type: 'NUMBER', description: 'Maximum file upload size in MB' },
    { key: 'allowed_file_types', value: '["jpg","jpeg","png","gif","pdf","doc","docx"]', type: 'JSON', description: 'Allowed file types for uploads' },
    { key: 'booking_reminder_hours', value: '24', type: 'NUMBER', description: 'Hours before event to send booking reminder' },
    { key: 'review_deadline_days', value: '7', type: 'NUMBER', description: 'Days after event to allow reviews' },
    { key: 'refund_deadline_hours', value: '24', type: 'NUMBER', description: 'Hours before event to allow refunds' },
    { key: 'maintenance_mode', value: 'false', type: 'BOOLEAN', description: 'Enable maintenance mode' },
    { key: 'registration_enabled', value: 'true', type: 'BOOLEAN', description: 'Allow new user registrations' },
    { key: 'email_notifications_enabled', value: 'true', type: 'BOOLEAN', description: 'Enable email notifications' },
    { key: 'push_notifications_enabled', value: 'true', type: 'BOOLEAN', description: 'Enable push notifications' }
  ]

  for (const setting of systemSettings) {
    await prisma.systemSetting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting
    })
  }

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123!', 12)
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@connect.app' },
    update: {},
    create: {
      email: 'admin@connect.app',
      name: 'Admin User',
      accountType: 'BUSINESS',
      isVerified: true,
      emailVerified: new Date(),
    }
  })

  // Create some sample users
  const sampleUsers = [
    {
      email: 'john.doe@example.com',
      name: 'John Doe',
      accountType: 'PERSONAL' as const,
      location: 'San Francisco, CA',
      bio: 'Adventure seeker and food enthusiast'
    },
    {
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
      accountType: 'BUSINESS' as const,
      location: 'New York, NY',
      bio: 'Yoga instructor and wellness coach'
    },
    {
      email: 'mike.johnson@example.com',
      name: 'Mike Johnson',
      accountType: 'PERSONAL' as const,
      location: 'Los Angeles, CA',
      bio: 'Tech professional who loves networking events'
    }
  ]

  for (const userData of sampleUsers) {
    await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        ...userData,
        isVerified: true,
        emailVerified: new Date(),
      }
    })
  }

  // Create business profile for Jane
  const janeUser = await prisma.user.findUnique({
    where: { email: 'jane.smith@example.com' }
  })

  if (janeUser) {
    await prisma.businessProfile.upsert({
      where: { userId: janeUser.id },
      update: {},
      create: {
        userId: janeUser.id,
        businessName: 'Zen Wellness Studio',
        businessType: 'Fitness & Wellness',
        description: 'A peaceful space for yoga, meditation, and holistic wellness practices.',
        address: '123 Wellness Ave',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'US',
        website: 'https://zenwellness.example.com',
        isVerified: true
      }
    })
  }

  // Create some promo codes
  const promoCodes = [
    {
      code: 'WELCOME10',
      description: '10% off your first booking',
      discountType: 'PERCENTAGE',
      discountValue: 10,
      usageLimit: 1000,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
    },
    {
      code: 'EARLYBIRD',
      description: '$5 off early bookings',
      discountType: 'FIXED_AMOUNT',
      discountValue: 5,
      minAmount: 25,
      usageLimit: 500,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
    }
  ]

  for (const promoCode of promoCodes) {
    await prisma.promoCode.upsert({
      where: { code: promoCode.code },
      update: {},
      create: promoCode
    })
  }

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })