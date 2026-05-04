'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent text-sm font-medium text-accent-foreground border border-border">
                <span className="w-2 h-2 rounded-full bg-primary mr-2"></span>
                지금 시작하세요
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                자동화하고, 소통하고,
                <br />
                판매를 늘리세요
              </h1>
              <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                강력한 마케팅 자동화 플랫폼으로 고객과의 상호작용을 개선하고 판매를 확대하세요. 복잡한 설정 없이 바로 시작할 수 있습니다.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 gap-2">
                <Link href="/pricing">
                  무료로 시작하기
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-2"
              >
                더 알아보기
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">10,000+</p>
                <p className="text-sm text-muted-foreground">활성 사용자</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">99.9%</p>
                <p className="text-sm text-muted-foreground">가용성 보장</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-transparent blur-xl"></div>
            <div className="relative h-full bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-border overflow-hidden shadow-2xl">
              <Image
                src="/dashboard-preview.jpg"
                alt="마케팅 자동화 대시보드 미리보기"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
