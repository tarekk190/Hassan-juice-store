'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Clock, Calendar, MapPin, Check } from 'lucide-react'
import { useSchedule } from '@/lib/schedule-context'
import { cn, formatPrice } from '@/lib/utils'
import type { Product, Schedule, DayOfWeek, DeliveryMethod } from '@/types'
import toast from 'react-hot-toast'

const ORDERED_DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const PRESETS: { label: string; days: DayOfWeek[] }[] = [
  { label: 'Every day',  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
  { label: 'Weekdays',   days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
  { label: 'Weekends',   days: ['Sat', 'Sun'] },
]

function todayISO() {
  return new Date().toISOString().split('T')[0]
}

function fmtTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}

interface Props {
  product: Product
  existingSchedule?: Schedule
  isOpen: boolean
  onClose: () => void
  onSuccess?: (s: Schedule) => void
}

export default function ScheduleForm({ product, existingSchedule, isOpen, onClose, onSuccess }: Props) {
  const { addSchedule, updateSchedule } = useSchedule()
  const isEditing = !!existingSchedule

  const defaultSizeId = existingSchedule?.size.id ?? product.sizes[1]?.id ?? product.sizes[0].id

  const [sizeId,         setSizeId]         = useState(defaultSizeId)
  const [quantity,       setQuantity]       = useState(existingSchedule?.quantity ?? 1)
  const [time,           setTime]           = useState(existingSchedule?.time ?? '07:30')
  const [days,           setDays]           = useState<DayOfWeek[]>(existingSchedule?.days ?? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'])
  const [startDate,      setStartDate]      = useState(existingSchedule?.startDate ?? todayISO())
  const [endDate,        setEndDate]        = useState(existingSchedule?.endDate ?? '')
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>(existingSchedule?.deliveryMethod ?? 'pickup')
  const [location,       setLocation]       = useState(existingSchedule?.location ?? '')
  const [submitStatus,   setSubmitStatus]   = useState<'idle' | 'submitting' | 'success'>('idle')

  useEffect(() => {
    if (!existingSchedule) {
      setSizeId(product.sizes[1]?.id ?? product.sizes[0].id)
      setQuantity(1)
      setTime('07:30')
      setDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'])
      setStartDate(todayISO())
      setEndDate('')
      setDeliveryMethod('pickup')
      setLocation('')
    }
  }, [product.id, product.sizes, existingSchedule])

  const selectedSize = product.sizes.find(s => s.id === sizeId) ?? product.sizes[0]

  const toggleDay = (d: DayOfWeek) =>
    setDays(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (days.length === 0 || submitStatus !== 'idle') return

    setSubmitStatus('submitting')
    await new Promise(r => setTimeout(r, 700))

    const payload = {
      productId:      product.id,
      productSlug:    product.slug,
      productName:    product.name,
      productImage:   product.images[0],
      size:           selectedSize,
      quantity,
      time,
      days,
      startDate,
      endDate:        endDate || undefined,
      status:         'active' as const,
      deliveryMethod,
      location:       location || undefined,
    }

    let result: Schedule
    if (isEditing && existingSchedule) {
      updateSchedule(existingSchedule.id, payload)
      result = { ...existingSchedule, ...payload }
    } else {
      result = addSchedule(payload)
    }

    setSubmitStatus('success')
    onSuccess?.(result)

    setTimeout(() => {
      setSubmitStatus('idle')
      onClose()
      toast.success(isEditing ? 'Schedule updated!' : `${product.name} scheduled daily at ${fmtTime(time)}`, {
        style: { background: '#1E3A1F', color: '#fff', borderRadius: '10px' },
      })
    }, 1600)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={submitStatus === 'idle' ? onClose : undefined}
            aria-hidden="true"
          />

          {/* Slide-in panel */}
          <motion.form
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-card z-50 flex flex-col shadow-card-lg overflow-hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onSubmit={handleSubmit}
            role="dialog"
            aria-label={isEditing ? 'Edit schedule' : 'Schedule this product'}
            aria-modal="true"
          >
            {/* Success overlay */}
            <AnimatePresence>
              {submitStatus === 'success' && (
                <motion.div
                  key="success"
                  className="absolute inset-0 flex flex-col items-center justify-center z-10 px-8"
                  style={{ backgroundColor: '#0D1F0E' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    className="size-20 bg-accent rounded-pill flex items-center justify-center mb-6"
                    initial={{ scale: 0, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', delay: 0.1, stiffness: 260, damping: 20 }}
                  >
                    <Check className="size-9 text-ink" />
                  </motion.div>
                  <motion.p
                    className="text-white font-display text-2xl font-bold mb-2 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    {isEditing ? 'Schedule Updated' : 'Schedule Created'}
                  </motion.p>
                  <motion.p
                    className="text-white/60 text-sm text-center leading-relaxed"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    {product.name} will be ready at {fmtTime(time)} on your selected days.
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex items-center gap-3 px-6 py-5 border-b border-line flex-shrink-0">
              <div className="relative size-11 overflow-hidden bg-card-alt rounded-img flex-shrink-0">
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="44px" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-sm text-ink truncate">{product.name}</h2>
                <p className="text-xs text-muted mt-0.5">
                  {isEditing ? 'Edit recurring schedule' : 'Set up daily schedule'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-muted hover:text-ink transition-colors flex-shrink-0"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-6 py-6 space-y-8">

                {/* Size */}
                <section>
                  <h3 className="field-label">Size</h3>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map(size => (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSizeId(size.id)}
                        className={cn(
                          'flex flex-col items-center px-4 py-3 border text-xs font-medium transition-colors min-w-[76px] rounded-[10px]',
                          size.id === sizeId
                            ? 'bg-brand text-white dark:text-ink border-brand'
                            : 'border-line hover:border-brand text-ink'
                        )}
                        aria-pressed={size.id === sizeId}
                      >
                        <span className="font-bold text-sm">{size.label}</span>
                        <span className="opacity-60 mt-0.5">{size.volume}</span>
                        <span className="mt-1">{formatPrice(size.price)}</span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Quantity */}
                <section>
                  <h3 className="field-label">Quantity per day</h3>
                  <div className="flex items-center w-fit border border-line rounded-[10px] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="px-5 py-3 text-lg text-muted hover:text-ink hover:bg-card-alt disabled:opacity-30 transition-colors select-none"
                      aria-label="Decrease"
                    >−</button>
                    <span className="px-6 py-3 font-semibold min-w-[3rem] text-center text-ink border-x border-line">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(q => Math.min(10, q + 1))}
                      disabled={quantity >= 10}
                      className="px-5 py-3 text-lg text-muted hover:text-ink hover:bg-card-alt disabled:opacity-30 transition-colors select-none"
                      aria-label="Increase"
                    >+</button>
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    {formatPrice(selectedSize.price * quantity)} / day · {formatPrice(selectedSize.price * quantity * 30)} / month est.
                  </p>
                </section>

                {/* Time */}
                <section>
                  <h3 className="field-label flex items-center gap-1.5">
                    <Clock className="size-3.5" /> Daily time
                  </h3>
                  <input
                    type="time"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                    required
                    className="input-base cursor-pointer w-auto"
                  />
                  <p className="mt-2 text-xs text-muted">Ready / delivered at this time each scheduled day</p>
                </section>

                {/* Days */}
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="field-label mb-0">Days</h3>
                    <div className="flex gap-3">
                      {PRESETS.map(p => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => setDays(p.days)}
                          className="text-[10px] text-muted hover:text-brand underline underline-offset-2 transition-colors"
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    {ORDERED_DAYS.map(day => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className={cn(
                          'flex-1 py-2.5 text-[11px] font-semibold border rounded-[8px] transition-colors',
                          days.includes(day)
                            ? 'bg-brand text-white dark:text-ink border-brand'
                            : 'border-line text-ink hover:border-brand'
                        )}
                        aria-pressed={days.includes(day)}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                  {days.length === 0 && (
                    <p className="mt-2 text-xs text-red-500">Select at least one day to continue</p>
                  )}
                </section>

                {/* Date range */}
                <section>
                  <h3 className="field-label flex items-center gap-1.5">
                    <Calendar className="size-3.5" /> Date range
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-muted block mb-1.5">Start date</label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={e => setStartDate(e.target.value)}
                        required
                        className="w-full input-base cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-muted block mb-1.5">
                        End date <span className="text-subtle">(optional)</span>
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        min={startDate}
                        onChange={e => setEndDate(e.target.value)}
                        className="w-full input-base cursor-pointer"
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    {endDate ? `Runs until ${new Date(endDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}` : 'Ongoing until you cancel'}
                  </p>
                </section>

                {/* Delivery method */}
                <section>
                  <h3 className="field-label flex items-center gap-1.5">
                    <MapPin className="size-3.5" /> Pickup or delivery
                  </h3>
                  <div className="flex gap-2 mb-3">
                    {(['pickup', 'delivery'] as DeliveryMethod[]).map(m => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setDeliveryMethod(m)}
                        className={cn(
                          'flex-1 py-3 text-sm font-semibold border capitalize rounded-[10px] transition-colors',
                          deliveryMethod === m
                            ? 'bg-brand text-white dark:text-ink border-brand'
                            : 'border-line text-ink hover:border-brand'
                        )}
                        aria-pressed={deliveryMethod === m}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    placeholder={deliveryMethod === 'pickup' ? 'Store location (optional)' : 'Delivery address'}
                    className="input-base w-full"
                  />
                </section>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-5 border-t border-line flex-shrink-0 bg-card">
              <motion.button
                type="submit"
                disabled={days.length === 0 || submitStatus !== 'idle'}
                whileHover={days.length > 0 ? { scale: 1.01 } : {}}
                whileTap={days.length > 0 ? { scale: 0.98 } : {}}
                className="w-full btn-primary py-4 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus === 'submitting'
                  ? <span className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  : <><Clock className="size-4" />{isEditing ? 'Update Schedule' : 'Confirm Schedule'}</>
                }
              </motion.button>
              <p className="text-center text-xs text-muted mt-3">
                Cancel or pause anytime from My Schedules
              </p>
            </div>
          </motion.form>
        </>
      )}
    </AnimatePresence>
  )
}
