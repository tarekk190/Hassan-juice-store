import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { Package, ChevronRight, ShoppingBag } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { formatPrice, cn } from '@/lib/utils'

type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered'

interface Order {
  id: string
  created_at: string
  status: OrderStatus
  total: number
  first_name: string | null
  order_items: { id: string }[]
}

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending:          'bg-amber-100  text-amber-800  dark:bg-amber-900/30  dark:text-amber-400',
  confirmed:        'bg-blue-100   text-blue-800   dark:bg-blue-900/30   dark:text-blue-400',
  preparing:        'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  out_for_delivery: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  delivered:        'bg-accent-muted text-brand',
}

export default async function OrdersPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const supabase   = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect(`/${locale}/auth/login?redirect=/orders`)

  const { data: orders } = await supabase
    .from('orders')
    .select('id, created_at, status, total, first_name, order_items(id)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const t = await getTranslations({ locale, namespace: 'orders' })

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    }).format(new Date(iso))

  return (
    <div className="container-main py-10 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <p className="label-tag mb-2">— {t('title')}</p>
          <h1 className="heading-md text-ink">{t('subtitle')}</h1>
        </div>

        {!orders || orders.length === 0 ? (
          <div className="py-24 text-center">
            <div className="size-20 bg-accent-muted rounded-pill flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="size-8 text-brand" />
            </div>
            <h2 className="heading-sm text-ink mb-2">{t('empty')}</h2>
            <p className="text-muted mb-8 text-sm">{t('emptyDescription')}</p>
            <Link href="/products" className="btn-primary">
              {t('shopNow')}
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {(orders as Order[]).map((order) => {
              const displayNum = `HFJ-${order.id.slice(0, 8).toUpperCase()}`
              const itemCount  = order.order_items?.length ?? 0
              const status     = order.status as OrderStatus

              return (
                <Link
                  key={order.id}
                  href={`/orders/${order.id}`}
                  className="flex items-center gap-4 p-5 bg-card rounded-card shadow-card hover:shadow-card-lg transition-all duration-200 group border border-line hover:border-brand/30"
                >
                  <div className="size-12 rounded-pill bg-accent-muted flex items-center justify-center flex-shrink-0">
                    <Package className="size-5 text-brand" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-sm text-ink truncate">
                      {t('orderNumber', { number: displayNum })}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {t('placedOn', { date: formatDate(order.created_at) })}
                      {' · '}
                      {t('items', { count: itemCount })}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-end hidden sm:block">
                      <p className="font-bold text-sm text-ink">{formatPrice(order.total)}</p>
                      <span
                        className={cn(
                          'inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-pill mt-1',
                          STATUS_COLORS[status] ?? 'bg-card-alt text-muted'
                        )}
                      >
                        {t(`status.${status}`)}
                      </span>
                    </div>
                    <ChevronRight className="size-4 text-subtle group-hover:text-brand transition-colors rtl:rotate-180" />
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
