'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from '@/components/lib/motion-context';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const problems = [
  {
    title: '복잡한 메시지',
    description: '한 화면에 많은 정보를 담다 보면 사용자가 무엇을 봐야 하는지 혼란스러워집니다.'
  },
  {
    title: '낮은 전환율',
    description: 'CTA 이전의 정보 흐름이 끊기면 행동으로 이어지기 어렵습니다.'
  },
  {
    title: '무거운 영상',
    description: '고해상도 영상은 LCP를 지연시키고 모바일에서 끊김을 유발합니다.'
  }
];

export const StoryOneSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();

  useEffect(() => {
    if (!sectionRef.current) return;

    if (!motionEnabled) {
      sectionRef.current.querySelectorAll('[data-animate="fade-up"]').forEach((card) => {
        (card as HTMLElement).style.opacity = '1';
        (card as HTMLElement).style.transform = 'translateY(0)';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-animate="fade-up"]');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          stagger: () => (window.innerWidth < 768 ? 0.08 : 0.15),
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section id="story-1" ref={sectionRef} className="section-shell">
      <div className="max-w-3xl">
        <h2 className="section-heading">사용자를 놓치는 세 가지 순간</h2>
        <p className="section-subheading">
          문제의 실체를 정확히 짚어야 해결책이 보입니다. 데이터 기반으로 찾은 전환 저해 요인을 살펴보세요.
        </p>
      </div>
      <div className="card-grid mt-12">
        {problems.map((problem) => (
          <article key={problem.title} className="card" data-animate="fade-up">
            <h3 className="text-xl font-semibold text-neutral-900">{problem.title}</h3>
            <p className="mt-3 text-base text-neutral-600">{problem.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
