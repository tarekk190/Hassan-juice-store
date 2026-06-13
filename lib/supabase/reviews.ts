import { createClient } from '@/lib/supabase/server'
import type { DbReview, ProductRating } from '@/types'

export async function fetchProductReviews(productId: string): Promise<DbReview[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: false })
  if (error) { console.error('[reviews] fetchProductReviews:', error.message); return [] }
  return (data ?? []) as DbReview[]
}

export async function fetchProductRatings(
  productIds: string[]
): Promise<Record<string, ProductRating>> {
  if (productIds.length === 0) return {}
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('reviews')
    .select('product_id, rating')
    .in('product_id', productIds)
  if (error) { console.error('[reviews] fetchProductRatings:', error.message); return {} }

  const acc: Record<string, { sum: number; count: number }> = {}
  for (const row of (data ?? []) as { product_id: string; rating: number }[]) {
    if (!acc[row.product_id]) acc[row.product_id] = { sum: 0, count: 0 }
    acc[row.product_id].sum   += row.rating
    acc[row.product_id].count += 1
  }
  return Object.fromEntries(
    Object.entries(acc).map(([id, { sum, count }]) => [id, { avg: sum / count, count }])
  )
}
