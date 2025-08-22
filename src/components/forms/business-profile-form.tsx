'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { useAuth } from '@/hooks/use-auth'

const businessProfileSchema = z.object({
  businessName: z.string().min(2, 'Business name must be at least 2 characters'),
  businessType: z.string().optional(),
  description: z.string().optional(),
  website: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  phone: z.string().optional(),
})

type BusinessProfileForm = z.infer<typeof businessProfileSchema>

interface BusinessProfileFormProps {
  initialData?: Partial<BusinessProfileForm>
  onSuccess?: () => void
}

export function BusinessProfileForm({ initialData, onSuccess }: BusinessProfileFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { update } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessProfileForm>({
    resolver: zodResolver(businessProfileSchema),
    defaultValues: initialData || {}
  })

  const onSubmit = async (data: BusinessProfileForm) => {
    setIsLoading(true)

    try {
      const response = await fetch('/api/users/business-profile', {
        method: initialData ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to save business profile')
      }

      const updatedProfile = await response.json()

      // Update the session with the new business profile
      await update({
        businessProfile: updatedProfile
      })

      toast.success('Business profile saved successfully!')
      onSuccess?.()

    } catch (error: any) {
      toast.error(error.message || 'An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <Label htmlFor="businessName" required>Business Name</Label>
          <Input
            id="businessName"
            placeholder="Enter your business name"
            {...register('businessName')}
            error={errors.businessName?.message}
          />
        </div>

        <div>
          <Label htmlFor="businessType">Business Type</Label>
          <Input
            id="businessType"
            placeholder="e.g., Fitness Studio, Restaurant, Event Space"
            {...register('businessType')}
            error={errors.businessType?.message}
          />
        </div>

        <div>
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            type="url"
            placeholder="https://your-website.com"
            {...register('website')}
            error={errors.website?.message}
          />
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <textarea
            id="description"
            rows={4}
            className="flex w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100 disabled:cursor-not-allowed disabled:opacity-50 transition-all resize-none"
            placeholder="Tell people about your business..."
            {...register('description')}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Location</h3>
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="address">Street Address</Label>
          <Input
            id="address"
            placeholder="123 Main Street"
            {...register('address')}
            error={errors.address?.message}
          />
        </div>

        <div>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            placeholder="New York"
            {...register('city')}
            error={errors.city?.message}
          />
        </div>

        <div>
          <Label htmlFor="state">State</Label>
          <Input
            id="state"
            placeholder="NY"
            {...register('state')}
            error={errors.state?.message}
          />
        </div>

        <div>
          <Label htmlFor="zipCode">ZIP Code</Label>
          <Input
            id="zipCode"
            placeholder="10001"
            {...register('zipCode')}
            error={errors.zipCode?.message}
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(555) 123-4567"
            {...register('phone')}
            error={errors.phone?.message}
          />
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? <LoadingSpinner className="w-4 h-4 mr-2" /> : null}
          {initialData ? 'Update Profile' : 'Create Profile'}
        </Button>
      </div>
    </form>
  )
}