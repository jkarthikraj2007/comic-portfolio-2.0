import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GITHUB_USERNAME = 'jkarthikraj2007';
const CACHE_TTL_MS = 15 * 60 * 1000;
const MIN_REFRESH_INTERVAL_MS = 15 * 1000;
const PORT = Number(process.env.PORT) || 3000;

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionCacheEntry {
  fetchedAt: number;
  payload: {
    username: string;
    year: string;
    total: number;
    contributions: ContributionDay[];
    fetchedAt: string;
    source: 'live-api' | 'cached-api';
  };
}

interface ProfileCacheEntry {
  fetchedAt: number;
  payload: {
    login: string;
    name: string;
    bio: string;
    publicRepos: number;
    followers: number;
    following: number;
    company: string | null;
    avatarUrl: string;
    htmlUrl: string;
    fetchedAt: string;
  };
}

const contributionCache = new Map<string, ContributionCacheEntry>();
let profileCache: ProfileCacheEntry | null = null;

function sanitizeYear(raw: unknown): string {
  const str = typeof raw === 'string' ? raw.trim() : 'last';
  if (str === 'last' || str === 'all') return str;
  if (/^\d{4}$/.test(str)) {
    const yearNum = Number(str);
    const maxYear = new Date().getUTCFullYear() + 1;
    if (yearNum >= 2020 && yearNum <= maxYear) {
      return str;
    }
  }
  return 'last';
}

function normalizeContributions(raw: unknown, year: string): {
  total: number;
  contributions: ContributionDay[];
} {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Malformed contributions response');
  }
  const obj = raw as {
    total?: Record<string, number> | number;
    contributions?: Array<{ date?: string; count?: number; level?: number }>;
  };

  const list = Array.isArray(obj.contributions) ? obj.contributions : [];
  const contributions: ContributionDay[] = list
    .filter((item) => typeof item.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.date))
    .map((item) => ({
      date: item.date as string,
      count: Number.isFinite(Number(item.count)) ? Math.max(0, Math.floor(Number(item.count))) : 0,
      level: Number.isFinite(Number(item.level))
        ? Math.min(4, Math.max(0, Math.floor(Number(item.level))))
        : 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  let total = 0;
  if (typeof obj.total === 'number' && Number.isFinite(obj.total)) {
    total = obj.total;
  } else if (obj.total && typeof obj.total === 'object') {
    const key = year === 'last' ? 'lastYear' : year;
    const candidate = obj.total[key];
    total = typeof candidate === 'number' && Number.isFinite(candidate)
      ? candidate
      : contributions.reduce((sum, day) => sum + day.count, 0);
  } else {
    total = contributions.reduce((sum, day) => sum + day.count, 0);
  }

  return { total, contributions };
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 8000): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'jkarthikraj-portfolio-server',
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Upstream HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/github/contributions', async (req: Request, res: Response) => {
    const year = sanitizeYear(req.query.year);
    const forceRefresh = req.query.refresh === '1';
    const now = Date.now();
    const cached = contributionCache.get(year);

    if (
      cached &&
      ((!forceRefresh && now - cached.fetchedAt < CACHE_TTL_MS) ||
        (forceRefresh && now - cached.fetchedAt < MIN_REFRESH_INTERVAL_MS))
    ) {
      res.json({
        ...cached.payload,
        source: 'cached-api',
      });
      return;
    }

    try {
      const apiUrl = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${encodeURIComponent(year)}`;
      const rawData = await fetchJsonWithTimeout(apiUrl);
      const { total, contributions } = normalizeContributions(rawData, year);

      const payload = {
        username: GITHUB_USERNAME,
        year,
        total,
        contributions,
        fetchedAt: new Date().toISOString(),
        source: 'live-api' as const,
      };
      contributionCache.set(year, { fetchedAt: now, payload });
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(payload);
    } catch (err) {
      if (cached) {
        res.json({
          ...cached.payload,
          source: 'cached-api',
        });
        return;
      }
      const message = err instanceof Error ? err.message : 'Unable to reach GitHub contributions API';
      res.status(502).json({
        error: 'Failed to load GitHub contributions',
        detail: message,
      });
    }
  });

  app.get('/api/github/profile', async (req: Request, res: Response) => {
    const forceRefresh = req.query.refresh === '1';
    const now = Date.now();

    if (
      profileCache &&
      ((!forceRefresh && now - profileCache.fetchedAt < CACHE_TTL_MS) ||
        (forceRefresh && now - profileCache.fetchedAt < MIN_REFRESH_INTERVAL_MS))
    ) {
      res.json(profileCache.payload);
      return;
    }

    try {
      const raw = (await fetchJsonWithTimeout(
        `https://api.github.com/users/${GITHUB_USERNAME}`
      )) as Record<string, unknown>;

      const payload = {
        login: typeof raw.login === 'string' ? raw.login : GITHUB_USERNAME,
        name: typeof raw.name === 'string' ? raw.name : 'J Karthik Raj',
        bio: typeof raw.bio === 'string' ? raw.bio : 'Undergrad Student, Programmer',
        publicRepos: typeof raw.public_repos === 'number' ? raw.public_repos : 18,
        followers: typeof raw.followers === 'number' ? raw.followers : 0,
        following: typeof raw.following === 'number' ? raw.following : 0,
        company: typeof raw.company === 'string' ? raw.company : null,
        avatarUrl: typeof raw.avatar_url === 'string' ? raw.avatar_url : '',
        htmlUrl: typeof raw.html_url === 'string' ? raw.html_url : `https://github.com/${GITHUB_USERNAME}`,
        fetchedAt: new Date().toISOString(),
      };
      profileCache = { fetchedAt: now, payload };
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(payload);
    } catch {
      if (profileCache) {
        res.json(profileCache.payload);
        return;
      }
      res.status(502).json({ error: 'Failed to fetch GitHub profile' });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production' || fs.existsSync(path.resolve(__dirname, 'dist/index.html'));
  const forceVite = process.env.NODE_ENV !== 'production';

  if (forceVite) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
