'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'
export default function CartPage() {
  const { state, removeItem, updateQuantity, applyPromo, removePromo, getSubtotal, getDiscount } = useCart()
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')

  const subtotal = getSubtotal()
  const discount = getDiscount()
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = (subtotal - discount) * 0.1
  const total = subtotal - discount + tax + shipping

  const handleApplyPromo = () => {
    setPromoError('')
    if (!promoInput.trim()) return
    const success = applyPromo(promoInput.trim())
    if (!success) setPromoError('Invalid or expired promo code.')
    else setPromoInput('')
  }

  if (state.items.length === 0) {
    return (
      <div className="container-main py-24 text-center">
        <ShoppingBag className="size-16 mx-auto mb-6 text-zinc-200 dark:text-zinc-800" />
        <h1 className="heading-md mb-4">Your cart is empty</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link href="/products" className="btn-primary">
          Browse Products
          <ArrowRight className="size-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="container-main py-8 md:py-12 pb-36 lg:pb-12">
      <h1 className="heading-lg mb-6 md:mb-10">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-0 border border-zinc-200 dark:border-zinc-800">
          {state.items.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedSize.id}`}
              className="flex gap-3 sm:gap-4 p-4 sm:p-5 border-b border-zinc-200 dark:border-zinc-800 last:border-b-0"
            >
              {/* Image */}
              <Link
                href={`/products/${item.product.slug}`}
                className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden bg-zinc-100 dark:bg-zinc-900"
                aria-label={item.product.name}
              >
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </Link>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="font-semibold hover:underline underline-offset-2 block"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      {item.selectedSize.label} — {item.selectedSize.volume}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id, item.selectedSize.id)}
                    className="p-1 text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex-shrink-0"
                    aria-label={`Remove ${item.product.name}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  {/* Quantity */}
                  <div className="flex items-center border border-zinc-200 dark:border-zinc-800">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedSize.id, item.quantity - 1)}
                      className="px-3 py-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span
                      className="px-2 text-sm font-semibold min-w-[2rem] text-center"
                      aria-live="polite"
                      aria-label={`Quantity: ${item.quantity}`}
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.selectedSize.id, item.quantity + 1)}
                      className="px-3 py-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>

                  {/* Price */}
                  <span className="font-bold">
                    {formatPrice(item.selectedSize.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="space-y-6">
          <div className="border border-zinc-200 dark:border-zinc-800 p-6">
            <h2 className="font-semibold text-lg mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
                  <span className="flex items-center gap-1">
                    <Tag className="size-3.5" />
                    Discount ({state.promoCode})
                  </span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Tax (10%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-3 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Free shipping notice */}
            {shipping > 0 && (
              <p className="text-xs text-zinc-400 mb-4">
                Add {formatPrice(50 - subtotal)} more for free shipping.
              </p>
            )}

            {/* Promo code */}
            {state.promoCode ? (
              <div className="flex items-center justify-between p-3 bg-zinc-100 dark:bg-zinc-900 mb-4 text-sm">
                <span className="flex items-center gap-2">
                  <Tag className="size-3.5" />
                  <strong>{state.promoCode}</strong> applied
                </span>
                <button
                  onClick={removePromo}
                  className="text-zinc-400 hover:text-black dark:hover:text-white text-xs"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => { setPromoInput(e.target.value.toUpperCase()); setPromoError('') }}
                    onKeyDown={(e) => e.key === 'Enter' && handleApplyPromo()}
                    placeholder="Promo code"
                    className="flex-1 input-base py-2"
                    aria-label="Promo code"
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-xs text-red-500 mt-1">{promoError}</p>}
                <p className="text-xs text-zinc-400 mt-1">Try: FRESH10, JUICE20, WELCOME15</p>
              </div>
            )}

            <Link href="/checkout" className="btn-primary w-full">
              Proceed to Checkout
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <Link
            href="/products"
            className="block text-center text-sm text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>

      {/* Mobile sticky checkout bar — sits above BottomNav */}
      <div
        className="fixed lg:hidden z-30 left-0 right-0 bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800 px-4 flex items-center gap-4 shadow-[0_-4px_16px_0_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_16px_0_rgba(0,0,0,0.4)]"
        style={{
          bottom: 'calc(3.5rem + env(safe-area-inset-bottom, 0px))',
          paddingTop: '0.75rem',
          paddingBottom: '0.75rem',
        }}
      >
        <div className="flex flex-col min-w-[80px]">
          <span className="text-[9px] uppercase tracking-widest font-semibold text-zinc-400">Total</span>
          <span className="font-serif text-xl font-bold text-black dark:text-white">{formatPrice(total)}</span>
        </div>
        <Link href="/checkout" className="btn-primary flex-1 justify-center">
          Checkout
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  )
}
