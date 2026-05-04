'use client'

import { Card } from '@/components/ui/card'
import { BarChart3, Mail, Zap, Users, LineChart, Shield } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: '자동화된 워크플로우',
    description: '복잡한 마케팅 캠페인을 자동화하여 시간을 절약하고 효율성을 높이세요.',
  },
  {
    icon: Mail,
    title: '이메일 마케팅',
    description: '개인화된 이메일 캠페인으로 고객 참여도를 높이고 전환율을 증대하세요.',
  },
  {
    icon: Users,
    title: '고객 세분화',
    description: '고객 데이터를 분석하여 타겟 맞춤형 마케팅 전략을 세우세요.',
  },
  {
    icon: BarChart3,
    title: '실시간 분석',
    description: '캠페인 성과를 실시간으로 추적하고 데이터 기반 결정을 내리세요.',
  },
  {
    icon: LineChart,
    title: '매출 추적',
    description: '마케팅 활동의 ROI를 정확히 측정하고 최적화하세요.',
  },
  {
    icon: Shield,
    title: '통합 보안',
    description: '엔터프라이즈급 보안으로 고객 데이터를 안전하게 보호하세요.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            강력한 기능들
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            마케팅 자동화에 필요한 모든 기능을 한 곳에서 만나보세요.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
