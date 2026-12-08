import dynamic from 'next/dynamic';
import { TracedHero } from '@/components/sections/TracedHero';
import { CraftSection } from '@/components/sections/CraftSection';

const WhyRevealSection = dynamic(
  () => import('@/components/sections/WhyRevealSection').then((m) => m.WhyRevealSection),
  { ssr: true }
);
const DifferenceCarousel = dynamic(
  () => import('@/components/sections/DifferenceCarousel').then((m) => m.DifferenceCarousel),
  { ssr: true }
);
const TracedWorkflowSection = dynamic(
  () => import('@/components/sections/TracedWorkflowSection').then((m) => m.TracedWorkflowSection),
  { ssr: true }
);
const NewsletterBox = dynamic(
  () => import('@/components/sections/NewsletterBox').then((m) => m.NewsletterBox),
  { ssr: true }
);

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
