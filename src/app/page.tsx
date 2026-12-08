import { TracedHero } from '@/components/sections/TracedHero';
import { WhyRevealSection } from '@/components/sections/WhyRevealSection';
import { DifferenceCarousel } from '@/components/sections/DifferenceCarousel';
import { TracedWorkflowSection } from '@/components/sections/TracedWorkflowSection';
import { CraftSection } from '@/components/sections/CraftSection';
import { NewsletterBox } from '@/components/sections/NewsletterBox';

export default function HomePage() {
  return (
    <div className="relative">
      <TracedHero />
      <WhyRevealSection />
      <DifferenceCarousel />
      <TracedWorkflowSection />
      <CraftSection />
      <div className="bg-[#F7F5F2] pb-8">
        <NewsletterBox />
      </div>
    </div>
  );
}
