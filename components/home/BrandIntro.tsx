'use client'

import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Zap, Shield, Droplets } from 'lucide-react'
import { useTranslations } from 'next-intl'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

const valueIcons = [Leaf, Zap, Shield, Droplets]
const valueKeys  = ['organic', 'coldPressed', 'noAdditives', 'pressedDaily'] as const

export default function BrandIntro() {
  const t = useTranslations('philosophy')

  return (
    <section
      className="section-padding text-white relative overflow-hidden"
      style={{ backgroundColor: '#0D1F0E' }}
      id="brand-intro"
      aria-labelledby="brand-heading"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left — image */}
          <AnimateOnScroll direction="left" className="relative">
            <motion.div
              className="absolute -inset-6 bg-white/4 -z-10 rounded-[30px]"
              animate={{ borderRadius: ['60% 40% 30% 70% / 60% 30% 70% 40%', '30% 60% 70% 40% / 50% 60% 30% 60%', '60% 40% 30% 70% / 60% 30% 70% 40%'] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-card group">
              <Image
                src="/images/hassan-juices.png"
                alt="Hassan Fresh Juice — colourful iced drinks on crushed ice"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-5 start-5 bg-black/70 backdrop-blur-sm border border-white/10 rounded-[10px] px-5 py-4">
                <div className="font-display text-2xl font-extrabold tracking-tight text-white">HASSAN</div>
                <div className="text-[10px] tracking-[0.35em] uppercase text-accent mt-0.5">Fresh Juice</div>
                <div className="text-sm text-white/50 mt-1">أكيد أحلى</div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right — text */}
          <div className="space-y-8">
            <AnimateOnScroll direction="right">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-accent mb-4">
                  — {t('eyebrow')}
                </p>
                <h2 id="brand-heading" className="heading-lg text-white mb-6">
                  {t('heading')}<br />
                  {t('headingLine2')}<br />
                  <span className="text-white/60">{t('headingItalic')}</span>
                </h2>
                <p className="text-white/60 leading-relaxed mb-4">{t('p1')}</p>
                <p className="text-white/60 leading-relaxed mb-8">
                  {t('p2')}
                  <span className="text-white font-medium"> أكيد أحلى.</span>
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-white transition-colors group"
                >
                  {t('cta')}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180" />
                </Link>
              </div>
            </AnimateOnScroll>

            {/* Values */}
            <AnimateOnScroll direction="right" delay={0.15}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {valueKeys.map((key, idx) => {
                  const Icon = valueIcons[idx]
                  return (
                    <motion.div
                      key={key}
                      className="p-5 rounded-card border border-white/10 group cursor-default bg-white/4"
                      whileHover={{ borderColor: 'rgba(124,181,24,0.4)', y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="mb-3 p-2.5 bg-accent/15 inline-flex rounded-lg group-hover:bg-accent/25 transition-colors">
                        <Icon className="size-4 text-accent" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1.5 text-white">{t(`values.${key}.title`)}</h3>
                      <p className="text-xs text-white/50 leading-relaxed">{t(`values.${key}.description`)}</p>
                    </motion.div>
                  )
                })}
              </div>
            </AnimateOnScroll>
          </div>
        </div>

        {/* Stats */}
        <AnimateOnScroll direction="up" delay={0.1}>
          <div className="mt-16 pt-16 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {(['products', 'customers', 'natural', 'farm'] as const).map((key, i) => (
              <motion.div
                key={key}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="font-display text-4xl md:text-5xl font-extrabold mb-2 text-accent">{t(`stats.${key}.value`)}</div>
                <div className="text-[11px] font-medium tracking-wider uppercase text-white/40">{t(`stats.${key}.label`)}</div>
              </motion.div>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
