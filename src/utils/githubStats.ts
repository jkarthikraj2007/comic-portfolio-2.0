export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface HeatmapWeek {
  days: Array<ContributionDay | null>;
}

export interface MonthLabel {
  label: string;
  weekIndex: number;
}

export interface ContributionSummary {
  total: number;
  activeDays: number;
  currentStreak: number;
  bestStreak: number;
  busiestDay: ContributionDay | null;
  mostActiveMonth: string;
}

const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function parseIsoUtc(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

function diffDaysUtc(later: string, earlier: string): number {
  const ms = parseIsoUtc(later).getTime() - parseIsoUtc(earlier).getTime();
  return Math.round(ms / (24 * 60 * 60 * 1000));
}

export function formatReadableDate(dateStr: string): string {
  const dt = parseIsoUtc(dateStr);
  const month = MONTH_SHORT[dt.getUTCMonth()] ?? '';
  const day = dt.getUTCDate();
  const year = dt.getUTCFullYear();
  return `${month} ${day}, ${year}`;
}

export function computeContributionSummary(
  days: ContributionDay[],
  reportedTotal?: number
): ContributionSummary {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const computedSum = sorted.reduce((acc, day) => acc + Math.max(0, day.count), 0);
  const total = typeof reportedTotal === 'number' && reportedTotal >= 0 ? reportedTotal : computedSum;

  let activeDays = 0;
  let bestStreak = 0;
  let run = 0;
  let prevActiveDate: string | null = null;
  let busiestDay: ContributionDay | null = null;
  const monthTotals = new Map<string, number>();

  for (const day of sorted) {
    if (day.count > 0) {
      activeDays += 1;
      if (prevActiveDate && diffDaysUtc(day.date, prevActiveDate) === 1) {
        run += 1;
      } else {
        run = 1;
      }
      prevActiveDate = day.date;
      if (run > bestStreak) {
        bestStreak = run;
      }
      if (!busiestDay || day.count > busiestDay.count) {
        busiestDay = day;
      }
      const monthKey = day.date.slice(0, 7);
      monthTotals.set(monthKey, (monthTotals.get(monthKey) ?? 0) + day.count);
    } else {
      run = 0;
      prevActiveDate = null;
    }
  }

  let currentStreak = 0;
  if (sorted.length > 0) {
    let idx = sorted.length - 1;
    // Allow trailing zero on the very latest day (user may not have pushed yet today)
    if (sorted[idx].count === 0 && idx > 0 && sorted[idx - 1].count > 0) {
      idx -= 1;
    }
    while (idx >= 0 && sorted[idx].count > 0) {
      if (idx < sorted.length - 1 && sorted[idx + 1].count > 0) {
        const gap = diffDaysUtc(sorted[idx + 1].date, sorted[idx].date);
        if (gap !== 1) break;
      }
      currentStreak += 1;
      idx -= 1;
    }
  }

  let mostActiveMonth = '—';
  let topMonthTotal = 0;
  for (const [key, val] of monthTotals.entries()) {
    if (val > topMonthTotal) {
      topMonthTotal = val;
      const [yr, mo] = key.split('-').map(Number);
      mostActiveMonth = `${MONTH_SHORT[(mo || 1) - 1]} ${yr}`;
    }
  }

  return {
    total,
    activeDays,
    currentStreak,
    bestStreak,
    busiestDay,
    mostActiveMonth,
  };
}

export function buildCalendarWeeks(days: ContributionDay[]): {
  weeks: HeatmapWeek[];
  monthLabels: MonthLabel[];
} {
  if (days.length === 0) {
    return { weeks: [], monthLabels: [] };
  }

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: HeatmapWeek[] = [];
  let currentWeek: Array<ContributionDay | null> = new Array(7).fill(null);

  const firstDow = parseIsoUtc(sorted[0].date).getUTCDay();
  let slot = firstDow;

  for (const day of sorted) {
    const dow = parseIsoUtc(day.date).getUTCDay();
    if (dow === 0 && slot > 0) {
      weeks.push({ days: currentWeek });
      currentWeek = new Array(7).fill(null);
      slot = 0;
    }
    currentWeek[dow] = day;
    slot = dow + 1;
  }
  weeks.push({ days: currentWeek });

  const monthLabels: MonthLabel[] = [];
  let lastMonth = -1;
  weeks.forEach((week, weekIndex) => {
    const firstValid = week.days.find((d): d is ContributionDay => d !== null);
    if (!firstValid) return;
    // Prefer a day inside the week that is the 1st of a month, otherwise first valid day
    const firstOfMonth = week.days.find(
      (d): d is ContributionDay => d !== null && parseIsoUtc(d.date).getUTCDate() === 1
    );
    const anchor = firstOfMonth ?? (weekIndex === 0 ? firstValid : null);
    if (!anchor) return;
    const month = parseIsoUtc(anchor.date).getUTCMonth();
    if (month !== lastMonth) {
      monthLabels.push({
        label: MONTH_SHORT[month],
        weekIndex,
      });
      lastMonth = month;
    }
  });

  return { weeks, monthLabels };
}

export function getIntensityLevel(count: number, apiLevel?: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (typeof apiLevel === 'number' && apiLevel >= 1 && apiLevel <= 4) {
    return apiLevel as 1 | 2 | 3 | 4;
  }
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 10) return 3;
  return 4;
}
