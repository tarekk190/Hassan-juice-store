'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: typeof errors = {}
    if (!email || !/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Valid email required'
    if (!password || password.length < 6) newErrors.password = 'At least 6 characters'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSuccess(true)
  }

  return (
    <div className="min-h-[80vh] flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-black text-white flex-col justify-between p-16">
        <Link href="/" className="font-serif text-3xl font-bold tracking-widest">PURA</Link>
        <div>
          <blockquote className="font-serif text-3xl italic leading-relaxed mb-6">
            &ldquo;Every bottle is a promise — pure ingredients, honest nutrition, no compromise.&rdquo;
          </blockquote>
          <p className="text-zinc-500 text-sm">Elena Rodriguez, Founder</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="font-serif text-4xl font-bold">50K+</div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider">Happy customers</div>
          </div>
          <div>
            <div className="font-serif text-4xl font-bold">100%</div>
            <div className="text-xs text-zinc-500 uppercase tracking-wider">Natural</div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-10">
            <h1 className="heading-md mb-2">Welcome back</h1>
            <p className="text-zinc-500 text-sm">Sign in to your PURA account</p>
          </div>

          {success ? (
            <div className="text-center py-8">
              <div className="size-14 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="size-6 text-white dark:text-black" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Signed in!</h3>
              <p className="text-sm text-zinc-400 mb-6">Redirecting you to your account...</p>
              <Link href="/" className="btn-primary">Go to Homepage</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((er) => ({ ...er, email: undefined })) }}
                error={errors.email}
                autoComplete="email"
                required
                placeholder="you@example.com"
              />

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                    Password
                  </label>
                  <Link href="#" className="text-xs text-zinc-400 hover:text-black dark:hover:text-white transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setErrors((er) => ({ ...er, password: undefined })) }}
                    className={`input-base pr-10 ${errors.password ? 'border-red-500' : ''}`}
                    autoComplete="current-password"
                    required
                    aria-invalid={!!errors.password}
                    placeholder="••••••••"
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
                {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
              </div>

              <Button type="submit" loading={loading} className="w-full" size="lg">
                Sign In
              </Button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-zinc-200 dark:border-zinc-800" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white dark:bg-black px-4 text-zinc-400">or continue with</span>
                </div>
              </div>

              <button
                type="button"
                className="btn-secondary w-full text-sm"
              >
                Continue with Google
              </button>

              <p className="text-center text-sm text-zinc-400">
                Don&apos;t have an account?{' '}
                <Link href="/auth/signup" className="text-black dark:text-white font-medium hover:underline">
                  Sign up
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
