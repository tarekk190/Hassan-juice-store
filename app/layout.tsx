import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Providers from './providers'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import TodayBanner from '@/components/schedule/TodayBanner'
import BottomNav from '@/components/layout/BottomNav'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'PURA | Premium Cold-Pressed Juices & Smoothies',
    template: '%s | PURA Juices',
  },
  description:
    'Discover PURA — premium cold-pressed juices, smoothies, and wellness tonics crafted from the finest whole fruits and vegetables. No additives, no compromises.',
  keywords: ['cold-pressed juice', 'smoothies', 'wellness', 'organic', 'premium', 'fresh juice'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://purajuices.com',
    siteName: 'PURA Juices',
    title: 'PURA | Premium Cold-Pressed Juices & Smoothies',
    description:
      'Premium cold-pressed juices, smoothies, and wellness tonics crafted from the finest whole fruits and vegetables.',
    images: [
      {
        url: 'https://picsum.photos/seed/pura-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'PURA Juices',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PURA | Premium Cold-Pressed Juices & Smoothies',
    description: 'Premium cold-pressed juices, smoothies, and wellness tonics.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 btn-primary"
          >
            Skip to main content
          </a>
          <Header />
          <TodayBanner />
          <main id="main-content" className="flex-1 pb-16 lg:pb-0">
            {children}
          </main>
          <Footer />
          <BottomNav />
        </Providers>
      </body>
    </html>
  )
}
