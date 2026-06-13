'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useRouter } from '@/i18n/navigation'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { useAuth } from '@/lib/auth-context'

function LoginForm() {
  const { login, loginWithGoogle } = useAuth()
  const router       = useRouter()
  const searchParams = useSearchParams()
  const redirectTo   = searchParams.get('redirect') || '/'

  const [email,       setEmail]       = useState('')
  const [password,    setPassword]    = useState('')
  const [showPw,      setShowPw]      = useState(false)
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({})
  const [authError,   setAuthError]   = useState<string | null>(null)
  const [loading,     setLoading]     = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [success,     setSuccess]     = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: typeof fieldErrors = {}
    if (!email || !/\S+@\S+\.\S+/.test(email)) errs.email = 'Valid email required'
    if (!password || password.length < 6) errs.password = 'At least 6 characters'
    if (Object.keys(errs).length > 0) { setFieldErrors(errs); return }

    setLoading(true)
    setAuthError(null)
    const { error } = await login(email, password)
    setLoading(false)

    if (error) { setAuthError(error); return }
    setSuccess(true)
    setTimeout(() => router.replace(redirectTo as '/'), 800)
  }

  const handleGoogleLogin = async () => {
    setGoogleLoading(true)
    await loginWithGoogle(redirectTo)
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

        <div>
          <blockquote className="font-display text-2xl font-bold leading-snug mb-6 text-white">
            &ldquo;Every bottle is a promise — pure ingredients, honest nutrition, no compromise.&rdquo;
          </blockquote>
          <p className="text-white/40 text-sm">Hassan Al-Rashidi, Founder</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="font-display text-4xl font-extrabold text-accent">50K+</div>
            <div className="text-[11px] text-white/40 uppercase tracking-wider mt-1">Happy customers</div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold text-accent">100%</div>
            <div className="text-[11px] text-white/40 uppercase tracking-wider mt-1">Natural</div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-10">
            <p className="label-tag mb-2">— Welcome back</p>
            <h1 className="heading-md text-ink mb-2">Sign in</h1>
            <p className="text-muted text-sm">Access your Hassan Fresh Juice account</p>
          </div>

          {success ? (
            <div className="text-center py-8">
              <div className="size-14 bg-brand rounded-pill flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="size-6 text-white dark:text-ink rtl:rotate-180" />
              </div>
              <h3 className="font-display font-bold text-lg text-ink mb-2">Signed in!</h3>
              <p className="text-sm text-muted">Redirecting you…</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setFieldErrors((er) => ({ ...er, email: undefined })); setAuthError(null) }}
                error={fieldErrors.email}
                autoComplete="email"
                required
                placeholder="you@example.com"
              />

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted">Password</label>
                  <Link href="#" className="text-xs text-muted hover:text-brand transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setFieldErrors((er) => ({ ...er, password: undefined })); setAuthError(null) }}
                    className={`input-base pe-10 ${fieldErrors.password ? 'border-red-500' : ''}`}
                    autoComplete="current-password"
                    required
                    aria-invalid={!!fieldErrors.password}
                    placeholder="••••••••"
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
                {fieldErrors.password && <p className="text-xs text-red-500">{fieldErrors.password}</p>}
              </div>

              {authError && <p className="text-sm text-red-500 text-center">{authError}</p>}

              <Button type="submit" loading={loading} className="w-full" size="lg">Sign In</Button>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-line" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-surface px-4 text-subtle">or continue with</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={googleLoading}
                className="btn-secondary w-full text-sm flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {googleLoading ? (
                  <span className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                )}
                Continue with Google
              </button>

              <p className="text-center text-sm text-muted">
                Don&apos;t have an account?{' '}
                <Link href="/auth/signup" className="text-brand font-semibold hover:text-accent transition-colors">Sign up</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
