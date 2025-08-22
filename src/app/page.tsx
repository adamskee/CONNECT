import { Suspense } from 'react'
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Hero } from '@/components/landing/hero'
import { Features } from '@/components/landing/features'
import { CTA } from '@/components/landing/cta'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default async function HomePage() {
  const session = await auth()

  if (session?.user) {
    redirect('/explore')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Suspense fallback={<LoadingSpinner />}>
        <Hero />
        <Features />
        <CTA />
      </Suspense>
    </div>
  )
}