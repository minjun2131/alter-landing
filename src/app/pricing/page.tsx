import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { PricingPageContent } from '@/components/pricing-page-content'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: '요금제 - 마크에이아이',
  description: '투명하고 유연한 요금제로 마케팅 자동화를 시작하세요.',
}

export default function PricingPage() {
  return (
    <main>
      <Navigation />
      <PricingPageContent />
      <Footer />
    </main>
  )
}
