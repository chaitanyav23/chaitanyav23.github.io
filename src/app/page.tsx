import { HeroSection } from '@/components/hero/HeroSection';
import { ResearchShowcase } from '@/components/research/ResearchShowcase';
import { ExperienceTimeline } from '@/components/experience/ExperienceTimeline';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { LeadershipSection } from '@/components/leadership/LeadershipSection';
import { AboutSection } from '@/components/about/AboutSection';
import { SkillsMatrix } from '@/components/skills/SkillsMatrix';
import { WritingSection } from '@/components/writing/WritingSection';
import { ContactSection } from '@/components/contact/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ResearchShowcase />
      <ExperienceTimeline compact />
      <ProjectsExplorer />
      <LeadershipSection />
      <AboutSection />
      <SkillsMatrix />
      <WritingSection />
      <ContactSection />
    </>
  );
}
