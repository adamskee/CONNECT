'use client'

import { ReactNode } from 'react'
import { Header } from './header'
import { Footer } from './footer'

interface AppLayoutProps {
  children: ReactNode
  showFooter?: boolean
}

export function AppLayout({ children, showFooter = true }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  )
}