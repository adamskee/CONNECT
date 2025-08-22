'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { MagnifyingGlassIcon, MapPinIcon, CalendarDaysIcon, AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { debounce } from '@/lib/utils'

const timeFilters = [
  { label: 'Today', value: 'today' },
  { label: 'This Week', value: 'week' },
  { label: 'This Month', value: 'month' },
  { label: 'Any Time', value: 'any' },
]

const priceFilters = [
  { label: 'Free', value: 'free' },
  { label: 'Under $25', value: 'under-25' },
  { label: 'Under $50', value: 'under-50' },
  { label: 'Any Price', value: 'any' },
]

export function SearchFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [showAdvanced, setShowAdvanced] = useState(false)

  const [filters, setFilters] = useState({
    query: searchParams?.get('q') || '',
    location: searchParams?.get('location') || '',
    time: searchParams?.get('time') || 'any',
    price: searchParams?.get('price') || 'any',
    category: searchParams?.get('category') || '',
  })

  const updateURL = useCallback(
    debounce((newFilters: typeof filters) => {
      const params = new URLSearchParams()
      
      Object.entries(newFilters).forEach(([key, value]) => {
        if (value && value !== 'any' && value !== '') {
          params.set(key, value)
        }
      })

      const newURL = params.toString() ? `?${params.toString()}` : ''
      router.push(`/explore${newURL}`, { scroll: false })
    }, 300),
    [router]
  )

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    updateURL(newFilters)
  }

  const clearFilters = () => {
    const newFilters = {
      query: '',
      location: '',
      time: 'any',
      price: 'any',
      category: '',
    }
    setFilters(newFilters)
    router.push('/explore')
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      {/* Main Search */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="md:col-span-2">
          <Input
            placeholder="Search events, experiences, or keywords..."
            value={filters.query}
            onChange={(e) => handleFilterChange('query', e.target.value)}
            startAdornment={<MagnifyingGlassIcon className="w-4 h-4" />}
            className="h-12"
          />
        </div>
        
        <div>
          <Input
            placeholder="Location or ZIP code"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            startAdornment={<MapPinIcon className="w-4 h-4" />}
            className="h-12"
          />
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        {timeFilters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => handleFilterChange('time', filter.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filters.time === filter.value
                ? 'bg-primary-100 text-primary-700 border border-primary-200'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <CalendarDaysIcon className="w-4 h-4 inline mr-2" />
            {filter.label}
          </button>
        ))}
      </div>

      {/* Advanced Filters Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm"
        >
          <AdjustmentsHorizontalIcon className="w-4 h-4 mr-2" />
          {showAdvanced ? 'Hide' : 'Show'} Filters
        </Button>

        {(filters.query || filters.location || filters.time !== 'any' || filters.price !== 'any') && (
          <Button
            variant="ghost"
            onClick={clearFilters}
            className="text-sm text-gray-500"
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Price Filter */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Price</h3>
              <div className="space-y-2">
                {priceFilters.map((filter) => (
                  <label key={filter.value} className="flex items-center">
                    <input
                      type="radio"
                      name="price"
                      value={filter.value}
                      checked={filters.price === filter.value}
                      onChange={(e) => handleFilterChange('price', e.target.value)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                    />
                    <span className="ml-3 text-sm text-gray-700">{filter.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Distance Filter */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Distance</h3>
              <select
                value={searchParams?.get('distance') || '25'}
                onChange={(e) => handleFilterChange('distance', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
              >
                <option value="5">Within 5 miles</option>
                <option value="10">Within 10 miles</option>
                <option value="25">Within 25 miles</option>
                <option value="50">Within 50 miles</option>
                <option value="any">Any distance</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}