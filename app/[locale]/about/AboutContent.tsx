'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Globe, Heart, Zap } from 'lucide-react'
import { useTranslations } from 'next-intl'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'
import { StaggerContainer, staggerItem } from '@/components/ui/AnimateOnScroll'
import LiquidWave from '@/components/home/LiquidWave'

const team = [
  {
    name: 'Hassan Al-Rashidi',
    role: 'Founder & Head of Nutrition',
    bio: 'Former clinical nutritionist who spent a decade studying how food affects the body before founding Hassan Fresh Juice. Every recipe reflects his belief that nourishment should never be compromised.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&auto=format&fit=crop&q=80',
  },
  {
    name: 'Marcus Chen',
    role: 'Head of Operations & Sourcing',
    bio: "Marcus built relationships with 50+ organic farms to ensure Hassan Fresh Juice always uses the finest, most responsibly grown produce — delivered the same day it's harvested.",
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&auto=format&fit=crop&q=80',
  },
  {
    name: 'Amara Okafor',
    role: 'Head Chef & Recipe Developer',
    bio: "A Michelin-trained chef who left fine dining to revolutionise the juice industry. Every Hassan Fresh Juice recipe starts as Amara's obsession and ends as a masterpiece.",
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&auto=format&fit=crop&q=80',
  },
]

const valueIcons = [Leaf, Globe, Heart, Zap]
const valueKeys = ['nature', 'planet', 'community', 'science'] as const

export default function AboutContent() {
  const t = useTranslations('about')

  const milestones = t.raw('milestones') as Array<{ year: string; event: string }>

  return (
    <div>
      {/* Hero — BLACK */}
      <section className="relative min-h-[70vh] flex items-center bg-black text-white overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1610970881699-d43fe6b862f8?w=1920&h=1080&auto=format&fit=crop&q=80"
          alt=""
          fill
          className="object-cover opacity-25"
          priority
          sizes="100vw"
        />
        <div className="container-main max-w-4xl relative z-10 py-16 md:py-24">
          <AnimateOnScroll direction="up">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-500 mb-4 md:mb-6">
              — {t('hero.eyebrow')}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.9] mb-6 md:mb-8">
              {t('hero.heading1')}<br />
              {t('hero.heading2')}<br />
              <span className="italic">{t('hero.headingItalic')}</span>
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl">
              {t('hero.description')}
            </p>
          </AnimateOnScroll>
        </div>
        <LiquidWave fill="#ffffff" />
      </section>

      {/* Our Philosophy — WHITE */}
      <section className="section-padding bg-white dark:bg-black overflow-hidden" aria-labelledby="philosophy-heading">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center">
            <AnimateOnScroll direction="left">
              <div className="relative aspect-[4/5] overflow-hidden group">
                <Image
                  src="/images/hassan-juices.png"
                  alt="Hassan Fresh Juice — colourful iced drinks on crushed ice"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-6 left-6 rtl:left-auto rtl:right-6 bg-black/80 backdrop-blur-sm border border-white/10 px-5 py-3">
                  <div className="font-serif text-xl font-black tracking-widest uppercase text-white">HASSAN</div>
                  <div className="text-xs tracking-[0.4em] uppercase text-white/60 mt-0.5">Fresh Juice</div>
                  <div className="text-sm text-white/50 mt-1">أكيد أحلى</div>
                </div>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll direction="right" delay={0.1}>
              <div>
                <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-400 mb-4">
                  — {t('philosophy.eyebrow')}
                </p>
                <h2 id="philosophy-heading" className="heading-lg mb-6">
                  {t('philosophy.heading')}<br />
                  <span className="italic">{t('philosophy.headingItalic')}</span>
                </h2>
                <div className="space-y-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  <p>{t('philosophy.p1')}</p>
                  <p>{t('philosophy.p2')}</p>
                  <p>{t('philosophy.p3')}</p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Origin story — WHITE */}
      <section className="section-padding bg-white dark:bg-black" id="mission">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <AnimateOnScroll direction="left">
              <div>
                <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-400 mb-4">
                  — {t('origin.eyebrow')}
                </p>
                <h2 className="heading-lg mb-6">
                  {t('origin.heading1')}<br />
                  {t('origin.heading2')}<br />
                  <span className="italic">{t('origin.headingItalic')}</span>
                </h2>
                <div className="space-y-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  <p>{t('origin.p1')}</p>
                  <p>{t('origin.p2')}</p>
                  <p>{t('origin.p3')}</p>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Timeline */}
            <AnimateOnScroll direction="right" delay={0.1}>
              <div className="space-y-0">
                {milestones.map((m, i) => (
                  <motion.div
                    key={m.year}
                    className="flex gap-6 pb-8 last:pb-0"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: i * 0.08, duration: 0.45 }}
                  >
                    <div className="flex flex-col items-center">
                      <div className="size-10 border-2 border-black dark:border-white flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold">{m.year}</span>
                      </div>
                      {i < milestones.length - 1 && (
                        <div className="w-px flex-1 bg-zinc-200 dark:bg-zinc-800 mt-2" />
                      )}
                    </div>
                    <div className="pt-2">
                      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {m.event}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
        <LiquidWave fill="#000000" />
      </section>

      {/* Values — BLACK */}
      <section className="section-padding bg-black text-white relative overflow-hidden" aria-labelledby="values-heading">
        <div className="container-main">
          <AnimateOnScroll direction="up" className="mb-12 text-center">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-500 mb-3">— {t('values.eyebrow')}</p>
            <h2 id="values-heading" className="font-serif text-4xl md:text-5xl font-bold text-white">{t('values.heading')}</h2>
          </AnimateOnScroll>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10" staggerDelay={0.1}>
            {valueKeys.map((key, idx) => {
              const Icon = valueIcons[idx]
              return (
                <motion.div
                  key={key}
                  variants={staggerItem}
                  className="bg-black p-6 md:p-10"
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="p-4 bg-white/5 inline-flex mb-6">
                    <Icon className="size-6 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-4 text-white">{t(`values.items.${key}.title`)}</h3>
                  <p className="text-zinc-400 leading-relaxed">{t(`values.items.${key}.description`)}</p>
                </motion.div>
              )
            })}
          </StaggerContainer>
        </div>
        <LiquidWave fill="#ffffff" />
      </section>

      {/* Team — WHITE */}
      <section className="section-padding bg-white dark:bg-black" aria-labelledby="team-heading">
        <div className="container-main">
          <AnimateOnScroll direction="up" className="mb-12">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-400 mb-3">— {t('team.eyebrow')}</p>
            <h2 id="team-heading" className="heading-lg">{t('team.heading')}</h2>
          </AnimateOnScroll>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 dark:bg-zinc-800" staggerDelay={0.12}>
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={staggerItem}
                className="bg-white dark:bg-black p-8 group"
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              >
                <div className="relative aspect-square overflow-hidden mb-6 bg-zinc-100 dark:bg-zinc-900">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                <p className="text-sm text-zinc-400 uppercase tracking-wider mt-1 mb-4">{member.role}</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
        <LiquidWave fill="#000000" />
      </section>

      {/* CTA — BLACK */}
      <section className="py-20 bg-black text-white text-center relative overflow-hidden">
        <AnimateOnScroll direction="up">
          <div className="container-main">
            <h2 className="font-serif text-4xl font-bold mb-4 text-white">
              {t('cta.heading')}<br />
              <span className="italic text-white/70">{t('cta.headingItalic')}</span>
            </h2>
            <p className="text-zinc-400 mb-8 max-w-md mx-auto">
              {t('cta.description')}
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
              <Link
                href="/products"
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 font-semibold text-sm tracking-wider uppercase hover:bg-zinc-100 transition-colors group"
              >
                {t('cta.cta')}
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
              </Link>
            </motion.div>
          </div>
        </AnimateOnScroll>
      </section>
    </div>
  )
}
