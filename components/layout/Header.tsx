'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname, useRouter, Link } from '@/i18n/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { ShoppingCart, Menu, X, Sun, Moon, Search, CalendarClock } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useTheme } from '@/lib/theme-context'
import { cn } from '@/lib/utils'

export default function Header() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const { getTotalItems } = useCart()
  const { toggleTheme, isDark } = useTheme()
  const totalItems = getTotalItems()

  const navLinks = [
    { href: '/categories/fresh-juices', label: t('juices') },
    { href: '/categories/smoothies', label: t('smoothies') },
    { href: '/categories/light-breakfast', label: t('breakfast') },
    { href: '/build', label: t('build') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ]

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
    setSearchOpen(false)
  }, [pathname])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  const otherLocale = locale === 'ar' ? 'en' : 'ar'

  const handleLanguageSwitch = () => {
    router.push(pathname, { locale: otherLocale })
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 dark:bg-black/95 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800'
            : 'bg-transparent'
        )}
      >
        <div className="container-main">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex flex-col leading-none text-black dark:text-white"
              aria-label={t('home')}
            >
              <span className="font-serif text-xl md:text-2xl font-black tracking-[0.18em] uppercase">HASSAN</span>
              <span className="text-[9px] tracking-[0.4em] uppercase font-medium text-zinc-500 dark:text-zinc-400 -mt-0.5 ms-0.5">Fresh Juice</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-sm font-medium tracking-wide uppercase transition-colors duration-200 link-underline',
                    pathname === link.href || pathname.startsWith(link.href + '/')
                      ? 'text-black dark:text-white'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Language switcher */}
              <button
                onClick={handleLanguageSwitch}
                className="hidden sm:flex px-2 py-1 text-xs font-semibold tracking-wider uppercase text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white border border-zinc-300 dark:border-zinc-700 hover:border-black dark:hover:border-white transition-all duration-200"
                aria-label={`Switch to ${otherLocale === 'ar' ? 'Arabic' : 'English'}`}
              >
                {t('switchLanguage')}
              </button>

              {/* Search toggle */}
              <button
                onClick={() => setSearchOpen((v) => !v)}
                className="p-2 rounded-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                aria-label={searchOpen ? t('closeSearch') : t('openSearch')}
              >
                <Search className="size-5" />
              </button>

              {/* My Schedules */}
              <Link
                href="/schedules"
                className={cn(
                  'p-2 rounded-sm transition-colors',
                  pathname.startsWith('/schedules')
                    ? 'text-black dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                )}
                aria-label={t('mySchedules')}
              >
                <CalendarClock className="size-5" />
              </Link>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
              </button>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                aria-label={`Shopping cart, ${totalItems} items`}
              >
                <ShoppingCart className="size-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -end-0.5 size-4 bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMenuOpen((v) => !v)}
                className="lg:hidden p-2 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                aria-label={isMenuOpen ? t('closeMenu') : t('openMenu')}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black animate-slide-down">
            <div className="container-main py-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (searchQuery.trim()) {
                    window.location.href = `/${locale}/products?search=${encodeURIComponent(searchQuery.trim())}`
                  }
                }}
              >
                <div className="relative">
                  <Search className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-zinc-400" />
                  <input
                    ref={searchRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    className="w-full ps-10 pe-4 py-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    aria-label={t('searchPlaceholder')}
                  />
                </div>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Spacer */}
      <div className="h-16 md:h-20" aria-hidden="true" />

      {/* Mobile menu overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile menu panel — slides from right in RTL, from left in LTR */}
      <div
        className={cn(
          'fixed top-0 bottom-0 z-50 w-[280px] bg-white dark:bg-black border-zinc-200 dark:border-zinc-800 transform transition-transform duration-300 ease-out lg:hidden',
          'ltr:left-0 ltr:border-r rtl:right-0 rtl:border-l',
          isMenuOpen
            ? 'translate-x-0'
            : 'ltr:-translate-x-full rtl:translate-x-full'
        )}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800">
          <span className="font-serif text-2xl font-bold tracking-widest">HASSAN</span>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-zinc-500 hover:text-black dark:hover:text-white"
            aria-label={t('closeMenu')}
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="p-6 space-y-1">
          {navLinks.filter((link) => !link.href.startsWith('/categories/')).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'block py-3 text-base font-medium border-b border-zinc-100 dark:border-zinc-900 transition-colors',
                pathname === link.href
                  ? 'text-black dark:text-white'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-6 space-y-3 border-t border-zinc-200 dark:border-zinc-800">
          <Link href="/schedules" className="flex items-center gap-2 py-2 text-sm font-medium text-zinc-500 hover:text-black dark:hover:text-white">
            <CalendarClock className="size-4" />
            {t('mySchedules')}
          </Link>
          <Link href="/auth/login" className="block py-2 text-sm text-zinc-500 hover:text-black dark:hover:text-white">
            {t('signIn')}
          </Link>
          <Link href="/auth/signup" className="block py-2 text-sm text-zinc-500 hover:text-black dark:hover:text-white">
            {t('createAccount')}
          </Link>
          {/* Language switcher in mobile menu */}
          <button
            onClick={handleLanguageSwitch}
            className="block py-2 text-sm font-semibold text-zinc-500 hover:text-black dark:hover:text-white"
          >
            {t('switchLanguage')}
          </button>
        </div>
      </div>
    </>
  )
}
