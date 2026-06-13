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

  const activeSchedules  = schedules.filter(s => s.status === 'active')
  const pausedSchedules  = schedules.filter(s => s.status === 'paused')
  const todayDay         = DAY_MAP[new Date().getDay()]
  const todaySchedules   = activeSchedules.filter(s => s.days.includes(todayDay))
  const upcomingSchedules = activeSchedules.filter(s => !s.days.includes(todayDay))

  const editProduct = editingSchedule ? getProductBySlug(editingSchedule.productSlug) : null

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="size-6 border-2 border-black dark:border-white border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const isEmpty = schedules.length === 0

  return (
    <>
      <div className="min-h-screen">
        {/* Page header */}
        <div className="bg-black text-white py-16">
          <div className="container-main">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-500 mb-3">— Account</p>
                <h1 className="font-serif text-4xl md:text-5xl font-bold">My Schedules</h1>
                {!isEmpty && (
                  <p className="text-zinc-400 mt-3 text-sm">
                    {activeSchedules.length} active
                    {pausedSchedules.length > 0 && ` · ${pausedSchedules.length} paused`}
                  </p>
                )}
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-5 py-3 text-sm font-semibold tracking-wider uppercase hover:bg-white hover:text-black transition-all duration-200 group self-start sm:self-auto flex-shrink-0"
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

              {/* Today */}
              {todaySchedules.length > 0 && (
                <section>
                  <AnimateOnScroll direction="up">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-2 bg-black dark:bg-white rounded-full animate-pulse" />
                      <h2 className="font-serif text-2xl font-bold">Today</h2>
                      <span className="text-xs font-semibold tracking-wider uppercase text-zinc-400 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1">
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

              {/* Upcoming / active (not today) */}
              {upcomingSchedules.length > 0 && (
                <section>
                  <AnimateOnScroll direction="up" delay={0.05}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-2 bg-zinc-400 rounded-full" />
                      <h2 className="font-serif text-2xl font-bold">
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

              {/* Paused */}
              {pausedSchedules.length > 0 && (
                <section>
                  <AnimateOnScroll direction="up" delay={0.1}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-2 bg-zinc-300 dark:bg-zinc-600 rounded-full" />
                      <h2 className="font-serif text-2xl font-bold text-zinc-400">Paused</h2>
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

              {/* How it works */}
              <AnimateOnScroll direction="up" delay={0.1}>
                <div className="border border-zinc-200 dark:border-zinc-800 p-8">
                  <h3 className="font-serif text-xl font-bold mb-6">How it works</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                      { step: '01', title: 'You schedule', body: 'Pick a product, time, and days. We remember it so you don\'t have to.' },
                      { step: '02', title: 'We prepare',   body: 'Your order is cold-pressed fresh at the exact time you chose, every day.' },
                      { step: '03', title: 'You enjoy',    body: 'Pick up in-store or receive delivery — no re-ordering, ever.' },
                    ].map(({ step, title, body }) => (
                      <div key={step}>
                        <div className="font-serif text-4xl font-bold text-zinc-200 dark:text-zinc-800 mb-2">{step}</div>
                        <h4 className="font-semibold mb-1">{title}</h4>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            </div>
          )}
        </div>
      </div>

      {/* Edit drawer */}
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
      <div className="size-20 border-2 border-zinc-200 dark:border-zinc-800 flex items-center justify-center mx-auto mb-6">
        <Clock className="size-8 text-zinc-300 dark:text-zinc-600" />
      </div>
      <h2 className="font-serif text-3xl font-bold mb-3">No schedules yet</h2>
      <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-8">
        Set up a daily recurring order for your favourite juice or smoothie — cold-pressed fresh and ready at the exact time you choose, every single day.
      </p>
      <Link
        href="/products"
        className="inline-flex items-center gap-3 bg-black dark:bg-white text-white dark:text-black px-8 py-4 font-semibold text-sm tracking-wider uppercase hover:opacity-90 transition-opacity group"
      >
        Browse Products
        <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  )
}
