'use client'

import { useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

function CallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const code = searchParams.get('code')
    const next = searchParams.get('next') ?? '/'

    if (!code) {
      router.replace('/')
      return
    }

    const supabase = createClient()
    supabase.auth
      .exchangeCodeForSession(code)
      .then(() => router.replace(next))
      .catch(() => router.replace('/auth/login'))
  }, [router, searchParams])

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div
        className="size-8 border-2 border-black dark:border-white border-t-transparent rounded-full animate-spin"
        aria-label="Completing sign-in…"
      />
    </div>
  )
}

export default function AuthCallbackPage() {
  return (
    <Suspense>
      <CallbackContent />
    </Suspense>
  )
}
