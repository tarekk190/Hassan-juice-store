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
    if (offset === 0 && candidate <= now) continue   // today's time already passed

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
        'border p-5 transition-colors',
        isActive ? 'border-black dark:border-white' : 'border-zinc-200 dark:border-zinc-800 opacity-60'
      )}
    >
      <div className="flex gap-4">
        {/* Thumbnail */}
        <Link
          href={`/products/${schedule.productSlug}`}
          className="relative size-16 flex-shrink-0 overflow-hidden bg-zinc-100 dark:bg-zinc-900"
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
              className="font-semibold text-sm hover:underline underline-offset-2 leading-snug"
            >
              {schedule.productName}
            </Link>
            <span className={cn(
              'text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 border flex-shrink-0',
              isActive ? 'border-black dark:border-white' : 'border-zinc-300 dark:border-zinc-600 text-zinc-400'
            )}>
              {schedule.status}
            </span>
          </div>

          <p className="text-xs text-zinc-400 mb-2">
            {schedule.size.label} · {schedule.size.volume} · Qty {schedule.quantity} · {formatPrice(schedule.size.price * schedule.quantity)}/day
          </p>

          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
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
          'mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium',
          isToday
            ? 'bg-black dark:bg-white text-white dark:text-black'
            : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
        )}>
          <Clock className="size-3" />
          Next: {nextLabel}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
        <button
          onClick={onEdit}
          className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-black dark:hover:text-white px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 hover:border-black dark:hover:border-white transition-colors"
        >
          <Pencil className="size-3" /> Edit
        </button>

        {isActive && (
          <button
            onClick={() => pauseSchedule(schedule.id)}
            className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-black dark:hover:text-white px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 hover:border-black dark:hover:border-white transition-colors"
          >
            <Pause className="size-3" /> Pause
          </button>
        )}

        {isPaused && (
          <button
            onClick={() => resumeSchedule(schedule.id)}
            className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-black dark:hover:text-white px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 hover:border-black dark:hover:border-white transition-colors"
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
                <span className="text-zinc-500">Remove?</span>
                <button
                  onClick={() => removeSchedule(schedule.id)}
                  className="font-semibold text-black dark:text-white hover:underline"
                >Yes</button>
                <button
                  onClick={() => setConfirmRemove(false)}
                  className="text-zinc-400 hover:text-black dark:hover:text-white"
                >No</button>
              </motion.div>
            ) : (
              <motion.button
                key="remove-btn"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setConfirmRemove(true)}
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-black dark:hover:text-white px-3 py-1.5 transition-colors"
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
