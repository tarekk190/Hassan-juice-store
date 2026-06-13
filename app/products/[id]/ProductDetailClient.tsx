'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Minus, Plus, ShoppingCart, Heart, Share2, CalendarClock } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import type { Product, Review } from '@/types'
import { formatPrice } from '@/lib/utils'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import ScheduleForm from '@/components/schedule/ScheduleForm'

interface ProductDetailClientProps {
  product: Product
  reviews: Review[]
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSizeId, setSelectedSizeId] = useState(product.sizes[1]?.id ?? product.sizes[0].id)
  const [quantity, setQuantity] = useState(1)
  const [wishlist, setWishlist] = useState(false)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const { addItem } = useCart()

  const selectedSize = product.sizes.find((s) => s.id === selectedSizeId)!

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedSize)
    }
  }

  return (
    <>
      {/* Image gallery */}
      <div className="space-y-3">
        {/* Main image */}
        <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
          <Image
            src={product.images[selectedImage]}
            alt={`${product.name} — image ${selectedImage + 1}`}
            fill
            className="object-cover transition-opacity duration-300"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Thumbnails */}
        {product.images.length > 1 && (
          <div className="flex gap-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                aria-label={`View image ${i + 1}`}
                aria-current={i === selectedImage ? 'true' : undefined}
                className={cn(
                  'relative w-20 h-20 overflow-hidden border-2 transition-colors',
                  i === selectedImage
                    ? 'border-black dark:border-white'
                    : 'border-transparent hover:border-zinc-400'
                )}
              >
                <Image src={img} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Add to cart panel (sticky on scroll) */}
      <div className="lg:sticky lg:top-24 self-start">
        {/* Price */}
        <div className="flex items-baseline gap-3 mb-6">
          <span className="font-serif text-4xl font-bold">{formatPrice(selectedSize.price)}</span>
          {product.originalPrice && (
            <span className="text-zinc-400 line-through text-lg">{formatPrice(product.originalPrice)}</span>
          )}
          <span className="text-sm text-zinc-400">{selectedSize.volume}</span>
        </div>

        {/* Size selector */}
        <div className="mb-6">
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-3 text-zinc-500">
            Size
          </h3>
          <div className="flex gap-2">
            {product.sizes.map((size) => (
              <button
                key={size.id}
                onClick={() => setSelectedSizeId(size.id)}
                className={cn(
                  'flex flex-col items-center justify-center px-4 py-3 border text-sm font-medium transition-colors min-w-[80px]',
                  size.id === selectedSizeId
                    ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white'
                    : 'border-zinc-300 dark:border-zinc-700 hover:border-black dark:hover:border-white'
                )}
                aria-pressed={size.id === selectedSizeId}
              >
                <span className="font-bold">{size.label}</span>
                <span className="text-xs opacity-70">{size.volume}</span>
                <span className="text-xs mt-1">{formatPrice(size.price)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quantity + Add to cart */}
        <div className="flex gap-3 mb-6">
          <div className="flex items-center border border-zinc-300 dark:border-zinc-700">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="px-4 py-3 text-zinc-500 hover:text-black dark:hover:text-white transition-colors disabled:opacity-30"
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" />
            </button>
            <span className="px-4 font-semibold min-w-[3rem] text-center" aria-live="polite">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="px-4 py-3 text-zinc-500 hover:text-black dark:hover:text-white transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </button>
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1"
          >
            <ShoppingCart className="size-4" />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Button>

          <button
            onClick={() => setWishlist((w) => !w)}
            className={cn(
              'p-3 border transition-colors',
              wishlist
                ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                : 'border-zinc-300 dark:border-zinc-700 hover:border-black dark:hover:border-white'
            )}
            aria-label={wishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wishlist}
          >
            <Heart className={cn('size-4', wishlist && 'fill-current')} />
          </button>
        </div>

        {/* Order total */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-between mb-4">
          <span className="text-sm text-zinc-500">Order Total ({quantity}x)</span>
          <span className="font-bold">{formatPrice(selectedSize.price * quantity)}</span>
        </div>

        {/* Schedule Daily */}
        <button
          onClick={() => setScheduleOpen(true)}
          disabled={!product.inStock}
          className="w-full flex items-center justify-center gap-2 py-3.5 mb-6 border border-zinc-300 dark:border-zinc-700 text-sm font-semibold tracking-wider uppercase hover:border-black dark:hover:border-white hover:bg-zinc-50 dark:hover:bg-zinc-950 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed group"
        >
          <CalendarClock className="size-4 group-hover:scale-110 transition-transform duration-200" />
          Schedule Daily
        </button>

        {/* Share */}
        <button className="flex items-center gap-2 text-xs text-zinc-400 hover:text-black dark:hover:text-white transition-colors">
          <Share2 className="size-3.5" />
          Share this product
        </button>
      </div>

      {/* Schedule drawer */}
      <ScheduleForm
        product={product}
        isOpen={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
      />
    </>
  )
}
