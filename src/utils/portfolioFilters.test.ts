import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSpreadIndex,
  countProjectsByCategory,
  filterProjects,
  getAdjacentProjectId,
  ProjectItem,
} from './portfolioFilters';

const sampleProjects: ProjectItem[] = [
  {
    id: 'bloodsync',
    index: '01',
    title: 'BloodSync',
    year: '2026',
    category: 'Web',
    summary: 'Blood bank system',
    problem: 'Tracking inventory',
    role: 'Developer',
    highlights: ['FIFO dispatch'],
    stack: ['Node.js'],
    captionBox: 'CASE #01',
    speechBubble: 'Built with SQLite!',
    badgeLabel: 'LIVE!',
    badgeAccent: 'crimson',
    sfx: 'DEPLOYED!',
  },
  {
    id: 'pixelproof',
    index: '02',
    title: 'PixelProof',
    year: '2026',
    category: 'AI / ML',
    summary: 'Image forensics',
    problem: 'Detect edits',
    role: 'Developer',
    highlights: ['ELA + CNN'],
    stack: ['Python'],
    captionBox: 'CASE #02',
    speechBubble: 'Forensics + CNN!',
    badgeLabel: 'LIVE!',
    badgeAccent: 'cyan',
    sfx: 'SCAN!',
  },
  {
    id: 'vault',
    index: '03',
    title: 'ConfidentialVault',
    year: '2026',
    category: 'Web3',
    summary: 'FHE contracts',
    problem: 'Private state',
    role: 'Developer',
    highlights: ['CoFHE'],
    stack: ['Solidity'],
    captionBox: 'CASE #03',
    speechBubble: 'Encrypted on-chain!',
    badgeLabel: 'OPEN SOURCE',
    badgeAccent: 'indigo',
    sfx: 'SEALED!',
  },
];

test('filterProjects filters by category and preserves All', () => {
  assert.equal(filterProjects(sampleProjects, 'All').length, 3);
  assert.deepEqual(
    filterProjects(sampleProjects, 'Web3').map((p) => p.id),
    ['vault']
  );
  assert.equal(filterProjects(sampleProjects, 'IoT').length, 0);
});

test('countProjectsByCategory summarizes every bucket accurately', () => {
  const counts = countProjectsByCategory(sampleProjects);
  assert.equal(counts.All, 3);
  assert.equal(counts.Web, 1);
  assert.equal(counts['AI / ML'], 1);
  assert.equal(counts.Web3, 1);
  assert.equal(counts.Mobile, 0);
});

test('clampSpreadIndex bounds values within spread range', () => {
  assert.equal(clampSpreadIndex(-2, 6), 0);
  assert.equal(clampSpreadIndex(3, 6), 3);
  assert.equal(clampSpreadIndex(99, 6), 5);
  assert.equal(clampSpreadIndex(2, 0), 0);
});

test('getAdjacentProjectId wraps smoothly prev and next', () => {
  assert.equal(getAdjacentProjectId(sampleProjects, 'bloodsync', 'prev'), 'vault');
  assert.equal(getAdjacentProjectId(sampleProjects, 'vault', 'next'), 'bloodsync');
  assert.equal(getAdjacentProjectId(sampleProjects, 'pixelproof', 'next'), 'vault');
  assert.equal(getAdjacentProjectId(sampleProjects, 'missing', 'next'), null);
});
