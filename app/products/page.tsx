import type { Metadata } from 'next'
import { products } from '@/data/products'
import ProductsClient from '@/components/products/ProductsClient'

export const metadata: Metadata = {
  title: 'All Products',
  description:
    'Browse our full range of cold-pressed juices, smoothies, wellness tonics, and more. Filter by category, price, and rating to find your perfect blend.',
}

type SearchParams = Promise<{ search?: string; category?: string }>

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const { search, category } = await searchParams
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
