'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '@/components/lib/motion-context';

const stats = [
  { label: '전환율 상승', value: 38, suffix: '%' },
  { label: 'UX 실험', value: 124, suffix: '건' },
  { label: '평균 LCP', value: 1.9, suffix: 's' }
];

const logos = ['Pulse', 'Atomic', 'Layline', 'Glossier Lab', 'Ground'];

export const SocialProofSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useMotion();

  useEffect(() => {
    if (!sectionRef.current) return;

    if (!motionEnabled) {
      sectionRef.current.querySelectorAll('[data-animate="stat"]').forEach((stat) => {
        const element = stat as HTMLElement;
        const target = element.dataset.target ?? '';
        const suffix = element.dataset.suffix ?? '';
        const valueNode = element.querySelector<HTMLElement>('[data-role="value"]');
        const suffixNode = element.querySelector<HTMLElement>('[data-role="suffix"]');
        if (valueNode) valueNode.textContent = target;
        if (suffixNode) suffixNode.textContent = suffix;
        element.setAttribute('aria-label', `${element.dataset.label ?? ''} ${target}${suffix}`);
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    sectionRef.current.querySelectorAll('[data-animate="stat"]').forEach((stat) => {
      const element = stat as HTMLElement;
      const suffix = element.dataset.suffix ?? '';
      const valueNode = element.querySelector<HTMLElement>('[data-role="value"]');
      const suffixNode = element.querySelector<HTMLElement>('[data-role="suffix"]');
      if (valueNode) valueNode.textContent = '0';
      if (suffixNode) suffixNode.textContent = suffix;
      element.setAttribute('aria-label', `${element.dataset.label ?? ''} 0${suffix}`);
    });

    const triggers: ScrollTrigger[] = [];
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-animate="stat"]').forEach((element) => {
        const target = parseFloat(element.dataset.target ?? '0');
        const suffix = element.dataset.suffix ?? '';
        const obj = { value: 0 };
        const valueNode = element.querySelector<HTMLElement>('[data-role="value"]');
        const suffixNode = element.querySelector<HTMLElement>('[data-role="suffix"]');

        const trigger = ScrollTrigger.create({
          trigger: element,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              value: target,
              duration: 1,
              ease: 'none',
              onUpdate: () => {
                const formatted = suffix === 's' ? obj.value.toFixed(1) : Math.round(obj.value).toString();
                if (valueNode) valueNode.textContent = formatted;
                if (suffixNode) suffixNode.textContent = suffix;
                element.setAttribute('aria-label', `${element.dataset.label ?? ''} ${formatted}${suffix}`);
              }
            });
          }
        });
        triggers.push(trigger);
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [motionEnabled]);

  return (
    <section id="social-proof" ref={sectionRef} className="section-shell">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="section-heading">성과로 증명된 인터랙션</h2>
          <p className="section-subheading">
            데이터 수집부터 최적화까지, 스토리 기반 랜딩은 실험 가능한 지표 개선으로 이어집니다.
          </p>
          <dl className="mt-8 grid gap-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="stat-label">{stat.label}</dt>
                <dd
                  className="stat-value"
                  data-animate="stat"
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                  data-label={stat.label}
                  aria-label={`${stat.label} ${stat.value}${stat.suffix}`}
                >
                  <span data-role="value">0</span>
                  <span data-role="suffix" className="ml-1 text-2xl text-brand-600">
                    {stat.suffix}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-100 bg-white/70 p-6 shadow-inner">
          <div className="marquee" aria-hidden>
            {logos.concat(logos).map((logo, index) => (
              <span key={`${logo}-${index}`} className="text-lg font-semibold text-neutral-500">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
