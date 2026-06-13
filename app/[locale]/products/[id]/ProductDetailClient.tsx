'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Minus, Plus, ShoppingCart, Heart, Share2, CalendarClock } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCart } from '@/lib/cart-context'
import type { Product, Review } from '@/types'
import { formatPrice } from '@/lib/utils'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import ScheduleForm from '@/components/schedule/ScheduleForm'

interface ProductDetailClientProps { product: Product; reviews: Review[] }

type SizeKey = 'small' | 'medium' | 'large' | 'shot' | 'cup' | 'bottle'
const knownSizes = new Set<string>(['small', 'medium', 'large', 'shot', 'cup', 'bottle'])

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSizeId, setSelectedSizeId] = useState(product.sizes[1]?.id ?? product.sizes[0].id)
  const [quantity,    setQuantity]    = useState(1)
  const [wishlist,    setWishlist]    = useState(false)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const { addItem } = useCart()
  const tSizes = useTranslations('sizes')

  const translateSize = (label: string) => {
    const key = label.toLowerCase()
    return knownSizes.has(key) ? tSizes(key as SizeKey) : label
  }

  const selectedSize = product.sizes.find((s) => s.id === selectedSizeId)!

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addItem(product, selectedSize)
  }

  return (
    <>
      {/* Image gallery */}
      <div className="space-y-3">
        <div className="relative aspect-square bg-card-alt overflow-hidden rounded-card">
          <Image
            src={product.images[selectedImage]}
            alt={`${product.name} — image ${selectedImage + 1}`}
            fill
            className="object-cover transition-opacity duration-300"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {product.images.length > 1 && (
          <div className="flex gap-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                aria-label={`View image ${i + 1}`}
                aria-current={i === selectedImage ? 'true' : undefined}
                className={cn(
                  'relative w-20 h-20 overflow-hidden border-2 rounded-img transition-colors',
                  i === selectedImage ? 'border-brand' : 'border-transparent hover:border-line-strong'
                )}
              >
                <Image src={img} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info panel */}
      <div className="lg:sticky lg:top-24 self-start">
        <div className="flex items-baseline gap-3 mb-6">
          <span className="font-display text-4xl font-extrabold text-ink">{formatPrice(selectedSize.price)}</span>
          {product.originalPrice && (
            <span className="text-subtle line-through text-lg">{formatPrice(product.originalPrice)}</span>
          )}
          <span className="text-sm text-muted">{selectedSize.volume}</span>
        </div>

        {/* Size selector */}
        <div className="mb-6">
          <h3 className="label-tag mb-3">Size</h3>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((size) => (
              <button
                key={size.id}
                onClick={() => setSelectedSizeId(size.id)}
                className={cn(
                  'flex flex-col items-center justify-center px-4 py-3 border rounded-[10px] text-sm font-medium transition-all min-w-[80px]',
                  size.id === selectedSizeId
                    ? 'bg-brand border-brand text-white dark:text-ink'
                    : 'border-line text-muted hover:border-brand hover:text-ink'
                )}
                aria-pressed={size.id === selectedSizeId}
              >
                <span className="font-bold">{translateSize(size.label)}</span>
                <span className="text-xs opacity-70">{size.volume}</span>
                <span className="text-xs mt-1">{formatPrice(size.price)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quantity + add to cart */}
        <div className="flex gap-3 mb-5">
          <div className="flex items-center border border-line rounded-[10px] overflow-hidden">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="px-4 py-3 text-muted hover:text-ink hover:bg-card-alt transition-colors disabled:opacity-30"
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" />
            </button>
            <span className="px-4 font-semibold min-w-[3rem] text-center text-ink" aria-live="polite">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-4 py-3 text-muted hover:text-ink hover:bg-card-alt transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </button>
          </div>

          <Button onClick={handleAddToCart} disabled={!product.inStock} className="flex-1">
            <ShoppingCart className="size-4" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>

          <button
            onClick={() => setWishlist((w) => !w)}
            className={cn(
              'p-3 border rounded-[10px] transition-all',
              wishlist
                ? 'border-brand bg-brand text-white dark:text-ink'
                : 'border-line text-muted hover:border-brand hover:text-brand'
            )}
            aria-label={wishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlist}
          >
            <Heart className={cn('size-4', wishlist && 'fill-current')} />
          </button>
        </div>

        {/* Order total preview */}
        <div className="p-4 bg-card-alt rounded-[10px] flex items-center justify-between mb-5">
          <span className="text-sm text-muted">Order Total ({quantity}×)</span>
          <span className="font-bold text-ink">{formatPrice(selectedSize.price * quantity)}</span>
        </div>

        {/* Schedule button */}
        <button
          onClick={() => setScheduleOpen(true)}
          disabled={!product.inStock}
          className="w-full btn-secondary flex items-center justify-center gap-2 py-3.5 mb-5 disabled:opacity-40 disabled:cursor-not-allowed group"
        >
          <CalendarClock className="size-4 group-hover:scale-110 transition-transform duration-200" />
          Schedule Daily
        </button>

        <button className="flex items-center gap-2 text-xs text-muted hover:text-brand transition-colors">
          <Share2 className="size-3.5" />
          Share this product
        </button>
      </div>

      <ScheduleForm
        product={product}
        isOpen={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
      />
    </>
  )
}
