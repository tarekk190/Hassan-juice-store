import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { products } from '@/data/products'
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
  // We get translations via server component — but eyebrow/heading are in a client child
  // Pass them as data props or use server-side rendering
  return (
    <div>
      <div className="bg-zinc-50 dark:bg-zinc-950 py-12 border-b border-zinc-200 dark:border-zinc-800">
        <div className="container-main">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-400 dark:text-zinc-600 mb-3">
            — Our Range
          </p>
          <h1 className="heading-lg">All Products</h1>
        </div>
      </div>
      <ProductsClient
        products={products}
        initialSearch={search ?? ''}
        initialCategory={category ?? ''}
      />
    </div>
  )
}
