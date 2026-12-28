import type { Metadata } from 'next';
import { ResearchShowcase } from '@/components/research/ResearchShowcase';
import { InteractivePipeline } from '@/components/diagrams/InteractivePipeline';
import { DiagramFrame } from '@/components/diagrams/DiagramFrame';

export const metadata: Metadata = {
  title: 'Research',
  description:
    'First-author publication arXiv:2607.24958 (Towards Operational Conversational Intelligence) and independent ConvoFuse multi-view speaker representation research.',
};

export default function ResearchPage() {
  return (
    <div className="pt-16 sm:pt-20">
      <ResearchShowcase expanded headingAs="h1" />
      <section className="mx-auto max-w-6xl space-y-8 px-5 pb-16 sm:px-8">
        <InteractivePipeline diagramKey="exl-dual-path" />
        <DiagramFrame
          src="/diagrams/convofuse-pipeline.svg"
          alt="ConvoFuse multi-view speaker representation pipeline"
          caption="ConvoFuse multi-view architecture: TitaNet-Large on DeepFilterNet3-enhanced audio fused with WeSpeaker ResNet293-LM on raw mono audio, word-level attribution, and safeguarded LG-TPST refinement."
        />
      </section>
    </div>
  );
}
