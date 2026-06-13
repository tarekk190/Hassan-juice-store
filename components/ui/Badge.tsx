import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'outline' | 'accent' | 'brand' | 'success' | 'warning'
  className?: string
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default:  'bg-card-alt text-muted border border-line',
    outline:  'bg-transparent border border-line text-muted',
    accent:   'bg-accent-muted text-brand border border-accent/30',
    brand:    'bg-brand text-white dark:text-ink border border-transparent',
    success:  'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800',
    warning:  'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold rounded-pill',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
