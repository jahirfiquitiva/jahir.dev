import { Section } from '@/components/atoms/section';
import { getContributions, type ContributionDay } from '@/lib/contributions';
import cx from '@/utils/cx';

const levelColors = [
  'color-mix(in srgb, var(--color-primary-txt) 10%, transparent)',
  ...[35, 55, 78].map(
    (amount) =>
      `color-mix(in srgb, var(--color-accent) ${amount}%, var(--color-background))`,
  ),
  'var(--color-accent)',
];

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en', { ...options, timeZone: 'UTC' }).format(
    new Date(date),
  );

const pluralize = (count: number, noun: string) =>
  `${count.toLocaleString('en')} ${noun}${count === 1 ? '' : 's'}`;

const describeDay = ({ date, count }: ContributionDay) =>
  `${count ? pluralize(count, 'contribution') : 'No contributions'} on ${format(
    date,
    { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' },
  )}`;

const getMonths = (days: Array<ContributionDay>, offset: number) => {
  const months = new Map<string, { column: number; count: number }>();
  days.forEach(({ date, count }, index) => {
    const key = date.slice(0, 7);
    const month = months.get(key) ?? {
      column: Math.floor((index + offset) / 7) + 1,
      count: 0,
    };
    months.set(key, { ...month, count: month.count + count });
  });
  return Array.from(months, ([key, month]) => ({ key, ...month }));
};

// million-ignore
export const Contributions = async () => {
  const contributions = await getContributions();
  if (!contributions) return null;
  const { days, total } = contributions;

  // Empty rows before the first day, for when the year doesn't start on Sunday
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  const months = getMonths(days, offset);
  const activeDays = days.filter(({ count }) => count > 0).length;
  const columns = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };

  return (
    <Section id={'github-contributions'} className={'gap-5'}>
      <div className={'flex flex-col gap-1'}>
        <h2 className={'text-xl font-semibold'}>A year on GitHub</h2>
        <p className={'text-sm text-tertiary-txt'}>
          {pluralize(total, 'contribution')} across{' '}
          {pluralize(activeDays, 'active day')} in the last year.
        </p>
      </div>
      <div
        className={'flex flex-col gap-3 rounded-3 border border-divider p-4'}
      >
        {/* The RTL wrapper makes small screens start at the latest weeks */}
        <div dir={'rtl'} className={'overflow-x-auto pb-1'}>
          <div
            dir={'ltr'}
            aria-hidden={'true'}
            className={'flex min-w-[36rem] flex-col gap-1.5'}
          >
            <div
              className={'grid gap-0.75 text-3xs text-tertiary-txt'}
              style={columns}
            >
              {months.map(({ key, column }, index) => {
                const nextColumn = months[index + 1]?.column ?? weeks + 1;
                // Skip partial months that are too narrow to fit a label
                if (nextColumn - column < 3) return null;
                return (
                  <span
                    key={key}
                    className={'whitespace-nowrap'}
                    style={{ gridColumn: `${column} / ${nextColumn}` }}
                  >
                    {format(key, { month: 'short' })}
                  </span>
                );
              })}
            </div>
            <div
              className={'grid grid-flow-col grid-rows-7 gap-0.75'}
              style={columns}
            >
              {days.map((day, index) => (
                <span
                  key={day.date}
                  title={describeDay(day)}
                  className={cx(
                    'aspect-square rounded-0.75',
                    'hover:ring-1 hover:ring-primary-txt',
                  )}
                  style={{
                    backgroundColor: levelColors[day.level],
                    gridRowStart: index === 0 ? offset + 1 : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div
          aria-hidden={'true'}
          className={
            'flex items-center justify-end gap-1 text-3xs text-tertiary-txt'
          }
        >
          <span className={'mr-1'}>Less</span>
          {levelColors.map((backgroundColor) => (
            <span
              key={backgroundColor}
              className={'size-3 rounded-0.75'}
              style={{ backgroundColor }}
            />
          ))}
          <span className={'ml-1'}>More</span>
        </div>
        <ul className={'sr-only'}>
          {months.map(({ key, count }) => (
            <li key={key}>
              {format(key, { month: 'long', year: 'numeric' })}:{' '}
              {pluralize(count, 'contribution')}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
