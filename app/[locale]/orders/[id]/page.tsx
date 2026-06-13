import { redirect, notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'
import StatusStepper from '@/components/orders/StatusStepper'

type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered'

const STATUS_ORDER: OrderStatus[] = [
  'pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered',
]

interface OrderItem {
  id: string
  product_name: string
  product_image: string | null
  size_label: string
  quantity: number
  unit_price: number
}

interface Order {
  id: string
  created_at: string
  status: OrderStatus
  total: number
  first_name: string | null
  last_name: string | null
  address: string | null
  order_items: OrderItem[]
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>
}) {
  const { locale, id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect(`/${locale}/auth/login?redirect=/orders/${id}`)

  const { data: order } = await supabase
    .from('orders')
    .select('id, created_at, status, total, first_name, last_name, address, order_items(*)')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!order) notFound()

  const t = await getTranslations({ locale, namespace: 'orders' })

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
    }).format(new Date(iso))

  const typedOrder = order as Order
  const displayNum = `HFJ-${typedOrder.id.slice(0, 8).toUpperCase()}`
  const itemCount  = typedOrder.order_items.length

  const steps = STATUS_ORDER.map((key) => ({
    key,
    label:       t(`status.${key}`),
    description: t(`statusDescriptions.${key}`),
  }))

  const subtotal = typedOrder.order_items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0)
  const shipping  = subtotal > 50 ? 0 : 5.99
  const tax       = subtotal * 0.1

  return (
    <div className="container-main py-10 md:py-16">
      <div className="max-w-4xl mx-auto">
        {/* Back */}
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand transition-colors mb-8 group"
        >
          <ArrowLeft className="size-4 rtl:rotate-180 group-hover:-translate-x-0.5 transition-transform" />
          {t('backToOrders')}
        </Link>

        {/* Header */}
        <div className="mb-8">
          <p className="label-tag mb-1">— {t('orderNumber', { number: displayNum })}</p>
          <h1 className="heading-md text-ink mb-1">
            {t('trackingTitle')}
          </h1>
          <p className="text-sm text-muted">
            {t('placedOn', { date: formatDate(typedOrder.created_at) })}
            {' · '}
            {t('items', { count: itemCount })}
          </p>
        </div>

        {/* Status stepper */}
        <div className="card-base p-6 md:p-8 mb-8">
          <StatusStepper currentStatus={typedOrder.status} steps={steps} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Items + address */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="font-display font-bold text-base text-ink mb-4">{t('orderItems')}</h2>
              <div className="card-base overflow-hidden">
                {typedOrder.order_items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 border-b border-line last:border-b-0"
                  >
                    {item.product_image ? (
                      <div className="relative size-16 flex-shrink-0 overflow-hidden bg-card-alt rounded-img">
                        <Image
                          src={item.product_image}
                          alt={item.product_name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                    ) : (
                      <div className="size-16 flex-shrink-0 bg-card-alt rounded-img" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-ink">{item.product_name}</p>
                      <p className="text-xs text-muted mt-0.5">{item.size_label}</p>
                      <p className="text-xs text-subtle">{t('qty')}: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-sm text-ink flex-shrink-0">
                      {formatPrice(item.unit_price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {typedOrder.address && (
              <div>
                <h2 className="font-display font-bold text-base text-ink mb-4">{t('deliverTo')}</h2>
                <div className="card-base p-4">
                  {typedOrder.first_name && (
                    <p className="text-sm font-medium text-ink mb-1">
                      {typedOrder.first_name} {typedOrder.last_name}
                    </p>
                  )}
                  <p className="text-sm text-muted">{typedOrder.address}</p>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div>
            <h2 className="font-display font-bold text-base text-ink mb-4">{t('orderSummary')}</h2>
            <div className="card-base p-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted">{t('subtotal')}</span>
                <span className="text-ink">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">{t('shipping')}</span>
                <span className="text-ink">{shipping === 0 ? t('free') : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">{t('tax')}</span>
                <span className="text-ink">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between font-bold pt-3 border-t border-line text-ink">
                <span>{t('total')}</span>
                <span>{formatPrice(typedOrder.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
