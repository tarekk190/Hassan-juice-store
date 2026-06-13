import { getTranslations } from 'next-intl/server'
import StarRating from '@/components/ui/StarRating'
import type { DbReview } from '@/types'

function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

interface ReviewListProps {
  reviews: DbReview[]
  locale: string
}

export default async function ReviewList({ reviews, locale }: ReviewListProps) {
  const t = await getTranslations('reviews')

  if (reviews.length === 0) {
    return (
      <p className="text-muted text-sm py-4">{t('noReviews')}</p>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {reviews.map((review) => (
        <article key={review.id} className="card-base p-5">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="font-semibold text-sm text-ink">
                {review.reviewer_name || t('anonymous')}
              </p>
              <div dir="ltr" className="mt-1">
                <StarRating rating={review.rating} size="sm" showValue />
              </div>
            </div>
            <time
              className="text-xs text-subtle flex-shrink-0"
              dateTime={review.created_at}
            >
              {formatDate(review.created_at, locale)}
            </time>
          </div>
          {review.comment && (
            <p className="text-sm text-muted leading-relaxed italic">
              &ldquo;{review.comment}&rdquo;
            </p>
          )}
        </article>
      ))}
    </div>
  )
}
