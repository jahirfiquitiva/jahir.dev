import fontys from '@/assets/images/education/fontys.png';
import twentePathway from '@/assets/images/education/twente-pathway-college.png';
import { Img } from '@/components/atoms/img';
import { Section } from '@/components/atoms/section';
import { getColoredTextClasses } from '@/utils/colored-text';
import cx from '@/utils/cx';

const education = [
  {
    years: '2026 – Present',
    institution: 'Fontys University of Applied Sciences',
    program: 'Bachelor of ICT',
    detail: 'Eindhoven, Netherlands',
    image: fontys,
  },
  {
    years: '2025 – 2026',
    institution: 'Twente Pathway College',
    program: 'Pathway programme',
    detail: 'Studying in the Netherlands',
    image: twentePathway,
  },
  {
    years: '2021 – 2025',
    institution: 'High school',
    program: 'Software Development and Networking',
    detail: 'Major',
  },
];

export const Education = () => (
  <Section id={'education'} className={'gap-6'}>
    <h2 className={getColoredTextClasses('brand')}>Education</h2>
    <ol className={'relative flex flex-col gap-1.5'}>
      <span
        aria-hidden={'true'}
        className={cx(
          'absolute left-[2.125rem] top-[2.125rem] bottom-[2.125rem] w-0.5 -translate-x-1/2',
          'rounded-full bg-divider',
        )}
      />
      {education.map((item) => (
        <li key={item.institution} className={'relative flex gap-3 p-2.5'}>
          <span
            className={
              'relative z-1 shrink-0 self-start rounded-1.5 bg-background'
            }
          >
            {item.image ? (
              <Img
                src={item.image}
                alt={`${item.institution} logo`}
                className={cx(
                  'size-12 rounded-1.5 bg-white',
                  'border border-divider select-none',
                )}
              />
            ) : (
              <span
                aria-hidden={'true'}
                className={cx(
                  'size-12 rounded-1.5 flex items-center justify-center',
                  'border border-divider select-none',
                  'font-manrope font-bold text-md text-primary-txt',
                )}
              >
                {item.institution.charAt(0)}
              </span>
            )}
          </span>
          <div className={'flex flex-col gap-1'}>
            <p className={'text-3xs tabular-nums text-tertiary-txt'}>
              {item.years}
            </p>
            <h3 className={'font-medium text-primary-txt'}>
              {item.institution}
            </h3>
            <p className={'text-sm text-secondary-txt'}>{item.program}</p>
            <p className={'text-xs text-tertiary-txt'}>{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);
