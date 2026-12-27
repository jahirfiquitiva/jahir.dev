/* eslint-disable max-len */
import NextLink from 'next/link';

import photo from '@/assets/images/photo.jpg';
import { Icon } from '@/components/atoms/icon';
import { Img } from '@/components/atoms/img';
import { github } from '@/components/icons';
import { RESUME_URL } from '@/components/ui/about/experience';
import { CONTACT_EMAIL } from '@/constants';
import cx from '@/utils/cx';

import { Globe } from './globe';
import { LocalTime } from './local-time';

const arrowUpRight = 'M7 17 17 7M8 7h9v9';

const socials = [
  { title: 'GitHub', href: 'https://github.com/maniramezanpour', path: github },
  {
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mani-ramezanpour-618602449/',
    path: 'M21 21v-7.2c0-2.4-2-4.4-4.4-4.4-1.1 0-2.5.7-3.1 1.8V9.7H9.7V21h3.8v-6.7c0-1 .8-1.9 1.9-1.9 1 0 1.9.8 1.9 1.9V21H21M5.3 7.6c1.3 0 2.3-1 2.3-2.3C7.6 4 6.5 3 5.3 3 4 3 3 4 3 5.3c0 1.2 1 2.3 2.3 2.3M7.2 21V9.7H3.4V21h3.8z',
  },
  {
    title: 'X',
    href: 'https://twitter.com/manirmps',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    title: 'Instagram',
    href: 'https://instagram.com/manirmps',
    path: 'M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7Z',
  },
  {
    title: 'YouTube',
    href: 'https://www.youtube.com/@kilobitlab',
    path: 'M10,15L15.19,12L10,9V15M21.56,7.17C21.69,7.64 21.78,8.27 21.84,9.07C21.91,9.87 21.94,10.56 21.94,11.16L22,12C22,14.19 21.84,15.8 21.56,16.83C21.31,17.73 20.73,18.31 19.83,18.56C19.36,18.69 18.5,18.78 17.18,18.84C15.88,18.91 14.69,18.94 13.59,18.94L12,19C7.81,19 5.2,18.84 4.17,18.56C3.27,18.31 2.69,17.73 2.44,16.83C2.31,16.36 2.22,15.73 2.16,14.93C2.09,14.13 2.06,13.44 2.06,12.84L2,12C2,9.81 2.16,8.2 2.44,7.17C2.69,6.27 3.27,5.69 4.17,5.44C4.64,5.31 5.5,5.22 6.82,5.16C8.12,5.09 9.31,5.06 10.41,5.06L12,5C16.19,5 18.8,5.16 19.83,5.44C20.73,5.69 21.31,6.27 21.56,7.17Z',
  },
];

const Arrow = ({ className }: { className?: string }) => (
  <svg
    viewBox={'0 0 24 24'}
    aria-hidden={'true'}
    className={cx('size-4 fill-none stroke-current', className)}
    strokeWidth={2}
    strokeLinecap={'round'}
    strokeLinejoin={'round'}
  >
    <path d={arrowUpRight} />
  </svg>
);

const pillBase = cx(
  'inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-full',
  'font-mono text-[0.78rem] font-semibold uppercase tracking-[0.18em] no-underline',
  'transition-[background-color,color,border-color,transform] duration-300 ease-out',
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
  'active:scale-[0.97]',
);

const SocialRail = ({ className }: { className?: string }) => (
  <ul className={cx('flex items-center gap-1', className)}>
    {socials.map((social) => (
      <li key={social.title}>
        <a
          href={social.href}
          title={social.title}
          target={'_blank'}
          rel={'noopener noreferrer'}
          className={cx(
            'grid place-items-center size-10 rounded-full no-underline',
            'text-tertiary-txt hocus:text-accent hocus:bg-toolbar-highlight',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent',
          )}
        >
          <Icon path={social.path} className={'size-[1.15rem]'} />
          <span className={'sr-only'}>{social.title}</span>
        </a>
      </li>
    ))}
  </ul>
);

export const Intro = () => {
  return (
    <section
      id={'intro'}
      aria-labelledby={'intro-title'}
      className={cx(
        'hero relative isolate overflow-hidden',
        'w-screen ml-[calc(50%-50vw)] -mt-28 tablet-md:-mt-32',
        'pt-28 tablet-md:pt-36 pb-10 desktop:pb-0',
        'desktop:min-h-[min(100svh,64rem)]',
      )}
    >
      <div className={'hero-grid'} aria-hidden={'true'} />

      <SocialRail
        className={cx(
          'hidden desktop-lg:flex flex-col absolute left-5 bottom-10 z-2',
          'after:content-[""] after:w-px after:h-14 after:bg-divider after:mt-3',
        )}
      />

      <div
        className={cx(
          'relative z-1 mx-auto w-full max-w-[82rem] px-4 tablet-sm:px-8 desktop-lg:px-20',
        )}
      >
        <h1
          id={'intro-title'}
          className={cx(
            'hero-title !block !font-display !font-black uppercase text-primary-txt',
            '!text-[clamp(3rem,8.2vw,8.75rem)] leading-[0.86] tracking-[-0.005em]',
            'font-condensed',
          )}
        >
          <span className={'hero-line'}>
            <span>Full-stack</span>
          </span>
          <span className={'hero-line'}>
            <span>Software engineer</span>
          </span>
        </h1>

        <div
          className={cx(
            'mt-6 tablet-sm:mt-8 flex flex-wrap items-center gap-x-8 gap-y-3',
            'font-mono text-[0.72rem] uppercase tracking-[0.16em] text-tertiary-txt',
          )}
        >
          <span className={'inline-flex items-center gap-2.5 text-primary-txt'}>
            <span className={'relative flex size-2'} aria-hidden={'true'}>
              <span
                className={
                  'absolute inset-0 rounded-full bg-accent motion-safe:animate-ping opacity-60'
                }
              />
              <span className={'relative size-2 rounded-full bg-accent'} />
            </span>
            Available for new projects
          </span>
          <span className={'inline-flex items-center gap-2'}>
            Netherlands <LocalTime />
          </span>
          <a
            href={RESUME_URL}
            target={'_blank'}
            rel={'noopener noreferrer'}
            title={'Open resume'}
            className={cx(
              'tablet-md:ml-auto inline-flex items-center gap-1.5 no-underline',
              'text-accent hocus:text-accent-dark',
            )}
            data-umami-event={'Resume'}
          >
            Recruiter? Read the 30-second summary
            <Arrow className={'size-3.5'} />
          </a>
        </div>

        <div
          className={cx(
            'relative mt-12 tablet-md:mt-16 grid gap-10',
            'desktop:grid-cols-[minmax(0,34rem)_1fr] desktop:min-h-[26rem]',
          )}
        >
          <div className={'flex flex-col gap-7'}>
            <p
              className={
                'text-lg tablet-sm:text-xl leading-relaxed text-secondary-txt max-w-[32ch]'
              }
            >
              I build the backend systems and web apps behind products people
              use every day. Fast, accessible and easy to maintain.
            </p>

            <p className={'flex gap-3 text-xs leading-relaxed max-w-[46ch]'}>
              <svg
                viewBox={'0 0 24 24'}
                aria-hidden={'true'}
                className={'size-5 shrink-0 mt-0.5 fill-accent'}
              >
                <path
                  d={
                    'M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4Zm-1.4 15.2-3.9-3.9 1.4-1.4 2.5 2.5 5.7-5.7 1.4 1.4-7.1 7.1Z'
                  }
                />
              </svg>
              <span className={'text-tertiary-txt'}>
                <strong className={'text-primary-txt font-semibold'}>
                  Backend first.
                </strong>{' '}
                Most recently I built services behind the Sportmonks sports data
                API, used by developers around the world.
              </span>
            </p>

            <div className={'flex flex-wrap gap-3 pt-1'}>
              <NextLink
                href={'/projects'}
                className={cx(
                  pillBase,
                  'bg-accent text-on-accent hocus:bg-accent-dark',
                )}
                data-umami-event={'See my work'}
              >
                See my work
                <Arrow />
              </NextLink>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=New%20project`}
                className={cx(
                  pillBase,
                  'border border-divider text-primary-txt',
                  'hocus:border-accent hocus:text-accent',
                )}
                data-umami-event={'Start a project'}
              >
                Start a project
              </a>
            </div>

            <SocialRail className={'desktop-lg:hidden -ml-2.5'} />
          </div>

          <Globe
            className={cx(
              'w-[min(100%,30rem)] mx-auto mt-4',
              'desktop:absolute desktop:mt-0 desktop:right-0 desktop:-bottom-[22rem]',
              'desktop:w-[min(50vw,46rem)]',
              'desktop:[mask-image:linear-gradient(to_bottom,#000_55%,transparent_72%)]',
            )}
            label={
              <span
                className={cx(
                  'flex items-center gap-2.5 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-4',
                  'bg-background',
                  'ring-1 ring-[color-mix(in_srgb,var(--color-accent)_45%,transparent)]',
                  'text-3xs font-medium text-primary-txt shadow-[0_8px_24px_-8px_rgb(0_0_0/0.5)]',
                )}
              >
                <Img
                  src={photo}
                  alt={'Photo of Mani Ramezanpour'}
                  width={64}
                  height={64}
                  priority
                  className={'size-8 rounded-full'}
                />
                Based in the Netherlands
              </span>
            }
          />
        </div>
      </div>
    </section>
  );
};
