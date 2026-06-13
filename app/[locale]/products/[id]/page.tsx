import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { getProductBySlug, getRelatedProducts, products } from '@/data/products'
import { fetchProductReviews } from '@/lib/supabase/reviews'
import { createClient } from '@/lib/supabase/server'
import ProductDetailClient from './ProductDetailClient'
import StarRating from '@/components/ui/StarRating'
import Badge from '@/components/ui/Badge'
import ProductCard from '@/components/products/ProductCard'
import ReviewList from '@/components/reviews/ReviewList'
import ReviewForm from '@/components/reviews/ReviewForm'
import type { DbReview } from '@/types'

type Params = Promise<{ locale: string; id: string }>

export async function generateStaticParams() {
  return products.flatMap((p) =>
    ['ar', 'en'].map((locale) => ({ locale, id: p.slug }))
  )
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
  const { id, locale } = await params
  const product = getProductBySlug(id)
  if (!product) notFound()

  const related = getRelatedProducts(product, 4)
  const t = await getTranslations('reviews')

  // Fetch live reviews and current user in parallel
  const [reviews, supabase] = await Promise.all([
    fetchProductReviews(product.id),
    createClient(),
  ])
  const { data: { user } } = await supabase.auth.getUser()

  const avgRating = reviews.length > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : null
  const userReview: DbReview | null = user
    ? (reviews.find((r) => r.user_id === user.id) ?? null)
    : null

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="container-main py-4" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-xs text-muted">
          <li><Link href="/" className="hover:text-brand transition-colors">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/products" className="hover:text-brand transition-colors">Products</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/categories/${product.category.slug}`} className="hover:text-brand transition-colors">{product.category.name}</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-ink font-medium" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      {/* Product section */}
      <div className="container-main py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <ProductDetailClient product={product} reviews={reviews} />

          {/* Product info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge>{product.category.name}</Badge>
              {product.bestseller && <Badge variant="inverted">Bestseller</Badge>}
              {product.isNew && <Badge variant="inverted">New</Badge>}
              {!product.inStock && <Badge variant="outline">Out of Stock</Badge>}
            </div>

            <h1 className="heading-md mb-3">{product.name}</h1>

            {/* Live average rating */}
            {avgRating !== null ? (
              <div className="flex items-center gap-2.5 mb-4">
                <div dir="ltr">
                  <StarRating rating={avgRating} size="md" showValue />
                </div>
                <span className="text-sm text-muted">
                  {t('reviewsCount', { count: reviews.length })}
                </span>
              </div>
            ) : (
              <p className="text-sm text-subtle mb-4">{t('noReviews')}</p>
            )}

            <p className="text-muted leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Ingredients */}
            <div className="mb-8">
              <h2 className="label-tag mb-3">Ingredients</h2>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing) => (
                  <span key={ing} className="px-3 py-1 bg-card-alt border border-line text-xs text-ink rounded-pill">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Nutritional info */}
            <div className="mb-8 card-base p-6">
              <h2 className="label-tag mb-4">Nutrition (per 500ml)</h2>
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
                  <div key={label} className="py-3 border-b border-line last:border-b-0">
                    <div className="font-display font-bold text-lg text-ink">{value}</div>
                    <div className="label-tag mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Reviews ── */}
      <section className="border-t border-line py-16" aria-labelledby="reviews-heading">
        <div className="container-main">
          <div className="flex flex-col sm:flex-row sm:items-end gap-2 sm:gap-6 mb-10">
            <h2 id="reviews-heading" className="heading-md">{t('title')}</h2>
            {avgRating !== null && (
              <div className="flex items-center gap-2 sm:pb-1">
                <div dir="ltr">
                  <StarRating rating={avgRating} size="md" showValue />
                </div>
                <span className="text-sm text-muted">
                  {t('reviewsCount', { count: reviews.length })}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Reviews list */}
            <div className="lg:col-span-2">
              <ReviewList reviews={reviews} locale={locale} />
            </div>

            {/* Submit / edit form */}
            <div className="lg:col-span-1">
              <ReviewForm productId={product.id} existingReview={userReview} />
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="border-t border-line py-16" aria-labelledby="related-heading">
          <div className="container-main">
            <h2 id="related-heading" className="heading-md mb-10">You May Also Like</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
