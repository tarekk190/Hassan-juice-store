'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Check, ChevronRight, CreditCard, Banknote, Smartphone } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRouter } from '@/i18n/navigation'
import { useCart } from '@/lib/cart-context'
import { useAuth } from '@/lib/auth-context'
import { createClient } from '@/lib/supabase/client'
import { formatPrice, cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

type Step = 'information' | 'payment' | 'success'
type PaymentMethod = 'card' | 'paypal' | 'apple-pay'
type SizeKey = 'small' | 'medium' | 'large' | 'shot' | 'cup' | 'bottle'
const KNOWN_SIZES = new Set<string>(['small', 'medium', 'large', 'shot', 'cup', 'bottle'])
const translateSize = (label: string, t: (key: SizeKey) => string) => {
  const key = label.toLowerCase()
  return KNOWN_SIZES.has(key) ? t(key as SizeKey) : label
}

interface FormData {
  firstName: string; lastName: string; email: string; phone: string
  address: string; city: string; state: string; zip: string; country: string
}

const INITIAL_FORM: FormData = {
  firstName: '', lastName: '', email: '', phone: '',
  address: '', city: '', state: '', zip: '', country: 'United States',
}

export default function CheckoutPage() {
  const { isLoggedIn, hydrated, user } = useAuth()
  const router = useRouter()
  const { state, getSubtotal, getDiscount, clearCart } = useCart()
  const tSizes = useTranslations('sizes')
  const [step, setStep] = useState<Step>('information')

  useEffect(() => {
    if (hydrated && !isLoggedIn) router.replace('/auth/login?redirect=/checkout')
  }, [isLoggedIn, hydrated, router])

  if (!hydrated) {
    return (
      <div className="container-main py-24 flex justify-center">
        <div className="size-8 border-2 border-brand border-t-transparent rounded-full animate-spin" aria-label="Loading" />
      </div>
    )
  }

  if (!isLoggedIn) return null
  const [form, setForm] = useState<FormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [cardNumber,    setCardNumber]    = useState('')
  const [isProcessing,  setIsProcessing]  = useState(false)
  const [orderNumber,   setOrderNumber]   = useState('')
  const [orderId,       setOrderId]       = useState<string | null>(null)
  const [orderError,    setOrderError]    = useState<string | null>(null)
  const [orderTotal,    setOrderTotal]    = useState(0)

  const subtotal = getSubtotal()
  const discount = getDiscount()
  const shipping  = subtotal > 50 ? 0 : 5.99
  const tax       = (subtotal - discount) * 0.1
  const total     = subtotal - discount + tax + shipping

  const updateField = (field: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const validateInfo = (): boolean => {
    const newErrors: Partial<FormData> = {}
    if (!form.firstName)                                       newErrors.firstName = 'Required'
    if (!form.lastName)                                        newErrors.lastName  = 'Required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email))     newErrors.email     = 'Valid email required'
    if (!form.address)                                         newErrors.address   = 'Required'
    if (!form.city)                                            newErrors.city      = 'Required'
    if (!form.zip)                                             newErrors.zip       = 'Required'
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
    setOrderError(null)

    try {
      const supabase = createClient()
      const { data: order, error: orderErr } = await supabase
        .from('orders')
        .insert({
          user_id: user!.id,
          status: 'pending',
          total,
          first_name: form.firstName,
          last_name: form.lastName,
          address: [form.address, form.city, form.state, form.country].filter(Boolean).join(', '),
        })
        .select('id')
        .single()

      if (orderErr || !order) throw orderErr ?? new Error('Order creation failed')

      const itemRows = state.items.map((item) => ({
        order_id:      order.id,
        product_id:    item.product.id,
        product_name:  item.product.name,
        product_image: item.product.images[0] ?? null,
        size_id:       item.selectedSize.id,
        size_label:    item.selectedSize.label,
        quantity:      item.quantity,
        unit_price:    item.selectedSize.price,
      }))

      const { error: itemsErr } = await supabase.from('order_items').insert(itemRows)
      if (itemsErr) throw itemsErr

      setOrderId(order.id)
      setOrderNumber(`HFJ-${order.id.slice(0, 8).toUpperCase()}`)
      setOrderTotal(total)
      clearCart()
      setStep('success')
    } catch (err) {
      console.error('Order failed:', err)
      setOrderError('Failed to place your order. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const formatCardNumber = (val: string) =>
    val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()

  /* ── SUCCESS ── */
  if (step === 'success') {
    return (
      <div className="container-main py-24 text-center max-w-lg mx-auto">
        <div className="size-20 bg-accent rounded-pill flex items-center justify-center mx-auto mb-8">
          <Check className="size-10 text-ink" />
        </div>
        <p className="label-tag mb-3">Order confirmed</p>
        <h1 className="heading-md text-ink mb-4">Thank you, {form.firstName}!</h1>
        <p className="text-muted mb-2">Your order has been placed successfully.</p>
        <p className="font-display font-bold text-lg text-ink mb-2">{orderNumber}</p>
        <p className="text-sm text-muted mb-8">
          A confirmation email will be sent to <strong className="text-ink">{form.email}</strong>.
          Your order will be pressed fresh and delivered within 24–48 hours.
        </p>
        <div className="card-base p-6 mb-8 text-start">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted">Order Total</span>
            <span className="font-bold text-ink">{formatPrice(orderTotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Delivering to</span>
            <span className="text-ink">{form.address}, {form.city}</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {orderId && (
            <Link href={`/orders/${orderId}`} className="btn-primary">Track Order</Link>
          )}
          <Link href="/products" className="btn-secondary">Continue Shopping</Link>
        </div>
      </div>
    )
  }

  const STEPS = ['information', 'payment'] as Step[]
  const stepIndex = STEPS.indexOf(step)

  return (
    <div className="container-main py-12">
      <p className="label-tag mb-2">— Secure checkout</p>
      <h1 className="heading-md text-ink mb-8">Checkout</h1>

      {/* Step breadcrumb */}
      <nav className="flex items-center gap-2 mb-10 text-sm" aria-label="Checkout steps">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={cn(
                'size-7 rounded-pill flex items-center justify-center text-xs font-bold transition-colors',
                step === s
                  ? 'bg-brand text-white dark:text-ink'
                  : i < stepIndex
                  ? 'bg-accent text-ink'
                  : 'bg-card-alt text-subtle'
              )}
              aria-current={step === s ? 'step' : undefined}
            >
              {i < stepIndex ? <Check className="size-4" /> : i + 1}
            </div>
            <span className={cn('capitalize hidden sm:block text-sm', step === s ? 'font-semibold text-ink' : 'text-muted')}>
              {s}
            </span>
            {i < STEPS.length - 1 && <ChevronRight className="size-4 text-subtle rtl:rotate-180" />}
          </div>
        ))}
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Form */}
        <div className="lg:col-span-3">
          {step === 'information' && (
            <form onSubmit={handleInfoSubmit} noValidate className="space-y-8">
              <section aria-labelledby="contact-heading">
                <h2 id="contact-heading" className="font-display font-bold text-base text-ink mb-4 pb-3 border-b border-line">
                  Contact Information
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="First Name" value={form.firstName} onChange={(e) => updateField('firstName', e.target.value)} error={errors.firstName} autoComplete="given-name" required />
                  <Input label="Last Name"  value={form.lastName}  onChange={(e) => updateField('lastName', e.target.value)}  error={errors.lastName}  autoComplete="family-name" required />
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <Input label="Email" type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} error={errors.email} autoComplete="email" required />
                  <Input label="Phone" type="tel"   value={form.phone} onChange={(e) => updateField('phone', e.target.value)}  autoComplete="tel" />
                </div>
              </section>

              <section aria-labelledby="shipping-heading">
                <h2 id="shipping-heading" className="font-display font-bold text-base text-ink mb-4 pb-3 border-b border-line">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <Input label="Street Address" value={form.address} onChange={(e) => updateField('address', e.target.value)} error={errors.address} autoComplete="street-address" required />
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <Input label="City" value={form.city} onChange={(e) => updateField('city', e.target.value)} error={errors.city} autoComplete="address-level2" required />
                    </div>
                    <Input label="State" value={form.state} onChange={(e) => updateField('state', e.target.value)} autoComplete="address-level1" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="ZIP / Postal Code" value={form.zip} onChange={(e) => updateField('zip', e.target.value)} error={errors.zip} autoComplete="postal-code" required />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted">Country</label>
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
                <ChevronRight className="size-4 rtl:rotate-180" />
              </Button>
            </form>
          )}

          {step === 'payment' && (
            <form onSubmit={handlePlaceOrder} noValidate className="space-y-8">
              <section aria-labelledby="payment-heading">
                <h2 id="payment-heading" className="font-display font-bold text-base text-ink mb-4 pb-3 border-b border-line">
                  Payment Method
                </h2>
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
                        'flex flex-col items-center gap-2 p-4 rounded-card border text-sm font-medium transition-all',
                        paymentMethod === id
                          ? 'border-brand bg-accent-muted text-brand'
                          : 'border-line text-muted hover:border-brand hover:text-ink'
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
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted">Card Number</label>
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
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">Expiry</label>
                        <input type="text" placeholder="MM / YY" className="input-base" maxLength={7} autoComplete="cc-exp" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted">CVC</label>
                        <input type="text" placeholder="123" className="input-base" maxLength={4} autoComplete="cc-csc" inputMode="numeric" />
                      </div>
                    </div>
                    <Input label="Name on Card" autoComplete="cc-name" />
                  </div>
                )}

                {paymentMethod !== 'card' && (
                  <div className="p-8 bg-card-alt rounded-card text-center text-sm text-muted">
                    You will be redirected to {paymentMethod === 'paypal' ? 'PayPal' : 'Apple Pay'} to complete payment.
                  </div>
                )}
              </section>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep('information')} className="btn-secondary">
                  Back
                </button>
                <Button type="submit" size="lg" loading={isProcessing} className="flex-1">
                  Place Order — {formatPrice(total)}
                </Button>
              </div>

              {orderError && (
                <p className="text-sm text-red-600 dark:text-red-400 text-center">{orderError}</p>
              )}

              <p className="text-xs text-subtle text-center">
                🔒 Your payment information is secure and encrypted.
              </p>
            </form>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-2">
          <div className="card-base p-6 lg:sticky lg:top-24">
            <h2 className="font-display font-bold text-base text-ink mb-5">Order Summary</h2>

            <div className="space-y-3 mb-5 max-h-60 overflow-y-auto scrollbar-hide">
              {state.items.map((item) => (
                <div key={`${item.product.id}-${item.selectedSize.id}`} className="flex gap-3 text-sm">
                  <div className="relative size-14 flex-shrink-0 overflow-hidden bg-card-alt rounded-img">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="56px" />
                    <span className="absolute -top-1 -end-1 size-5 bg-accent text-ink text-[10px] font-bold rounded-pill flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-ink truncate">{item.product.name}</div>
                    <div className="text-muted text-xs">{translateSize(item.selectedSize.label, tSizes)} — {item.selectedSize.volume}</div>
                  </div>
                  <span className="font-semibold text-ink flex-shrink-0">{formatPrice(item.selectedSize.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-line pt-4 space-y-2.5 text-sm">
              <div className="flex justify-between"><span className="text-muted">Subtotal</span><span className="text-ink">{formatPrice(subtotal)}</span></div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Discount</span><span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between"><span className="text-muted">Shipping</span><span className="text-ink">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
              <div className="flex justify-between"><span className="text-muted">Tax (10%)</span><span className="text-ink">{formatPrice(tax)}</span></div>
              <div className="flex justify-between font-bold text-base pt-2.5 border-t border-line text-ink">
                <span>Total</span><span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
