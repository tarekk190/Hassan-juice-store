'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye } from 'lucide-react'
import { useRouter } from '@/i18n/navigation'
import { useCart } from '@/lib/cart-context'
import type { Product } from '@/types'
import { formatPrice, cn } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'

interface ProductCardProps {
  product: Product
  viewMode?: 'grid' | 'list'
}

export default function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { setItemQuantity } = useCart()
  const router = useRouter()
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [qty, setQty] = useState(0)

  const defaultSize = product.sizes[1] ?? product.sizes[0]
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null
  const totalPrice = formatPrice(qty * defaultSize.price)

  const dec = () => setQty((q) => Math.max(0, q - 1))
  const inc = () => setQty((q) => q + 1)

  // First tap (qty=0): reveal counter at qty=1. Second tap (qty>0): go to checkout.
  const handleOrderNow = () => {
    if (qty === 0) {
      setQty(1)
      return
    }
    setItemQuantity(product, defaultSize, qty)
    router.push('/checkout')
  }

  /* ── LIST MODE ──────────────────────────────────────────────── */
  if (viewMode === 'list') {
    return (
      <article className="flex gap-3 sm:gap-6 p-4 sm:p-6 border-b border-zinc-200 dark:border-zinc-800 group hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-colors">
        <Link
          href={`/products/${product.slug}`}
          className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden bg-zinc-100 dark:bg-zinc-900"
          aria-label={`View ${product.name} details`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            onLoad={() => setIsImageLoaded(true)}
            sizes="96px"
          />
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-0.5">
                {product.category.name}
              </p>
              <Link
                href={`/products/${product.slug}`}
                className="font-semibold text-base sm:text-lg hover:underline underline-offset-2 block truncate"
              >
                {product.name}
              </Link>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-1 sm:line-clamp-2">
                {product.shortDescription}
              </p>
              <StarRating rating={product.rating} showValue className="mt-1.5" />
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-bold text-base sm:text-lg">{formatPrice(defaultSize.price)}</div>
              {product.originalPrice && (
                <div className="text-xs sm:text-sm text-zinc-400 line-through">
                  {formatPrice(product.originalPrice)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* List counter + order */}
        <div className="self-center flex-shrink-0 flex flex-col items-stretch gap-1.5">
          <AnimatePresence>
            {qty > 0 && (
              <motion.div
                key="list-counter"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
                className="overflow-hidden"
              >
                <div className="flex items-center border border-zinc-300 dark:border-zinc-700">
                  <button
                    onClick={dec}
                    className="px-2.5 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors text-base font-bold leading-none"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="px-2 text-sm font-semibold tabular-nums min-w-[1.5rem] text-center">
                    {qty}
                  </span>
                  <button
                    onClick={inc}
                    className="px-2.5 py-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors text-base font-bold leading-none"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={handleOrderNow}
            disabled={!product.inStock}
            className={cn(
              'min-w-[44px] min-h-[44px] flex items-center justify-center border transition-all duration-200 text-xs font-semibold tracking-wide px-3',
              qty > 0
                ? 'bg-black border-black text-white dark:bg-white dark:border-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200'
                : 'border-zinc-300 dark:border-zinc-700 hover:bg-black hover:border-black hover:text-white dark:hover:bg-white dark:hover:text-black'
            )}
            aria-label={qty === 0 ? `Order ${product.name}` : `Confirm order for ${product.name}`}
          >
            {qty === 0 ? 'Order' : 'Go →'}
          </button>
        </div>
      </article>
    )
  }

  /* ── GRID MODE ──────────────────────────────────────────────── */
  return (
    <motion.article
      className="group flex flex-col h-full"
      aria-label={product.name}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-zinc-100 dark:bg-zinc-900 aspect-square">
        <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden="true">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-700 group-hover:scale-108 ${
              isImageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setIsImageLoaded(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>
        {!isImageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && <Badge variant="inverted">New</Badge>}
          {product.bestseller && <Badge>Bestseller</Badge>}
          {discount && <Badge variant="inverted">-{discount}%</Badge>}
        </div>

        {/* Quick-view button */}
        <div className="absolute inset-x-0 bottom-0 p-3 flex justify-end sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-300">
          <Link
            href={`/products/${product.slug}`}
            className="p-2.5 bg-white text-black hover:bg-zinc-100 transition-colors"
            aria-label={`View ${product.name} details`}
          >
            <Eye className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Card content */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-1">
          {product.category.name}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="font-semibold text-base leading-snug mb-1 hover:underline underline-offset-2"
        >
          {product.name}
        </Link>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-3 flex-1">
          {product.shortDescription}
        </p>

        {/* Price + rating */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold">{formatPrice(defaultSize.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-zinc-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <StarRating rating={product.rating} />
        </div>

        {/* Quantity counter — slides in when qty > 0 */}
        <AnimatePresence>
          {qty > 0 && (
            <motion.div
              key="grid-counter"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden mb-2"
            >
              <div className="flex items-center border border-zinc-200 dark:border-zinc-800">
                <button
                  onClick={(e) => { e.stopPropagation(); dec() }}
                  className="flex-1 h-9 flex items-center justify-center text-lg leading-none font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-10 text-center font-semibold text-sm tabular-nums select-none">
                  {qty}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); inc() }}
                  className="flex-1 h-9 flex items-center justify-center text-lg leading-none font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Order Now button */}
        <button
          onClick={handleOrderNow}
          disabled={!product.inStock}
          className="w-full py-2.5 bg-black dark:bg-white text-white dark:text-black text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {qty > 0 ? `Order Now — ${totalPrice}` : '+ Order Now'}
        </button>
      </div>
    </motion.article>
  )
}
