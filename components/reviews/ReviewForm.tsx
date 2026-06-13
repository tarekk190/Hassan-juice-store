'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { useAuth } from '@/lib/auth-context'
import { createClient } from '@/lib/supabase/client'
import StarPicker from './StarPicker'
import StarRating from '@/components/ui/StarRating'
import type { DbReview } from '@/types'

interface ReviewFormProps {
  productId: string
  existingReview: DbReview | null
}

export default function ReviewForm({ productId, existingReview }: ReviewFormProps) {
  const { isLoggedIn, user, userEmail } = useAuth()
  const t = useTranslations('reviews')
  const router = useRouter()

  const [rating,   setRating]   = useState(existingReview?.rating ?? 0)
  const [comment,  setComment]  = useState(existingReview?.comment ?? '')
  const [editing,  setEditing]  = useState(!existingReview)
  const [status,   setStatus]   = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  /* ── Not logged in ── */
  if (!isLoggedIn) {
    return (
      <div className="py-8 text-center">
        <p className="text-muted mb-4 text-sm">{t('signInPrompt')}</p>
        <Link href="/auth/login" className="btn-primary inline-flex">
          {t('signIn')}
        </Link>
      </div>
    )
  }

  /* ── Existing review (read-only, with Edit button) ── */
  if (existingReview && !editing) {
    return (
      <div className="card-base p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <p className="label-tag mb-2">{t('yourReview')}</p>
            <div dir="ltr">
              <StarRating rating={existingReview.rating} size="md" showValue />
            </div>
          </div>
          <button
            onClick={() => { setEditing(true); setStatus('idle'); setErrorMsg('') }}
            className="btn-secondary py-1.5 px-4 text-xs flex-shrink-0"
          >
            {t('editReview')}
          </button>
        </div>
        {existingReview.comment && (
          <p className="text-sm text-muted leading-relaxed mt-2 italic">
            &ldquo;{existingReview.comment}&rdquo;
          </p>
        )}
      </div>
    )
  }

  /* ── Submit / edit form ── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    if (rating === 0) { setErrorMsg(t('ratingRequired')); return }
    if (!user) return

    const reviewerName = user.user_metadata?.first_name
      ? `${user.user_metadata.first_name}${user.user_metadata.last_name ? ' ' + user.user_metadata.last_name[0] + '.' : ''}`.trim()
      : (userEmail?.split('@')[0] ?? t('anonymous'))

    setStatus('loading')
    const supabase = createClient()
    const { error } = await supabase
      .from('reviews')
      .upsert(
        {
          product_id:    productId,
          user_id:       user.id,
          reviewer_name: reviewerName,
          rating,
          comment:       comment.trim() || null,
        },
        { onConflict: 'product_id,user_id' }
      )

    if (error) {
      setStatus('error')
      setErrorMsg(t('errorSubmit'))
      return
    }

    setStatus('success')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <h3 className="font-display font-bold text-ink">
        {existingReview ? t('editReview') : t('writeReview')}
      </h3>

      {/* Star picker */}
      <div>
        <label className="field-label">{t('rating')}</label>
        <StarPicker
          value={rating}
          onChange={setRating}
          disabled={status === 'loading' || status === 'success'}
        />
      </div>

      {/* Comment */}
      <div>
        <label className="field-label">{t('comment')}</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={t('commentPlaceholder')}
          rows={4}
          className="input-base resize-none"
          disabled={status === 'loading' || status === 'success'}
        />
      </div>

      {errorMsg && (
        <p className="text-xs text-red-500" role="alert">{errorMsg}</p>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="btn-primary"
        >
          {status === 'loading'
            ? t('submitting')
            : existingReview
              ? t('update')
              : t('submit')}
        </button>

        {existingReview && (
          <button
            type="button"
            onClick={() => { setEditing(false); setStatus('idle'); setRating(existingReview.rating); setComment(existingReview.comment ?? '') }}
            className="btn-secondary"
          >
            {t('cancel')}
          </button>
        )}

        {status === 'success' && (
          <p className="text-sm font-semibold text-accent" role="status">
            {existingReview ? t('successUpdate') : t('successSubmit')}
          </p>
        )}
      </div>
    </form>
  )
}
