import type { Metadata } from 'next';
import './globals.css';
import { MotionProvider } from '@/components/lib/motion-context';
import { MotionToggle } from '@/components/motion-toggle';

export const metadata: Metadata = {
  title: 'Scroll Story Landing',
  description:
    '스크롤 진행에 따라 스토리처럼 전개되는 랜딩 페이지. 접근성과 퍼포먼스를 고려한 GSAP ScrollTrigger 사례입니다.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <MotionProvider>
          {children}
          <MotionToggle />
        </MotionProvider>
      </body>
    </html>
  );
}
