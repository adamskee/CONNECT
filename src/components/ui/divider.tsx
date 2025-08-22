'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface DividerProps {
  text?: string
  className?: string
}

export function Divider({ text, className }: DividerProps) {
  if (text) {
    return (
      <div className={cn('relative my-6', className)}>
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-2 text-gray-500">{text}</span>
        </div>
      </div>
    )
  }

  return <div className={cn('border-t border-gray-300', className)} />
}