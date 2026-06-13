'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, ArrowRight, Clock } from 'lucide-react'
import { useSchedule } from '@/lib/schedule-context'
import { getProductBySlug } from '@/data/products'
import ScheduleCard from '@/components/schedule/ScheduleCard'
import ScheduleForm from '@/components/schedule/ScheduleForm'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'
import type { Schedule } from '@/types'

const DAY_MAP = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

export default function SchedulesContent() {
  const { schedules, hydrated } = useSchedule()
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null)

  const activeSchedules   = schedules.filter(s => s.status === 'active')
  const pausedSchedules   = schedules.filter(s => s.status === 'paused')
  const todayDay          = DAY_MAP[new Date().getDay()]
  const todaySchedules    = activeSchedules.filter(s => s.days.includes(todayDay))
  const upcomingSchedules = activeSchedules.filter(s => !s.days.includes(todayDay))

  const editProduct = editingSchedule ? getProductBySlug(editingSchedule.productSlug) : null

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="size-6 border-2 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const isEmpty = schedules.length === 0

  return (
    <>
      <div className="min-h-screen">
        <div className="py-16 text-white" style={{ backgroundColor: '#0D1F0E' }}>
          <div className="container-main">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="label-tag text-white/50 mb-3">— Account</p>
                <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white">My Schedules</h1>
                {!isEmpty && (
                  <p className="text-white/60 mt-3 text-sm">
                    {activeSchedules.length} active
                    {pausedSchedules.length > 0 && ` · ${pausedSchedules.length} paused`}
                  </p>
                )}
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-5 py-3 text-sm font-semibold rounded-[10px] hover:bg-white/10 transition-colors group self-start sm:self-auto flex-shrink-0"
              >
                <Calendar className="size-4" />
                Schedule a Product
              </Link>
            </div>
          </div>
        </div>

        <div className="container-main py-12">
          {isEmpty ? (
            <EmptyState />
          ) : (
            <div className="space-y-14">
              {todaySchedules.length > 0 && (
                <section>
                  <AnimateOnScroll direction="up">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-2 bg-accent rounded-full animate-pulse" />
                      <h2 className="font-display text-2xl font-bold text-ink">Today</h2>
                      <span className="text-xs font-semibold text-muted bg-card-alt border border-line rounded-pill px-2.5 py-1">
                        {todaySchedules.length} scheduled
                      </span>
                    </div>
                    <AnimatePresence>
                      <div className="space-y-3">
                        {todaySchedules.map(s => (
                          <ScheduleCard key={s.id} schedule={s} onEdit={() => setEditingSchedule(s)} />
                        ))}
                      </div>
                    </AnimatePresence>
                  </AnimateOnScroll>
                </section>
              )}

              {upcomingSchedules.length > 0 && (
                <section>
                  <AnimateOnScroll direction="up" delay={0.05}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-2 bg-line-strong rounded-full" />
                      <h2 className="font-display text-2xl font-bold text-ink">
                        {todaySchedules.length > 0 ? 'Upcoming' : 'Active Schedules'}
                      </h2>
                    </div>
                    <AnimatePresence>
                      <div className="space-y-3">
                        {upcomingSchedules.map(s => (
                          <ScheduleCard key={s.id} schedule={s} onEdit={() => setEditingSchedule(s)} />
                        ))}
                      </div>
                    </AnimatePresence>
                  </AnimateOnScroll>
                </section>
              )}

              {pausedSchedules.length > 0 && (
                <section>
                  <AnimateOnScroll direction="up" delay={0.1}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-2 bg-line rounded-full" />
                      <h2 className="font-display text-2xl font-bold text-muted">Paused</h2>
                    </div>
                    <AnimatePresence>
                      <div className="space-y-3">
                        {pausedSchedules.map(s => (
                          <ScheduleCard key={s.id} schedule={s} onEdit={() => setEditingSchedule(s)} />
                        ))}
                      </div>
                    </AnimatePresence>
                  </AnimateOnScroll>
                </section>
              )}

              <AnimateOnScroll direction="up" delay={0.1}>
                <div className="card-base p-8">
                  <h3 className="font-display text-xl font-bold text-ink mb-6">How it works</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                      { step: '01', title: 'You schedule', body: "Pick a product, time, and days. We remember it so you don't have to." },
                      { step: '02', title: 'We prepare',   body: 'Your order is cold-pressed fresh at the exact time you chose, every day.' },
                      { step: '03', title: 'You enjoy',    body: 'Pick up in-store or receive delivery — no re-ordering, ever.' },
                    ].map(({ step, title, body }) => (
                      <div key={step}>
                        <div className="font-display text-4xl font-bold text-line mb-2">{step}</div>
                        <h4 className="font-semibold text-ink mb-1">{title}</h4>
                        <p className="text-sm text-muted leading-relaxed">{body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          )}
        </div>
      </div>

      {editingSchedule && editProduct && (
        <ScheduleForm
          product={editProduct}
          existingSchedule={editingSchedule}
          isOpen
          onClose={() => setEditingSchedule(null)}
        />
      )}
    </>
  )
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="py-24 text-center max-w-md mx-auto"
    >
      <div className="size-20 bg-accent-muted border border-line rounded-card flex items-center justify-center mx-auto mb-6">
        <Clock className="size-8 text-brand" />
      </div>
      <h2 className="font-display text-3xl font-bold text-ink mb-3">No schedules yet</h2>
      <p className="text-muted text-sm leading-relaxed mb-8">
        Set up a daily recurring order for your favourite juice or smoothie — cold-pressed fresh and ready at the exact time you choose, every single day.
      </p>
      <Link href="/products" className="inline-flex items-center gap-3 btn-primary">
        Browse Products
        <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
      </Link>
    </motion.div>
  )
}
