import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import {
  buildCalendarWeeks,
  computeContributionSummary,
  formatReadableDate,
  getIntensityLevel,
  type ContributionDay,
} from '../utils/githubStats';
import { PROFILE } from '../data/portfolioData';

type YearOption = 'last' | '2026' | '2025';

interface ContributionsPayload {
  username: string;
  year: string;
  total: number;
  contributions: ContributionDay[];
  fetchedAt: string;
  source: string;
}

const YEAR_OPTIONS: Array<{ value: YearOption; label: string }> = [
  { value: 'last', label: 'Last 12 Months' },
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
];

const AUTO_REFRESH_MS = 15 * 60 * 1000;

function getLevelClass(level: 0 | 1 | 2 | 3 | 4): string {
  switch (level) {
    case 0:
      return 'bg-[var(--paper-alt)] border-[var(--rule)]';
    case 1:
      return 'bg-[#bfd4ef] dark:bg-[#274066] border-[#96b6df] dark:border-[#395b8e]';
    case 2:
      return 'bg-[#6c9bd8] dark:bg-[#3e6eb0] border-[#4f7fbe] dark:border-[#5588cf]';
    case 3:
      return 'bg-[#1f5aa6] dark:bg-[#6da5ee] border-[#184887] dark:border-[#8bb9f3]';
    case 4:
      return 'bg-[#c23b2b] dark:bg-[#ec7061] border-[#9c2f22] dark:border-[#f29185]';
  }
}

export const GitHubContribChart: React.FC = () => {
  const [year, setYear] = useState<YearOption>('last');
  const [data, setData] = useState<ContributionsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const loadContributions = useCallback(
    async (selectedYear: YearOption, forceRefresh = false) => {
      if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const proxyUrl = `/api/github/contributions?year=${encodeURIComponent(selectedYear)}${
          forceRefresh ? '&refresh=1' : ''
        }`;
        let payload: ContributionsPayload | null = null;

        try {
          const proxyRes = await fetch(proxyUrl);
          if (proxyRes.ok && proxyRes.headers.get('content-type')?.includes('application/json')) {
            payload = (await proxyRes.json()) as ContributionsPayload;
          }
        } catch {
          // Fall through to direct public API (e.g., static GitHub Pages deploy)
        }

        if (!payload || !Array.isArray(payload.contributions)) {
          const directRes = await fetch(
            `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=${encodeURIComponent(
              selectedYear
            )}`
          );
          if (!directRes.ok) {
            throw new Error(`Unable to fetch GitHub activity (${directRes.status})`);
          }
          const raw = (await directRes.json()) as {
            total?: Record<string, number>;
            contributions?: ContributionDay[];
          };
          const days = Array.isArray(raw.contributions) ? raw.contributions : [];
          const totalKey = selectedYear === 'last' ? 'lastYear' : selectedYear;
          const total =
            raw.total?.[totalKey] ?? days.reduce((sum, item) => sum + Math.max(0, item.count), 0);
          payload = {
            username: PROFILE.githubUsername,
            year: selectedYear,
            total,
            contributions: days,
            fetchedAt: new Date().toISOString(),
            source: 'live-public-api',
          };
        }

        setData(payload);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Could not load live contributions.';
        setError(msg);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    loadContributions(year);
    const interval = window.setInterval(() => {
      loadContributions(year, true);
    }, AUTO_REFRESH_MS);
    return () => window.clearInterval(interval);
  }, [year, loadContributions]);

  const summary = useMemo(
    () => computeContributionSummary(data?.contributions ?? [], data?.total),
    [data]
  );

  const { weeks, monthLabels } = useMemo(
    () => buildCalendarWeeks(data?.contributions ?? []),
    [data]
  );

  const lastSyncedLabel = useMemo(() => {
    if (!data?.fetchedAt) return 'Auto-syncs every 15 min';
    const d = new Date(data.fetchedAt);
    if (Number.isNaN(d.getTime())) return 'Auto-syncs every 15 min';
    return `Updated ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · Auto-syncs every 15 min`;
  }, [data?.fetchedAt]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono-num text-[var(--ink-muted)] mb-1">
            Live feed from @{PROFILE.githubUsername} · {lastSyncedLabel}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)]">
            GitHub Contribution Log
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label="Contribution timeframe"
            className="inline-flex items-center p-0.5 border-2 border-[var(--ink)] bg-[var(--paper-alt)]"
          >
            {YEAR_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setYear(opt.value)}
                aria-pressed={year === opt.value}
                className={`px-3 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  year === opt.value
                    ? 'bg-[var(--ink)] text-[var(--paper)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => loadContributions(year, true)}
            disabled={loading || refreshing}
            aria-label="Refresh GitHub contributions"
            className="comic-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--cobalt)] hover:underline whitespace-nowrap px-1"
          >
            View profile
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Real tabular stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y-2 border-[var(--ink)]">
        <div>
          <p className="text-xs text-[var(--ink-muted)]">Total commits</p>
          <p className="font-mono-num text-2xl font-semibold text-[var(--ink)] mt-0.5">
            {loading && !data ? '—' : summary.total}
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--ink-muted)]">Active days</p>
          <p className="font-mono-num text-2xl font-semibold text-[var(--ink)] mt-0.5">
            {loading && !data ? '—' : summary.activeDays}
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--ink-muted)]">Current / best streak</p>
          <p className="font-mono-num text-2xl font-semibold text-[var(--ink)] mt-0.5">
            {loading && !data ? '—' : `${summary.currentStreak}d / ${summary.bestStreak}d`}
          </p>
        </div>
        <div>
          <p className="text-xs text-[var(--ink-muted)]">Peak month</p>
          <p className="font-mono-num text-xl sm:text-2xl font-semibold text-[var(--ink)] mt-0.5">
            {loading && !data ? '—' : summary.mostActiveMonth}
          </p>
        </div>
      </div>

      {/* Heatmap panel */}
      <div className="comic-panel p-4 sm:p-5">
        {loading && !data ? (
          <div className="py-12 text-center text-sm text-[var(--ink-muted)]">
            Syncing latest contribution squares for @{PROFILE.githubUsername}...
          </div>
        ) : error && !data ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-sm text-[var(--vermilion)] font-medium">{error}</p>
            <button
              type="button"
              onClick={() => loadContributions(year, true)}
              className="comic-btn-secondary px-4 py-1.5 text-xs font-semibold cursor-pointer"
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="overflow-x-auto pb-2" data-testid="github-heatmap">
              <div className="min-w-[680px] w-full">
                {/* Month labels synced 1:1 with week column grid */}
                <div className="flex items-end gap-1.5 mb-1.5">
                  <div className="w-7 shrink-0" aria-hidden="true" />
                  <div
                    className="grid flex-1 gap-[3px] relative h-4"
                    style={{ gridTemplateColumns: `repeat(${Math.max(1, weeks.length)}, minmax(0, 1fr))` }}
                  >
                    {weeks.map((_, wIdx) => {
                      const lbl = monthLabels.find((m) => m.weekIndex === wIdx);
                      return (
                        <div key={wIdx} className="relative h-4">
                          {lbl && (
                            <span className="text-[11px] font-mono-num text-[var(--ink-muted)] absolute left-0 bottom-0 whitespace-nowrap">
                              {lbl.label}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-stretch gap-1.5">
                  <div className="w-7 shrink-0 grid grid-rows-7 gap-[3px] text-[10px] font-mono-num text-[var(--ink-muted)] items-center">
                    <span />
                    <span>Mon</span>
                    <span />
                    <span>Wed</span>
                    <span />
                    <span>Fri</span>
                    <span />
                  </div>

                  <div
                    className="grid flex-1 gap-[3px]"
                    style={{ gridTemplateColumns: `repeat(${Math.max(1, weeks.length)}, minmax(0, 1fr))` }}
                  >
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                        {week.days.map((day, dIdx) => {
                          if (!day) {
                            return <span key={dIdx} className="aspect-square w-full block" aria-hidden="true" />;
                          }
                          const level = getIntensityLevel(day.count, day.level);
                          return (
                            <button
                              key={day.date}
                              type="button"
                              aria-label={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatReadableDate(day.date)}`}
                              onMouseEnter={() => setHoveredDay(day)}
                              onFocus={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              onBlur={() => setHoveredDay(null)}
                              className={`aspect-square w-full border rounded-[2px] block transition-transform hover:scale-125 hover:z-10 focus-visible:scale-125 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ink)] cursor-pointer ${getLevelClass(level)}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[var(--rule)] text-xs text-[var(--ink-muted)]">
              <p className="font-mono-num min-h-[1.25rem]">
                {hoveredDay
                  ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${formatReadableDate(hoveredDay.date)}`
                  : summary.busiestDay
                    ? `Busiest day: ${summary.busiestDay.count} commits on ${formatReadableDate(summary.busiestDay.date)}`
                    : 'Hover or focus any square to inspect commits.'}
              </p>

              <div className="flex items-center gap-1.5 shrink-0">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-3 h-3 border rounded-[2px] inline-block ${getLevelClass(lvl)}`}
                    aria-hidden="true"
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
