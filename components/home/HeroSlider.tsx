'use client'

import { useState, useEffect, useCallback } from 'react'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import LiquidWave from './LiquidWave'

const slideImages = [
  {
    id: 1,
    dark: true,
    image: '/images/slide1hassan jpg.jpg',
    overlayOpacity: 'bg-black/65',
    ctaHref: '/products',
    ctaSecondaryHref: '/about',
  },
  {
    id: 2,
    dark: false,
    image: '/images/slide2hassanjpg.jpg',
    overlayOpacity: 'bg-white/70',
    ctaHref: '/categories/tropical',
    ctaSecondaryHref: '/products',
  },
  {
    id: 3,
    dark: true,
    image: '/images/slide3hassan.jpg',
    overlayOpacity: 'bg-black/70',
    ctaHref: '/categories/cold-pressed',
    ctaSecondaryHref: '/about',
  },
]

// Full-width slide: new slide enters from off-screen, old exits off-screen simultaneously
const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%' }),
  center: {
    x: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? '-100%' : '100%',
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  }),
}

const textVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function HeroSlider() {
  const t = useTranslations('hero')
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((index: number, dir = 1) => {
    setDirection(dir)
    setCurrent(index)
  }, [])

  const next = useCallback(() => goTo((current + 1) % slideImages.length, 1), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + slideImages.length) % slideImages.length, -1), [current, goTo])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next, paused])

  const slideData = slideImages[current]
  const slideT = t.raw('slides') as Array<{
    eyebrow: string
    headline: string
    subheadline: string
    cta: string
    ctaSecondary: string
  }>
  const slide = slideT[current]

  const textColor = slideData.dark ? 'text-white' : 'text-black'
  const mutedColor = slideData.dark ? 'text-white/60' : 'text-black/60'

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hassan Fresh Juice hero banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Image + text slide together as one unit */}
      <AnimatePresence mode="sync" custom={direction}>
        <motion.div
          key={`slide-${slideData.id}`}
          className="absolute inset-0"
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <Image
            src={slideData.image}
            alt=""
            fill
            className="object-cover"
            priority={slideData.id === 1}
            sizes="100vw"
          />
          <div className={cn('absolute inset-0', slideData.overlayOpacity)} aria-hidden="true" />

          {/* Content rides inside the sliding panel */}
          <div className="absolute inset-0 flex items-center">
            <div className="container-main w-full py-10 sm:py-24 lg:py-36">

              <motion.div
                custom={0}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={cn('flex flex-col mb-4 md:mb-8', textColor)}
              >
                <span className="font-serif text-[1.5rem] sm:text-5xl md:text-6xl font-black tracking-[0.18em] uppercase leading-none">
                  HASSAN
                </span>
                <span className="hidden sm:block text-sm md:text-base tracking-[0.45em] uppercase font-medium -mt-1 ms-0.5">
                  Fresh Juice
                </span>
                <span className={cn('hidden sm:block text-base md:text-lg mt-1 ms-0.5', mutedColor)}>
                  أكيد أحلى
                </span>
              </motion.div>

              <motion.p
                custom={0.1}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={cn('text-xs font-semibold tracking-[0.35em] uppercase mb-3 md:mb-6', mutedColor)}
              >
                — {slide.eyebrow}
              </motion.p>

              <motion.h1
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

              <motion.p
                custom={0.3}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={cn('text-sm md:text-base lg:text-lg max-w-md leading-relaxed mb-6 md:mb-10', mutedColor)}
              >
                {slide.subheadline}
              </motion.p>

              <motion.div
                custom={0.4}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              >
                <Link
                  href={slideData.ctaHref}
                  className={cn(
                    'flex sm:inline-flex items-center justify-center gap-3 px-8 py-4 font-semibold text-sm tracking-widest uppercase transition-all duration-300 group min-h-[52px]',
                    slideData.dark
                      ? 'bg-white text-black hover:bg-zinc-100'
                      : 'bg-black text-white hover:bg-zinc-900'
                  )}
                >
                  {slide.cta}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5 rtl:rotate-180" />
                </Link>
                <Link
                  href={slideData.ctaSecondaryHref}
                  className={cn(
                    'flex sm:inline-flex items-center justify-center gap-3 px-8 py-4 font-semibold text-sm tracking-widest uppercase border transition-all duration-300 min-h-[52px]',
                    slideData.dark
                      ? 'border-white/40 text-white hover:border-white hover:bg-white/10'
                      : 'border-black/40 text-black hover:border-black hover:bg-black/10'
                  )}
                >
                  {slide.ctaSecondary}
                </Link>
              </motion.div>

            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dot navigation — fixed, not part of the slide */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20">
        {slideImages.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i, i > current ? 1 : -1)}
            aria-label={`${t('slide')} ${i + 1}`}
            aria-current={i === current ? 'true' : undefined}
            className={cn(
              'rounded-full transition-all duration-500',
              i === current
                ? cn('w-3 h-3', slideData.dark ? 'bg-white' : 'bg-black')
                : cn('w-2 h-2', slideData.dark ? 'bg-white/40 hover:bg-white/70' : 'bg-black/35 hover:bg-black/60')
            )}
          />
        ))}
      </div>

      {/* Arrows — fixed, not part of the slide */}
      <motion.button
        onClick={prev}
        aria-label={t('prevSlide')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'absolute start-4 md:start-8 top-1/2 -translate-y-1/2 p-3.5 border backdrop-blur-sm transition-all duration-200 z-20',
          slideData.dark
            ? 'border-white/25 text-white hover:border-white hover:bg-white/15'
            : 'border-black/25 text-black hover:border-black hover:bg-black/10'
        )}
      >
        <ChevronLeft className="size-5 rtl:rotate-180" />
      </motion.button>
      <motion.button
        onClick={next}
        aria-label={t('nextSlide')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'absolute end-4 md:end-8 top-1/2 -translate-y-1/2 p-3.5 border backdrop-blur-sm transition-all duration-200 z-20',
          slideData.dark
            ? 'border-white/25 text-white hover:border-white hover:bg-white/15'
            : 'border-black/25 text-black hover:border-black hover:bg-black/10'
        )}
      >
        <ChevronRight className="size-5 rtl:rotate-180" />
      </motion.button>

      <LiquidWave fill="#ffffff" />
    </section>
  )
}
