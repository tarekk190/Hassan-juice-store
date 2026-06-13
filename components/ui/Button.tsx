import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2'

    const variants = {
      primary:   'btn-primary',
      secondary: 'btn-secondary',
      ghost:     'bg-transparent text-ink hover:bg-card-alt rounded-[10px]',
      link:      'bg-transparent text-brand underline underline-offset-4 p-0',
    }

    const sizes = {
      sm: 'px-4 py-2 text-xs rounded-[8px]',
      md: 'px-6 py-3 text-sm rounded-[10px]',
      lg: 'px-8 py-4 text-base rounded-[10px]',
    }

    const skipSize = variant === 'link'

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          base,
          variant === 'primary' || variant === 'secondary' ? variants[variant] : cn(variants[variant], !skipSize && sizes[size]),
          (variant === 'primary' || variant === 'secondary') && sizes[size],
          className
        )}
        {...props}
      >
        {loading ? (
          <>
            <span className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span>Loading…</span>
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
