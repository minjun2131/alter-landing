'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, X } from 'lucide-react'
import { useState } from 'react'

const plans = [
  {
    name: '스타터',
    price: '₩9,900',
    period: '월',
    description: '소규모 비즈니스에 최적화',
    features: [
      { text: '월 1,000명 연락처 관리', included: true },
      { text: '기본 이메일 캠페인', included: true },
      { text: '자동화 워크플로우 5개', included: true },
      { text: '기본 분석', included: true },
      { text: '이메일 지원', included: true },
      { text: 'API 액세스', included: false },
      { text: 'SSO/SAML', included: false },
      { text: '우선 지원', included: false },
    ],
    cta: '지금 시작하기',
  },
  {
    name: '프로페셔널',
    price: '₩39,900',
    period: '월',
    description: '성장하는 비즈니스를 위한',
    features: [
      { text: '월 10,000명 연락처 관리', included: true },
      { text: '고급 이메일 캠페인', included: true },
      { text: '자동화 워크플로우 무제한', included: true },
      { text: '실시간 분석 대시보드', included: true },
      { text: '우선 이메일 지원', included: true },
      { text: 'API 액세스', included: true },
      { text: 'SSO/SAML', included: false },
      { text: '우선 지원', included: false },
    ],
    cta: '프로 시작하기',
    highlighted: true,
  },
  {
    name: '비즈니스',
    price: '₩79,900',
    period: '월',
    description: '대규모 팀을 위한 솔루션',
    features: [
      { text: '월 50,000명 연락처 관리', included: true },
      { text: '모든 이메일 기능', included: true },
      { text: '자동화 워크플로우 무제한', included: true },
      { text: '고급 분석 및 보고', included: true },
      { text: '우선 지원', included: true },
      { text: 'API 액세스', included: true },
      { text: 'SSO/SAML', included: true },
      { text: '우선 지원 (24/7)', included: true },
    ],
    cta: '문의하기',
  },
  {
    name: '엔터프라이즈',
    price: '맞춤형',
    period: '문의',
    description: '대규모 조직을 위한 커스텀 솔루션',
    features: [
      { text: '무제한 연락처 관리', included: true },
      { text: '모든 기능 포함', included: true },
      { text: '전용 계정 관리자', included: true },
      { text: '커스텀 통합', included: true },
      { text: '데이터 마이그레이션 지원', included: true },
      { text: 'On-premise 배포 옵션', included: true },
      { text: 'SLA 보장', included: true },
      { text: '24/7 우선 지원', included: true },
    ],
    cta: '영업팀에 문의',
  },
]

const addOns = [
  {
    name: '추가 연락처',
    description: '1,000명당 ₩5,000',
  },
  {
    name: 'API 호출',
    description: '100,000개당 ₩10,000',
  },
  {
    name: '고급 분석',
    description: '월 ₩50,000',
  },
  {
    name: '데이터 복구',
    description: '월 ₩30,000',
  },
]

export function PricingPageContent() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center space-y-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
          간단한 가격, 투명한 요금
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          모든 사업 규모에 맞는 요금제를 선택하세요. 14일간 무료로 체험할 수 있습니다.
        </p>

        {/* Billing Toggle */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              billingPeriod === 'monthly'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            월간 결제
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              billingPeriod === 'yearly'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            연간 결제
            <span className="ml-2 text-xs bg-accent text-accent-foreground px-2 py-1 rounded">
              20% 할인
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative flex flex-col p-8 ${
                plan.highlighted
                  ? 'bg-primary text-primary-foreground border-primary shadow-2xl ring-2 ring-primary/50'
                  : 'bg-card'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    가장 인기있음
                  </span>
                </div>
              )}

              <div className="space-y-6 flex-1">
                {/* Plan Name */}
                <div>
                  <h3
                    className={`text-2xl font-bold mb-2 ${
                      plan.highlighted ? 'text-primary-foreground' : 'text-foreground'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm ${
                      plan.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`text-5xl font-bold ${
                        plan.highlighted ? 'text-primary-foreground' : 'text-foreground'
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}
                    >
                      /{plan.period}
                    </span>
                  </div>
                  {billingPeriod === 'yearly' && (
                    <p
                      className={`text-sm ${
                        plan.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}
                    >
                      20% 할인 적용됨
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                            plan.highlighted ? 'text-primary-foreground' : 'text-primary'
                          }`}
                        />
                      ) : (
                        <X
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                            plan.highlighted ? 'text-primary-foreground/50' : 'text-muted-foreground'
                          }`}
                        />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included
                            ? plan.highlighted
                              ? 'text-primary-foreground'
                              : 'text-foreground'
                            : plan.highlighted
                              ? 'text-primary-foreground/60'
                              : 'text-muted-foreground'
                        }`}
                      >
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Button
                className="w-full mt-8"
                variant={plan.highlighted ? 'default' : 'outline'}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Add-ons Section */}
      <div className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              추가 기능
            </h2>
            <p className="text-muted-foreground">
              필요에 따라 추가 기능을 선택하세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <Card key={index} className="p-6 text-center">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {addon.name}
                </h3>
                <p className="text-sm text-muted-foreground">{addon.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            결제 관련 FAQ
          </h2>
        </div>

        <div className="space-y-6">
          {[
            {
              q: '언제든 요금제를 변경할 수 있나요?',
              a: '네, 언제든지 요금제를 업그레이드 또는 다운그레이드할 수 있습니다. 변경사항은 다음 청구 주기에 적용됩니다.',
            },
            {
              q: '환불 정책은 어떻게 되나요?',
              a: '14일 이내 환불 정책을 제공합니다. 이 기간 내 취소하면 전액 환불받을 수 있습니다.',
            },
            {
              q: '연간 결제로 더 저렴하게 할 수 있나요?',
              a: '네, 연간 결제 시 20% 할인을 받을 수 있습니다. 월간 결제보다 훨씬 경제적입니다.',
            },
            {
              q: '무료 체험 기간에 신용카드가 필요한가요?',
              a: '아니요, 14일 무료 체험에는 신용카드가 필요하지 않습니다. 체험 종료 후 결제 정보를 추가할 수 있습니다.',
            },
          ].map((item, index) => (
            <div key={index} className="border border-border rounded-lg p-6">
              <h3 className="text-foreground font-semibold mb-3">{item.q}</h3>
              <p className="text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-primary-foreground py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            아직도 고민 중이신가요?
          </h2>
          <p className="text-lg text-primary-foreground/80">
            무료 데모를 예약하거나 영업팀과 상담해보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              무료 데모 예약
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
            >
              영업팀에 문의
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
