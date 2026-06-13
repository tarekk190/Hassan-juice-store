'use client'

import { Link } from '@/i18n/navigation'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { categories } from '@/data/products'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'

const CATEGORY_GRADIENTS: Record<string, { from: string; to: string }> = {
  'fresh-juices':    { from: '#1A4020', to: '#2D5C2A' },
  'smoothies':       { from: '#162D3D', to: '#1E4A60' },
  'light-breakfast': { from: '#3D2A14', to: '#5C3D1A' },
  'cold-pressed':    { from: '#1A1A38', to: '#282842' },
  'citrus':          { from: '#3D3314', to: '#5C4D1A' },
  'tropical':        { from: '#5C1A24', to: '#7D2230' },
}

export default function CategoryShowcase() {
  const t = useTranslations('categories')

  return (
    <section className="section-padding bg-card-alt relative" aria-labelledby="categories-heading">
      <div className="container-main">
        <AnimateOnScroll direction="up" className="mb-12">
          <p className="label-tag mb-3">— {t('eyebrow')}</p>
          <h2 id="categories-heading" className="heading-lg">
            {t('heading')}<br />
            <span className="text-brand">{t('headingItalic')}</span>
          </h2>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((category, index) => {
            const grad = CATEGORY_GRADIENTS[category.id] ?? { from: '#1E3A1F', to: '#2D5C2A' }
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.07, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <Link
                  href={`/categories/${category.slug}`}
                  className="group relative rounded-card overflow-hidden flex flex-col justify-between min-h-[170px] md:min-h-[240px] p-5 md:p-7 block hover:shadow-card-lg transition-shadow duration-300"
                  style={{ background: `linear-gradient(135deg, ${grad.from} 0%, ${grad.to} 100%)` }}
                  aria-label={t('browse', { name: category.name })}
                >
                  {/* Decorative number */}
                  <span
                    className="font-display text-6xl md:text-8xl font-extrabold text-white/10 absolute top-2 end-3 select-none leading-none"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>

                  {/* Accent dot */}
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mb-auto relative z-10" aria-hidden="true" />

                  <div className="relative z-10 mt-auto">
                    <h3 className="font-display font-bold text-base md:text-xl text-white mb-1.5 md:mb-2">
                      {category.name}
                    </h3>
                    <p className="hidden sm:block text-xs md:text-sm text-white/55 leading-relaxed max-w-[200px] mb-4">
                      {category.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent/80 group-hover:text-accent transition-colors duration-200">
                      {t('explore')}
                      <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}

          {/* Schedule — mobile only */}
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Link
              href="/schedules"
              className="group relative rounded-card overflow-hidden flex flex-col justify-between min-h-[170px] p-5 block hover:shadow-card-lg transition-shadow duration-300"
              style={{ background: 'linear-gradient(135deg, #1A2A3D 0%, #243A54 100%)' }}
              aria-label={t('scheduleCard.name')}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent mb-auto relative z-10" aria-hidden="true" />
              <div className="relative z-10 mt-auto">
                <h3 className="font-display font-bold text-base text-white mb-1.5">{t('scheduleCard.name')}</h3>
                <p className="text-xs text-white/55 leading-relaxed max-w-[200px] mb-4">{t('scheduleCard.description')}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent/80 group-hover:text-accent transition-colors">
                  {t('explore')}<ArrowRight className="size-3 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Build — mobile only */}
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.42, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Link
              href="/build"
              className="group relative rounded-card overflow-hidden flex flex-col justify-between min-h-[170px] p-5 block hover:shadow-card-lg transition-shadow duration-300"
              style={{ background: 'linear-gradient(135deg, #2A1A3D 0%, #3D2454 100%)' }}
              aria-label={t('buildCard.name')}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent mb-auto relative z-10" aria-hidden="true" />
              <div className="relative z-10 mt-auto">
                <h3 className="font-display font-bold text-base text-white mb-1.5">{t('buildCard.name')}</h3>
                <p className="text-xs text-white/55 leading-relaxed max-w-[200px] mb-4">{t('buildCard.description')}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-accent/80 group-hover:text-accent transition-colors">
                  {t('explore')}<ArrowRight className="size-3 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
