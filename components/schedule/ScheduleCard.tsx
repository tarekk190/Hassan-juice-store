'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Calendar, MapPin, Pause, Play, Pencil, Trash2 } from 'lucide-react'
import { useSchedule } from '@/lib/schedule-context'
import { cn, formatPrice } from '@/lib/utils'
import type { Schedule, DayOfWeek } from '@/types'

const DAY_MAP: DayOfWeek[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function getNextLabel(schedule: Schedule): string {
  if (schedule.status !== 'active') return 'Paused'

  const now = new Date()
  const [h, m] = schedule.time.split(':').map(Number)

  for (let offset = 0; offset < 7; offset++) {
    const candidate = new Date(now)
    candidate.setDate(now.getDate() + offset)
    candidate.setHours(h, m, 0, 0)

    const dayName = DAY_MAP[candidate.getDay()]
    if (!schedule.days.includes(dayName)) continue
    if (offset === 0 && candidate <= now) continue

    if (offset === 0) return `Today at ${fmtTime(schedule.time)}`
    if (offset === 1) return `Tomorrow at ${fmtTime(schedule.time)}`
    return `${dayName} at ${fmtTime(schedule.time)}`
  }
  return fmtTime(schedule.time)
}

function fmtTime(t: string): string {
  const [h, m] = t.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}

interface Props {
  schedule: Schedule
  onEdit: () => void
}

export default function ScheduleCard({ schedule, onEdit }: Props) {
  const { pauseSchedule, resumeSchedule, removeSchedule } = useSchedule()
  const [confirmRemove, setConfirmRemove] = useState(false)

  const isActive = schedule.status === 'active'
  const isPaused = schedule.status === 'paused'
  const nextLabel = getNextLabel(schedule)
  const isToday  = nextLabel.startsWith('Today')

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'card-base p-5 transition-all',
        !isActive && 'opacity-60'
      )}
    >
      <div className="flex gap-4">
        {/* Thumbnail */}
        <Link
          href={`/products/${schedule.productSlug}`}
          className="relative size-16 flex-shrink-0 overflow-hidden bg-card-alt rounded-img"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image src={schedule.productImage} alt={schedule.productName} fill className="object-cover" sizes="64px" />
        </Link>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <Link
              href={`/products/${schedule.productSlug}`}
              className="font-semibold text-sm text-ink hover:text-brand transition-colors leading-snug"
            >
              {schedule.productName}
            </Link>
            <span className={cn(
              'text-[10px] font-semibold px-2 py-0.5 border rounded-pill flex-shrink-0',
              isActive ? 'border-brand text-brand bg-accent-muted' : 'border-line text-muted'
            )}>
              {schedule.status}
            </span>
          </div>

          <p className="text-xs text-muted mb-2">
            {schedule.size.label} · {schedule.size.volume} · Qty {schedule.quantity} · {formatPrice(schedule.size.price * schedule.quantity)}/day
          </p>

          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-1">
              <Clock className="size-3 flex-shrink-0" />
              {fmtTime(schedule.time)}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="size-3 flex-shrink-0" />
              {schedule.days.join(', ')}
            </span>
            {schedule.location && (
              <span className="flex items-center gap-1">
                <MapPin className="size-3 flex-shrink-0" />
                {schedule.deliveryMethod === 'pickup' ? 'Pickup' : 'Delivery'} · {schedule.location}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Next occurrence */}
      {isActive && (
        <div className={cn(
          'mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-pill',
          isToday
            ? 'bg-brand text-white dark:text-ink'
            : 'bg-card-alt text-muted border border-line'
        )}>
          <Clock className="size-3" />
          Next: {nextLabel}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-line">
        <button
          onClick={onEdit}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-ink px-3 py-1.5 border border-line hover:border-brand rounded-[8px] transition-colors"
        >
          <Pencil className="size-3" /> Edit
        </button>

        {isActive && (
          <button
            onClick={() => pauseSchedule(schedule.id)}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-ink px-3 py-1.5 border border-line hover:border-brand rounded-[8px] transition-colors"
          >
            <Pause className="size-3" /> Pause
          </button>
        )}

        {isPaused && (
          <button
            onClick={() => resumeSchedule(schedule.id)}
            className="flex items-center gap-1.5 text-xs text-muted hover:text-ink px-3 py-1.5 border border-line hover:border-brand rounded-[8px] transition-colors"
          >
            <Play className="size-3" /> Resume
          </button>
        )}

        <div className="ml-auto">
          <AnimatePresence mode="wait">
            {confirmRemove ? (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-xs"
              >
                <span className="text-muted">Remove?</span>
                <button
                  onClick={() => removeSchedule(schedule.id)}
                  className="font-semibold text-red-500 hover:underline"
                >Yes</button>
                <button
                  onClick={() => setConfirmRemove(false)}
                  className="text-subtle hover:text-ink"
                >No</button>
              </motion.div>
            ) : (
              <motion.button
                key="remove-btn"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setConfirmRemove(true)}
                className="flex items-center gap-1.5 text-xs text-subtle hover:text-red-500 px-3 py-1.5 transition-colors"
              >
                <Trash2 className="size-3" /> Remove
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  )
}
