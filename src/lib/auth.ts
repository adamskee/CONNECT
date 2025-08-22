import NextAuth from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'
import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { AccountType } from '@prisma/client'

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code',
        },
      },
    }),
    CredentialsProvider({
      id: 'credentials',
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required')
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
          include: {
            businessProfile: true,
          }
        })

        if (!user) {
          throw new Error('No user found with this email')
        }

        // For OAuth users, we don't store passwords
        if (!user.password) {
          throw new Error('Please sign in with your social account')
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          user.password || ''
        )

        if (!isPasswordValid) {
          throw new Error('Invalid password')
        }

        if (user.isBlocked) {
          throw new Error('Account is blocked. Please contact support.')
        }

        // Update last active timestamp
        await prisma.user.update({
          where: { id: user.id },
          data: { lastActiveAt: new Date() }
        })

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          accountType: user.accountType,
          isVerified: user.isVerified,
          businessProfile: user.businessProfile,
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/signin',
    error: '/error',
    verifyRequest: '/verify-request',
  },
  callbacks: {
    async jwt({ token, user, account, trigger, session }) {
      // Persist additional user data to the token
      if (user) {
        token.id = user.id
        token.accountType = user.accountType
        token.isVerified = user.isVerified
        token.businessProfile = user.businessProfile
      }

      // Handle session update
      if (trigger === 'update' && session) {
        if (session.accountType) {
          token.accountType = session.accountType
        }
        if (session.businessProfile !== undefined) {
          token.businessProfile = session.businessProfile
        }
      }

      // Refresh user data periodically
      if (token.id && Date.now() - (token.lastRefresh || 0) > 15 * 60 * 1000) {
        try {
          const freshUser = await prisma.user.findUnique({
            where: { id: token.id as string },
            include: {
              businessProfile: true,
            }
          })

          if (freshUser) {
            token.accountType = freshUser.accountType
            token.isVerified = freshUser.isVerified
            token.businessProfile = freshUser.businessProfile
            token.lastRefresh = Date.now()
          }
        } catch (error) {
          console.error('Error refreshing user data in JWT:', error)
        }
      }

      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string
        session.user.accountType = token.accountType as AccountType
        session.user.isVerified = token.isVerified as boolean
        session.user.businessProfile = token.businessProfile as any
      }
      return session
    },
    async signIn({ user, account, profile, email, credentials }) {
      if (account?.provider === 'google') {
        try {
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email! }
          })

          if (!existingUser) {
            // Create new user with Google OAuth
            await prisma.user.create({
              data: {
                email: user.email!,
                name: user.name,
                image: user.image,
                emailVerified: new Date(),
                accountType: 'PERSONAL',
                isVerified: true,
              }
            })
          } else {
            // Update existing user
            await prisma.user.update({
              where: { id: existingUser.id },
              data: {
                lastActiveAt: new Date(),
                // Update image if it's from Google and we don't have one
                ...(user.image && !existingUser.image && { image: user.image })
              }
            })
          }

          return true
        } catch (error) {
          console.error('Error in Google sign-in callback:', error)
          return false
        }
      }

      return true
    },
  },
  events: {
    async signIn({ user, account, profile, isNewUser }: any) {
      // Log sign-in event
      if (user.id) {
        await prisma.auditLog.create({
          data: {
            userId: user.id,
            action: 'SIGN_IN',
            resource: 'USER',
            resourceId: user.id,
            metadata: {
              provider: account?.provider,
              isNewUser,
            }
          }
        }).catch(console.error)
      }
    },
    async signOut({ token }: any) {
      // Log sign-out event
      if (token?.id) {
        await prisma.auditLog.create({
          data: {
            userId: token.id as string,
            action: 'SIGN_OUT',
            resource: 'USER',
            resourceId: token.id as string,
          }
        }).catch(console.error)
      }
    },
  },
  debug: process.env.NODE_ENV === 'development',
})