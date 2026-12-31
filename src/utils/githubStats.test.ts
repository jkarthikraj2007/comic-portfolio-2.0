import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCalendarWeeks,
  computeContributionSummary,
  formatReadableDate,
  getIntensityLevel,
} from './githubStats';

test('computeContributionSummary calculates total, active days, streaks, and busiest day', () => {
  const days = [
    { date: '2026-12-24', count: 2, level: 1 },
    { date: '2026-12-25', count: 4, level: 2 },
    { date: '2026-12-26', count: 0, level: 0 },
    { date: '2026-12-27', count: 1, level: 1 },
    { date: '2026-12-28', count: 9, level: 4 },
    { date: '2026-12-29', count: 3, level: 2 },
    { date: '2026-12-30', count: 0, level: 0 },
  ];

  const summary = computeContributionSummary(days);
  assert.equal(summary.total, 19);
  assert.equal(summary.activeDays, 5);
  assert.equal(summary.bestStreak, 3);
  assert.equal(summary.currentStreak, 3);
  assert.equal(summary.busiestDay?.date, '2026-12-28');
  assert.equal(summary.busiestDay?.count, 9);
  assert.equal(summary.mostActiveMonth, 'Dec 2026');
});

test('computeContributionSummary handles empty input safely', () => {
  const summary = computeContributionSummary([]);
  assert.equal(summary.total, 0);
  assert.equal(summary.activeDays, 0);
  assert.equal(summary.currentStreak, 0);
  assert.equal(summary.bestStreak, 0);
  assert.equal(summary.busiestDay, null);
  assert.equal(summary.mostActiveMonth, '—');
});

test('buildCalendarWeeks aligns days into 7-row Sunday-to-Saturday columns', () => {
  const days = [
    { date: '2026-12-30', count: 1, level: 1 }, // Wednesday
    { date: '2026-12-31', count: 5, level: 3 }, // Thursday
    { date: '2027-01-01', count: 2, level: 1 }, // Friday
    { date: '2027-01-02', count: 0, level: 0 }, // Saturday
    { date: '2027-01-03', count: 4, level: 2 }, // Sunday
  ];

  const { weeks, monthLabels } = buildCalendarWeeks(days);
  assert.equal(weeks.length, 2);
  assert.equal(weeks[0].days[3]?.date, '2026-12-30');
  assert.equal(weeks[0].days[4]?.date, '2026-12-31');
  assert.equal(weeks[0].days[0], null);
  assert.equal(weeks[1].days[0]?.date, '2027-01-03');
  assert.equal(monthLabels[0]?.label, 'Jan');
});

test('getIntensityLevel and formatReadableDate produce expected values', () => {
  assert.equal(getIntensityLevel(0, 0), 0);
  assert.equal(getIntensityLevel(3), 2);
  assert.equal(getIntensityLevel(15), 4);
  assert.equal(formatReadableDate('2026-12-31'), 'Dec 31, 2026');
});
