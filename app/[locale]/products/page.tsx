import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { products } from '@/data/products'
import { fetchProductRatings } from '@/lib/supabase/reviews'
import ProductsClient from '@/components/products/ProductsClient'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.products' })
  return {
    title: t('title'),
    description: t('description'),
    openGraph: { locale: locale === 'ar' ? 'ar_SA' : 'en_US' },
  }
}

type SearchParams = Promise<{ search?: string; category?: string }>

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const { search, category } = await searchParams
  const ratingsMap = await fetchProductRatings(products.map((p) => p.id))
  return (
    <div>
      <div className="bg-card-alt py-12 border-b border-line">
        <div className="container-main">
          <p className="label-tag mb-3">— Our Range</p>
          <h1 className="heading-lg text-ink">All Products</h1>
        </div>
      </div>
      <ProductsClient
        products={products}
        initialSearch={search ?? ''}
        initialCategory={category ?? ''}
        ratingsMap={ratingsMap}
      />
    </div>
  )
}
