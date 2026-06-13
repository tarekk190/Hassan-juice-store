'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import LiquidWave from './LiquidWave'

const slides = [
  {
    id: 1,
    eyebrow: 'Cold-Pressed Daily',
    headline: 'Drink the\nPure Truth',
    arabicTagline: 'أكيد أحلى',
    subheadline:
      'No additives. No preservatives. Just whole fruits, pressed to perfection and bottled within hours of harvest.',
    cta: { label: 'Shop Now', href: '/products' },
    ctaSecondary: { label: 'Our Story', href: '/about' },
    dark: true,
    image: 'https://images.unsplash.com/photo-1534353473418-4cfa0c56ea63?w=1920&h=1080&auto=format&fit=crop&q=80',
    overlayOpacity: 'bg-black/65',
  },
  {
    id: 2,
    eyebrow: 'Summer Tropical Edit',
    headline: 'Exotic.\nVibrant.\nUnstoppable.',
    arabicTagline: 'أكيد أحلى',
    subheadline:
      'Alphonso mango, passion fruit, golden pineapple and coconut water. Nature\'s sweetest collection.',
    cta: { label: 'Explore Tropical', href: '/categories/tropical' },
    ctaSecondary: { label: 'View All', href: '/products' },
    dark: false,
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=1920&h=1080&auto=format&fit=crop&q=80',
    overlayOpacity: 'bg-white/70',
  },
  {
    id: 3,
    eyebrow: 'Green & Cold-Pressed',
    headline: 'Reset.\nRecharge.\nRevive.',
    arabicTagline: 'أكيد أحلى',
    subheadline:
      'Raw ginger, lemon, turmeric, and cold-pressed greens — our most powerful blends to reset your body from the inside out.',
    cta: { label: 'Shop Green', href: '/categories/cold-pressed' },
    ctaSecondary: { label: 'Learn More', href: '/about' },
    dark: true,
    image: 'https://images.unsplash.com/photo-1610970881699-d43fe6b862f8?w=1920&h=1080&auto=format&fit=crop&q=80',
    overlayOpacity: 'bg-black/70',
  },
]

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? '8%' : '-8%',
    opacity: 0,
    scale: 1.04,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? '-8%' : '8%',
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

const textVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((index: number, dir = 1) => {
    setDirection(dir)
    setCurrent(index)
  }, [])

  const next = useCallback(() => goTo((current + 1) % slides.length, 1), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length, -1), [current, goTo])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 6500)
    return () => clearInterval(timer)
  }, [next, paused])

  const slide = slides[current]
  const textColor = slide.dark ? 'text-white' : 'text-black'
  const mutedColor = slide.dark ? 'text-white/60' : 'text-black/60'
  const nextSectionColor = '#ffffff' // Featured Products is white

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hassan Fresh Juice hero banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background image with crossfade */}
      <AnimatePresence mode="sync" custom={direction}>
        <motion.div
          key={`bg-${slide.id}`}
          className="absolute inset-0"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <Image
            src={slide.image}
            alt=""
            fill
            className="object-cover animate-ken-burns"
            priority={slide.id === 1}
            sizes="100vw"
          />
          <div className={cn('absolute inset-0', slide.overlayOpacity)} aria-hidden="true" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="container-main relative z-10 py-10 sm:py-24 lg:py-36">
        <AnimatePresence mode="wait" key={slide.id}>
          <div>
            {/* Brand identity */}
            <motion.div
              key={`brand-${slide.id}`}
              custom={0}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="mb-4 md:mb-8"
            >
              <div className={cn('flex flex-col', textColor)}>
                <span className="font-serif text-[1.5rem] sm:text-5xl md:text-6xl font-black tracking-[0.18em] uppercase leading-none">
                  HASSAN
                </span>
                <span className="hidden sm:block text-sm md:text-base tracking-[0.45em] uppercase font-medium -mt-1 ml-0.5">
                  Fresh Juice
                </span>
                <span
                  className={cn('hidden sm:block text-base md:text-lg mt-1 ml-0.5', mutedColor)}
                  dir="rtl"
                  lang="ar"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  أكيد أحلى
                </span>
              </div>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              key={`eyebrow-${slide.id}`}
              custom={0.1}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className={cn('text-xs font-semibold tracking-[0.35em] uppercase mb-3 md:mb-6', mutedColor)}
            >
              — {slide.eyebrow}
            </motion.p>

            {/* Headline */}
            <motion.h1
              key={`headline-${slide.id}`}
              custom={0.2}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className={cn(
                'font-serif text-[2rem] sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.92] mb-4 md:mb-8',
                textColor
              )}
            >
              {slide.headline.split('\n').map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              key={`sub-${slide.id}`}
              custom={0.3}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className={cn('text-sm md:text-base lg:text-lg max-w-md leading-relaxed mb-6 md:mb-10', mutedColor)}
            >
              {slide.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              key={`ctas-${slide.id}`}
              custom={0.4}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <Link
                href={slide.cta.href}
                className={cn(
                  'flex sm:inline-flex items-center justify-center gap-3 px-8 py-4 font-semibold text-sm tracking-widest uppercase transition-all duration-300 group min-h-[52px]',
                  slide.dark
                    ? 'bg-white text-black hover:bg-zinc-100'
                    : 'bg-black text-white hover:bg-zinc-900'
                )}
              >
                {slide.cta.label}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <Link
                href={slide.ctaSecondary.href}
                className={cn(
                  'flex sm:inline-flex items-center justify-center gap-3 px-8 py-4 font-semibold text-sm tracking-widest uppercase border transition-all duration-300 min-h-[52px]',
                  slide.dark
                    ? 'border-white/40 text-white hover:border-white hover:bg-white/10'
                    : 'border-black/40 text-black hover:border-black hover:bg-black/10'
                )}
              >
                {slide.ctaSecondary.label}
              </Link>
            </motion.div>
          </div>
        </AnimatePresence>
      </div>

      {/* Dot navigation */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i, i > current ? 1 : -1)}
            aria-label={`Slide ${i + 1}`}
            aria-current={i === current ? 'true' : undefined}
            className={cn(
              'transition-all duration-500',
              i === current
                ? cn('w-10 h-0.5', slide.dark ? 'bg-white' : 'bg-black')
                : cn('w-2 h-0.5', slide.dark ? 'bg-white/35' : 'bg-black/35 hover:bg-black/60')
            )}
          />
        ))}
      </div>

      {/* Nav arrows */}
      <motion.button
        onClick={prev}
        aria-label="Previous slide"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3.5 border backdrop-blur-sm transition-all duration-200 z-20',
          slide.dark
            ? 'border-white/25 text-white hover:border-white hover:bg-white/15'
            : 'border-black/25 text-black hover:border-black hover:bg-black/10'
        )}
      >
        <ChevronLeft className="size-5" />
      </motion.button>
      <motion.button
        onClick={next}
        aria-label="Next slide"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3.5 border backdrop-blur-sm transition-all duration-200 z-20',
          slide.dark
            ? 'border-white/25 text-white hover:border-white hover:bg-white/15'
            : 'border-black/25 text-black hover:border-black hover:bg-black/10'
        )}
      >
        <ChevronRight className="size-5" />
      </motion.button>

      {/* Decorative slide number */}
      <div
        className={cn(
          'absolute right-8 md:right-16 bottom-16 font-serif text-[8rem] font-black leading-none select-none hidden lg:block z-10 opacity-[0.06]',
          textColor
        )}
        aria-hidden="true"
      >
        0{current + 1}
      </div>

      {/* Liquid wave transition to next white section */}
      <LiquidWave fill={nextSectionColor} />
    </section>
  )
}
