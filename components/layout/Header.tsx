'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingCart, Menu, X, Sun, Moon, Search, CalendarClock } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useTheme } from '@/lib/theme-context'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/categories/fresh-juices', label: 'Juices' },
  { href: '/categories/smoothies', label: 'Smoothies' },
  { href: '/categories/light-breakfast', label: 'Breakfast' },
  { href: '/build', label: 'Build' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const pathname = usePathname()
  const { getTotalItems } = useCart()
  const { toggleTheme, isDark } = useTheme()
  const totalItems = getTotalItems()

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
              aria-label="Hassan Fresh Juice — Home"
            >
              <span className="font-serif text-xl md:text-2xl font-black tracking-[0.18em] uppercase">HASSAN</span>
              <span className="text-[9px] tracking-[0.4em] uppercase font-medium text-zinc-500 dark:text-zinc-400 -mt-0.5 ml-0.5">Fresh Juice</span>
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
              {/* Search toggle */}
              <button
                onClick={() => setSearchOpen((v) => !v)}
                className="p-2 rounded-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                aria-label={searchOpen ? 'Close search' : 'Open search'}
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
                aria-label="My Schedules"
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
                  <span className="absolute -top-0.5 -right-0.5 size-4 bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMenuOpen((v) => !v)}
                className="lg:hidden p-2 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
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
                    window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`
                  }
                }}
              >
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-zinc-400" />
                  <input
                    ref={searchRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search juices, smoothies, ingredients..."
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors"
                    aria-label="Search products"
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

      {/* Mobile menu panel */}
      <div
        className={cn(
          'fixed top-0 left-0 bottom-0 z-50 w-[280px] bg-white dark:bg-black border-r border-zinc-200 dark:border-zinc-800 transform transition-transform duration-300 ease-out lg:hidden',
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800">
          <span className="font-serif text-2xl font-bold tracking-widest">HASSAN</span>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-2 text-zinc-500 hover:text-black dark:hover:text-white"
            aria-label="Close menu"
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
            My Schedules
          </Link>
          <Link href="/auth/login" className="block py-2 text-sm text-zinc-500 hover:text-black dark:hover:text-white">
            Sign In
          </Link>
          <Link href="/auth/signup" className="block py-2 text-sm text-zinc-500 hover:text-black dark:hover:text-white">
            Create Account
          </Link>
        </div>
      </div>
    </>
  )
}
