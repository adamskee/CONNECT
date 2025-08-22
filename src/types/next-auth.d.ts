import NextAuth, { DefaultSession } from 'next-auth'
import { JWT } from 'next-auth/jwt'
import { AccountType } from '@prisma/client'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      accountType: AccountType
      isVerified: boolean
      businessProfile?: {
        id: string
        businessName: string
        businessType?: string | null
        website?: string | null
      } | null
    } & DefaultSession['user']
  }

  interface User {
    id: string
    accountType: AccountType
    isVerified: boolean
    businessProfile?: {
      id: string
      businessName: string
      businessType?: string | null
      website?: string | null
    } | null
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    accountType: AccountType
    isVerified: boolean
    businessProfile?: {
      id: string
      businessName: string
      businessType?: string | null
      website?: string | null
    } | null
    lastRefresh?: number
  }
}