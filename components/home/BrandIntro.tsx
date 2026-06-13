'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Leaf, Zap, Shield, Droplets } from 'lucide-react'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'
import LiquidWave from './LiquidWave'

const values = [
  {
    icon: Leaf,
    title: 'Organic First',
    description: 'We source organic produce wherever possible, working with farms we trust and visit personally.',
  },
  {
    icon: Zap,
    title: 'Cold-Pressed',
    description: 'Our hydraulic press extracts maximum nutrients without heat, preserving every enzyme and vitamin.',
  },
  {
    icon: Shield,
    title: 'No Additives',
    description: 'Zero added sugar, artificial flavours, preservatives or fillers. Ever. What you see is what you get.',
  },
  {
    icon: Droplets,
    title: 'Pressed Daily',
    description: 'Every bottle is pressed fresh and delivered within 24 hours to ensure peak nutritional value.',
  },
]

export default function BrandIntro() {
  return (
    <section
      className="section-padding bg-black text-white relative overflow-hidden"
      id="brand-intro"
      aria-labelledby="brand-heading"
    >
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left — lifestyle image with animated blob */}
          <AnimateOnScroll direction="left" className="relative">
            {/* Animated liquid blob behind image */}
            <motion.div
              className="absolute -inset-6 bg-white/5 -z-10"
              animate={{ borderRadius: ['60% 40% 30% 70% / 60% 30% 70% 40%', '30% 60% 70% 40% / 50% 60% 30% 60%', '60% 40% 30% 70% / 60% 30% 70% 40%'] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=1000&auto=format&fit=crop&q=80"
                alt="Hassan Fresh Juice — fresh ingredients and lifestyle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay with brand badge */}
              <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-sm border border-white/10 px-6 py-4">
                <div className="font-serif text-2xl font-black tracking-widest uppercase">HASSAN</div>
                <div className="text-xs tracking-[0.4em] uppercase text-white/60 mt-0.5">Fresh Juice</div>
                <div className="text-sm text-white/50 mt-1" dir="rtl" lang="ar">أكيد أحلى</div>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right — text */}
          <div className="space-y-8">
            <AnimateOnScroll direction="right">
              <div>
                <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/40 mb-4">
                  — Our Philosophy
                </p>
                <h2 id="brand-heading" className="heading-lg text-white mb-6">
                  Nourishment<br />
                  without<br />
                  <span className="font-serif italic text-white/70">compromise.</span>
                </h2>
                <p className="text-white/60 leading-relaxed mb-4">
                  Hassan Fresh Juice was born from a simple belief: what you put into your body should
                  be as pure and honest as nature intended. Founded after years of frustration with
                  juice brands that dilute, sweeten, and process the goodness out of their products.
                </p>
                <p className="text-white/60 leading-relaxed mb-8">
                  Every bottle starts with whole fruits and vegetables from trusted farms. Cold-pressed
                  the same day. No compromises. No shortcuts. Just pure, living nutrition —
                  <span className="text-white font-medium"> أكيد أحلى.</span>
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase border-b border-white pb-1 hover:gap-4 transition-all duration-200 group text-white"
                >
                  Read Our Story
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </AnimateOnScroll>

            {/* Values */}
            <AnimateOnScroll direction="right" delay={0.15}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {values.map(({ icon: Icon, title, description }) => (
                  <motion.div
                    key={title}
                    className="p-5 border border-white/10 group cursor-default"
                    whileHover={{ borderColor: 'rgba(255,255,255,0.5)', y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="mb-3 p-2.5 bg-white/5 inline-flex group-hover:bg-white/10 transition-colors">
                      <Icon className="size-4 text-white" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1.5 text-white">{title}</h3>
                    <p className="text-xs text-white/50 leading-relaxed">{description}</p>
                  </motion.div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>

        {/* Stats bar */}
        <AnimateOnScroll direction="up" delay={0.1}>
          <div className="mt-16 pt-16 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '15+', label: 'Unique Products' },
              { value: '50K+', label: 'Happy Customers' },
              { value: '100%', label: 'Natural Ingredients' },
              { value: '24hr', label: 'Farm to Bottle' },
            ].map(({ value, label }, i) => (
              <motion.div
                key={label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="font-serif text-4xl md:text-5xl font-bold mb-2 text-white">{value}</div>
                <div className="text-xs font-medium tracking-wider uppercase text-white/40">{label}</div>
              </motion.div>
            ))}
          </div>
        </AnimateOnScroll>
      </div>

      {/* Wave to next white section */}
      <LiquidWave fill="#ffffff" />
    </section>
  )
}
