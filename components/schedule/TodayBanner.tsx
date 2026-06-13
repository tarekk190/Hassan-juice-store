'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, X, ArrowRight } from 'lucide-react'
import { useSchedule } from '@/lib/schedule-context'

function fmtTime(t: string): string {
  const [h, m] = t.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}

function dismissKey() {
  return `hfj-banner-dismissed-${new Date().toDateString()}`
}

export default function TodayBanner() {
  const { getTodaySchedules, hydrated } = useSchedule()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!hydrated) return
    if (sessionStorage.getItem(dismissKey()) === '1') return
    if (getTodaySchedules().length > 0) setVisible(true)
  }, [hydrated, getTodaySchedules])

  const dismiss = () => {
    setVisible(false)
    sessionStorage.setItem(dismissKey(), '1')
  }

  const schedules = hydrated ? getTodaySchedules() : []
  const first = schedules[0]

  return (
    <AnimatePresence>
      {visible && first && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="overflow-hidden"
        >
          <div
            className="text-white px-4 py-2.5 flex items-center gap-3"
            style={{ backgroundColor: '#0D1F0E' }}
            role="status"
            aria-live="polite"
          >
            <Clock className="size-4 flex-shrink-0 text-accent" />
            <p className="text-sm flex-1 min-w-0 truncate">
              <span className="font-semibold">{first.productName}</span>
              {schedules.length > 1 && (
                <span className="text-white/60"> +{schedules.length - 1} more</span>
              )}
              {' '}ready today at <span className="font-semibold text-accent">{fmtTime(first.time)}</span>
            </p>
            <Link
              href="/schedules"
              className="text-xs text-white/60 hover:text-accent flex items-center gap-1 transition-colors flex-shrink-0"
            >
              View <ArrowRight className="size-3" />
            </Link>
            <button
              onClick={dismiss}
              className="p-1 text-white/40 hover:text-white transition-colors flex-shrink-0"
              aria-label="Dismiss"
            >
              <X className="size-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
