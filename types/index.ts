export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  color: string
}

export interface NutritionalInfo {
  calories: number
  protein: number
  fat: number
  carbs: number
  sugar: number
  fiber: number
  vitaminC?: number
  sodium?: number
  potassium?: number
}

export interface ProductSize {
  id: string
  label: string
  volume: string
  price: number
}

export interface Product {
  id: string
  name: string
  slug: string
  shortDescription: string
  description: string
  price: number
  originalPrice?: number
  category: Category
  images: string[]
  rating: number
  reviewCount: number
  tags: string[]
  ingredients: string[]
  nutritionalInfo: NutritionalInfo
  sizes: ProductSize[]
  inStock: boolean
  featured: boolean
  bestseller: boolean
  isNew?: boolean
}

export interface Review {
  id: string
  productId: string
  userName: string
  rating: number
  comment: string
  date: string
  verified: boolean
  helpful: number
}

/** Review row as stored in Supabase */
export interface DbReview {
  id: string
  product_id: string
  user_id: string
  rating: number
  comment: string | null
  reviewer_name: string
  created_at: string
}

export interface ProductRating {
  avg: number
  count: number
}

export interface CartItem {
  product: Product
  quantity: number
  selectedSize: ProductSize
}

export interface CartState {
  items: CartItem[]
  promoCode: string | null
  discount: number
}

export type CartAction =
  | { type: 'ADD_ITEM'; product: Product; size: ProductSize }
  | { type: 'REMOVE_ITEM'; productId: string; sizeId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; sizeId: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_PROMO'; code: string; discount: number }
  | { type: 'REMOVE_PROMO' }

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest'

export type ViewMode = 'grid' | 'list'

export interface FilterState {
  categories: string[]
  priceRange: [number, number]
  rating: number | null
  inStock: boolean
  sort: SortOption
  search: string
}

export type DayOfWeek = 'Sun' | 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat'
export type ScheduleStatus = 'active' | 'paused' | 'cancelled'
export type DeliveryMethod = 'pickup' | 'delivery'

export interface Schedule {
  id: string
  productId: string
  productSlug: string
  productName: string
  productImage: string
  size: ProductSize
  quantity: number
  time: string         // "HH:MM" 24-hour
  days: DayOfWeek[]
  startDate: string    // "YYYY-MM-DD"
  endDate?: string     // "YYYY-MM-DD", undefined = ongoing
  status: ScheduleStatus
  deliveryMethod: DeliveryMethod
  location?: string
  createdAt: string    // ISO datetime
}
