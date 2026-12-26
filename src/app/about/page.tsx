import type { Metadata } from 'next';
import { AboutSection } from '@/components/about/AboutSection';
import { SkillsMatrix } from '@/components/skills/SkillsMatrix';
import { LeadershipSection } from '@/components/leadership/LeadershipSection';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Chaitanya Vishnoi — B.Tech. Computer Science and Engineering undergraduate at IIT Kanpur, expected graduation 2027.',
};

export default function AboutPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <AboutSection includeGallery headingAs="h1" />
      <LeadershipSection />
      <SkillsMatrix />
    </div>
  );
}
