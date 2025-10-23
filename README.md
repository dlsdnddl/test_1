# Scroll Story Landing

React(Next.js) + GSAP ScrollTrigger를 사용한 섹션 기반 스크롤 스토리텔링 랜딩 페이지 예시입니다. 주요 기능은 다음과 같습니다.

- Hero 섹션 pin(120vh) + 단어 단위 타이핑 페이드
- Story 섹션 문제 정의/해결 로드맵 애니메이션(스태거, scrub)
- Product Demo 이미지 시퀀스 스크럽 + 200vh 핀
- Social Proof 카운트업 + 로고 마르퀴 once 애니메이션
- CTA 카드 진입 페이드 및 hover 마이크로 인터랙션
- Motion 토글 + prefers-reduced-motion 연동(사용자 설정 로컬 저장)

## 사용 방법

```bash
pnpm install # 또는 npm/yarn 설치 후 실행
pnpm dev
```

브라우저 DevTools Performance 탭으로 60fps 여부를 확인하고, `chrome://flags/#smooth-scrolling` 설정을 활용해 스크롤 테스트를 진행할 수 있습니다.

## 접근성/성능 체크 리스트

- `prefers-reduced-motion` 활성화 시 모든 모션이 정적으로 전환됩니다.
- ScrollTrigger 리스너 및 타임라인은 언마운트 시 자동 해제됩니다.
- 텍스트 대비 4.5:1 이상, LCP 개선을 위한 시퀀스 경량화(gradient placeholder) 적용.

## 폴더 구조

```
app/
  layout.tsx
  page.tsx
components/
  lib/
  sections/
public/
```

`components/sections` 하위에서 섹션별 애니메이션을 관리하며, `MotionProvider`에서 모션 토글 상태와 시스템 선호도를 관리합니다.
