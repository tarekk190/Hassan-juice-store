'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react'

const socialLinks = [
  { href: '#', label: 'Instagram', icon: Instagram },
  { href: '#', label: 'Twitter',   icon: Twitter },
  { href: '#', label: 'Facebook',  icon: Facebook },
  { href: '#', label: 'YouTube',   icon: Youtube },
]

export default function Footer() {
  const t = useTranslations('footer')

  const shopLinks = [
    { href: '/products',                   label: t('links.allProducts') },
    { href: '/categories/fresh-juices',    label: t('links.freshJuices') },
    { href: '/categories/cold-pressed',    label: t('links.coldPressed') },
    { href: '/categories/smoothies',       label: t('links.smoothies') },
    { href: '/categories/citrus',          label: t('links.citrus') },
  ]

  const companyLinks = [
    { href: '/about',         label: t('links.ourStory') },
    { href: '/about#mission', label: t('links.mission') },
    { href: '/contact',       label: t('contact') },
    { href: '/auth/login',    label: t('links.myAccount') },
    { href: '/auth/signup',   label: t('links.joinFamily') },
  ]

  return (
    <footer className="bg-forest text-white pb-16 lg:pb-0" aria-label="Site footer">
      <div className="container-main">
        {/* Main grid */}
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex flex-col leading-none mb-4 group">
              <span className="font-display text-3xl font-extrabold tracking-tight text-white">HASSAN</span>
              <span className="text-[10px] tracking-[0.35em] uppercase font-medium text-accent group-hover:text-white/80 transition-colors mt-0.5 ms-0.5">Fresh Juice</span>
              <span className="text-sm text-white/40 mt-1 ms-0.5">أكيد أحلى</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {t('tagline')}
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={t('follow', { platform: label })}
                  className="p-2 rounded-lg border border-white/15 text-white/50 hover:border-white/50 hover:text-white transition-all duration-200"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase mb-6 text-white/40">
              {t('shop')}
            </h3>
            <ul className="space-y-3">
              {shopLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/60 hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase mb-6 text-white/40">
              {t('company')}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-white/60 hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase mb-6 text-white/40">
              {t('contact')}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="size-4 text-accent/70 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60">
                  42 Wellness Lane<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-accent/70 flex-shrink-0" />
                <a href="tel:+12125550100" className="text-sm text-white/60 hover:text-white transition-colors">
                  +1 (212) 555-0100
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-accent/70 flex-shrink-0" />
                <a href="mailto:hello@hassanfreshjuice.com" className="text-sm text-white/60 hover:text-white transition-colors">
                  hello@hassanfreshjuice.com
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-[11px] text-white/30 uppercase tracking-wider mb-1.5">{t('hours')}</p>
              <p className="text-sm text-white/60">{t('weekdays')}</p>
              <p className="text-sm text-white/60">{t('weekends')}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Hassan Fresh Juice. {t('copyright')}
          </p>
          <div className="flex items-center gap-5">
            {['privacy', 'terms', 'shipping'].map((key) => (
              <Link key={key} href="#" className="text-xs text-white/30 hover:text-white/70 transition-colors">
                {t(key)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
