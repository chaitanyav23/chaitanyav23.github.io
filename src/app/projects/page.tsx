import type { Metadata } from 'next';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Filterable engineering and research case studies: BazaarLens, FINN, EXL Speech Intelligence, ConvoFuse, VitalEye, TBL_JHTDB, Padfoot, Early Bodycam Escalation Demo, and Campus Duo.',
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Projects"
          title="Case studies across AI, speech, multimodal ML, and systems."
          description="Every project lists its real status, personal contribution, verified evaluation results, and explicit limitations."
        />
      </div>
      <ProjectsExplorer showHeading={false} />
    </div>
  );
}
