import { Icon } from '@/components/atoms/icon';
import { Link } from '@/components/atoms/link';
import { LinkButton } from '@/components/atoms/link-button';
import { Section } from '@/components/atoms/section';
import { StaggerItem, StaggerList } from '@/components/motion/reveal';
import { projects as allProjects } from '@/content';
import { getColoredTextClasses } from '@/utils/colored-text';
import cx from '@/utils/cx';

import { ProjectItem } from './item';

interface ProjectsListProps {
  title: string;
  featuredOnly?: boolean;
}

const projects = allProjects.sort((a, b) => a.order - b.order);
export const ProjectsList = (props: ProjectsListProps) => {
  const filteredProjects = props.featuredOnly
    ? projects.filter((it) => !it.hide)
    : projects;
  const Heading = props.featuredOnly ? 'h2' : 'h1';
  return (
    <Section id={'projects'} className={'gap-6'}>
      <div
        className={cx(
          'w-full flex flex-col items-start gap-4',
          'mobile-md:flex-row mobile-md:items-center mobile-md:justify-between',
        )}
      >
        <Heading className={getColoredTextClasses('purple')}>
          {props.title}
        </Heading>
        {props.featuredOnly ? (
          <LinkButton
            title={'View all'}
            href={'/projects'}
            className={cx(
              'pr-3.5',
              'justify-center max-mobile-md:flex-1',
              'mobile-md:self-start mobile-md:justify-start',
            )}
            data-umami-event={'View all projects'}
          >
            <Icon
              className={'size-5'}
              path={
                'M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z'
              }
            />
            <span>View all</span>
          </LinkButton>
        ) : null}
      </div>
      {!props.featuredOnly && (
        <aside
          aria-label={'Note about project availability'}
          className={cx(
            'flex items-start gap-3 p-4 rounded-2.5',
            'border border-divider bg-toolbar',
          )}
        >
          <Icon
            className={'size-5 shrink-0 mt-0.5 text-accent'}
            path={
              // eslint-disable-next-line max-len
              'M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z'
            }
          />
          <p className={'text-sm text-secondary-txt'}>
            <strong className={'font-medium text-primary-txt'}>
              Some projects may no longer load.
            </strong>{' '}
            A few were built for clients whose contracts have ended, and others
            have since been taken offline. If a link doesn&apos;t work,{' '}
            <Link title={'Contact Mani'} href={'/about#contact'}>
              get in touch
            </Link>{' '}
            and I&apos;ll happily tell you more about the project.
          </p>
        </aside>
      )}
      <StaggerList>
        {filteredProjects.map((project) => (
          <StaggerItem key={project.name}>
            <ProjectItem project={project} />
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
};
