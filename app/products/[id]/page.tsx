import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug, getRelatedProducts, products } from '@/data/products'
import { getReviewsByProductId } from '@/data/reviews'
import ProductDetailClient from './ProductDetailClient'
import StarRating from '@/components/ui/StarRating'
import Badge from '@/components/ui/Badge'
import ProductCard from '@/components/products/ProductCard'

type Params = Promise<{ id: string }>

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params
  const product = getProductBySlug(id)
  if (!product) return { title: 'Product Not Found' }
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.images[0], alt: product.name }],
    },
  }
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { id } = await params
  const product = getProductBySlug(id)
  if (!product) notFound()

  const reviews = getReviewsByProductId(product.id)
  const related = getRelatedProducts(product, 4)

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="container-main py-4" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-xs text-zinc-400">
          <li><Link href="/" className="hover:text-black dark:hover:text-white transition-colors">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/products" className="hover:text-black dark:hover:text-white transition-colors">Products</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/categories/${product.category.slug}`} className="hover:text-black dark:hover:text-white transition-colors">{product.category.name}</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-black dark:text-white font-medium" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      {/* Product section */}
      <div className="container-main py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Images (server-rendered gallery shell, client for interaction) */}
          <ProductDetailClient product={product} reviews={reviews} />

          {/* Product info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge>{product.category.name}</Badge>
              {product.bestseller && <Badge variant="inverted">Bestseller</Badge>}
              {product.isNew && <Badge variant="inverted">New</Badge>}
              {!product.inStock && <Badge variant="outline">Out of Stock</Badge>}
            </div>

            <h1 className="heading-md mb-2">{product.name}</h1>
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} size="md" showValue />
              <span className="text-sm text-zinc-400">({product.reviewCount} reviews)</span>
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Ingredients */}
            <div className="mb-8">
              <h2 className="text-xs font-semibold uppercase tracking-widest mb-3 text-zinc-500">
                Ingredients
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="px-3 py-1 bg-zinc-100 dark:bg-zinc-900 text-xs rounded-full"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Nutritional info */}
            <div className="mb-8 border border-zinc-200 dark:border-zinc-800 p-6">
              <h2 className="text-xs font-semibold uppercase tracking-widest mb-4 text-zinc-500">
                Nutrition (per 500ml)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
                {[
                  { label: 'Calories', value: `${product.nutritionalInfo.calories}kcal` },
                  { label: 'Carbs', value: `${product.nutritionalInfo.carbs}g` },
                  { label: 'Sugar', value: `${product.nutritionalInfo.sugar}g` },
                  { label: 'Protein', value: `${product.nutritionalInfo.protein}g` },
                  { label: 'Fat', value: `${product.nutritionalInfo.fat}g` },
                  { label: 'Fibre', value: `${product.nutritionalInfo.fiber}g` },
                  ...(product.nutritionalInfo.vitaminC
                    ? [{ label: 'Vitamin C', value: `${product.nutritionalInfo.vitaminC}mg` }]
                    : []),
                ].map(({ label, value }) => (
                  <div key={label} className="py-3 border-b border-zinc-100 dark:border-zinc-900">
                    <div className="font-bold text-lg">{value}</div>
                    <div className="text-xs text-zinc-400 uppercase tracking-wide mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="border-t border-zinc-200 dark:border-zinc-800 py-16" aria-labelledby="reviews-heading">
          <div className="container-main">
            <div className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-6 mb-10">
              <h2 id="reviews-heading" className="heading-md">Customer Reviews</h2>
              <div className="flex items-center gap-2 sm:pb-1">
                <StarRating rating={product.rating} size="md" showValue />
                <span className="text-sm text-zinc-400">({reviews.length} reviews)</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="border border-zinc-200 dark:border-zinc-800 p-6"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-semibold">{review.userName}</div>
                      {review.verified && (
                        <span className="text-xs text-zinc-400">Verified Purchase</span>
                      )}
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                  <div className="mt-3 text-xs text-zinc-400">
                    {new Date(review.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related products */}
      {related.length > 0 && (
        <section className="border-t border-zinc-200 dark:border-zinc-800 py-16" aria-labelledby="related-heading">
          <div className="container-main">
            <h2 id="related-heading" className="heading-md mb-10">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 dark:bg-zinc-800">
              {related.map((p) => (
                <div key={p.id} className="bg-white dark:bg-black">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
