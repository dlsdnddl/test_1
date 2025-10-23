'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '@/components/lib/motion-context';

const ctas = [
  {
    title: '상담 미팅 예약',
    description: '프로덕트 팀과 함께 현재 랜딩을 진단하고 개선 우선순위를 잡아드립니다.',
    action: '미팅 신청'
  },
  {
    title: '프로토타입 보기',
    description: '실제 스크롤 인터랙션을 체험할 수 있는 프로토타입을 직접 확인하세요.',
    action: '데모 열람'
  },
  {
    title: '가이드 다운로드',
    description: '스크롤 스토리텔링 설계 체크리스트와 성능 최적화 팁을 담았습니다.',
    action: 'PDF 받기'
  }
];

export const CtaSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();

  useEffect(() => {
    if (!sectionRef.current) return;

    if (!motionEnabled) {
      sectionRef.current.querySelectorAll('[data-animate="fade-up"]').forEach((cta) => {
        (cta as HTMLElement).style.opacity = '1';
        (cta as HTMLElement).style.transform = 'translateY(0)';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-animate="fade-up"]');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section id="cta" ref={sectionRef} className="section-shell">
      <div className="max-w-3xl text-center md:mx-auto">
        <h2 className="section-heading">지금 바로 스크롤 스토리텔링을 시작하세요</h2>
        <p className="section-subheading">
          모션이 부담스럽다면 언제든 끌 수 있습니다. 중요한 건 메시지가 명확하게 전달되는 것입니다.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {ctas.map((cta) => (
          <article key={cta.title} className="cta-card focus-ring" tabIndex={0} data-animate="fade-up">
            <h3 className="text-xl font-semibold text-neutral-900">{cta.title}</h3>
            <p className="mt-3 text-sm text-neutral-600">{cta.description}</p>
            <button type="button">
              {cta.action}
              <span aria-hidden>→</span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
