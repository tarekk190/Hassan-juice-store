import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  showValue?: boolean
  className?: string
}

export default function StarRating({
  rating,
  max = 5,
  size = 'sm',
  showValue = false,
  className,
}: StarRatingProps) {
  const sizes = { sm: 'size-3.5', md: 'size-4', lg: 'size-5' }
  const textSizes = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, i) => {
          const filled = i < Math.floor(rating)
          const partial = !filled && i < rating

          return (
            <div key={i} className="relative">
              <Star
                className={cn(sizes[size], 'text-zinc-200 dark:text-zinc-700', 'fill-current')}
              />
              {(filled || partial) && (
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: filled ? '100%' : `${(rating % 1) * 100}%` }}
                >
                  <Star
                    className={cn(sizes[size], 'text-black dark:text-white fill-current')}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
      {showValue && (
        <span className={cn(textSizes[size], 'font-semibold text-black dark:text-white')}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}
