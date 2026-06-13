'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Check, ChevronRight, CreditCard, Banknote, Smartphone } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { formatPrice } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { cn } from '@/lib/utils'

type Step = 'information' | 'payment' | 'success'
type PaymentMethod = 'card' | 'paypal' | 'apple-pay'

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  country: string
}

const INITIAL_FORM: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: 'United States',
}

export default function CheckoutPage() {
  const { state, getSubtotal, getDiscount, clearCart } = useCart()
  const [step, setStep] = useState<Step>('information')
  const [form, setForm] = useState<FormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [cardNumber, setCardNumber] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')

  const subtotal = getSubtotal()
  const discount = getDiscount()
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = (subtotal - discount) * 0.1
  const total = subtotal - discount + tax + shipping

  const updateField = (field: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const validateInfo = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.firstName) newErrors.firstName = 'Required'
    if (!form.lastName) newErrors.lastName = 'Required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Valid email required'
    if (!form.address) newErrors.address = 'Required'
    if (!form.city) newErrors.city = 'Required'
    if (!form.zip) newErrors.zip = 'Required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateInfo()) setStep('payment')
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    await new Promise((r) => setTimeout(r, 2000))
    const num = `PURA-${Date.now().toString(36).toUpperCase()}`
    setOrderNumber(num)
    clearCart()
    setStep('success')
    setIsProcessing(false)
  }

  const formatCardNumber = (val: string) =>
    val
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(.{4})/g, '$1 ')
      .trim()

  if (step === 'success') {
    return (
      <div className="container-main py-24 text-center max-w-lg mx-auto">
        <div className="size-20 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-8">
          <Check className="size-10 text-white dark:text-black" />
        </div>
        <h1 className="heading-md mb-4">Order Confirmed!</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-2">
          Thank you, {form.firstName}! Your order has been placed.
        </p>
        <p className="font-semibold text-lg mb-2">{orderNumber}</p>
        <p className="text-sm text-zinc-400 mb-8">
          A confirmation email has been sent to <strong>{form.email}</strong>.
          Your order will be pressed fresh and delivered within 24–48 hours.
        </p>
        <div className="p-6 border border-zinc-200 dark:border-zinc-800 mb-8 text-left">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-zinc-500">Order Total</span>
            <span className="font-bold">{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">Delivering to</span>
            <span>{form.address}, {form.city}</span>
          </div>
        </div>
        <Link href="/products" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="container-main py-12">
      <h1 className="heading-md mb-8">Checkout</h1>

      {/* Steps indicator */}
      <nav className="flex items-center gap-2 mb-10 text-sm" aria-label="Checkout steps">
        {(['information', 'payment'] as Step[]).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={cn(
                'size-7 rounded-full flex items-center justify-center text-xs font-bold',
                step === s
                  ? 'bg-black dark:bg-white text-white dark:text-black'
                  : i < (['information', 'payment'] as Step[]).indexOf(step)
                  ? 'bg-black dark:bg-white text-white dark:text-black'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400'
              )}
              aria-current={step === s ? 'step' : undefined}
            >
              {i < (['information', 'payment'] as Step[]).indexOf(step) ? <Check className="size-4" /> : i + 1}
            </div>
            <span
              className={cn(
                'capitalize hidden sm:block',
                step === s ? 'font-semibold' : 'text-zinc-400'
              )}
            >
              {s}
            </span>
            {i < 1 && <ChevronRight className="size-4 text-zinc-400" />}
          </div>
        ))}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3">
          {step === 'information' && (
            <form onSubmit={handleInfoSubmit} noValidate className="space-y-6">
              <section aria-labelledby="contact-heading">
                <h2 id="contact-heading" className="font-semibold text-lg mb-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  Contact Information
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    value={form.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    error={errors.firstName}
                    autoComplete="given-name"
                    required
                  />
                  <Input
                    label="Last Name"
                    value={form.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    error={errors.lastName}
                    autoComplete="family-name"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <Input
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    error={errors.email}
                    autoComplete="email"
                    required
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    autoComplete="tel"
                  />
                </div>
              </section>

              <section aria-labelledby="shipping-heading">
                <h2 id="shipping-heading" className="font-semibold text-lg mb-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <Input
                    label="Street Address"
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    error={errors.address}
                    autoComplete="street-address"
                    required
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <Input
                        label="City"
                        value={form.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        error={errors.city}
                        autoComplete="address-level2"
                        required
                      />
                    </div>
                    <Input
                      label="State"
                      value={form.state}
                      onChange={(e) => updateField('state', e.target.value)}
                      autoComplete="address-level1"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="ZIP / Postal Code"
                      value={form.zip}
                      onChange={(e) => updateField('zip', e.target.value)}
                      error={errors.zip}
                      autoComplete="postal-code"
                      required
                    />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                        Country
                      </label>
                      <select
                        value={form.country}
                        onChange={(e) => updateField('country', e.target.value)}
                        className="input-base"
                        autoComplete="country-name"
                      >
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                      </select>
                    </div>
                  </div>
                </div>
              </section>

              <Button type="submit" size="lg" className="w-full">
                Continue to Payment
                <ChevronRight className="size-4" />
              </Button>
            </form>
          )}

          {step === 'payment' && (
            <form onSubmit={handlePlaceOrder} noValidate className="space-y-6">
              <section aria-labelledby="payment-heading">
                <h2 id="payment-heading" className="font-semibold text-lg mb-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  Payment Method
                </h2>

                {/* Payment method selector */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {(
                    [
                      { id: 'card', label: 'Credit Card', Icon: CreditCard },
                      { id: 'paypal', label: 'PayPal', Icon: Banknote },
                      { id: 'apple-pay', label: 'Apple Pay', Icon: Smartphone },
                    ] as { id: PaymentMethod; label: string; Icon: React.ElementType }[]
                  ).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPaymentMethod(id)}
                      className={cn(
                        'flex flex-col items-center gap-2 p-4 border text-sm font-medium transition-colors',
                        paymentMethod === id
                          ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                          : 'border-zinc-300 dark:border-zinc-700 hover:border-black dark:hover:border-white'
                      )}
                      aria-pressed={paymentMethod === id}
                    >
                      <Icon className="size-5" />
                      {label}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        placeholder="1234 5678 9012 3456"
                        className="input-base"
                        maxLength={19}
                        autoComplete="cc-number"
                        inputMode="numeric"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                          Expiry
                        </label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="input-base"
                          maxLength={7}
                          autoComplete="cc-exp"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                          CVC
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          className="input-base"
                          maxLength={4}
                          autoComplete="cc-csc"
                          inputMode="numeric"
                        />
                      </div>
                    </div>
                    <Input label="Name on Card" autoComplete="cc-name" />
                  </div>
                )}

                {paymentMethod !== 'card' && (
                  <div className="p-8 border border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-400">
                    You will be redirected to {paymentMethod === 'paypal' ? 'PayPal' : 'Apple Pay'} to complete payment.
                  </div>
                )}
              </section>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('information')}
                  className="btn-secondary"
                >
                  Back
                </button>
                <Button type="submit" size="lg" loading={isProcessing} className="flex-1">
                  Place Order — {formatPrice(total)}
                </Button>
              </div>

              <p className="text-xs text-zinc-400 text-center">
                🔒 Your payment information is secure and encrypted.
              </p>
            </form>
          )}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="border border-zinc-200 dark:border-zinc-800 p-6 lg:sticky lg:top-24">
            <h2 className="font-semibold text-base mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {state.items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize.id}`}
                  className="flex gap-3 text-sm"
                >
                  <div className="relative size-14 flex-shrink-0 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                    <span className="absolute -top-1 -right-1 size-5 bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{item.product.name}</div>
                    <div className="text-zinc-400">{item.selectedSize.label} — {item.selectedSize.volume}</div>
                  </div>
                  <span className="font-semibold flex-shrink-0">
                    {formatPrice(item.selectedSize.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-500">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-zinc-500">Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Tax (10%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
