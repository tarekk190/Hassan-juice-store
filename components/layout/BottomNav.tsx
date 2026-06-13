'use client'

import { usePathname, Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { GlassWater, Leaf, Croissant, Blend, CalendarClock } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function BottomNav() {
  const t        = useTranslations('bottomNav')
  const pathname = usePathname()

  const navItems = [
    { href: '/categories/fresh-juices'    as const, label: t('juices'),    Icon: GlassWater },
    { href: '/categories/smoothies'       as const, label: t('smoothies'), Icon: Leaf },
    { href: '/categories/light-breakfast' as const, label: t('breakfast'), Icon: Croissant },
    { href: '/build'                      as const, label: t('build'),     Icon: Blend },
    { href: '/schedules'                  as const, label: t('schedule'),  Icon: CalendarClock },
  ]

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-card/95 backdrop-blur-sm border-t border-line"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-stretch">
        {navItems.map(({ href, label, Icon }) => {
          const isActive = pathname === href
          return (
            <motion.div
              key={href}
              className="flex-1"
              whileTap={{ scale: 0.88 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex flex-col items-center justify-center gap-1 w-full py-3 min-h-[56px] transition-colors duration-150',
                  isActive ? 'text-brand' : 'text-subtle hover:text-muted'
                )}
              >
                {/* Active indicator dot */}
                {isActive && (
                  <motion.span
                    layoutId="bottom-nav-indicator"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[3px] bg-accent rounded-b-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                {/* Active background pill */}
                {isActive && (
                  <span className="absolute inset-x-2 inset-y-1.5 rounded-pill bg-accent-muted -z-0" />
                )}

                <Icon
                  className="relative size-[22px] shrink-0 z-10"
                  strokeWidth={isActive ? 2.5 : 1.75}
                />

                <span
                  className={cn(
                    'relative text-[10px] leading-none z-10',
                    isActive ? 'font-bold' : 'font-medium'
                  )}
                >
                  {label}
                </span>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </nav>
  )
}
