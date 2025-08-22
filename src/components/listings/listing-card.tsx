'use client'

import Link from 'next/link'
import Image from 'next/image'
import { 
  CalendarDaysIcon, 
  MapPinIcon, 
  UserGroupIcon,
  StarIcon,
  HeartIcon,
  ClockIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface ListingCardProps {
  listing: {
    id: string
    title: string
    slug: string
    shortDescription: string
    images: string[]
    startDate: Date
    location: {
      city: string
      state: string
    }
    price: {
      isFree: boolean
      amount: number
      currency: string
    }
    host: {
      name: string
      image: string
      verified: boolean
    }
    category: string
    attendeeCount: number
    maxAttendees: number
    rating: number
    reviewCount: number
  }
  compact?: boolean
}

export function ListingCard({ listing, compact = false }: ListingCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [imageError, setImageError] = useState(false)

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsFavorited(!isFavorited)
    // TODO: Make API call to update favorites
  }

  const spotsLeft = listing.maxAttendees - listing.attendeeCount
  const isAlmostFull = spotsLeft <= 3 && spotsLeft > 0
  const isFull = spotsLeft <= 0

  return (
    <Link 
      href={`/listings/${listing.slug}`}
      className="group block bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 overflow-hidden shadow-sm hover:shadow-md"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {!imageError ? (
          <Image
            src={listing.images[0] || '/api/placeholder/400/300'}
            alt={listing.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <div className="text-4xl opacity-40">🎉</div>
          </div>
        )}
        
        {/* Favorite button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10"
        >
          {isFavorited ? (
            <HeartSolidIcon className="w-4 h-4 text-red-500" />
          ) : (
            <HeartIcon className="w-4 h-4 text-gray-600" />
          )}
        </button>

        {/* Category tag */}
        <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full">
          <span className="text-xs font-medium text-gray-800">
            {listing.category}
          </span>
        </div>

        {/* Status indicators */}
        {(isAlmostFull || isFull) && (
          <div className={cn(
            "absolute bottom-3 left-3 px-2 py-1 rounded-full text-xs font-medium",
            isFull 
              ? "bg-red-100 text-red-800"
              : "bg-yellow-100 text-yellow-800"
          )}>
            {isFull ? 'Sold Out' : `${spotsLeft} spots left`}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Host info */}
        <div className="flex items-center mb-3">
          <Image
            src={listing.host.image}
            alt={listing.host.name}
            width={24}
            height={24}
            className="rounded-full"
          />
          <span className="ml-2 text-sm text-gray-600">
            {listing.host.name}
            {listing.host.verified && (
              <span className="ml-1 text-blue-500">✓</span>
            )}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
          {listing.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {listing.shortDescription}
        </p>

        {/* Details */}
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <CalendarDaysIcon className="w-4 h-4 mr-2 text-gray-400" />
            {formatDateTime(listing.startDate)}
          </div>
          
          <div className="flex items-center">
            <MapPinIcon className="w-4 h-4 mr-2 text-gray-400" />
            {listing.location.city}, {listing.location.state}
          </div>
          
          <div className="flex items-center">
            <UserGroupIcon className="w-4 h-4 mr-2 text-gray-400" />
            {listing.attendeeCount} going
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-3">
            {/* Rating */}
            <div className="flex items-center">
              <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="ml-1 text-sm font-medium text-gray-900">
                {listing.rating}
              </span>
              <span className="ml-1 text-sm text-gray-500">
                ({listing.reviewCount})
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="text-right">
            {listing.price.isFree ? (
              <span className="text-lg font-semibold text-green-600">Free</span>
            ) : (
              <div>
                <span className="text-lg font-semibold text-gray-900">
                  {formatCurrency(listing.price.amount)}
                </span>
                <span className="text-sm text-gray-500 ml-1">per person</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}