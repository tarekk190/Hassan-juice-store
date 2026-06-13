'use client'

import { X, SlidersHorizontal } from 'lucide-react'
import { categories } from '@/data/products'
import type { FilterState, SortOption } from '@/types'
import { cn } from '@/lib/utils'

interface ProductFiltersProps {
  filters: FilterState
  onFilterChange: (filters: Partial<FilterState>) => void
  onReset: () => void
  totalProducts: number
  isOpen?: boolean
  onClose?: () => void
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
]

const ratingOptions = [4, 3, 2, 1]

export default function ProductFilters({
  filters,
  onFilterChange,
  onReset,
  totalProducts,
  isOpen,
  onClose,
}: ProductFiltersProps) {
  const activeFilterCount =
    filters.categories.length +
    (filters.rating !== null ? 1 : 0) +
    (filters.inStock ? 1 : 0) +
    (filters.sort !== 'popular' ? 1 : 0)

  const toggleCategory = (slug: string) => {
    const next = filters.categories.includes(slug)
      ? filters.categories.filter((c) => c !== slug)
      : [...filters.categories, slug]
    onFilterChange({ categories: next })
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'lg:sticky lg:top-24 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto',
          'fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-black p-6 overflow-y-auto',
          'lg:relative lg:inset-auto lg:z-auto lg:w-auto lg:p-0 lg:bg-transparent dark:lg:bg-transparent',
          'transform transition-transform duration-300 lg:transform-none',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          'border-r border-zinc-200 dark:border-zinc-800 lg:border-0'
        )}
        aria-label="Product filters"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4" />
            <span className="font-semibold text-sm uppercase tracking-wider">Filters</span>
            {activeFilterCount > 0 && (
              <span className="size-5 bg-black dark:bg-white text-white dark:text-black text-xs font-bold rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {activeFilterCount > 0 && (
              <button
                onClick={onReset}
                className="text-xs text-zinc-400 hover:text-black dark:hover:text-white uppercase tracking-wider transition-colors"
              >
                Reset
              </button>
            )}
            <button onClick={onClose} className="lg:hidden p-1" aria-label="Close filters">
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Results count */}
        <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-8">
          {totalProducts} product{totalProducts !== 1 ? 's' : ''} found
        </p>

        {/* Sort */}
        <div className="mb-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-4 text-zinc-500">Sort By</h3>
          <div className="space-y-2">
            {sortOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onFilterChange({ sort: opt.value })}
                className={cn(
                  'w-full text-left text-sm py-1.5 transition-colors',
                  filters.sort === opt.value
                    ? 'text-black dark:text-white font-semibold'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                )}
                aria-pressed={filters.sort === opt.value}
              >
                {filters.sort === opt.value && <span className="mr-2">→</span>}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-4 text-zinc-500">
            Category
          </h3>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label
                key={cat.id}
                className="flex items-center gap-3 cursor-pointer group"
                aria-label={`Filter by ${cat.name}`}
              >
                <div
                  className={cn(
                    'size-4 border transition-colors flex-shrink-0',
                    filters.categories.includes(cat.slug)
                      ? 'bg-black dark:bg-white border-black dark:border-white'
                      : 'border-zinc-300 dark:border-zinc-700 group-hover:border-black dark:group-hover:border-white'
                  )}
                >
                  {filters.categories.includes(cat.slug) && (
                    <svg viewBox="0 0 16 16" className="w-full h-full text-white dark:text-black" fill="currentColor">
                      <path d="M13.7 4.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 0 1 1.4-1.4L6 10.58l6.3-6.3a1 1 0 0 1 1.4 0z" />
                    </svg>
                  )}
                </div>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={filters.categories.includes(cat.slug)}
                  onChange={() => toggleCategory(cat.slug)}
                />
                <span
                  className={cn(
                    'text-sm transition-colors',
                    filters.categories.includes(cat.slug)
                      ? 'text-black dark:text-white font-medium'
                      : 'text-zinc-500 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white'
                  )}
                >
                  {cat.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-4 text-zinc-500">
            Price Range
          </h3>
          <div className="space-y-4">
            <input
              type="range"
              min={0}
              max={15}
              step={0.5}
              value={filters.priceRange[1]}
              onChange={(e) =>
                onFilterChange({ priceRange: [filters.priceRange[0], parseFloat(e.target.value)] })
              }
              className="w-full accent-black dark:accent-white"
              aria-label={`Maximum price: $${filters.priceRange[1]}`}
            />
            <div className="flex justify-between text-sm text-zinc-500">
              <span>${filters.priceRange[0].toFixed(0)}</span>
              <span>${filters.priceRange[1].toFixed(0)}</span>
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="mb-8">
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-4 text-zinc-500">
            Min Rating
          </h3>
          <div className="space-y-2">
            {ratingOptions.map((r) => (
              <button
                key={r}
                onClick={() => onFilterChange({ rating: filters.rating === r ? null : r })}
                className={cn(
                  'flex items-center gap-2 text-sm w-full py-1',
                  filters.rating === r
                    ? 'text-black dark:text-white font-semibold'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                )}
                aria-pressed={filters.rating === r}
              >
                <span className="flex">
                  {'★'.repeat(r)}{'☆'.repeat(5 - r)}
                </span>
                <span>& up</span>
              </button>
            ))}
          </div>
        </div>

        {/* In Stock */}
        <div>
          <label className="flex items-center gap-3 cursor-pointer group">
            <div
              className={cn(
                'size-4 border transition-colors flex-shrink-0',
                filters.inStock
                  ? 'bg-black dark:bg-white border-black dark:border-white'
                  : 'border-zinc-300 dark:border-zinc-700 group-hover:border-black dark:group-hover:border-white'
              )}
            >
              {filters.inStock && (
                <svg viewBox="0 0 16 16" className="w-full h-full text-white dark:text-black" fill="currentColor">
                  <path d="M13.7 4.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 0 1 1.4-1.4L6 10.58l6.3-6.3a1 1 0 0 1 1.4 0z" />
                </svg>
              )}
            </div>
            <input
              type="checkbox"
              className="sr-only"
              checked={filters.inStock}
              onChange={(e) => onFilterChange({ inStock: e.target.checked })}
            />
            <span className="text-sm text-zinc-500 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors">
              In Stock Only
            </span>
          </label>
        </div>
      </aside>
    </>
  )
}
