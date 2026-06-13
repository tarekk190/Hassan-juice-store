import type { Metadata } from 'next'
import { DM_Sans, Syne, Noto_Sans_Arabic } from 'next/font/google'
import { headers } from 'next/headers'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
})

const notoArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  variable: '--font-noto-arabic',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: { default: 'Hassan Fresh Juice', template: '%s | Hassan Fresh Juice' },
  description: 'Premium fresh juices crafted from the finest fruits.',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers()
  const locale = headersList.get('x-locale') ?? 'ar'
  const dir = locale === 'ar' ? 'rtl' : 'ltr'
  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${dmSans.variable} ${syne.variable} ${notoArabic.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  )
}
