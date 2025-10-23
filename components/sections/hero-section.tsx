'use client';

import { useRef } from 'react';
import { useIsomorphicLayoutEffect } from '@/components/lib/use-isomorphic-layout-effect';
import { useMotion } from '@/components/lib/motion-context';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const headlineWords = ['당신의', '아이디어가', '스크롤과', '함께', '이야기가', '됩니다'];

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useMotion();

  useIsomorphicLayoutEffect(() => {
    if (!motionEnabled) {
      containerRef.current?.querySelectorAll('[data-animate="headline-word"]').forEach((word) => {
        (word as HTMLElement).style.opacity = '1';
        (word as HTMLElement).style.transform = 'translateY(0)';
      });
      if (visualRef.current) {
        visualRef.current.style.opacity = '1';
        visualRef.current.style.transform = 'scale(1)';
      }
      return;
    }

    if (!containerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLSpanElement>('[data-animate="headline-word"]');
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 1.2}`,
          pin: true,
          anticipatePin: 1
        }
      });

      tl.fromTo(
        words,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out' }
      )
        .fromTo(
          '.hero-subcopy',
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.2'
        )
        .fromTo(
          visualRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section id="hero" ref={containerRef} className="hero-gradient section-shell flex min-h-[120vh] flex-col items-center justify-center rounded-[3rem] border border-white/30 bg-white/60 text-center shadow-lg shadow-brand-500/10">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-brand-600">Scroll Story Platform</p>
      <h1 className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-2 font-display text-5xl font-semibold leading-tight text-neutral-900 md:text-6xl">
        {headlineWords.map((word) => (
          <span key={word} data-animate="headline-word" className="inline-block">
            {word}
          </span>
        ))}
      </h1>
      <p className="hero-subcopy mt-8 max-w-2xl text-lg text-neutral-600">
        스크롤 한 번으로 스토리를 전달하세요. 타임라인과 인터랙션이 콘텐츠 이해를 돕도록 설계되었습니다.
      </p>
      <div
        ref={visualRef}
        className="mt-12 flex w-full max-w-3xl items-center justify-center rounded-3xl border border-white/40 bg-gradient-to-br from-brand-50 to-white p-8 shadow-inner shadow-brand-500/20"
        aria-hidden
      >
        <div className="aspect-video w-full rounded-2xl bg-[radial-gradient(circle_at_30%_30%,rgba(43,107,255,0.25),transparent),linear-gradient(140deg,rgba(43,107,255,0.1),transparent)]" />
      </div>
    </section>
  );
};
