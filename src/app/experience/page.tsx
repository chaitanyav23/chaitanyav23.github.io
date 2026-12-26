import type { Metadata } from 'next';
import { ExperienceTimeline } from '@/components/experience/ExperienceTimeline';
import { LeadershipSection } from '@/components/leadership/LeadershipSection';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Engineering and research internships at EXL, Cyber Chakra Technology, and Pinnacle, plus leadership at the BIS Student Chapter, IIT Kanpur.',
};

export default function ExperiencePage() {
  return (
    <div className="pt-16 sm:pt-20">
      <ExperienceTimeline headingAs="h1" />
      <LeadershipSection />
    </div>
  );
}
