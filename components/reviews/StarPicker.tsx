'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarPickerProps {
  value: number        // 0 = unset, 1-5 = selected
  onChange: (v: number) => void
  disabled?: boolean
  size?: 'md' | 'lg'
}

export default function StarPicker({
  value,
  onChange,
  disabled = false,
  size = 'lg',
}: StarPickerProps) {
  const [hovered, setHovered] = useState(0)
  const active = hovered || value
  const starSize = size === 'lg' ? 'size-8' : 'size-6'

  return (
    /* dir="ltr" keeps star order 1-5 left-to-right regardless of locale */
    <div
      dir="ltr"
      className="flex items-center gap-1"
      role="radiogroup"
      aria-label="Star rating"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} star${star !== 1 ? 's' : ''}`}
          disabled={disabled}
          onClick={() => onChange(star)}
          onMouseEnter={() => { if (!disabled) setHovered(star) }}
          onMouseLeave={() => setHovered(0)}
          className={cn(
            'p-0.5 transition-transform duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 rounded',
            !disabled && 'hover:scale-110 active:scale-95 cursor-pointer',
            disabled && 'cursor-not-allowed'
          )}
        >
          <Star
            className={cn(
              starSize,
              'transition-colors duration-100',
              star <= active
                ? 'text-accent fill-accent'
                : 'text-line fill-line'
            )}
          />
        </button>
      ))}
    </div>
  )
}
