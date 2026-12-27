import { Section } from '@/components/atoms/section';
import { FlowFieldExperiment } from '@/components/ui/lab/flow-field';
import { PromptDeskExperiment } from '@/components/ui/lab/prompt-desk';
import { createMetadata } from '@/utils/metadata';

export const metadata = createMetadata({
  title: 'Lab – Mani Ramezanpour',
  description: 'Small, playable experiments I build with AI.',
  exactUrl: 'https://manirmp.tech/lab',
  keywords: ['lab', 'experiments', 'ai', 'creative coding', 'canvas'],
});

export default function LabPage() {
  return (
    <>
      <Section id={'lab'} className={'gap-3'}>
        <h1>Lab</h1>
        <p className={'max-w-nice'}>
          Small experiments I build with AI, live on the page for you to play
          with.
        </p>
      </Section>
      <PromptDeskExperiment />
      <FlowFieldExperiment />
    </>
  );
}
