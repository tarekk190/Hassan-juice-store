import type { Metadata } from 'next'
import AboutContent from './AboutContent'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'Learn about Hassan Fresh Juice — our story, mission, and the values that drive us to create the finest cold-pressed juices and wellness drinks.',
}

export default function AboutPage() {
  return <AboutContent />
}
