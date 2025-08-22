'use client'

import { 
  CalendarDaysIcon,
  MapPinIcon,
  CreditCardIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  BuildingStorefrontIcon
} from '@heroicons/react/24/outline'

const features = [
  {
    name: 'Discover Events',
    description: 'Find amazing local events, workshops, and experiences tailored to your interests.',
    icon: CalendarDaysIcon,
  },
  {
    name: 'Location-Based Search',
    description: 'Discover what\'s happening near you with powerful location and map-based search.',
    icon: MapPinIcon,
  },
  {
    name: 'Secure Payments',
    description: 'Book and pay for events securely with integrated Stripe payment processing.',
    icon: CreditCardIcon,
  },
  {
    name: 'Community Chat',
    description: 'Connect with other attendees and hosts through built-in messaging features.',
    icon: ChatBubbleLeftRightIcon,
  },
  {
    name: 'Trust & Safety',
    description: 'Verified profiles, reviews, and safety features ensure a trusted community.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Business Tools',
    description: 'Powerful tools for businesses to create, manage, and grow their events.',
    icon: BuildingStorefrontIcon,
  },
]

export function Features() {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Everything you need to connect
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Whether you're looking to discover new experiences or share your passions with others,
            Connect provides all the tools you need.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="relative p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.name}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* How it works section */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Get started in just a few simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Create Your Profile
              </h3>
              <p className="text-gray-600">
                Sign up and tell us about your interests to get personalized recommendations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Discover & Book
              </h3>
              <p className="text-gray-600">
                Browse events in your area and book tickets for experiences you love.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Connect & Enjoy
              </h3>
              <p className="text-gray-600">
                Meet new people, share experiences, and create lasting memories.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}