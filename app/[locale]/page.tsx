import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import HeroSlider from '@/components/home/HeroSlider'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import BrandIntro from '@/components/home/BrandIntro'
import CategoryShowcase from '@/components/home/CategoryShowcase'
import Newsletter from '@/components/home/Newsletter'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata.home' })
  return {
    title: t('title'),
    description: t('description'),
    openGraph: { locale: locale === 'ar' ? 'ar_SA' : 'en_US' },
  }
}

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeaturedProducts />
      <BrandIntro />
      <CategoryShowcase />
      <Newsletter />
    </>
  )
}
