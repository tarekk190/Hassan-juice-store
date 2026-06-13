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
  { value: 'popular',    label: 'Most Popular' },
  { value: 'newest',     label: 'Newest First' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Highest Rated' },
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
      {isOpen && (
        <div
          className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'lg:sticky lg:top-24 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto scrollbar-hide',
          'fixed inset-y-0 start-0 z-50 w-72 bg-card p-6 overflow-y-auto',
          'lg:relative lg:inset-auto lg:z-auto lg:w-auto lg:p-0 lg:bg-transparent',
          'transform transition-transform duration-300 lg:transform-none',
          isOpen ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full lg:translate-x-0',
          'border-e border-line lg:border-0'
        )}
        aria-label="Product filters"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-7">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-muted" />
            <span className="font-semibold text-sm text-ink">Filters</span>
            {activeFilterCount > 0 && (
              <span className="size-5 bg-accent text-ink text-[10px] font-bold rounded-pill flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {activeFilterCount > 0 && (
              <button
                onClick={onReset}
                className="text-xs text-muted hover:text-brand transition-colors font-medium"
              >
                Reset
              </button>
            )}
            <button onClick={onClose} className="lg:hidden p-1 text-muted hover:text-ink" aria-label="Close filters">
              <X className="size-4" />
            </button>
          </div>
        </div>

        <p className="text-xs text-subtle mb-7">
          {totalProducts} product{totalProducts !== 1 ? 's' : ''} found
        </p>

        {/* Sort */}
        <div className="mb-7">
          <h3 className="label-tag mb-4">Sort By</h3>
          <div className="space-y-1.5">
            {sortOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => onFilterChange({ sort: opt.value })}
                className={cn(
                  'w-full text-start text-sm py-1.5 px-2 rounded-[6px] transition-colors',
                  filters.sort === opt.value
                    ? 'text-brand font-semibold bg-accent-muted'
                    : 'text-muted hover:text-ink hover:bg-card-alt'
                )}
                aria-pressed={filters.sort === opt.value}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-7">
          <h3 className="label-tag mb-4">Category</h3>
          <div className="space-y-2">
            {categories.map((cat) => {
              const checked = filters.categories.includes(cat.slug)
              return (
                <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                  <div
                    className={cn(
                      'size-4 rounded-[4px] border transition-all flex-shrink-0 flex items-center justify-center',
                      checked
                        ? 'bg-brand border-brand'
                        : 'border-line group-hover:border-brand'
                    )}
                  >
                    {checked && (
                      <svg viewBox="0 0 16 16" className="w-3 h-3 text-white dark:text-ink" fill="currentColor">
                        <path d="M13.7 4.3a1 1 0 0 1 0 1.4l-7 7a1 1 0 0 1-1.4 0l-3-3a1 1 0 0 1 1.4-1.4L6 10.58l6.3-6.3a1 1 0 0 1 1.4 0z" />
                      </svg>
                    )}
                  </div>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => toggleCategory(cat.slug)}
                  />
                  <span
                    className={cn(
                      'text-sm transition-colors',
                      checked ? 'text-ink font-medium' : 'text-muted group-hover:text-ink'
                    )}
                  >
                    {cat.name}
                  </span>
                </label>
              )
            })}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-7">
          <h3 className="label-tag mb-4">Price Range</h3>
          <input
            type="range"
            min={0}
            max={15}
            step={0.5}
            value={filters.priceRange[1]}
            onChange={(e) =>
              onFilterChange({ priceRange: [filters.priceRange[0], parseFloat(e.target.value)] })
            }
            className="w-full accent-[rgb(var(--brand))]"
            aria-label={`Maximum price: $${filters.priceRange[1]}`}
          />
          <div className="flex justify-between text-xs text-muted mt-2">
            <span>${filters.priceRange[0].toFixed(0)}</span>
            <span>${filters.priceRange[1].toFixed(0)}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="mb-7">
          <h3 className="label-tag mb-4">Min Rating</h3>
          <div className="space-y-1.5">
            {ratingOptions.map((r) => (
              <button
                key={r}
                onClick={() => onFilterChange({ rating: filters.rating === r ? null : r })}
                className={cn(
                  'flex items-center gap-2 text-sm w-full py-1.5 px-2 rounded-[6px] transition-colors',
                  filters.rating === r
                    ? 'text-brand font-semibold bg-accent-muted'
                    : 'text-muted hover:text-ink hover:bg-card-alt'
                )}
                aria-pressed={filters.rating === r}
              >
                <span className="text-accent tracking-tight">{'★'.repeat(r)}</span>
                <span className="text-subtle">{'★'.repeat(5 - r)}</span>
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
                'size-4 rounded-[4px] border transition-all flex-shrink-0 flex items-center justify-center',
                filters.inStock ? 'bg-brand border-brand' : 'border-line group-hover:border-brand'
              )}
            >
              {filters.inStock && (
                <svg viewBox="0 0 16 16" className="w-3 h-3 text-white dark:text-ink" fill="currentColor">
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
            <span className="text-sm text-muted group-hover:text-ink transition-colors">In Stock Only</span>
          </label>
        </div>
      </aside>
    </>
  )
}
