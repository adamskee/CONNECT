'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

export function CTA() {
  return (
    <div className="bg-gradient-to-r from-primary-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to start connecting?
          </h2>
          <p className="mt-4 text-xl text-primary-100 max-w-3xl mx-auto">
            Join thousands of people discovering amazing experiences in their community.
            Create your free account today.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary-600 hover:bg-gray-100"
              asChild
            >
              <Link href="/auth/signup">
                Get Started Free
                <ArrowRightIcon className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white/10"
              asChild
            >
              <Link href="/explore">
                Browse Events
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 text-center">
            <p className="text-primary-100 text-sm mb-4">Trusted by thousands of users</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-white text-xs">✓ Free to join</div>
              <div className="text-white text-xs">✓ Secure payments</div>
              <div className="text-white text-xs">✓ Verified hosts</div>
              <div className="text-white text-xs">✓ 24/7 support</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}