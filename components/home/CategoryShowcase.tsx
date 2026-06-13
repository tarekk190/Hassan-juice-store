'use client'

import { Link } from '@/i18n/navigation'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { categories } from '@/data/products'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'
import LiquidWave from './LiquidWave'

const mobileCategoryOrder: Record<string, string> = {
  'fresh-juices':    'order-1 md:order-none',
  'smoothies':       'order-2 md:order-none',
  'light-breakfast': 'order-3 md:order-none',
  'cold-pressed':    'order-6 md:order-none',
  'citrus':          'order-7 md:order-none',
  'tropical':        'order-8 md:order-none',
}

export default function CategoryShowcase() {
  const t = useTranslations('categories')

  return (
    <section
      className="section-padding bg-white dark:bg-black relative overflow-hidden"
      aria-labelledby="categories-heading"
    >
      <div className="container-main">
        <AnimateOnScroll direction="up" className="mb-12">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-400 dark:text-zinc-600 mb-3">
            — {t('eyebrow')}
          </p>
          <h2 id="categories-heading" className="heading-lg">
            {t('heading')}<br />
            <span className="font-serif italic">{t('headingItalic')}</span>
          </h2>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-zinc-200 dark:bg-zinc-800">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              className={mobileCategoryOrder[category.id]}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group relative bg-white dark:bg-black p-5 md:p-8 lg:p-10 flex flex-col justify-between min-h-[170px] md:min-h-[240px] hover:bg-black dark:hover:bg-white transition-colors duration-300 overflow-hidden block"
                aria-label={t('browse', { name: category.name })}
              >
                {/* Category number — RTL: top-end */}
                <span
                  className="font-serif text-5xl md:text-7xl font-bold text-zinc-100 dark:text-zinc-900 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors duration-300 absolute top-3 end-3 select-none"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>

                <div className="relative z-10">
                  <h3 className="font-serif text-base md:text-xl lg:text-2xl font-bold mb-1.5 md:mb-2 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
                    {category.name}
                  </h3>
                  <p className="hidden sm:block text-xs md:text-sm text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-300 dark:group-hover:text-zinc-600 transition-colors duration-300 leading-relaxed max-w-[200px]">
                    {category.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-zinc-400 group-hover:text-zinc-300 dark:group-hover:text-zinc-600 transition-all duration-300">
                  {t('explore')}
                  <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Schedule — mobile only, appears 4th */}
          <motion.div
            className="order-4 md:hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Link
              href="/schedules"
              className="group relative bg-white dark:bg-black p-5 flex flex-col justify-between min-h-[170px] hover:bg-black dark:hover:bg-white transition-colors duration-300 overflow-hidden block"
              aria-label={t('scheduleCard.name')}
            >
              <div className="relative z-10">
                <h3 className="font-serif text-base font-bold mb-1.5 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
                  {t('scheduleCard.name')}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-300 dark:group-hover:text-zinc-600 transition-colors duration-300 leading-relaxed max-w-[200px]">
                  {t('scheduleCard.description')}
                </p>
              </div>
              <div className="relative z-10 mt-6 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-zinc-400 group-hover:text-zinc-300 dark:group-hover:text-zinc-600 transition-all duration-300">
                {t('explore')}
                <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
              </div>
            </Link>
          </motion.div>

          {/* Build — mobile only, appears 5th */}
          <motion.div
            className="order-5 md:hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Link
              href="/build"
              className="group relative bg-white dark:bg-black p-5 flex flex-col justify-between min-h-[170px] hover:bg-black dark:hover:bg-white transition-colors duration-300 overflow-hidden block"
              aria-label={t('buildCard.name')}
            >
              <div className="relative z-10">
                <h3 className="font-serif text-base font-bold mb-1.5 group-hover:text-white dark:group-hover:text-black transition-colors duration-300">
                  {t('buildCard.name')}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-300 dark:group-hover:text-zinc-600 transition-colors duration-300 leading-relaxed max-w-[200px]">
                  {t('buildCard.description')}
                </p>
              </div>
              <div className="relative z-10 mt-6 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-zinc-400 group-hover:text-zinc-300 dark:group-hover:text-zinc-600 transition-all duration-300">
                {t('explore')}
                <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
              </div>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Wave to Newsletter (black) */}
      <LiquidWave fill="#000000" />
    </section>
  )
}
