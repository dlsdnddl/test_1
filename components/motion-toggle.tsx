'use client';

import { useMotion } from './lib/motion-context';

export const MotionToggle = () => {
  const { motionEnabled, systemPrefersReduced, toggleMotion } = useMotion();
  const pressed = !motionEnabled;
  const label = pressed ? '모션 켜기' : '모션 끄기';
  const description = systemPrefersReduced
    ? '시스템에서 모션 감소를 요청했습니다.'
    : '애니메이션이 정보 전달을 방해한다면 끌 수 있습니다.';

  return (
    <button
      type="button"
      className="motion-toggle focus-ring"
      aria-pressed={pressed}
      onClick={toggleMotion}
    >
      <span aria-hidden>{pressed ? '🔇' : '✨'}</span>
      <span className="flex flex-col text-left">
        <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Motion</span>
        <span className="text-sm font-medium text-neutral-900">{label}</span>
        <span className="text-[11px] text-neutral-500">{description}</span>
      </span>
    </button>
  );
};
