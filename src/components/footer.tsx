'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center text-foreground font-bold">
                M
              </div>
              <span className="font-bold text-lg text-background">마크에이아이</span>
            </div>
            <p className="text-sm text-background/70">
              강력한 마케팅 자동화로 비즈니스를 성장시키세요.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-background mb-4">제품</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  기능
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  요금제
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  보안
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  API
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-background mb-4">회사</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  소개
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  블로그
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  채용 정보
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  문의
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-background mb-4">법률</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  개인정보 보호정책
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  이용약관
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  쿠키 정책
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-background/70">
            © 2024 마크에이아이. 모든 권리 보유.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="text-background/70 hover:text-background transition">
              <span className="sr-only">트위터</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </Link>
            <Link href="#" className="text-background/70 hover:text-background transition">
              <span className="sr-only">페이스북</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M20 10a10 10 0 11-20 0 10 10 0 0120 0zm-2 0a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 100-2 1 1 0 000 2zm0 1a1 1 0 001-1 1 1 0 00-1-1 1 1 0 00-1 1 1 1 0 001 1z" clipRule="evenodd" />
              </svg>
            </Link>
            <Link href="#" className="text-background/70 hover:text-background transition">
              <span className="sr-only">LinkedIn</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5H0V20h5V8zm7.982 0H6.987V20h5.006V13.9c0-3.225 4.02-3.747 4.02 0V20H21v-7.051C21 9.002 15.997 5.383 12.002 8z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
