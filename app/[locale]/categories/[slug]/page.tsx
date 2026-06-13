import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { categories, getProductsByCategory } from '@/data/products'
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

  return (
    <div>
      <div className="py-12 md:py-16 bg-zinc-950 text-white">
        <div className="container-main">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-zinc-500 mb-3">
            — Collection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-4">{category.name}</h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-xl">{category.description}</p>
          <div className="mt-6 text-sm text-zinc-500">
            {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>
      <ProductsClient products={categoryProducts} initialCategory={slug} />
    </div>
  )
}
