'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Divider } from '@/components/ui/divider'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { Alert } from '@/components/ui/alert'
import { Checkbox } from '@/components/ui/checkbox'
import { EyeIcon, EyeSlashIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

const signUpSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  confirmPassword: z.string(),
  accountType: z.enum(['PERSONAL', 'BUSINESS']).default('PERSONAL'),
  acceptTerms: z.boolean().refine(val => val === true, 'You must accept the terms and conditions'),
  marketingEmails: z.boolean().optional()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type SignUpForm = z.infer<typeof signUpSchema>

// Password strength checker
const getPasswordStrength = (password: string) => {
  let strength = 0
  const checks = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  }
  
  Object.values(checks).forEach(check => {
    if (check) strength++
  })
  
  return { strength, checks }
}

export default function SignUpPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      accountType: 'PERSONAL'
    }
  })

  const accountType = watch('accountType')
  const password = watch('password') || ''
  const passwordStrength = getPasswordStrength(password)

  const onSubmit = async (data: SignUpForm) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
          accountType: data.accountType,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create account')
      }

      toast.success('Welcome to Connect! 🎉', {
        icon: '🎊',
        duration: 4000
      })

      // Automatically sign in the user
      const signInResult = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (signInResult?.ok) {
        router.push('/explore')
      }

    } catch (error: any) {
      setError(error.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true)
    try {
      await signIn('google', { callbackUrl: '/explore' })
    } catch (error) {
      toast.error('An error occurred with Google sign-up')
      setIsGoogleLoading(false)
    }
  }

  // Password strength indicator component
  const PasswordStrengthIndicator = () => {
    if (!password) return null

    const strengthColors = ['bg-red-500', 'bg-red-400', 'bg-yellow-500', 'bg-green-400', 'bg-green-500']
    const strengthTexts = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong']

    return (
      <div className="mt-2 space-y-2">
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((level) => (
            <div
              key={level}
              className={cn(
                'h-1 flex-1 rounded-full transition-colors',
                level <= passwordStrength.strength ? strengthColors[passwordStrength.strength - 1] : 'bg-gray-200'
              )}
            />
          ))}
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className={cn(
            'font-medium',
            passwordStrength.strength <= 2 ? 'text-red-600' :
            passwordStrength.strength === 3 ? 'text-yellow-600' : 'text-green-600'
          )}>
            {strengthTexts[passwordStrength.strength - 1] || 'Too Short'}
          </span>
          <span className="text-gray-500">
            {password.length}/8+ characters
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Join Connect</h2>
        <p className="mt-2 text-gray-600">
          Create your free account and start discovering amazing experiences in your community
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="error" title="Registration Error" description={error} />
      )}

      <Button
        onClick={handleGoogleSignUp}
        disabled={isGoogleLoading || isLoading}
        className="w-full bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all font-medium h-12"
      >
        {isGoogleLoading ? (
          <LoadingSpinner className="w-5 h-5 mr-2" />
        ) : (
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
        )}
        Continue with Google
      </Button>

      <Divider text="or create account with email" />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Account Type Selection */}
        <div>
          <Label>Account Type</Label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setValue('accountType', 'PERSONAL')}
              className={cn(
                'relative rounded-lg px-4 py-3 text-left transition-all border-2',
                accountType === 'PERSONAL'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              )}
            >
              <div className="flex items-center">
                <div className="text-2xl mr-3">👤</div>
                <div>
                  <div className="font-medium text-gray-900">Personal</div>
                  <div className="text-sm text-gray-500">For individuals</div>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setValue('accountType', 'BUSINESS')}
              className={cn(
                'relative rounded-lg px-4 py-3 text-left transition-all border-2',
                accountType === 'BUSINESS'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              )}
            >
              <div className="flex items-center">
                <div className="text-2xl mr-3">🏢</div>
                <div>
                  <div className="font-medium text-gray-900">Business</div>
                  <div className="text-sm text-gray-500">For organizations</div>
                </div>
              </div>
            </button>
          </div>
        </div>

        <div>
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            type="text"
            placeholder="Enter your full name"
            className="h-12"
            {...register('name')}
            error={errors.name?.message}
            autoComplete="name"
          />
        </div>

        <div>
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email address"
            className="h-12"
            {...register('email')}
            error={errors.email?.message}
            autoComplete="email"
          />
        </div>

        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a secure password"
            className="h-12"
            {...register('password')}
            error={errors.password?.message}
            autoComplete="new-password"
            endAdornment={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? (
                  <EyeSlashIcon className="w-5 h-5" />
                ) : (
                  <EyeIcon className="w-5 h-5" />
                )}
              </button>
            }
          />
          <PasswordStrengthIndicator />
        </div>

        <div>
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            className="h-12"
            {...register('confirmPassword')}
            error={errors.confirmPassword?.message}
            autoComplete="new-password"
            endAdornment={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showConfirmPassword ? (
                  <EyeSlashIcon className="w-5 h-5" />
                ) : (
                  <EyeIcon className="w-5 h-5" />
                )}
              </button>
            }
          />
        </div>

        {/* Terms and Marketing */}
        <div className="space-y-3">
          <Checkbox
            label="I agree to the Terms of Service and Privacy Policy"
            description="By creating an account, you agree to our Terms of Service and Privacy Policy"
            {...register('acceptTerms')}
            error={errors.acceptTerms?.message}
          />
          <div className="text-xs text-gray-500 ml-7">
            By creating an account, you agree to our{' '}
            <Link href="/terms" className="text-primary-600 hover:text-primary-700 underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-primary-600 hover:text-primary-700 underline">
              Privacy Policy
            </Link>
          </div>

          <Checkbox
            label="Send me updates and marketing emails"
            description="Get the latest news about events and features (you can unsubscribe anytime)"
            {...register('marketingEmails')}
          />
        </div>

        <Button 
          type="submit" 
          className="w-full h-12 font-medium" 
          disabled={isLoading || isGoogleLoading}
          loading={isLoading}
        >
          {isLoading ? 'Creating your account...' : 'Create Account'}
        </Button>
      </form>

      <div className="text-center">
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link
            href="/signin"
            className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>

      {/* Trust indicators */}
      <div className="pt-4 border-t border-gray-100">
        <div className="flex justify-center items-center space-x-6 text-xs text-gray-500">
          <span className="flex items-center">
            <CheckIcon className="w-3 h-3 mr-1 text-green-500" />
            Free to join
          </span>
          <span className="flex items-center">
            <CheckIcon className="w-3 h-3 mr-1 text-green-500" />
            Secure & encrypted
          </span>
          <span className="flex items-center">
            <CheckIcon className="w-3 h-3 mr-1 text-green-500" />
            No spam, ever
          </span>
        </div>
      </div>
    </div>
  )
}