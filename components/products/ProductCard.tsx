'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye } from 'lucide-react'
import { useRouter } from '@/i18n/navigation'
import { useCart } from '@/lib/cart-context'
import { useAuth } from '@/lib/auth-context'
import type { Product, ProductRating } from '@/types'
import { formatPrice, cn } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'

interface ProductCardProps {
  product: Product
  viewMode?: 'grid' | 'list'
  /** Pass the live DB rating. null = product has no reviews (hide element). undefined = not fetched (hide). */
  liveRating?: ProductRating | null
}

export default function ProductCard({ product, viewMode = 'grid', liveRating }: ProductCardProps) {
  const { setItemQuantity } = useCart()
  const { isLoggedIn }      = useAuth()
  const router              = useRouter()
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [qty, setQty]       = useState(0)

  const defaultSize  = product.sizes[1] ?? product.sizes[0]
  const discount     = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null
  const totalPrice   = formatPrice(qty * defaultSize.price)

  const dec = () => setQty((q) => Math.max(0, q - 1))
  const inc = () => setQty((q) => q + 1)

  const handleOrderNow = () => {
    if (!isLoggedIn) { router.push('/auth/login?redirect=/checkout'); return }
    if (qty === 0)    { setQty(1); return }
    setItemQuantity(product, defaultSize, qty)
    router.push('/checkout')
  }

  /* ── LIST MODE ──────────────────────────────────────────────── */
  if (viewMode === 'list') {
    return (
      <article className="flex gap-3 sm:gap-5 p-4 sm:p-5 border-b border-line group hover:bg-card-alt transition-colors">
        <Link
          href={`/products/${product.slug}`}
          className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden bg-card-alt rounded-img"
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
              <p className="label-tag mb-0.5">{product.category.name}</p>
              <Link
                href={`/products/${product.slug}`}
                className="font-semibold text-base sm:text-lg text-ink hover:text-brand transition-colors block truncate"
              >
                {product.name}
              </Link>
              <p className="text-xs sm:text-sm text-muted mt-1 line-clamp-1 sm:line-clamp-2">
                {product.shortDescription}
              </p>
              {liveRating && liveRating.count > 0 && (
                <div dir="ltr" className="mt-1.5">
                  <StarRating rating={liveRating.avg} showValue />
                </div>
              )}
            </div>
            <div className="text-end flex-shrink-0">
              <div className="font-bold text-base sm:text-lg text-ink">{formatPrice(defaultSize.price)}</div>
              {product.originalPrice && (
                <div className="text-xs sm:text-sm text-subtle line-through">{formatPrice(product.originalPrice)}</div>
              )}
            </div>
          </div>
        </div>

        <div className="self-center flex-shrink-0 flex flex-col items-stretch gap-2">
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
                <div className="flex items-center border border-line rounded-[8px] overflow-hidden">
                  <button onClick={dec} className="px-2.5 py-1.5 hover:bg-card-alt transition-colors text-base font-bold leading-none" aria-label="Decrease quantity">−</button>
                  <span className="px-2 text-sm font-semibold tabular-nums min-w-[1.5rem] text-center">{qty}</span>
                  <button onClick={inc} className="px-2.5 py-1.5 hover:bg-card-alt transition-colors text-base font-bold leading-none" aria-label="Increase quantity">+</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={handleOrderNow}
            disabled={!product.inStock}
            className={cn(
              'min-w-[52px] min-h-[40px] flex items-center justify-center rounded-[8px] transition-all duration-200 text-xs font-semibold px-3',
              qty > 0
                ? 'bg-brand text-white dark:text-ink hover:bg-accent'
                : 'border border-line text-muted hover:bg-brand hover:border-brand hover:text-white dark:hover:text-ink'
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
      className="group flex flex-col h-full bg-card rounded-card shadow-card hover:shadow-card-lg transition-all duration-300"
      aria-label={product.name}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
    >
      {/* Image — inset with rounded-img inside the card */}
      <div className="relative overflow-hidden rounded-img m-2 aspect-[4/5] bg-card-alt flex-shrink-0">
        <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={cn(
              'object-cover transition-transform duration-700 group-hover:scale-105',
              isImageLoaded ? 'opacity-100' : 'opacity-0'
            )}
            onLoad={() => setIsImageLoaded(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>
        {!isImageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-card-alt" aria-hidden="true" />
        )}

        {/* Badges */}
        <div className="absolute top-2.5 start-2.5 flex flex-col gap-1.5">
          {product.isNew     && <Badge variant="accent">New</Badge>}
          {product.bestseller && <Badge variant="default">Bestseller</Badge>}
          {discount          && <Badge variant="brand">-{discount}%</Badge>}
        </div>

        {/* Quick-view — always visible on mobile, hover-revealed on md+ */}
        <div className="absolute inset-x-0 bottom-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-300">
          <Link
            href={`/products/${product.slug}`}
            className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold bg-ink/85 backdrop-blur-sm text-white hover:bg-ink transition-colors"
            aria-label={`View ${product.name} details`}
          >
            <Eye className="size-3.5" />
            View Details
          </Link>
        </div>
      </div>

      {/* Card content */}
      <div className="flex flex-col flex-1 px-4 pb-4 pt-2">
        <p className="label-tag mb-1">{product.category.name}</p>
        <Link
          href={`/products/${product.slug}`}
          className="font-display font-bold text-sm text-ink leading-snug mb-1 hover:text-brand transition-colors"
        >
          {product.name}
        </Link>
        <p className="text-xs text-muted line-clamp-2 mb-3 flex-1">{product.shortDescription}</p>

        {/* Price + rating */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-ink">{formatPrice(defaultSize.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-subtle line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          {liveRating && liveRating.count > 0 && (
              <div dir="ltr">
                <StarRating rating={liveRating.avg} />
              </div>
            )}
        </div>

        {/* Quantity counter */}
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
              <div className="flex items-center border border-line rounded-[8px] overflow-hidden">
                <button
                  onClick={(e) => { e.stopPropagation(); dec() }}
                  className="flex-1 h-9 flex items-center justify-center text-base font-medium hover:bg-card-alt transition-colors"
                  aria-label="Decrease quantity"
                >−</button>
                <span className="w-10 text-center font-semibold text-sm tabular-nums select-none">{qty}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); inc() }}
                  className="flex-1 h-9 flex items-center justify-center text-base font-medium hover:bg-card-alt transition-colors"
                  aria-label="Increase quantity"
                >+</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={handleOrderNow}
          disabled={!product.inStock}
          className="w-full py-2.5 btn-primary text-xs rounded-[8px] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {qty > 0 ? `Order Now — ${totalPrice}` : '+ Order Now'}
        </button>
      </div>
    </motion.article>
  )
}
