import sampad from '@/assets/images/experience/sampad.jpeg';
import novelT from '@/assets/images/volunteering/novel-t.png';
import { Section } from '@/components/atoms/section';
import {
  ExpItem,
  type ExperienceItemProps,
} from '@/components/ui/about/experience/exp-item';
import { ExpTimeline } from '@/components/ui/about/experience/exp-timeline';
import { getColoredTextClasses } from '@/utils/colored-text';

const volunteering: Array<ExperienceItemProps> = [
  {
    company: 'Novel-T',
    position: 'Startup facilitator',
    link: 'https://www.novelt.com/en/',
    image: novelT,
    color: '#4C4C59',
  },
  {
    company: 'Sampad Association',
    position: 'Technical association: team manager, software developer',
    from: 'Nov 2024',
    link: 'https://sampad.school/',
    image: sampad,
    color: '#4C4C59',
  },
];

export const Volunteering = () => (
  <Section id={'volunteering'} className={'gap-6'}>
    <h2 className={getColoredTextClasses('brand')}>Volunteering</h2>
    <ExpTimeline className={'flex flex-col gap-1.5'}>
      {volunteering.map((item) => (
        <li key={item.company} data-exp-item>
          <ExpItem {...item} />
        </li>
      ))}
    </ExpTimeline>
  </Section>
);
