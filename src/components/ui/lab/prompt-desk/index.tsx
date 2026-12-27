'use client';

import dynamic from 'next/dynamic';

import { Section } from '@/components/atoms/section';

// Three.js is heavy and needs the DOM, so it only loads in the browser here.
const PromptDeskV1 = dynamic(
  () => import('./v1').then((module) => module.PromptDeskV1),
  {
    ssr: false,
    loading: () => <div className={'h-[25rem] tablet-sm:h-[33rem]'} />,
  },
);

export const PromptDeskExperiment = () => (
  <Section id={'prompt-desk'}>
    <div className={'flex flex-col gap-1'}>
      <h2 className={'text-xl font-semibold'}>Prompt desk</h2>
      <p className={'text-2xs text-secondary-txt'}>
        A 3D PC that types its own prompts. Write one yourself, or click the
        keys. It only types: nothing is sent to an AI.
      </p>
    </div>
    <div
      className={'overflow-hidden rounded-5 border border-divider bg-toolbar'}
    >
      <PromptDeskV1 />
    </div>
  </Section>
);
