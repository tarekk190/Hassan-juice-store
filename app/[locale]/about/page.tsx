import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import AboutContent from './AboutContent'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.about' })
  return {
    title: t('title'),
    description: t('description'),
    openGraph: { locale: locale === 'ar' ? 'ar_SA' : 'en_US' },
  }
}

export default function AboutPage() {
  return <AboutContent />
}
