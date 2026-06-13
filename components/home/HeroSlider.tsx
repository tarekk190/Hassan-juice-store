'use client'

import { useState, useEffect, useCallback } from 'react'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

const slideImages = [
  { id: 1, dark: true,  image: '/images/slide1hassan jpg.jpg', overlayOpacity: 'bg-black/60', ctaHref: '/products',              ctaSecondaryHref: '/about' },
  { id: 2, dark: false, image: '/images/slide2hassanjpg.jpg',  overlayOpacity: 'bg-white/65', ctaHref: '/categories/tropical',   ctaSecondaryHref: '/products' },
  { id: 3, dark: true,  image: '/images/slide3hassan.jpg',     overlayOpacity: 'bg-black/65', ctaHref: '/categories/cold-pressed', ctaSecondaryHref: '/about' },
]

const slideVariants = {
  enter:  (dir: number) => ({ x: dir > 0 ? '100%' : '-100%' }),
  center: { x: 0,      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
  exit:   (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } }),
}

const textVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] } }),
}

export default function HeroSlider() {
  const t = useTranslations('hero')
  const [current,   setCurrent]   = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused,    setPaused]    = useState(false)

  const goTo = useCallback((index: number, dir = 1) => { setDirection(dir); setCurrent(index) }, [])
  const next = useCallback(() => goTo((current + 1) % slideImages.length,                         1),  [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + slideImages.length) % slideImages.length, -1), [current, goTo])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next, paused])

  const slideData = slideImages[current]
  const slideT    = t.raw('slides') as Array<{ eyebrow: string; headline: string; subheadline: string; cta: string; ctaSecondary: string }>
  const slide     = slideT[current]
  const textColor = slideData.dark ? 'text-white' : 'text-ink'
  const mutedColor = slideData.dark ? 'text-white/65' : 'text-ink/60'

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hassan Fresh Juice hero banner"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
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
          <Image src={slideData.image} alt="" fill className="object-cover" priority={slideData.id === 1} sizes="100vw" />
          <div className={cn('absolute inset-0', slideData.overlayOpacity)} aria-hidden="true" />

          <div className="absolute inset-0 flex items-center">
            <div className="container-main w-full py-10 sm:py-24 lg:py-36">

              <motion.p
                custom={0.05}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={cn('label-tag mb-5 md:mb-8', slideData.dark ? 'text-accent' : 'text-brand')}
              >
                — {slide.eyebrow}
              </motion.p>

              <motion.h1
                custom={0.15}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={cn('heading-xl mb-5 md:mb-8 max-w-3xl', textColor)}
              >
                {slide.headline.split('\n').map((line, i) => <span key={i} className="block">{line}</span>)}
              </motion.h1>

              <motion.p
                custom={0.28}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className={cn('text-sm md:text-base lg:text-lg max-w-md leading-relaxed mb-8 md:mb-10', mutedColor)}
              >
                {slide.subheadline}
              </motion.p>

              <motion.div
                custom={0.38}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col sm:flex-row gap-3"
              >
                <Link
                  href={slideData.ctaHref}
                  className={cn(
                    'flex sm:inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold rounded-[10px] transition-all duration-300 group min-h-[52px]',
                    slideData.dark
                      ? 'bg-accent text-ink hover:bg-accent/90'
                      : 'bg-brand text-white hover:bg-brand/90'
                  )}
                >
                  {slide.cta}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5 rtl:rotate-180" />
                </Link>
                <Link
                  href={slideData.ctaSecondaryHref}
                  className={cn(
                    'flex sm:inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold rounded-[10px] border transition-all duration-300 min-h-[52px]',
                    slideData.dark
                      ? 'border-white/40 text-white hover:border-white hover:bg-white/10'
                      : 'border-ink/30 text-ink hover:border-ink hover:bg-ink/8'
                  )}
                >
                  {slide.ctaSecondary}
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Pill indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slideImages.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i, i > current ? 1 : -1)}
            aria-label={`${t('slide')} ${i + 1}`}
            aria-current={i === current ? 'true' : undefined}
            className={cn(
              'rounded-pill transition-all duration-500',
              i === current
                ? 'w-8 h-2.5 bg-accent'
                : cn('w-2.5 h-2.5', slideData.dark ? 'bg-white/35 hover:bg-white/60' : 'bg-ink/25 hover:bg-ink/50')
            )}
          />
        ))}
      </div>

      {/* Arrow buttons */}
      {(['prev', 'next'] as const).map((dir) => (
        <motion.button
          key={dir}
          onClick={dir === 'prev' ? prev : next}
          aria-label={t(dir === 'prev' ? 'prevSlide' : 'nextSlide')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            'absolute top-1/2 -translate-y-1/2 p-3 rounded-lg border backdrop-blur-sm transition-all duration-200 z-20',
            dir === 'prev' ? 'start-4 md:start-8' : 'end-4 md:end-8',
            slideData.dark
              ? 'border-white/25 text-white hover:border-white hover:bg-white/15'
              : 'border-ink/25 text-ink hover:border-ink hover:bg-ink/10'
          )}
        >
          {dir === 'prev'
            ? <ChevronLeft className="size-5 rtl:rotate-180" />
            : <ChevronRight className="size-5 rtl:rotate-180" />
          }
        </motion.button>
      ))}
    </section>
  )
}
