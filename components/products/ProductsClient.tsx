'use client'

import { useState, useMemo, useCallback } from 'react'
import { LayoutGrid, List, SlidersHorizontal, Search, X } from 'lucide-react'
import type { Product, FilterState, ViewMode, ProductRating } from '@/types'
import ProductCard from './ProductCard'
import ProductFilters from './ProductFilters'
import { cn } from '@/lib/utils'

const DEFAULT_FILTERS: FilterState = {
  categories: [],
  priceRange: [0, 15],
  rating: null,
  inStock: false,
  sort: 'popular',
  search: '',
}

const ITEMS_PER_PAGE = 9

interface ProductsClientProps {
  products: Product[]
  initialSearch?: string
  initialCategory?: string
  ratingsMap?: Record<string, ProductRating>
}

export default function ProductsClient({
  products,
  initialSearch   = '',
  initialCategory = '',
  ratingsMap,
}: ProductsClientProps) {
  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    search: initialSearch,
    categories: initialCategory ? [initialCategory] : [],
  })
  const [viewMode,    setViewMode]    = useState<ViewMode>('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [page,        setPage]        = useState(1)

  const updateFilters = useCallback((partial: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }))
    setPage(1)
  }, [])

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS)
    setPage(1)
  }, [])

  const filtered = useMemo(() => {
    let result = [...products]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)) ||
          p.ingredients.some((i) => i.toLowerCase().includes(q))
      )
    }

    if (filters.categories.length > 0)
      result = result.filter((p) => filters.categories.includes(p.category.slug))

    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    )

    if (filters.rating !== null)
      result = result.filter((p) => p.rating >= filters.rating!)

    if (filters.inStock)
      result = result.filter((p) => p.inStock)

    switch (filters.sort) {
      case 'price-asc':   result.sort((a, b) => a.price - b.price);                                       break
      case 'price-desc':  result.sort((a, b) => b.price - a.price);                                       break
      case 'rating':      result.sort((a, b) => b.rating - a.rating);                                     break
      case 'newest':      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));                  break
      default:            result.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0))
    }

    return result
  }, [products, filters])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated  = filtered.slice(0, page * ITEMS_PER_PAGE)
  const hasMore    = page < totalPages

  return (
    <div className="container-main py-8">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-line">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 size-4 text-subtle" />
          <input
            type="search"
            value={filters.search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            placeholder="Search products…"
            className="w-full ps-10 pe-10 py-2.5 bg-card border border-line rounded-[10px] text-sm text-ink placeholder:text-subtle focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 transition-all"
            aria-label="Search products"
          />
          {filters.search && (
            <button
              onClick={() => updateFilters({ search: '' })}
              className="absolute end-3 top-1/2 -translate-y-1/2 text-subtle hover:text-ink"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2.5">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 py-2.5 px-4 border border-line rounded-[10px] text-sm text-muted hover:border-brand hover:text-brand transition-colors"
          >
            <SlidersHorizontal className="size-4" />
            Filters
          </button>

          {/* View mode */}
          <div className="flex items-center border border-line rounded-[10px] overflow-hidden">
            {(['grid', 'list'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={cn(
                  'p-2.5 transition-colors',
                  viewMode === mode
                    ? 'bg-brand text-white dark:text-ink'
                    : 'text-subtle hover:text-ink hover:bg-card-alt'
                )}
                aria-label={`${mode === 'grid' ? 'Grid' : 'List'} view`}
                aria-pressed={viewMode === mode}
              >
                {mode === 'grid' ? <LayoutGrid className="size-4" /> : <List className="size-4" />}
              </button>
            ))}
          </div>

          <span className="text-sm text-muted hidden sm:block">
            {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters — desktop */}
        <div className="hidden lg:block w-56 flex-shrink-0">
          <ProductFilters
            filters={filters}
            onFilterChange={updateFilters}
            onReset={resetFilters}
            totalProducts={filtered.length}
            isOpen={filtersOpen}
            onClose={() => setFiltersOpen(false)}
          />
        </div>

        {/* Mobile filters */}
        <div className="lg:hidden">
          <ProductFilters
            filters={filters}
            onFilterChange={updateFilters}
            onReset={resetFilters}
            totalProducts={filtered.length}
            isOpen={filtersOpen}
            onClose={() => setFiltersOpen(false)}
          />
        </div>

        {/* Products area */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="font-display text-6xl mb-4 text-line">∅</div>
              <h3 className="font-display font-bold text-lg text-ink mb-2">No products found</h3>
              <p className="text-sm text-muted mb-6">Try adjusting your filters or search terms.</p>
              <button onClick={resetFilters} className="btn-secondary">Clear All Filters</button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              {paginated.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  liveRating={ratingsMap ? (ratingsMap[product.id] ?? null) : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="border border-line rounded-card overflow-hidden">
              {paginated.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  viewMode="list"
                  liveRating={ratingsMap ? (ratingsMap[product.id] ?? null) : undefined}
                />
              ))}
            </div>
          )}

          {hasMore && (
            <div className="flex justify-center mt-12">
              <button onClick={() => setPage((p) => p + 1)} className="btn-secondary">
                Load More ({filtered.length - paginated.length} remaining)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
