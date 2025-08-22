'use client'

import { useState, useEffect } from 'react'
import { MapPinIcon } from '@heroicons/react/24/solid'

// Mock coordinates for San Francisco area
const mockMapData = [
  { id: '1', title: 'Sunset Yoga in the Park', lat: 37.7749, lng: -122.4194, price: 25 },
  { id: '2', title: 'JavaScript Workshop', lat: 37.7849, lng: -122.4094, price: 75 },
  { id: '3', title: 'Community Garden', lat: 37.7649, lng: -122.4294, price: 0 },
  { id: '4', title: 'Wine Tasting', lat: 37.7949, lng: -122.3994, price: 45 },
  { id: '5', title: 'Photography Walk', lat: 37.7549, lng: -122.4394, price: 35 },
]

export function MapView() {
  const [selectedPin, setSelectedPin] = useState<string | null>(null)

  // This is a simplified map component
  // In a real implementation, you'd use Google Maps API or similar
  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden">
      {/* Map placeholder with pins */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">🗺️</div>
          <p className="text-sm text-gray-600">Interactive Map</p>
          <p className="text-xs text-gray-500">
            {mockMapData.length} events nearby
          </p>
        </div>
      </div>

      {/* Mock pins */}
      <div className="absolute inset-0">
        {mockMapData.map((pin) => (
          <button
            key={pin.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
            style={{
              // Position pins based on mock coordinates (simplified)
              left: `${((pin.lng + 122.45) * 1000) % 80 + 10}%`,
              top: `${((pin.lat - 37.75) * 1000) % 70 + 15}%`,
            }}
            onClick={() => setSelectedPin(selectedPin === pin.id ? null : pin.id)}
          >
            <div className={`relative ${selectedPin === pin.id ? 'z-20' : 'z-10'}`}>
              <MapPinIcon className="w-8 h-8 text-primary-600 drop-shadow-sm group-hover:scale-110 transition-transform" />
              
              {/* Price label */}
              <div className="absolute -top-2 -right-2 bg-white text-xs font-semibold text-gray-900 px-1.5 py-0.5 rounded-full border shadow-sm">
                {pin.price === 0 ? 'Free' : `$${pin.price}`}
              </div>
              
              {/* Popup */}
              {selectedPin === pin.id && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48">
                  <div className="bg-white rounded-lg shadow-lg border p-3 text-left">
                    <h4 className="font-medium text-gray-900 text-sm mb-1">
                      {pin.title}
                    </h4>
                    <p className="text-xs text-gray-600">
                      {pin.price === 0 ? 'Free event' : `$${pin.price} per person`}
                    </p>
                    
                    {/* Arrow */}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white"></div>
                  </div>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Map controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <button className="w-8 h-8 bg-white rounded-md shadow-sm flex items-center justify-center text-gray-600 hover:text-gray-900">
          +
        </button>
        <button className="w-8 h-8 bg-white rounded-md shadow-sm flex items-center justify-center text-gray-600 hover:text-gray-900">
          -
        </button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-xs text-gray-600">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-primary-600 rounded-full mr-1"></div>
            Events
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
            Free
          </div>
        </div>
      </div>
    </div>
  )
}