export type ProjectCategory = 'All' | 'Web' | 'AI / ML' | 'Web3' | 'Mobile' | 'Concept' | 'IoT';

export type BadgeAccent = 'cyan' | 'crimson' | 'yellow' | 'indigo';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  problem: string;
  role: string;
  highlights: string[];
  stack: string[];
  sourceUrl?: string;
  liveUrl?: string;
  imageSrc?: string;
  illustrationKey?: 'vault' | 'kabadiwala' | 'safarsmart' | 'earthworm' | 'wildshield' | 'shardeum' | 'water';
  featured?: boolean;
  captionBox: string;
  speechBubble: string;
  badgeLabel: string;
  badgeAccent: BadgeAccent;
  sfx: string;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function countProjectsByCategory(
  projects: ProjectItem[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    All: projects.length,
    Web: 0,
    'AI / ML': 0,
    Web3: 0,
    Mobile: 0,
    Concept: 0,
    IoT: 0,
  };
  for (const project of projects) {
    counts[project.category] += 1;
  }
  return counts;
}

export function clampSpreadIndex(index: number, totalSpreads: number): number {
  if (totalSpreads <= 0) return 0;
  return Math.max(0, Math.min(totalSpreads - 1, Math.floor(index)));
}

export function getAdjacentProjectId(
  projects: ProjectItem[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (projects.length === 0) return null;
  const idx = projects.findIndex((p) => p.id === currentId);
  if (idx === -1) return null;
  const nextIdx =
    direction === 'next'
      ? (idx + 1) % projects.length
      : (idx - 1 + projects.length) % projects.length;
  return projects[nextIdx].id;
}
