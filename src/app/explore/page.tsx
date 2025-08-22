import { Suspense } from 'react'
import { AppLayout } from '@/components/layout/app-layout'
import { SearchFilters } from '@/components/explore/search-filters'
import { CategoryGrid } from '@/components/explore/category-grid'
import { ListingGrid } from '@/components/explore/listing-grid'
import { MapView } from '@/components/explore/map-view'
import { SideQuest } from '@/components/explore/side-quest'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function ExplorePage() {
  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Explore Events & Experiences
          </h1>
          <p className="text-gray-600">
            Discover amazing events, workshops, and experiences in your area
          </p>
        </div>

        {/* Search and Filters */}
        <Suspense fallback={<div className="h-16 bg-gray-100 rounded-lg animate-pulse" />}>
          <SearchFilters />
        </Suspense>

        {/* Side Quest */}
        <div className="my-8">
          <SideQuest />
        </div>

        {/* Category Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Browse by Category
          </h2>
          <CategoryGrid />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Listings */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Events Near You
              </h2>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm bg-primary-100 text-primary-700 rounded-md">
                  List
                </button>
                <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 rounded-md">
                  Map
                </button>
              </div>
            </div>
            
            <Suspense fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="bg-gray-100 rounded-lg h-64 animate-pulse" />
                ))}
              </div>
            }>
              <ListingGrid />
            </Suspense>
          </div>

          {/* Map */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Map View
              </h3>
              <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <Suspense fallback={<LoadingSpinner />}>
                  <MapView />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}