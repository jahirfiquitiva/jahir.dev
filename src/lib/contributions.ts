export interface ContributionDay {
  /** ISO date, YYYY-MM-DD */
  date: string;
  count: number;
  /** GitHub's own intensity bucket, from 0 (none) to 4 (most) */
  level: number;
}

export interface Contributions {
  total: number;
  days: Array<ContributionDay>;
}

const CONTRIBUTIONS_URL =
  'https://github.com/users/ManiRamezanpour/contributions';
const SIX_HOURS = 21600;

const getAttribute = (tag: string, name: string) =>
  tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

export const parseContributions = (html: string): Contributions => {
  const counts = new Map<string, number>();
  for (const [, attributes, label] of html.matchAll(
    /<tool-tip(\s[^>]*)>([^<]*)</g,
  )) {
    const cellId = getAttribute(attributes, 'for');
    // The label is either "No contributions on…" or "12 contributions on…"
    const count = parseInt(label.trim().replace(/,/g, ''), 10) || 0;
    if (cellId) counts.set(cellId, count);
  }

  const days: Array<ContributionDay> = [];
  for (const [tag] of html.matchAll(/<td\s[^>]*data-date="[^>]*>/g)) {
    const date = getAttribute(tag, 'data-date');
    const count = counts.get(getAttribute(tag, 'id') ?? '');
    if (!date || count === undefined) continue;
    const level = Number(getAttribute(tag, 'data-level')) || 0;
    days.push({ date, count, level: Math.min(level, 4) });
  }
  // GitHub lists the days by weekday, not chronologically
  days.sort((a, b) => a.date.localeCompare(b.date));

  // GitHub's headline can be a bit higher than the sum of its days. Prefer it,
  // so the total matches the one on the profile.
  const headline = html.match(/<h2[^>]*>\s*([\d,]+)\s+contributions?\s/)?.[1];
  const total = headline
    ? Number(headline.replace(/,/g, ''))
    : days.reduce((sum, { count }) => sum + count, 0);
  return { total, days };
};

/**
 * Reads the calendar from the public GitHub profile, which needs no API token.
 * Returns null if GitHub is unreachable or changes its markup.
 */
export const getContributions = async (): Promise<Contributions | null> => {
  try {
    const response = await fetch(CONTRIBUTIONS_URL, {
      next: { revalidate: SIX_HOURS },
    });
    if (!response.ok) throw new Error(`GitHub replied ${response.status}`);
    const contributions = parseContributions(await response.text());
    if (!contributions.days.length) {
      throw new Error('No days found in the GitHub calendar');
    }
    return contributions;
  } catch (e) {
    console.error('Could not load GitHub contributions', e);
    return null;
  }
};
