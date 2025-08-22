'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

const categories = [
  { id: '1', name: 'Events & Experiences', slug: 'events-experiences', icon: '🎉', color: '#3B82F6', count: 145 },
  { id: '2', name: 'Food & Drink', slug: 'food-drink', icon: '🍽️', color: '#F59E0B', count: 89 },
  { id: '3', name: 'Workshops', slug: 'workshops', icon: '🛠️', color: '#10B981', count: 67 },
  { id: '4', name: 'Fitness & Wellness', slug: 'fitness-wellness', icon: '💪', color: '#EF4444', count: 234 },
  { id: '5', name: 'Arts & Culture', slug: 'arts-culture', icon: '🎨', color: '#8B5CF6', count: 78 },
  { id: '6', name: 'Sports & Recreation', slug: 'sports-recreation', icon: '⚽', color: '#06B6D4', count: 156 },
  { id: '7', name: 'Music & Entertainment', slug: 'music-entertainment', icon: '🎵', color: '#F97316', count: 92 },
  { id: '8', name: 'Business & Networking', slug: 'business-networking', icon: '💼', color: '#6B7280', count: 43 },
  { id: '9', name: 'Education & Learning', slug: 'education-learning', icon: '📚', color: '#059669', count: 87 },
  { id: '10', name: 'Community & Social', slug: 'community-social', icon: '👥', color: '#DC2626', count: 112 },
  { id: '11', name: 'Technology', slug: 'technology', icon: '💻', color: '#4F46E5', count: 56 },
  { id: '12', name: 'Travel & Adventure', slug: 'travel-adventure', icon: '✈️', color: '#0EA5E9', count: 34 },
]

export function CategoryGrid() {
  const router = useRouter()
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  const handleCategoryClick = (slug: string) => {
    router.push(`/explore?category=${slug}`)
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => handleCategoryClick(category.slug)}
          onMouseEnter={() => setHoveredCategory(category.id)}
          onMouseLeave={() => setHoveredCategory(null)}
          className="group relative bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all duration-200 text-left"
        >
          {/* Background gradient on hover */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-10 rounded-xl transition-opacity"
            style={{ backgroundColor: category.color }}
          />
          
          {/* Content */}
          <div className="relative">
            <div className="text-2xl mb-2">{category.icon}</div>
            <h3 className="font-medium text-gray-900 text-sm leading-tight mb-1">
              {category.name}
            </h3>
            <p className="text-xs text-gray-500">
              {category.count} events
            </p>
          </div>

          {/* Hover indicator */}
          {hoveredCategory === category.id && (
            <div 
              className="absolute top-2 right-2 w-2 h-2 rounded-full"
              style={{ backgroundColor: category.color }}
            />
          )}
        </button>
      ))}
    </div>
  )
}