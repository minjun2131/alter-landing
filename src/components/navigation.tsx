'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground font-bold text-sm">
              A
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">Alter</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-foreground hover:text-primary transition">
              기능
            </Link>
            <Link href="#pricing" className="text-sm text-foreground hover:text-primary transition">
              요금제
            </Link>
            <Link href="#faq" className="text-sm text-foreground hover:text-primary transition">
              자주 묻는 질문
            </Link>
            <Link href="#" className="text-sm text-foreground hover:text-primary transition">
              기업용
            </Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm">
              로그인
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              시작하기
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="메뉴 토글"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3 border-t border-border pt-4">
            <Link href="#features" className="block text-sm text-foreground hover:text-primary py-2">
              기능
            </Link>
            <Link href="#pricing" className="block text-sm text-foreground hover:text-primary py-2">
              요금제
            </Link>
            <Link href="#faq" className="block text-sm text-foreground hover:text-primary py-2">
              자주 묻는 질문
            </Link>
            <Link href="#" className="block text-sm text-foreground hover:text-primary py-2">
              기업용
            </Link>
            <div className="flex gap-2 pt-2">
              <Button variant="ghost" size="sm" className="flex-1">
                로그인
              </Button>
              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90">
                시작하기
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
