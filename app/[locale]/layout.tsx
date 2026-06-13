import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import Providers from '@/app/providers'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import TodayBanner from '@/components/schedule/TodayBanner'
import BottomNav from '@/components/layout/BottomNav'
import DirectionSync from '@/components/layout/DirectionSync'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!routing.locales.includes(locale as 'ar' | 'en')) notFound()
  const messages = await getMessages()
  return (
    <NextIntlClientProvider messages={messages}>
      <DirectionSync />
      <Providers>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 btn-primary"
        >
          {locale === 'ar' ? 'تخطى إلى المحتوى' : 'Skip to main content'}
        </a>
        <Header />
        <TodayBanner />
        <main id="main-content" className="flex-1 pb-16 lg:pb-0">
          {children}
        </main>
        <Footer />
        <BottomNav />
      </Providers>
    </NextIntlClientProvider>
  )
}
