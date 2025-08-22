'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { ListingCard } from '@/components/listings/listing-card'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { Button } from '@/components/ui/button'

// Mock data - replace with actual API calls
const mockListings = [
  {
    id: '1',
    title: 'Sunset Yoga in the Park',
    slug: 'sunset-yoga-park',
    shortDescription: 'Join us for a peaceful yoga session as the sun sets over the city.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'],
    startDate: new Date('2024-02-15T18:00:00'),
    location: { city: 'San Francisco', state: 'CA' },
    price: { isFree: false, amount: 25, currency: 'USD' },
    host: { name: 'Sarah Chen', image: 'https://images.unsplash.com/photo-1494790108755-2616b612c242?w=40&h=40&fit=crop&crop=face', verified: true },
    category: 'Fitness & Wellness',
    attendeeCount: 12,
    maxAttendees: 20,
    rating: 4.8,
    reviewCount: 24
  },
  {
    id: '2', 
    title: 'JavaScript Workshop for Beginners',
    slug: 'javascript-workshop-beginners',
    shortDescription: 'Learn the fundamentals of JavaScript programming in this hands-on workshop.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'],
    startDate: new Date('2024-02-16T14:00:00'),
    location: { city: 'San Francisco', state: 'CA' },
    price: { isFree: false, amount: 75, currency: 'USD' },
    host: { name: 'TechHub SF', image: '/api/placeholder/40/40', verified: true },
    category: 'Technology',
    attendeeCount: 8,
    maxAttendees: 15,
    rating: 4.9,
    reviewCount: 42
  },
  {
    id: '3',
    title: 'Community Garden Volunteer Day',
    slug: 'community-garden-volunteer',
    shortDescription: 'Help maintain our local community garden and learn about sustainable growing.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'],
    startDate: new Date('2024-02-17T09:00:00'),
    location: { city: 'San Francisco', state: 'CA' },
    price: { isFree: true, amount: 0, currency: 'USD' },
    host: { name: 'Green SF Initiative', image: '/api/placeholder/40/40', verified: true },
    category: 'Community & Social',
    attendeeCount: 15,
    maxAttendees: 30,
    rating: 4.7,
    reviewCount: 18
  },
  {
    id: '4',
    title: 'Wine Tasting & Cheese Pairing',
    slug: 'wine-tasting-cheese-pairing',
    shortDescription: 'Discover perfect wine and cheese combinations with our sommelier.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'],
    startDate: new Date('2024-02-18T19:00:00'),
    location: { city: 'San Francisco', state: 'CA' },
    price: { isFree: false, amount: 45, currency: 'USD' },
    host: { name: 'Vintage & Vine', image: '/api/placeholder/40/40', verified: true },
    category: 'Food & Drink',
    attendeeCount: 6,
    maxAttendees: 12,
    rating: 4.9,
    reviewCount: 35
  },
  {
    id: '5',
    title: 'Urban Photography Walk',
    slug: 'urban-photography-walk',
    shortDescription: 'Capture the beauty of city life while learning photography techniques.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'],
    startDate: new Date('2024-02-19T10:00:00'),
    location: { city: 'San Francisco', state: 'CA' },
    price: { isFree: false, amount: 35, currency: 'USD' },
    host: { name: 'Mike Rodriguez', image: '/api/placeholder/40/40', verified: true },
    category: 'Arts & Culture',
    attendeeCount: 4,
    maxAttendees: 8,
    rating: 4.8,
    reviewCount: 21
  },
  {
    id: '6',
    title: 'Salsa Dancing for Beginners',
    slug: 'salsa-dancing-beginners',
    shortDescription: 'Learn basic salsa steps and moves in a fun, supportive environment.',
    images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'],
    startDate: new Date('2024-02-20T20:00:00'),
    location: { city: 'San Francisco', state: 'CA' },
    price: { isFree: false, amount: 20, currency: 'USD' },
    host: { name: 'Dance SF Studio', image: '/api/placeholder/40/40', verified: true },
    category: 'Arts & Culture',
    attendeeCount: 18,
    maxAttendees: 25,
    rating: 4.6,
    reviewCount: 33
  }
]

export function ListingGrid() {
  const searchParams = useSearchParams()
  const [listings, setListings] = useState(mockListings)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)

  const loadMore = () => {
    setLoading(true)
    // Simulate loading more listings
    setTimeout(() => {
      // Create new listings with unique IDs to avoid duplicate keys
      const newListings = mockListings.slice(0, 3).map((listing, index) => ({
        ...listing,
        id: `${listing.id}-page-${page}-${index}`, // Make ID unique
        title: `${listing.title} (Page ${page + 1})` // Vary title slightly
      }))
      
      setListings([...listings, ...newListings])
      setLoading(false)
      setPage(page + 1)
      
      // Simulate no more results after 3 pages
      if (page >= 3) {
        setHasMore(false)
      }
    }, 1000)
  }

  // Filter listings based on search params (mock implementation)
  useEffect(() => {
    const query = searchParams?.get('q')
    const category = searchParams?.get('category')
    const sidequest = searchParams?.get('sidequest')
    
    if (sidequest) {
      // For side quest, show randomized results
      const shuffled = [...mockListings].sort(() => 0.5 - Math.random())
      setListings(shuffled.slice(0, 3))
    } else {
      let filtered = mockListings
      
      if (category) {
        filtered = filtered.filter(listing => 
          listing.category.toLowerCase().includes(category.toLowerCase())
        )
      }
      
      if (query) {
        filtered = filtered.filter(listing =>
          listing.title.toLowerCase().includes(query.toLowerCase()) ||
          listing.shortDescription.toLowerCase().includes(query.toLowerCase())
        )
      }
      
      setListings(filtered)
    }
  }, [searchParams])

  if (!listings.length) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">🔍</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
        <p className="text-gray-600">Try adjusting your search filters or check back later for new events.</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>

      {hasMore && (
        <div className="text-center">
          <Button 
            onClick={loadMore}
            disabled={loading}
            variant="outline"
            className="px-8"
          >
            {loading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Loading...
              </>
            ) : (
              'Load More Events'
            )}
          </Button>
        </div>
      )}

      {!hasMore && listings.length > 6 && (
        <div className="text-center py-8">
          <p className="text-gray-600">You've seen all available events. Check back soon for more!</p>
        </div>
      )}
    </div>
  )
}