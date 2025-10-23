import { HeroSection } from '@/components/sections/hero-section';
import { StoryOneSection } from '@/components/sections/story-one-section';
import { StoryTwoSection } from '@/components/sections/story-two-section';
import { ProductDemoSection } from '@/components/sections/product-demo-section';
import { SocialProofSection } from '@/components/sections/social-proof-section';
import { CtaSection } from '@/components/sections/cta-section';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <StoryOneSection />
      <StoryTwoSection />
      <ProductDemoSection />
      <SocialProofSection />
      <CtaSection />
    </main>
  );
}
