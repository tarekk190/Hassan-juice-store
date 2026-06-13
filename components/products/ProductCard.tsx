'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingCart, Eye } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import type { Product } from '@/types'
import { formatPrice } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'

interface ProductCardProps {
  product: Product
  viewMode?: 'grid' | 'list'
}

export default function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { addItem, isInCart } = useCart()
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const defaultSize = product.sizes[1] ?? product.sizes[0]
  const alreadyInCart = isInCart(product.id)
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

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
                <div className="text-xs sm:text-sm text-zinc-400 line-through">{formatPrice(product.originalPrice)}</div>
              )}
            </div>
          </div>
        </div>
        <button
          onClick={() => addItem(product, defaultSize)}
          disabled={!product.inStock}
          className="self-center flex-shrink-0 p-3 min-w-[44px] min-h-[44px] flex items-center justify-center border border-zinc-300 dark:border-zinc-700 hover:bg-black hover:border-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-200"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart className="size-4" />
        </button>
      </article>
    )
  }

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

        {/* Quick action overlay — always visible on mobile, hover-reveal on desktop */}
        <div className="absolute inset-x-0 bottom-0 p-3 flex gap-2 sm:translate-y-full sm:group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent">
          <button
            onClick={() => addItem(product, defaultSize)}
            disabled={!product.inStock}
            className="flex-1 py-2.5 bg-white text-black text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-zinc-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="size-3.5" />
            {alreadyInCart ? 'In Cart' : 'Add to Cart'}
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="p-2.5 bg-white text-black hover:bg-zinc-100 transition-colors"
            aria-label={`View ${product.name} details`}
          >
            <Eye className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Content */}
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
        <div className="flex items-center justify-between mt-auto">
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
      </div>
    </motion.article>
  )
}
