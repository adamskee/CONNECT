'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import { 
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  CalendarDaysIcon,
  BuildingOfficeIcon,
  ChatBubbleLeftIcon,
  UserIcon
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Explore', href: '/explore', icon: MagnifyingGlassIcon },
  { name: 'My Life', href: '/my-life', icon: CalendarDaysIcon, requiresAuth: true },
  { name: 'Messages', href: '/messages', icon: ChatBubbleLeftIcon, requiresAuth: true },
  { name: 'Profile', href: '/profile', icon: UserIcon, requiresAuth: true },
]

const businessNavigation = [
  { name: 'My Business', href: '/my-business', icon: BuildingOfficeIcon },
]

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { isAuthenticated, isBusinessAccount } = useAuth()

  const filteredNavigation = navigation.filter(item => 
    !item.requiresAuth || isAuthenticated
  )

  const allNavigation = [
    ...filteredNavigation,
    ...(isBusinessAccount ? businessNavigation : [])
  ]

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
        onClick={() => setIsOpen(true)}
      >
        <span className="sr-only">Open menu</span>
        <Bars3Icon className="h-6 w-6" />
      </button>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-25" onClick={() => setIsOpen(false)} />
          
          <div className="fixed top-0 right-0 w-full max-w-sm h-full bg-white shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">C</span>
                </div>
                <span className="text-lg font-semibold text-gray-900">Connect</span>
              </div>
              <button
                type="button"
                className="p-2 rounded-md text-gray-400 hover:text-gray-500"
                onClick={() => setIsOpen(false)}
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <nav className="px-4 py-6">
              <div className="space-y-1">
                {allNavigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'flex items-center px-3 py-3 text-base font-medium rounded-lg transition-colors',
                      pathname === item.href
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-900 hover:bg-gray-50'
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </Link>
                ))}
              </div>

              {!isAuthenticated && (
                <div className="mt-8 pt-8 border-t">
                  <div className="space-y-3">
                    <Link
                      href="/auth/signin"
                      className="block w-full text-center px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100"
                      onClick={() => setIsOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/auth/signup"
                      className="block w-full text-center px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700"
                      onClick={() => setIsOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                </div>
              )}
            </nav>
          </div>
        </div>
      )}
    </>
  )
}