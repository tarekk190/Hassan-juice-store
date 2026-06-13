'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Check } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { useAuth } from '@/lib/auth-context'

interface FormData { firstName: string; lastName: string; email: string; password: string }

const passwordChecks = [
  { label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { label: 'One uppercase letter',  test: (p: string) => /[A-Z]/.test(p) },
  { label: 'One number',            test: (p: string) => /\d/.test(p) },
]

const benefits = [
  'Early access to new products',
  'Exclusive member discounts',
  'Wellness tips from our nutritionists',
  'Free delivery on your first 3 orders',
]

export default function SignupPage() {
  const { signUp } = useAuth()
  const [form, setForm]    = useState<FormData>({ firstName: '', lastName: '', email: '', password: '' })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [authError,  setAuthError]  = useState<string | null>(null)
  const [showPw,     setShowPw]     = useState(false)
  const [loading,    setLoading]    = useState(false)
  const [success,    setSuccess]    = useState(false)
  const [needsConfirmation, setNeedsConfirmation] = useState(false)
  const [agreed,     setAgreed]     = useState(false)

  const update = (field: keyof FormData, val: string) => {
    setForm((f) => ({ ...f, [field]: val }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
    setAuthError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Partial<FormData> = {}
    if (!form.firstName) newErrors.firstName = 'Required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required'
    if (!form.password || form.password.length < 8) newErrors.password = 'At least 8 characters'
    if (Object.keys(newErrors).length > 0 || !agreed) { setErrors(newErrors); return }

    setLoading(true)
    setAuthError(null)
    const result = await signUp(form.email, form.password, { first_name: form.firstName, last_name: form.lastName })
    setLoading(false)
    console.log('[SignupPage] signUp result:', result)

    if (result.error) { setAuthError(result.error); return }
    setNeedsConfirmation(!!result.needsConfirmation)
    setSuccess(true)
  }

  return (
    <div className="min-h-[80vh] flex bg-surface">
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 xl:p-16 rounded-[24px] m-4"
        style={{ backgroundColor: '#0D1F0E' }}
      >
        <Link href="/" className="font-display text-2xl font-extrabold text-white tracking-tight">
          HASSAN
          <span className="block text-[11px] tracking-[0.3em] font-medium text-accent mt-0.5">FRESH JUICE</span>
        </Link>

        <div className="space-y-6">
          <div className="font-display text-2xl font-bold leading-snug text-white">
            Join over<br />
            <span className="text-accent">50,000 people</span><br />
            living their healthiest life.
          </div>
          <div className="space-y-3">
            {benefits.map((b) => (
              <div key={b} className="flex items-center gap-3 text-sm text-white/70">
                <div className="size-5 bg-accent rounded-pill flex items-center justify-center flex-shrink-0">
                  <Check className="size-3 text-ink" />
                </div>
                {b}
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-white/30">Your data is safe with us. We never sell your information.</p>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-10">
            <p className="label-tag mb-2">— New member</p>
            <h1 className="heading-md text-ink mb-2">Create account</h1>
            <p className="text-muted text-sm">Join Hassan Fresh Juice and start your wellness journey</p>
          </div>

          {success ? (
            <div className="text-center py-8">
              <div className="size-16 bg-accent rounded-pill flex items-center justify-center mx-auto mb-4">
                <Check className="size-8 text-ink" />
              </div>
              <h3 className="font-display font-bold text-xl text-ink mb-2">
                {needsConfirmation ? 'Check your email!' : `Welcome, ${form.firstName}!`}
              </h3>
              {needsConfirmation ? (
                <p className="text-sm text-muted mb-8">
                  We sent a confirmation link to <strong className="text-ink">{form.email}</strong>. Click it to activate your account, then sign in.
                </p>
              ) : (
                <p className="text-sm text-muted mb-8">
                  Your account has been created. Check your email for a welcome discount code — your first order is 15% off!
                </p>
              )}
              <div className="space-y-3">
                {!needsConfirmation && (
                  <Link href="/products" className="btn-primary w-full block text-center">Start Shopping</Link>
                )}
                <Link href="/auth/login" className="btn-secondary w-full block text-center">Sign In</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input label="First Name" value={form.firstName} onChange={(e) => update('firstName', e.target.value)} error={errors.firstName} autoComplete="given-name" required />
                <Input label="Last Name"  value={form.lastName}  onChange={(e) => update('lastName', e.target.value)}  autoComplete="family-name" />
              </div>

              <Input label="Email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} error={errors.email} autoComplete="email" required placeholder="you@example.com" />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted">Password</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => update('password', e.target.value)}
                    className={`input-base pe-10 ${errors.password ? 'border-red-500' : ''}`}
                    autoComplete="new-password"
                    required
                    placeholder="Create a strong password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    className="absolute end-3 top-1/2 -translate-y-1/2 text-subtle hover:text-ink"
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                {form.password && (
                  <div className="space-y-1 mt-1">
                    {passwordChecks.map(({ label, test }) => (
                      <div key={label} className={`flex items-center gap-2 text-xs ${test(form.password) ? 'text-green-600 dark:text-green-400' : 'text-subtle'}`}>
                        <div className={`size-3.5 rounded-pill flex items-center justify-center ${test(form.password) ? 'bg-accent-muted' : 'bg-card-alt'}`}>
                          {test(form.password) && <Check className="size-2.5 text-brand" />}
                        </div>
                        {label}
                      </div>
                    ))}
                  </div>
                )}
                {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
              </div>

              {/* Terms checkbox */}
              <label className="flex items-start gap-3 cursor-pointer group">
                <div
                  className={`size-4 rounded-[4px] border mt-0.5 flex-shrink-0 flex items-center justify-center transition-all ${
                    agreed ? 'bg-brand border-brand' : 'border-line group-hover:border-brand'
                  }`}
                >
                  {agreed && (
                    <svg viewBox="0 0 16 16" className="w-3 h-3 text-white dark:text-ink" fill="currentColor">
                      <path d="M13.7 4.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 0 1 1.4-1.4L6 10.58l6.3-6.3a1 1 0 0 1 1.4 0z" />
                    </svg>
                  )}
                </div>
                <input type="checkbox" className="sr-only" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <span className="text-xs text-muted leading-relaxed">
                  I agree to the{' '}
                  <Link href="#" className="text-brand hover:text-accent underline underline-offset-2">Terms of Service</Link>
                  {' '}and{' '}
                  <Link href="#" className="text-brand hover:text-accent underline underline-offset-2">Privacy Policy</Link>
                </span>
              </label>

              {authError && <p className="text-sm text-red-500 text-center">{authError}</p>}

              <Button type="submit" loading={loading} disabled={!agreed} className="w-full" size="lg">
                Create Account
              </Button>

              <p className="text-center text-sm text-muted">
                Already have an account?{' '}
                <Link href="/auth/login" className="text-brand font-semibold hover:text-accent transition-colors">Sign in</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
