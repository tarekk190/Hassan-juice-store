'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { GlassWater, Leaf, Croissant } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  {
    href: '/categories/fresh-juices',
    label: 'Juices',
    ariaLabel: 'Fresh Juices',
    Icon: GlassWater,
  },
  {
    href: '/categories/smoothies',
    label: 'Smoothies',
    ariaLabel: 'Smoothies',
    Icon: Leaf,
  },
  {
    href: '/categories/light-breakfast',
    label: 'Breakfast',
    ariaLabel: 'Light Breakfast',
    Icon: Croissant,
    isRtl: true,
  },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800 shadow-[0_-1px_12px_0_rgba(0,0,0,0.06)] dark:shadow-[0_-1px_12px_0_rgba(0,0,0,0.4)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-stretch">
        {navItems.map(({ href, label, ariaLabel, Icon, isRtl }) => {
          const isActive = pathname === href
          return (
            <motion.div
              key={href}
              className="flex-1"
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <Link
                href={href}
                aria-label={ariaLabel}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex flex-col items-center justify-center gap-1 w-full py-3 min-h-[56px] transition-colors duration-150',
                  isActive
                    ? 'text-black dark:text-white'
                    : 'text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300'
                )}
              >
                {/* Active top indicator */}
                {isActive && (
                  <motion.span
                    layoutId="bottom-nav-indicator"
                    className="absolute top-0 left-4 right-4 h-[2px] bg-black dark:bg-white rounded-b-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}

                <Icon
                  className="size-[22px] shrink-0"
                  strokeWidth={isActive ? 2.5 : 1.75}
                />

                <span
                  className={cn(
                    'text-[10px] tracking-wide leading-none',
                    isActive ? 'font-bold' : 'font-medium',
                    isRtl && 'font-sans'
                  )}
                  dir={isRtl ? 'rtl' : undefined}
                  lang={isRtl ? 'ar' : undefined}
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
