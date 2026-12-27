import { Link } from '@/components/atoms/link';
import { Section } from '@/components/atoms/section';
import { SocialLinks } from '@/components/molecules/social-links';
import { Activity } from '@/components/ui/about/activity';
import { Contributions } from '@/components/ui/about/contributions';
import { Education } from '@/components/ui/about/education';
import { Experience } from '@/components/ui/about/experience';
import { Gallery } from '@/components/ui/about/gallery';
import { Skills } from '@/components/ui/about/skills';
import { Volunteering } from '@/components/ui/about/volunteering';
import cx from '@/utils/cx';
import { createMetadata } from '@/utils/metadata';

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  dateCreated: new Date('1997-01-28T18:30:00-05:00').toISOString(),
  dateModified: new Date().toISOString(),
  mainEntity: {
    '@id': '#main-author',
    '@type': 'Person',
    name: 'Mani Ramezanpour',
    alternateName: ['maniramezanpour', 'manidotdev'],
    description:
      'Passionate and creative full-stack software engineer based in Netherland',
    sameAs: [
      'https://github.com/Maniramezanpour',
      'https://www.linkedin.com/in/mani-ramezanpour-618602449/',
      'https://twitter.com/manirmps',
      'https://instagram.com/manirmps',
    ],
  },
});

/* eslint-disable max-len */
const careerChapters = [
  {
    period: '2021 – 2022',
    title: 'Getting started',
    paragraphs: [
      'My path into software began in high school, where I majored in Software Development and Networking. What started as curiosity about how websites and networks actually work quickly turned into the thing I wanted to spend my time on, inside and outside the classroom.',
      'In the summer of 2022 I joined Mehrotech accelerator as a front-end development intern. It was my first time writing code alongside a real team, with real reviews and deadlines, and it taught me that shipping something people use is very different from finishing an exercise.',
    ],
  },
  {
    period: '2023',
    title: 'From games to backends',
    paragraphs: [
      'At Minis Studio I worked as a game and JavaScript developer, which sharpened my eye for interaction, feedback, and the small details that make something feel good to use.',
      'Later that year I moved to the other side of the stack as a backend developer at Royan ICT, working on Tourino. Designing APIs and data models showed me how much of a product’s quality depends on the parts users never see.',
    ],
  },
  {
    period: '2024',
    title: 'Growing as an engineer',
    paragraphs: [
      'As a software developer at 8thsense, Inc., I took on broader responsibilities across projects and learned to work comfortably in a distributed, international team.',
      'In November 2024 I also started volunteering as a team manager and software developer for the Sampad association. Leading people, planning work, and supporting others to grow has become one of the most rewarding parts of my journey.',
    ],
  },
  {
    period: '2025 – Now',
    title: 'A new chapter in the Netherlands',
    paragraphs: [
      'In 2025 I moved to the Netherlands to continue my studies at Twente Pathway College. Alongside my studies I worked as a contract software engineer at Pouyabash Co and then as a software engineering intern at QuickSports.',
      'From October 2025 to December 2026 I was a backend developer intern at Sportmonks, where I worked on the services behind a sports data API used by developers around the world. Today I’m focused on building reliable backend systems, growing my full-stack skills, and finding new ways to combine software with hardware and AI tooling.',
    ],
  },
];
/* eslint-enable max-len */

export default function AboutPage() {
  return (
    <>
      <Section id={'about'} className={'gap-8'}>
        <div
          className={cx(
            'grid gap-6 border-b border-divider pb-8',
            'tablet-md:grid-cols-[1fr_auto] tablet-md:items-end',
          )}
        >
          <div className={'max-w-3xl'}>
            <p
              className={
                'mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-tertiary-txt'
              }
            >
              My story
            </p>
            <h1
              className={
                'mb-5 text-5xl font-bold leading-[1.05] tracking-tight tablet-sm:text-6xl'
              }
            >
              A little more <span className={'text-accent'}>about me.</span>
            </h1>
            <p
              className={
                'max-w-nice text-lg leading-relaxed text-secondary-txt'
              }
            >
              I&apos;m Mani Ramezanpour, a full-stack software developer based
              in{' '}
              <Link
                title={'The Netherlands'}
                href={'https://www.google.com/maps/place/Netherlands/'}
                data-umami-event={'Link to Netherlands map'}
              >
                the Netherlands 🇳🇱
              </Link>
              . I design and build web applications with a focus on performance,
              accessibility, and visual quality. My pronouns are he/they.
            </p>
          </div>
          <Link
            title={'Jump to education'}
            href={'#education'}
            className={cx(
              'text-sm font-medium text-secondary-txt underline decoration-divider',
              'underline-offset-4 hocus:text-primary-txt',
            )}
          >
            Education <span aria-hidden={'true'}>↓</span>
          </Link>
        </div>
        <Gallery />
        <div className={'grid gap-6 tablet-md:grid-cols-2 tablet-md:gap-10'}>
          <div className={'flex flex-col gap-3'}>
            <h2 className={'text-lg font-semibold'}>Thoughtful engineering</h2>
            <p className={'max-w-nice text-secondary-txt'}>
              I focus on details and love crafting software products that look
              great, work for everyone, and stay easy to maintain. My dedication
              to detail and technical excellence was tested through my
              participation in the{' '}
              <Link title={'WorldSkills'} href={'https://worldskills.org/'}>
                WorldSkills Competition
              </Link>{' '}
              in Web Technology.
            </p>
          </div>
          <div className={'flex flex-col gap-3'}>
            <h2 className={'text-lg font-semibold'}>How I work</h2>
            <p className={'max-w-nice text-secondary-txt'}>
              I enjoy taking on challenges and continuing to grow my skillset.
              Alongside web development, I explore embedded projects with
              Arduino and procedural content generation (PCG) design. I thrive
              in globally remote teams that value people and embrace trust,
              kindness, and inclusion.
            </p>
          </div>
        </div>
      </Section>
      <Section id={'career'} className={'gap-6'}>
        <div className={'flex flex-col gap-2'}>
          <p
            className={
              'text-xs font-semibold uppercase tracking-[0.2em] text-tertiary-txt'
            }
          >
            Career
          </p>
          <h2 className={'text-2xl font-semibold tracking-tight'}>
            How I got here
          </h2>
        </div>
        <ol className={'flex flex-col gap-8'}>
          {careerChapters.map((chapter) => (
            <li
              key={chapter.period}
              className={cx(
                'grid gap-2 tablet-md:grid-cols-[9rem_1fr] tablet-md:gap-8',
              )}
            >
              <div className={'flex flex-col gap-1'}>
                <p className={'text-3xs tabular-nums text-tertiary-txt'}>
                  {chapter.period}
                </p>
                <h3 className={'font-medium text-primary-txt'}>
                  {chapter.title}
                </h3>
              </div>
              <div className={'flex flex-col gap-3'}>
                {chapter.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={'max-w-nice leading-relaxed text-secondary-txt'}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section
        id={'contact'}
        className={cx(
          'gap-5 border-t border-divider pt-7 tablet-sm:flex-row',
          'tablet-sm:items-center tablet-sm:justify-between',
        )}
      >
        <div className={'flex flex-col gap-2'}>
          <h2 className={'text-xl font-semibold'}>Let&apos;s connect</h2>
          <p className={'text-secondary-txt'}>
            Have a project or opportunity in mind? I&apos;d be glad to hear from
            you.
          </p>
          <Link
            title={'Email Mani'}
            href={'mailto:maniramznpoor2007@gmail.com?subject=Hi%20Mani!'}
          >
            maniramznpoor2007@gmail.com
          </Link>
        </div>
        <SocialLinks className={'mr-0 justify-start tablet-sm:justify-end'} />
      </Section>
      <Skills />
      <Education />
      <Experience />
      <Volunteering />
      <Contributions />
      <Activity />
      <script type={'application/ld+json'} suppressHydrationWarning>
        {jsonLd}
      </script>
    </>
  );
}

export const metadata = createMetadata({
  title: 'About – Mani Ramezanpour',
  description: 'Learn more about me (Mani Ramezanpour), my career and more',
  exactUrl: 'https://jahir.dev/about',
  keywords: ['bio', 'biography', 'information', 'about', 'career'],
});
