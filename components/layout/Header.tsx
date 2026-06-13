'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname, useRouter, Link } from '@/i18n/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { ShoppingCart, Menu, X, Sun, Moon, Search, CalendarClock, Package } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useTheme } from '@/lib/theme-context'
import { useAuth } from '@/lib/auth-context'
import { cn } from '@/lib/utils'

export default function Header() {
  const t        = useTranslations('nav')
  const locale   = useLocale()
  const router   = useRouter()
  const pathname = usePathname()

  const [isMenuOpen,  setIsMenuOpen]  = useState(false)
  const [isScrolled,  setIsScrolled]  = useState(false)
  const [searchOpen,  setSearchOpen]  = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  const { getTotalItems }   = useCart()
  const { toggleTheme, isDark } = useTheme()
  const { isLoggedIn }      = useAuth()
  const totalItems          = getTotalItems()

  const navLinks = [
    { href: '/categories/fresh-juices',    label: t('juices') },
    { href: '/categories/smoothies',       label: t('smoothies') },
    { href: '/categories/light-breakfast', label: t('breakfast') },
    { href: '/build',                      label: t('build') },
    { href: '/about',                      label: t('about') },
    { href: '/contact',                    label: t('contact') },
  ]

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setIsMenuOpen(false); setSearchOpen(false) }, [pathname])
  useEffect(() => { if (searchOpen) searchRef.current?.focus() }, [searchOpen])
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  const otherLocale = locale === 'ar' ? 'en' : 'ar'

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-surface/95 backdrop-blur-sm border-b border-line'
            : 'bg-transparent'
        )}
      >
        <div className="container-main">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none" aria-label={t('home')}>
              <span className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-ink">HASSAN</span>
              <span className="text-[9px] tracking-[0.35em] uppercase font-medium text-accent -mt-0.5 ms-0.5">Fresh Juice</span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active = pathname === link.href || pathname.startsWith(link.href + '/')
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'text-sm font-medium transition-colors duration-200',
                      active ? 'text-ink font-semibold' : 'text-muted hover:text-ink'
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1.5 md:gap-2">
              {/* Language pill */}
              <button
                onClick={() => router.push(pathname, { locale: otherLocale })}
                className="hidden sm:flex items-center px-3 py-1.5 text-xs font-semibold rounded-pill border border-line text-muted hover:border-brand hover:text-brand transition-all duration-200"
                aria-label={`Switch to ${otherLocale === 'ar' ? 'Arabic' : 'English'}`}
              >
                {t('switchLanguage')}
              </button>

              {/* Search */}
              <button
                onClick={() => setSearchOpen((v) => !v)}
                className="p-2 rounded-lg text-muted hover:text-ink hover:bg-card-alt transition-colors"
                aria-label={searchOpen ? t('closeSearch') : t('openSearch')}
              >
                <Search className="size-5" />
              </button>

              {/* Schedules */}
              <Link
                href="/schedules"
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  pathname.startsWith('/schedules') ? 'text-brand bg-accent-muted' : 'text-muted hover:text-ink hover:bg-card-alt'
                )}
                aria-label={t('mySchedules')}
              >
                <CalendarClock className="size-5" />
              </Link>

              {/* Orders (logged-in only) */}
              {isLoggedIn && (
                <Link
                  href="/orders"
                  className={cn(
                    'p-2 rounded-lg transition-colors',
                    pathname.startsWith('/orders') ? 'text-brand bg-accent-muted' : 'text-muted hover:text-ink hover:bg-card-alt'
                  )}
                  aria-label={t('myOrders')}
                >
                  <Package className="size-5" />
                </Link>
              )}

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-muted hover:text-ink hover:bg-card-alt transition-colors"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
              </button>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2 text-muted hover:text-ink hover:bg-card-alt rounded-lg transition-colors"
                aria-label={`Shopping cart, ${totalItems} items`}
              >
                <ShoppingCart className="size-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -end-0.5 size-4 bg-accent text-ink text-[10px] font-bold rounded-pill flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMenuOpen((v) => !v)}
                className="lg:hidden p-2 text-muted hover:text-ink hover:bg-card-alt rounded-lg transition-colors"
                aria-label={isMenuOpen ? t('closeMenu') : t('openMenu')}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search dropdown */}
        {searchOpen && (
          <div className="border-t border-line bg-surface/98 backdrop-blur-sm animate-slide-down">
            <div className="container-main py-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (searchQuery.trim())
                    window.location.href = `/${locale}/products?search=${encodeURIComponent(searchQuery.trim())}`
                }}
              >
                <div className="relative">
                  <Search className="absolute start-4 top-1/2 -translate-y-1/2 size-4 text-subtle" />
                  <input
                    ref={searchRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    className="w-full ps-11 pe-4 py-3 bg-card border border-line rounded-[10px] text-sm text-ink placeholder:text-subtle focus:outline-none focus:border-brand transition-colors"
                    aria-label={t('searchPlaceholder')}
                  />
                </div>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Spacer so content isn't hidden under fixed header */}
      <div className="h-16 md:h-20" aria-hidden="true" />

      {/* Backdrop */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <div
        className={cn(
          'fixed top-0 bottom-0 z-50 w-[280px] bg-card border-line transition-transform duration-300 ease-out lg:hidden flex flex-col',
          'ltr:left-0 ltr:border-r rtl:right-0 rtl:border-l',
          isMenuOpen ? 'translate-x-0' : 'ltr:-translate-x-full rtl:translate-x-full'
        )}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <span className="font-display text-xl font-extrabold text-ink">HASSAN</span>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-muted hover:text-ink rounded-lg"
            aria-label={t('closeMenu')}
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4 space-y-0.5">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + '/')
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block px-3 py-3 rounded-[10px] text-sm font-medium transition-colors',
                  active ? 'bg-accent-muted text-brand font-semibold' : 'text-muted hover:text-ink hover:bg-card-alt'
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="px-5 py-4 border-t border-line space-y-1">
          <Link href="/schedules" className="flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-sm font-medium text-muted hover:text-ink hover:bg-card-alt transition-colors">
            <CalendarClock className="size-4" />
            {t('mySchedules')}
          </Link>
          {isLoggedIn && (
            <Link href="/orders" className="flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-sm font-medium text-muted hover:text-ink hover:bg-card-alt transition-colors">
              <Package className="size-4" />
              {t('myOrders')}
            </Link>
          )}
          {!isLoggedIn && (
            <>
              <Link href="/auth/login" className="block px-3 py-2.5 text-sm font-medium text-muted hover:text-ink hover:bg-card-alt rounded-[10px] transition-colors">
                {t('signIn')}
              </Link>
              <Link href="/auth/signup" className="block px-3 py-2.5 text-sm font-medium text-muted hover:text-ink hover:bg-card-alt rounded-[10px] transition-colors">
                {t('createAccount')}
              </Link>
            </>
          )}
          <button
            onClick={() => router.push(pathname, { locale: otherLocale })}
            className="block w-full text-start px-3 py-2.5 text-sm font-medium text-muted hover:text-ink hover:bg-card-alt rounded-[10px] transition-colors"
          >
            {t('switchLanguage')}
          </button>
        </div>
      </div>
    </>
  )
}
