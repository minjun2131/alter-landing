'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import Link from 'next/link'

const plans = [
  {
    name: '스타터',
    price: '₩9,900',
    period: '월',
    description: '소규모 비즈니스에 최적화',
    features: [
      '월 1,000명 연락처 관리',
      '기본 이메일 캠페인',
      '자동화 워크플로우 5개',
      '이메일 지원',
    ],
    highlight: false,
  },
  {
    name: '프로페셔널',
    price: '₩39,900',
    period: '월',
    description: '성장하는 비즈니스를 위한',
    features: [
      '월 10,000명 연락처 관리',
      '고급 이메일 캠페인',
      '자동화 워크플로우 무제한',
      '실시간 분석 대시보드',
      '우선 지원',
      'API 액세스',
    ],
    highlight: true,
  },
  {
    name: '엔터프라이즈',
    price: '₩99,900',
    period: '월',
    description: '대규모 조직을 위한',
    features: [
      '무제한 연락처 관리',
      '모든 기능 포함',
      '실시간 분석 및 리포팅',
      '데이터 통합',
      '우선 지원 (24/7)',
      '맞춤형 온보딩',
    ],
    highlight: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            투명한 가격책정
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            모든 사업 규모에 맞는 요금제를 선택하세요.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative p-8 flex flex-col ${
                plan.highlight
                  ? 'bg-primary text-primary-foreground border-primary shadow-lg scale-105 md:scale-100'
                  : 'bg-background'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary/20 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    추천
                  </span>
                </div>
              )}

              <div className="space-y-4 flex-1">
                <div>
                  <h3
                    className={`text-2xl font-bold mb-2 ${
                      plan.highlight ? 'text-primary-foreground' : 'text-foreground'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm mb-6 ${
                      plan.highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-4xl font-bold ${
                        plan.highlight ? 'text-primary-foreground' : 'text-foreground'
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlight ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}
                    >
                      /{plan.period}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-6">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          plan.highlight ? 'text-primary-foreground' : 'text-primary'
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.highlight
                            ? 'text-primary-foreground'
                            : 'text-foreground'
                        }`}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <Button
                asChild
                size="lg"
                className="mt-8 w-full"
                variant={plan.highlight ? 'default' : 'outline'}
              >
                <Link href="/pricing" className="block w-full">
                  {plan.highlight ? '시작하기' : '자세히 보기'}
                </Link>
              </Button>
            </Card>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            모든 요금제는 14일간 무료로 체험할 수 있습니다. 신용카드가 필요하지 않습니다.
          </p>
        </div>
      </div>
    </section>
  )
}
