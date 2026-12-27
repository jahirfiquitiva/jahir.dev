'use client';

import { type ComponentType, useState } from 'react';

import { Section } from '@/components/atoms/section';
import cx from '@/utils/cx';

import { FlowFieldV1 } from './v1';

interface Version {
  id: string;
  summary: string;
  // The prompt exactly as it was written. Hidden until there is a real one.
  prompt?: string;
  Demo: ComponentType;
}

const versions: Array<Version> = [
  {
    id: 'v1',
    summary:
      // eslint-disable-next-line max-len
      'Particles follow an invisible field of angles and leave fading trails. Every pattern is random.',
    Demo: FlowFieldV1,
  },
];

export const FlowFieldExperiment = () => {
  const [activeId, setActiveId] = useState(versions[versions.length - 1].id);
  const { Demo, summary, prompt } = versions.find((v) => v.id === activeId)!;

  return (
    <Section id={'flow-field'}>
      <div className={'flex flex-col gap-1'}>
        <h2 className={'text-xl font-semibold'}>Flow-field generator</h2>
        <p className={'text-2xs text-secondary-txt'}>{summary}</p>
      </div>

      {versions.length > 1 ? (
        <div
          role={'group'}
          aria-label={'Choose a version'}
          className={'flex flex-wrap gap-2'}
        >
          {versions.map(({ id }) => (
            <button
              key={id}
              type={'button'}
              aria-pressed={id === activeId}
              onClick={() => setActiveId(id)}
              className={cx(
                'rounded-full border px-3 py-1.5',
                'text-3xs font-medium transition-colors',
                id === activeId
                  ? 'border-tint-border bg-tint-bg text-primary-txt'
                  : cx(
                      'border-divider text-secondary-txt',
                      'hocus:bg-toolbar-highlight hocus:text-primary-txt',
                    ),
              )}
            >
              {id}
            </button>
          ))}
        </div>
      ) : null}

      {prompt ? (
        <figure className={'flex flex-col gap-1'}>
          <figcaption className={'text-3xs text-tertiary-txt'}>
            My prompt for {activeId}
          </figcaption>
          <blockquote className={'text-xs text-primary-txt'}>
            {prompt}
          </blockquote>
        </figure>
      ) : null}

      <div
        className={'overflow-hidden rounded-5 border border-divider bg-toolbar'}
      >
        <Demo key={activeId} />
      </div>
    </Section>
  );
};
