import Link from 'next/link'
import { Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const shopLinks = [
  { href: '/products', label: 'All Products' },
  { href: '/categories/fresh-juices', label: 'Fresh Juices' },
  { href: '/categories/cold-pressed', label: 'Cold-Pressed' },
  { href: '/categories/smoothies', label: 'Smoothies' },
  { href: '/categories/citrus', label: 'Citrus' },
]

const companyLinks = [
  { href: '/about', label: 'Our Story' },
  { href: '/about#mission', label: 'Mission' },
  { href: '/contact', label: 'Contact' },
  { href: '/auth/login', label: 'My Account' },
  { href: '/auth/signup', label: 'Join the Family' },
]

const socialLinks = [
  { href: '#', label: 'Instagram', icon: Instagram },
  { href: '#', label: 'Twitter', icon: Twitter },
  { href: '#', label: 'Facebook', icon: Facebook },
  { href: '#', label: 'YouTube', icon: Youtube },
]

export default function Footer() {
  return (
    <footer className="bg-black text-white pb-16 lg:pb-0" aria-label="Site footer">
      <div className="container-main">
        {/* Main footer grid */}
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-4 group">
              <span className="font-serif text-3xl font-black tracking-[0.15em] uppercase text-white">HASSAN</span>
              <span className="text-[10px] tracking-[0.4em] uppercase font-medium text-zinc-500 group-hover:text-zinc-400 transition-colors mt-0.5 ml-0.5">Fresh Juice</span>
              <span className="text-sm text-zinc-600 mt-1 ml-0.5" dir="rtl" lang="ar">أكيد أحلى</span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Cold-pressed juices and smoothies crafted from the finest whole fruits and vegetables.
              No additives. No compromise. Pure nourishment.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`Follow Hassan Fresh Juice on ${label}`}
                  className="p-2 border border-zinc-700 text-zinc-400 hover:border-white hover:text-white transition-colors duration-200"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase mb-6 text-white">
              Shop
            </h3>
            <ul className="space-y-3">
              {shopLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-zinc-400 hover:text-white transition-colors duration-200 link-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase mb-6 text-white">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-zinc-400 hover:text-white transition-colors duration-200 link-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase mb-6 text-white">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="size-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-zinc-400">
                  42 Wellness Lane<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-zinc-500 flex-shrink-0" />
                <a href="tel:+12125550100" className="text-sm text-zinc-400 hover:text-white transition-colors">
                  +1 (212) 555-0100
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-zinc-500 flex-shrink-0" />
                <a href="mailto:hello@hassanfreshjuice.com" className="text-sm text-zinc-400 hover:text-white transition-colors">
                  hello@hassanfreshjuice.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Hours</h4>
              <p className="text-sm text-zinc-400">Mon – Fri: 7am – 7pm</p>
              <p className="text-sm text-zinc-400">Sat – Sun: 8am – 5pm</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Hassan Fresh Juice. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">
              Shipping Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
