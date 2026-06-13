import type { Metadata } from 'next'
import HeroSlider from '@/components/home/HeroSlider'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import BrandIntro from '@/components/home/BrandIntro'
import CategoryShowcase from '@/components/home/CategoryShowcase'
import Newsletter from '@/components/home/Newsletter'

export const metadata: Metadata = {
  title: 'PURA | Premium Cold-Pressed Juices & Smoothies',
  description:
    'PURA crafts premium cold-pressed juices, smoothies, and wellness tonics from the finest organic fruits and vegetables. No additives, no compromise.',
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
