'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Check } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

interface FormData {
  firstName: string
  lastName: string
  email: string
  password: string
}

const passwordChecks = [
  { label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { label: 'One uppercase letter', test: (p: string) => /[A-Z]/.test(p) },
  { label: 'One number', test: (p: string) => /\d/.test(p) },
]

export default function SignupPage() {
  const [form, setForm] = useState<FormData>({ firstName: '', lastName: '', email: '', password: '' })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const update = (field: keyof FormData, val: string) => {
    setForm((f) => ({ ...f, [field]: val }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Partial<FormData> = {}
    if (!form.firstName) newErrors.firstName = 'Required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required'
    if (!form.password || form.password.length < 8) newErrors.password = 'At least 8 characters'
    if (Object.keys(newErrors).length > 0 || !agreed) {
      setErrors(newErrors)
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1800))
    setLoading(false)
    setSuccess(true)
  }

  return (
    <div className="min-h-[80vh] flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-zinc-950 text-white flex-col justify-between p-16">
        <Link href="/" className="font-serif text-3xl font-bold tracking-widest">PURA</Link>
        <div className="space-y-6">
          <div className="font-serif text-3xl font-bold leading-tight">
            Join over<br />
            <span className="italic text-zinc-300">50,000 people</span><br />
            living their healthiest life.
          </div>
          <div className="space-y-3">
            {[
              'Early access to new products',
              'Exclusive member discounts',
              'Wellness tips from our nutritionists',
              'Free delivery on your first 3 orders',
            ].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 text-sm text-zinc-300">
                <div className="size-5 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="size-3 text-black" />
                </div>
                {benefit}
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-zinc-600">Your data is safe with us. We never sell your information.</p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-10">
            <h1 className="heading-md mb-2">Create account</h1>
            <p className="text-zinc-500 text-sm">Join PURA and start your wellness journey</p>
          </div>

          {success ? (
            <div className="text-center py-8">
              <div className="size-16 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="size-8 text-white dark:text-black" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Welcome to PURA!</h3>
              <p className="text-sm text-zinc-400 mb-2">
                Your account has been created, {form.firstName}.
              </p>
              <p className="text-sm text-zinc-400 mb-8">
                Check your email for a welcome discount code — your first order is 15% off!
              </p>
              <div className="space-y-3">
                <Link href="/products" className="btn-primary w-full block text-center">
                  Start Shopping
                </Link>
                <Link href="/auth/login" className="btn-secondary w-full block text-center">
                  Sign In
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="First Name"
                  value={form.firstName}
                  onChange={(e) => update('firstName', e.target.value)}
                  error={errors.firstName}
                  autoComplete="given-name"
                  required
                />
                <Input
                  label="Last Name"
                  value={form.lastName}
                  onChange={(e) => update('lastName', e.target.value)}
                  autoComplete="family-name"
                />
              </div>

              <Input
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                error={errors.email}
                autoComplete="email"
                required
                placeholder="you@example.com"
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => update('password', e.target.value)}
                    className={`input-base pr-10 ${errors.password ? 'border-red-500' : ''}`}
                    autoComplete="new-password"
                    required
                    placeholder="Create a strong password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black dark:hover:text-white"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                {form.password && (
                  <div className="space-y-1 mt-1">
                    {passwordChecks.map(({ label, test }) => (
                      <div
                        key={label}
                        className={`flex items-center gap-2 text-xs ${
                          test(form.password) ? 'text-green-600 dark:text-green-400' : 'text-zinc-400'
                        }`}
                      >
                        <div className={`size-3.5 rounded-full flex items-center justify-center ${test(form.password) ? 'bg-green-100 dark:bg-green-900' : 'bg-zinc-100 dark:bg-zinc-900'}`}>
                          {test(form.password) && <Check className="size-2.5" />}
                        </div>
                        {label}
                      </div>
                    ))}
                  </div>
                )}
                {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
              </div>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div
                  className={`size-4 border mt-0.5 flex-shrink-0 transition-colors ${
                    agreed
                      ? 'bg-black dark:bg-white border-black dark:border-white'
                      : 'border-zinc-300 dark:border-zinc-700 group-hover:border-black dark:group-hover:border-white'
                  }`}
                >
                  {agreed && (
                    <svg viewBox="0 0 16 16" className="w-full h-full text-white dark:text-black" fill="currentColor">
                      <path d="M13.7 4.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 0 1 1.4-1.4L6 10.58l6.3-6.3a1 1 0 0 1 1.4 0z" />
                    </svg>
                  )}
                </div>
                <input type="checkbox" className="sr-only" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <span className="text-xs text-zinc-500 leading-relaxed">
                  I agree to the{' '}
                  <Link href="#" className="underline hover:text-black dark:hover:text-white">Terms of Service</Link>{' '}
                  and{' '}
                  <Link href="#" className="underline hover:text-black dark:hover:text-white">Privacy Policy</Link>
                </span>
              </label>

              <Button
                type="submit"
                loading={loading}
                disabled={!agreed}
                className="w-full"
                size="lg"
              >
                Create Account
              </Button>

              <p className="text-center text-sm text-zinc-400">
                Already have an account?{' '}
                <Link href="/auth/login" className="text-black dark:text-white font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
