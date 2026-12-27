'use client';

import { useState } from 'react';

import { Icon } from '@/components/atoms/icon';
import { Img } from '@/components/atoms/img';
import { Link } from '@/components/atoms/link';
import type { Project } from '@/content';
import { hexToRgb } from '@/utils/color';
import cx from '@/utils/cx';
import { getUrlDomain } from '@/utils/domain';

const arrowPath = 'M5,17.59L15.59,7H9V5H19V15H17V8.41L6.41,19L5,17.59Z';

const hostLabels: Record<string, string> = {
  'github.com': 'GitHub',
  't.me': 'Telegram',
};

const getLabel = (project: Project) => {
  if (project.caseStudy) return 'Case study';
  const domain = getUrlDomain(project.url, true) || '';
  return hostLabels[domain] || domain;
};

const getTint = (project: Project) =>
  hexToRgb(project.darkColor || project.color, 1, true) || undefined;

const ProjectIcon = ({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) => (
  <Img
    src={`/media/projects/${project.icon}`}
    alt={''}
    width={96}
    height={96}
    blurDataURL={project.iconMeta?.blurDataURL}
    placeholder={project.iconMeta?.placeholder}
    className={cx('shrink-0 rounded-3 object-contain', className)}
  />
);

export const ProjectList = ({ projects }: { projects: Array<Project> }) => {
  const [active, setActive] = useState(0);

  return (
    <div className={'grid items-center gap-8 tablet-md:grid-cols-[1fr_18rem]'}>
      <ul className={'flex list-none flex-col p-0'}>
        {projects.map((project, index) => (
          <li
            key={project.name}
            className={'border-b border-divider last:border-b-0'}
          >
            <Link
              title={project.name}
              href={
                project.caseStudy
                  ? `/projects/${project.caseStudy}`
                  : project.url
              }
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={cx(
                'group/row flex items-center gap-4 py-4 no-underline',
                'font-normal text-secondary-txt',
                'hocus:text-secondary-txt',
              )}
              data-umami-event={'View project'}
              data-umami-event-project={project.name}
            >
              <ProjectIcon
                project={project}
                className={'size-11 tablet-md:hidden'}
              />
              <span className={'flex min-w-0 flex-1 flex-col gap-1'}>
                <span
                  className={cx(
                    'text-md font-bold text-primary-txt transition-colors',
                    index === active && 'tablet-md:text-accent',
                  )}
                >
                  {project.name}
                </span>
                <span className={'line-clamp-2 text-2xs'}>
                  {project.description}
                </span>
                <span className={'text-3xs text-tertiary-txt'}>
                  {getLabel(project)}
                </span>
              </span>
              <Icon
                path={arrowPath}
                className={cx(
                  'size-5 shrink-0 transition-transform',
                  'motion-safe:group-hocus/row:translate-x-0.5',
                  'motion-safe:group-hocus/row:-translate-y-0.5',
                )}
              />
            </Link>
          </li>
        ))}
      </ul>

      {/* Decorative: everything it shows is already in the list. */}
      <div
        aria-hidden={'true'}
        className={'relative hidden aspect-[4/3] tablet-md:block'}
      >
        {projects.map((project, index) => (
          <div
            key={project.name}
            data-active={index === active}
            style={{ ['--tint' as string]: getTint(project) }}
            className={cx(
              'absolute inset-0 grid place-items-center overflow-hidden',
              'rounded-4 bg-[rgba(var(--tint)/0.18)]',
              'transition duration-300 motion-reduce:transition-none',
              index === active
                ? 'opacity-100'
                : 'opacity-0 motion-safe:scale-95',
            )}
          >
            {project.preview ? (
              <Img
                src={`/media/projects/${project.preview}`}
                alt={''}
                fill
                sizes={'288px'}
                quality={85}
              />
            ) : (
              <ProjectIcon project={project} className={'size-24'} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
