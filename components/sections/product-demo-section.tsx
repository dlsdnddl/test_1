'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotion } from '@/components/lib/motion-context';

const captions = [
  {
    title: '360° 프레임 뷰',
    description: '시퀀스 이미지가 가벼운 용량으로 제품의 각도를 자연스럽게 보여줍니다.'
  },
  {
    title: '포커스 하이라이트',
    description: '스크롤에 맞춰 주요 기능 영역이 강조되어 이해를 돕습니다.'
  },
  {
    title: 'CTA 인게이지먼트',
    description: '단계 마다 CTA가 변주되어 사용자의 행동을 유도합니다.'
  }
];

const generateFrames = (count: number) =>
  Array.from({ length: count }, (_, index) => {
    const hue = 205 + index * (160 / count);
    return `linear-gradient(135deg, hsl(${hue}, 85%, 65%), hsl(${(hue + 30) % 360}, 75%, 60%))`;
  });

export const ProductDemoSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const captionsRef = useRef<HTMLDivElement[]>([]);
  const { motionEnabled } = useMotion();
  const frames = useMemo(() => generateFrames(90), []);
  const [activeCaption, setActiveCaption] = useState(0);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || !frameRef.current) return;

    if (!motionEnabled) {
      frameRef.current.style.backgroundImage = frames[frames.length - 1];
      setActiveCaption(captions.length - 1);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    if (frameRef.current) {
      frameRef.current.style.backgroundImage = frames[0];
    }
    setActiveCaption(0);

    const triggers: ScrollTrigger[] = [];
    const ctx = gsap.context(() => {
      const totalFrames = frames.length - 1;
      const proxy = { frame: 0 };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: '+=200%',
          scrub: true,
          pin: true,
          anticipatePin: 1
        }
      });
      if (timeline.scrollTrigger) {
        triggers.push(timeline.scrollTrigger);
      }

      timeline.to(proxy, {
        frame: totalFrames,
        ease: 'none',
        onUpdate: () => {
          const currentFrame = Math.round(proxy.frame);
          if (frameRef.current) {
            frameRef.current.style.backgroundImage = frames[currentFrame];
          }
          const captionIndex = Math.min(captions.length - 1, Math.floor((currentFrame / totalFrames) * captions.length));
          setActiveCaption(captionIndex);
        }
      });

      captionsRef.current.forEach((caption, index) => {
        timeline.fromTo(
          caption,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
          index === 0 ? 0 : `>-=0.2`
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [frames, motionEnabled]);

  return (
    <section id="product-demo" ref={sectionRef} className="section-shell">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-brand-600">Product demo</p>
          <h2 className="section-heading mt-4">스크롤과 함께 완성되는 제품 투어</h2>
          <p className="section-subheading">
            무거운 동영상 대신 이미지 시퀀스를 활용해 빠르게 로드되면서도 풍부한 인터랙션을 제공합니다.
          </p>
          <div className="mt-10 space-y-6">
            {captions.map((caption, index) => (
              <div
                key={caption.title}
                ref={(el) => {
                  if (el) captionsRef.current[index] = el;
                }}
                className={`rounded-2xl border border-neutral-100 bg-white/70 p-5 shadow-sm transition ${
                  index === activeCaption ? 'ring-2 ring-brand-500 ring-offset-2 ring-offset-neutral-50' : 'opacity-60'
                }`}
              >
                <h3 className="text-lg font-semibold text-neutral-900">{caption.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{caption.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div
          ref={frameRef}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-[2.5rem] border border-white/50 bg-neutral-100 shadow-xl shadow-brand-500/20"
          aria-label="제품 시퀀스"
        >
          <div className="absolute inset-6 rounded-[2rem] bg-white/40 backdrop-blur" />
        </div>
      </div>
    </section>
  );
};
