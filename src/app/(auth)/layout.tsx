import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import Image from 'next/image'

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  // Redirect authenticated users
  if (session?.user) {
    redirect('/explore')
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Auth form */}
      <div className="flex-1 flex flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Connect</h1>
            <p className="text-sm text-gray-600 mt-2">
              Discover events and experiences in your area
            </p>
          </div>
          {children}
        </div>
      </div>

      {/* Right side - Hero image */}
      <div className="hidden lg:block relative flex-1">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-purple-700" />
        <div className="relative h-full flex items-center justify-center p-12">
          <div className="text-center text-white max-w-md">
            <h2 className="text-3xl font-bold mb-4">
              Connect with your community
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Join thousands of people discovering amazing events, workshops, and experiences.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl mb-2">🎉</div>
                <div className="font-semibold">Events</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl mb-2">🏋️</div>
                <div className="font-semibold">Fitness</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl mb-2">🎨</div>
                <div className="font-semibold">Workshops</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-2xl mb-2">🍽️</div>
                <div className="font-semibold">Dining</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}