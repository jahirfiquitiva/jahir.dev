'use client';

import { useEffect, useState } from 'react';

import { Link } from '@/components/atoms/link';
import { Section } from '@/components/atoms/section';
import cx from '@/utils/cx';

import {
  NutriNestDemo,
  SESSION_SECONDS,
  ShapeFormerDemo,
  TopNotchDemo,
} from './demos';

const projects = [
  {
    id: 'shapeformer',
    name: 'ShapeFormer',
    description:
      // eslint-disable-next-line max-len
      'A sensor reading drifts as the rig warms up. Adjust the temperature and see the firmware compensation bring it back.',
    href: '/projects/shapeformer',
  },
  {
    id: 'nutrinest',
    name: 'NutriNest',
    description:
      'Scale a sample meal and watch its nutrition totals update with each serving.',
    href: 'https://github.com/maniramezanpour',
  },
  {
    id: 'topnotch',
    name: 'TopNotch',
    description:
      // eslint-disable-next-line max-len
      'Start a focus session and see how a Dynamic Island style activity can stay visible while you work.',
    href: 'https://github.com/ManiRamezanpour/TopNotch',
  },
] as const;

type ProjectId = (typeof projects)[number]['id'];

export const ProjectPlayground = () => {
  const [activeProject, setActiveProject] = useState<ProjectId>('shapeformer');
  const [temperature, setTemperature] = useState(25);
  const [servings, setServings] = useState(1);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS);

  useEffect(() => {
    if (!timerRunning || secondsLeft === 0) {
      if (secondsLeft === 0) setTimerRunning(false);
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerRunning, secondsLeft]);

  const project = projects.find((item) => item.id === activeProject)!;

  return (
    <Section id={'playground'} className={'gap-6'}>
      <div className={'flex flex-col gap-1'}>
        <h2 className={'text-xl font-semibold'}>Play with a project</h2>
        <p className={'text-2xs text-tertiary-txt'}>
          Small, interactive previews of things I&apos;ve built.{' '}
          <Link title={'Lab'} href={'/lab'}>
            See my AI experiments in the lab
          </Link>
          .
        </p>
      </div>

      <div
        className={cx(
          'overflow-hidden rounded-5 ring-1 ring-inset ring-divider',
          'bg-toolbar',
        )}
      >
        <div
          className={
            'flex flex-wrap gap-2 border-b border-divider p-3 tablet-sm:p-4'
          }
          role={'tablist'}
          aria-label={'Choose a project demo'}
        >
          {projects.map((item) => (
            <button
              key={item.id}
              type={'button'}
              role={'tab'}
              id={`project-tab-${item.id}`}
              aria-controls={`project-panel-${item.id}`}
              aria-selected={activeProject === item.id}
              tabIndex={activeProject === item.id ? 0 : -1}
              onClick={() => setActiveProject(item.id)}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
                  return;
                }
                event.preventDefault();
                const currentIndex = projects.findIndex(
                  (project) => project.id === activeProject,
                );
                const direction = event.key === 'ArrowRight' ? 1 : -1;
                const nextIndex =
                  (currentIndex + direction + projects.length) %
                  projects.length;
                const nextProject = projects[nextIndex];
                setActiveProject(nextProject.id);
                document
                  .getElementById(`project-tab-${nextProject.id}`)
                  ?.focus();
              }}
              className={cx(
                'rounded-full border px-3 py-1.5 text-3xs font-medium transition-colors',
                activeProject === item.id
                  ? 'border-tint-border bg-tint-bg text-primary-txt'
                  : cx(
                      'border-divider text-secondary-txt',
                      'hocus:bg-toolbar-highlight hocus:text-primary-txt',
                    ),
              )}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div
          key={activeProject}
          id={`project-panel-${activeProject}`}
          role={'tabpanel'}
          aria-labelledby={`project-tab-${activeProject}`}
          className={'grid gap-6 p-4 tablet-sm:p-6 tablet-md:grid-cols-2'}
        >
          <div className={'flex flex-col items-start gap-4'}>
            <div>
              <h3 className={'mb-2 text-lg font-semibold text-primary-txt'}>
                {project.name}
              </h3>
              <p className={'text-2xs leading-relaxed text-secondary-txt'}>
                {project.description}
              </p>
            </div>
            <Link
              title={`View ${project.name}`}
              href={project.href}
              className={cx(
                'mt-auto inline-flex items-center gap-2 text-2xs font-medium',
                'text-primary-txt underline decoration-divider underline-offset-4',
                'hocus:decoration-primary-txt',
              )}
            >
              View project <span aria-hidden={'true'}>↗</span>
            </Link>
          </div>

          <div
            className={
              'min-h-56 rounded-4 border border-divider bg-background p-4'
            }
          >
            {activeProject === 'shapeformer' ? (
              <ShapeFormerDemo
                temperature={temperature}
                onTemperatureChange={setTemperature}
              />
            ) : null}

            {activeProject === 'nutrinest' ? (
              <NutriNestDemo
                servings={servings}
                onServingsChange={setServings}
              />
            ) : null}

            {activeProject === 'topnotch' ? (
              <TopNotchDemo
                running={timerRunning}
                secondsLeft={secondsLeft}
                onToggle={() => {
                  if (secondsLeft === 0) setSecondsLeft(SESSION_SECONDS);
                  setTimerRunning((running) => !running);
                }}
              />
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
};
