'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: '무료 체험 기간은 얼마나 되나요?',
    answer: '14일간 무료로 모든 기능을 체험할 수 있습니다. 신용카드 정보가 필요하지 않으며, 언제든 취소할 수 있습니다.',
  },
  {
    question: '다른 도구에서 데이터를 마이그레이션할 수 있나요?',
    answer: '네, 대부분의 인기 마케팅 플랫폼에서 데이터를 가져올 수 있습니다. 전용 마이그레이션 팀이 전체 과정을 도와드립니다.',
  },
  {
    question: '계약 기간이 있나요?',
    answer: '아니요, 월간 구독으로 언제든 취소할 수 있습니다. 장기 계약이 필요하지 않습니다.',
  },
  {
    question: '초보자도 사용하기 쉬운가요?',
    answer: '매우 직관적인 인터페이스로 설계되었습니다. 자세한 튜토리얼과 24시간 고객 지원을 제공합니다.',
  },
  {
    question: '보안은 어떻게 보장하나요?',
    answer: '은행급 암호화(SSL/TLS), 정기적인 보안 감사, GDPR 준수 등 최고 수준의 보안 표준을 따르고 있습니다.',
  },
  {
    question: 'API가 있나요?',
    answer: '네, 프로페셔널 이상의 요금제에서 RESTful API를 제공합니다. 자세한 문서를 참고하세요.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20 md:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            자주 묻는 질문
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            마케팅 자동화 플랫폼에 대해 알고 싶은 모든 것
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-border rounded-lg px-6 data-[state=open]:bg-secondary"
            >
              <AccordionTrigger className="text-left hover:no-underline py-4">
                <span className="text-foreground font-semibold">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
