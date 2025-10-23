'use client';

import { useEffect, useRef, useState } from 'react';
import { useMotion } from '@/components/lib/motion-context';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const steps = [
  {
    title: '문제 정의',
    description: '데이터 수집으로 사용자 여정의 이탈 지점을 파악합니다.'
  },
  {
    title: '스토리 설계',
    description: '핵심 메시지 순서를 재구성하고, 각 섹션의 목적을 명확히 합니다.'
  },
  {
    title: '인터랙션 매핑',
    description: '스크롤 타임라인에 따라 필요한 강조 지점을 정의합니다.'
  },
  {
    title: '성능 검증',
    description: 'LCP와 CLS를 측정하며 실환경 퍼포먼스를 확인합니다.'
  }
];

export const StoryTwoSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { motionEnabled } = useMotion();

  useEffect(() => {
    if (!sectionRef.current) return;

    if (!motionEnabled) {
      setActiveIndex(steps.length - 1);
      if (progressRef.current) {
        progressRef.current.style.transform = 'scaleX(1)';
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    setActiveIndex(0);
    if (progressRef.current) {
      progressRef.current.style.transform = 'scaleX(0)';
    }

    const triggers: ScrollTrigger[] = [];
    const ctx = gsap.context(() => {
      if (!progressRef.current || !sectionRef.current) return;
      const barTween = gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 40%',
            scrub: true
          }
        }
      );
      if (barTween.scrollTrigger) {
        triggers.push(barTween.scrollTrigger);
      }

      const stepTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 65%',
        end: 'bottom 40%',
        scrub: true,
        onUpdate: (self) => {
          const nextIndex = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          setActiveIndex(nextIndex);
        }
      });
      triggers.push(stepTrigger);
    }, sectionRef);

    return () => {
      ctx.revert();
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [motionEnabled]);

  return (
    <section id="story-2" ref={sectionRef} className="section-shell">
      <div className="max-w-3xl">
        <h2 className="section-heading">스크롤과 함께 따라오는 해결 로드맵</h2>
        <p className="section-subheading">
          단계별 다이어그램이 스크롤 진행률과 동기화되어 현재 집중해야 할 단계를 선명하게 보여줍니다.
        </p>
      </div>
      <div className="mt-12 flex flex-col gap-8">
        <div className="h-1 w-full overflow-hidden rounded-full bg-neutral-100">
          <div ref={progressRef} className="timeline-bar h-full rounded-full bg-brand-500" aria-hidden />
        </div>
        <ol className="grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={`rounded-2xl border border-neutral-100 bg-white/80 p-5 shadow-sm transition ${
                index === activeIndex ? 'ring-2 ring-brand-500 ring-offset-2 ring-offset-neutral-50' : 'opacity-60'
              }`}
            >
              <div className="text-sm font-semibold uppercase tracking-wide text-brand-600">STEP {index + 1}</div>
              <h3 className="mt-3 text-lg font-semibold text-neutral-900">{step.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
