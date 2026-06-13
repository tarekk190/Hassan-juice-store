'use client'

import { Link } from '@/i18n/navigation'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { getFeaturedProducts } from '@/data/products'
import ProductCard from '@/components/products/ProductCard'
import { StaggerContainer, staggerItem } from '@/components/ui/AnimateOnScroll'
import AnimateOnScroll from '@/components/ui/AnimateOnScroll'
import LiquidWave from './LiquidWave'

export default function FeaturedProducts() {
  const t = useTranslations('featured')
  const featured = getFeaturedProducts().slice(0, 4)

  return (
    <section
      className="section-padding bg-white dark:bg-black relative overflow-hidden"
      aria-labelledby="featured-heading"
    >
      <div className="container-main">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <AnimateOnScroll direction="left">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-400 dark:text-zinc-600 mb-3">
                — {t('eyebrow')}
              </p>
              <h2 id="featured-heading" className="heading-lg">
                {t('heading')}<br />
                <span className="font-serif italic">{t('headingItalic')}</span>
              </h2>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="right" delay={0.15}>
            <motion.div whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400 }}>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors group"
              >
                {t('viewAll')}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
            </motion.div>
          </AnimateOnScroll>
        </div>

        {/* Staggered product grid */}
        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 dark:bg-zinc-800"
          staggerDelay={0.12}
        >
          {featured.map((product) => (
            <motion.div key={product.id} variants={staggerItem} className="bg-white dark:bg-black">
              <ProductCard product={product} />
            </motion.div>
          ))}
        </StaggerContainer>
      </div>

      {/* Wave to next black section */}
      <LiquidWave fill="#000000" />
    </section>
  )
}
