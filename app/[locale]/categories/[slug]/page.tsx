import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { categories, getProductsByCategory } from '@/data/products'
import { fetchProductRatings } from '@/lib/supabase/reviews'
import ProductsClient from '@/components/products/ProductsClient'

type Params = Promise<{ locale: string; slug: string }>

export async function generateStaticParams() {
  return categories.flatMap((c) =>
    ['ar', 'en'].map((locale) => ({ locale, slug: c.slug }))
  )
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const cat = categories.find((c) => c.slug === slug)
  if (!cat) return { title: 'Category Not Found' }
  return {
    title: cat.name,
    description: cat.description,
  }
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const categoryProducts = getProductsByCategory(slug)
  const ratingsMap = await fetchProductRatings(categoryProducts.map((p) => p.id))

  return (
    <div>
      <div className="py-12 md:py-16 text-white" style={{ backgroundColor: '#0D1F0E' }}>
        <div className="container-main">
          <p className="label-tag text-white/50 mb-3">— Collection</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4">{category.name}</h1>
          <p className="text-white/60 text-base md:text-lg max-w-xl">{category.description}</p>
          <div className="mt-6 text-sm text-white/40">
            {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>
      <ProductsClient products={categoryProducts} initialCategory={slug} ratingsMap={ratingsMap} />
    </div>
  )
}
