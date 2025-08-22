'use client'

import { useSession } from 'next-auth/react'
import { AccountType } from '@prisma/client'

export function useAuth() {
  const { data: session, status, update } = useSession()

  const isLoading = status === 'loading'
  const isAuthenticated = status === 'authenticated'
  const user = session?.user

  const isPersonalAccount = user?.accountType === 'PERSONAL'
  const isBusinessAccount = user?.accountType === 'BUSINESS'
  const isVerified = user?.isVerified || false
  const hasBusinessProfile = !!user?.businessProfile

  const switchAccountType = async (newAccountType: AccountType) => {
    try {
      const response = await fetch('/api/users/switch-account-type', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountType: newAccountType }),
      })

      if (!response.ok) {
        throw new Error('Failed to switch account type')
      }

      const updatedUser = await response.json()

      // Update the session with new account type
      await update({
        accountType: newAccountType,
        businessProfile: updatedUser.businessProfile,
      })

      return updatedUser
    } catch (error) {
      console.error('Error switching account type:', error)
      throw error
    }
  }

  return {
    user,
    isLoading,
    isAuthenticated,
    isPersonalAccount,
    isBusinessAccount,
    isVerified,
    hasBusinessProfile,
    switchAccountType,
    update,
  }
}