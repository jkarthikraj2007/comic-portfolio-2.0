import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Moon,
  ScrollText,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  BOOK_SPREADS,
  CERTIFICATIONS,
  HACKATHONS,
  HERO_ILLUSTRATION,
  HOBBIES,
  HOBBY_DESK_ILLUSTRATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from './data/portfolioData';
import {
  clampSpreadIndex,
  countProjectsByCategory,
  filterProjects,
  getAdjacentProjectId,
  type ProjectCategory,
} from './utils/portfolioFilters';
import { TopBar } from './components/TopBar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { GitHubContribChart } from './components/GitHubContribChart';
import { ZeroGStickers } from './components/ZeroGStickers';
import { ComicBookStage, type SpreadContent } from './components/ComicBookStage';
import { CaptionBox, ComicBadge, SfxBurst, SpeechBubble } from './components/ComicElements';

const CATEGORIES: ProjectCategory[] = ['All', 'Web', 'AI / ML', 'Web3', 'Mobile', 'Concept', 'IoT'];

export default function App() {
  const [activeSpread, setActiveSpread] = useState<number>(0);
  const [requestedSpread, setRequestedSpread] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'book' | 'scroll'>('book');
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [zeroG, setZeroG] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [hobbyImgError, setHobbyImgError] = useState(false);

  const categoryCounts = useMemo(() => countProjectsByCategory(PROJECTS), []);
  const filteredProjects = useMemo(() => filterProjects(PROJECTS, category), [category]);

  const featuredProjects = useMemo(
    () => (category === 'All' ? PROJECTS.slice(0, 3) : filteredProjects),
    [category, filteredProjects]
  );

  const archiveLeftProjects = useMemo(() => PROJECTS.slice(3, 6), []);
  const archiveRightProjects = useMemo(() => PROJECTS.slice(6, 10), []);

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const requestSpread = (nextIndex: number) => {
    const clamped = clampSpreadIndex(nextIndex, BOOK_SPREADS.length);
    if (clamped === activeSpread) return;
    setRequestedSpread(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (viewMode !== 'book') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProjectId) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        requestSpread(activeSpread + 1);
      } else if (e.key === 'ArrowLeft') {
        requestSpread(activeSpread - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleNavigate = (spreadIndex: number, sectionId: string) => {
    if (viewMode === 'book') {
      requestSpread(spreadIndex);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleModalNavigate = (direction: 'prev' | 'next') => {
    if (!selectedProjectId) return;
    const nextId = getAdjacentProjectId(PROJECTS, selectedProjectId, direction);
    if (nextId) setSelectedProjectId(nextId);
  };

  const renderFilterBar = () => (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-wrap items-center gap-1.5"
    >
      {CATEGORIES.map((cat) => {
        const active = category === cat;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setCategory(cat)}
            className={`px-2 py-0.5 text-[10.5px] font-bold whitespace-nowrap shrink-0 border-2 cursor-pointer transition-colors ${
              active
                ? 'bg-[#111111] dark:bg-[#FACC15] text-[#FAF7F0] dark:text-[#111111] border-[#111111] shadow-[2px_2px_0_#E63946]'
                : 'bg-[var(--paper)] text-[var(--ink-muted)] border-[var(--rule)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
            }`}
          >
            {cat} <span className="font-mono-num opacity-75">{categoryCounts[cat]}</span>
          </button>
        );
      })}
    </div>
  );

  // =========================================================================
  // SPREAD 01: COVER (SUNBURST COMIC COVER + SPEECH BUBBLE + NARRATOR BOX)
  // =========================================================================
  const coverLeft = (
    <div className="p-6 sm:p-9 lg:p-10 h-full min-h-[610px] flex flex-col justify-between gap-6 relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 w-36 h-36 halftone-overlay-cyan opacity-60" aria-hidden="true" />

      <div className="flex flex-wrap items-center justify-between gap-2 relative z-10">
        <CaptionBox>MEANWHILE, IN BENGALURU...</CaptionBox>
        <ComicBadge label="ISSUE #01" accent="indigo" rotate={3} />
      </div>

      <div className="space-y-4 relative z-10">
        <SpeechBubble tail="bottom-left" className="inline-block max-w-sm">
          &ldquo;Hey! Turn the corner or hit <span className="font-mono-num font-bold">→</span> to flip through my builds!&rdquo;
        </SpeechBubble>

        <h1 className="font-display text-5xl sm:text-[3.75rem] font-extrabold tracking-tight leading-[0.98] text-[var(--ink)]">
          {PROFILE.fullName}
        </h1>

        <p className="text-sm font-bold text-[var(--comic-indigo)]">
          {PROFILE.degree} · REVA University &apos;29
        </p>

        <p className="text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed max-w-md">
          {PROFILE.bioLead}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => handleNavigate(1, 'projects-1')}
            className="group relative comic-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide whitespace-nowrap cursor-pointer"
          >
            Open projects
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            <SfxBurst
              text="CLICK!"
              accent="yellow"
              className="absolute -top-3.5 -right-4 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150"
            />
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="comic-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold whitespace-nowrap cursor-pointer"
          >
            {copiedEmail ? <Check className="w-4 h-4 text-[var(--comic-crimson)]" /> : <Copy className="w-4 h-4" />}
            {copiedEmail ? 'Copied!' : 'Copy email'}
          </button>
        </div>
      </div>

      {/* Glance comic stat bar inside left cover */}
      <div className="grid grid-cols-4 gap-2 pt-4 border-t-2 border-[var(--ink)] relative z-10">
        <div>
          <p className="font-mono-num text-xl font-extrabold text-[var(--comic-crimson)]">10</p>
          <p className="text-[10px] font-semibold text-[var(--ink-muted)]">Projects</p>
        </div>
        <div>
          <p className="font-mono-num text-xl font-extrabold text-[var(--comic-indigo)]">18</p>
          <p className="text-[10px] font-semibold text-[var(--ink-muted)]">Repos</p>
        </div>
        <div>
          <p className="font-mono-num text-xl font-extrabold text-[#0891b2] dark:text-[#22d3ee]">6</p>
          <p className="text-[10px] font-semibold text-[var(--ink-muted)]">Languages</p>
        </div>
        <div>
          <p className="font-mono-num text-xl font-extrabold text-[var(--ink)]">3rd</p>
          <p className="text-[10px] font-semibold text-[var(--ink-muted)]">Semester</p>
        </div>
      </div>
    </div>
  );

  const coverRight = (
    <div className="sunburst-yellow p-6 sm:p-9 lg:p-10 h-full min-h-[610px] flex flex-col justify-between gap-4 relative overflow-hidden">
      <div className="flex items-center justify-between gap-2 relative z-10">
        <ComicBadge label="OPEN FOR INTERNSHIPS" accent="crimson" rotate={-3} />
        <CaptionBox>2026 EDITION</CaptionBox>
      </div>

      <div className="relative flex-1 min-h-[340px] border-[3px] border-[#111111] bg-[#FAF7F0] shadow-[6px_6px_0_#111111] overflow-hidden">
        {!heroImgError ? (
          <img
            src={HERO_ILLUSTRATION}
            alt="Vibrant comic-book portrait illustration of J Karthik Raj holding a sketchbook and fountain pen"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="comic-art-blend w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-8 text-center">
            <p className="font-display text-3xl font-extrabold text-[#111111]">J Karthik Raj</p>
          </div>
        )}

        <ComicBadge
          label="CODE + COMICS"
          accent="cyan"
          rotate={6}
          className="absolute bottom-3 left-3 z-10"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num font-semibold text-[#111111] bg-[#FAF7F0] border-2 border-[#111111] px-3 py-2 shadow-[3px_3px_0_#111111]">
        <span>@{PROFILE.githubUsername}</span>
        <span>Bengaluru · IN</span>
      </div>
    </div>
  );

  // =========================================================================
  // SPREAD 02: SELECTED WORKS I (SPLIT NATURALLY ALONG CENTER SPINE)
  // =========================================================================
  const projectsOneLeft = (
    <div className="p-5 sm:p-7 h-full min-h-[610px] flex flex-col gap-4 relative overflow-hidden">
      <div className="space-y-3 pb-3 border-b-2 border-[var(--ink)]">
        <div className="flex items-center justify-between gap-2">
          <CaptionBox>CHAPTER 02 // FEATURED</CaptionBox>
          <ComicBadge label="TOP BUILDS" accent="crimson" rotate={3} />
        </div>
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)]">
          Selected Works
        </h2>
        {renderFilterBar()}
      </div>

      {featuredProjects[0] ? (
        <div className="flex-1 min-h-0">
          <ProjectCard
            project={featuredProjects[0]}
            onOpen={(id) => setSelectedProjectId(id)}
          />
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-sm text-[var(--ink-muted)]">
          No projects match this filter.
        </div>
      )}
    </div>
  );

  const projectsOneRight = (
    <div className="p-5 sm:p-7 h-full min-h-[610px] flex flex-col gap-4 bg-[var(--paper-alt)]/55 relative">
      <div className="flex items-center justify-between gap-2 pb-1">
        <span className="text-xs font-mono-num text-[var(--ink-muted)]">
          {category === 'All' ? 'Showing flagships 01–03 of 10' : `Filtered: ${category} (${filteredProjects.length})`}
        </span>
        {category !== 'All' && (
          <button
            type="button"
            onClick={() => setCategory('All')}
            className="text-xs font-bold text-[var(--comic-crimson)] hover:underline cursor-pointer"
          >
            Reset filter
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 flex-1">
        {featuredProjects.slice(1, 3).map((project) => (
          <div key={project.id} className="min-h-0">
            <ProjectCard
              project={project}
              compact
              onOpen={(id) => setSelectedProjectId(id)}
            />
          </div>
        ))}
        {category !== 'All' && featuredProjects.length <= 1 && (
          <div className="comic-panel p-6 flex flex-col items-center justify-center text-center gap-3 sunburst-cyan">
            <CaptionBox>MORE IN THE ARCHIVE</CaptionBox>
            <p className="text-sm font-semibold text-[#111111] bg-[#FAF7F0] px-3 py-1.5 border-2 border-[#111111]">
              Switch back to &ldquo;All&rdquo; or flip forward to see Web3, Mobile, and IoT case files!
            </p>
            <button
              type="button"
              onClick={() => setCategory('All')}
              className="comic-btn-primary px-4 py-2 text-xs font-bold uppercase cursor-pointer"
            >
              Show all 10 projects
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // =========================================================================
  // SPREAD 03: SELECTED WORKS II (FULL-COLOR COMIC ARCHIVE 04–10)
  // =========================================================================
  const projectsTwoLeft = (
    <div className="p-5 sm:p-7 h-full min-h-[610px] flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b-2 border-[var(--ink)]">
        <div>
          <CaptionBox>CHAPTER 03 // ARCHIVE</CaptionBox>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] mt-1.5">
            Web3, Mobile &amp; Concepts
          </h2>
        </div>
        <ComicBadge label="04–06" accent="indigo" rotate={-4} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
        {archiveLeftProjects.map((project, idx) => (
          <div key={project.id} className={idx === 0 ? 'sm:col-span-2' : ''}>
            <ProjectCard
              project={project}
              compact
              onOpen={(id) => setSelectedProjectId(id)}
            />
          </div>
        ))}
      </div>
    </div>
  );

  const projectsTwoRight = (
    <div className="p-5 sm:p-7 h-full min-h-[610px] flex flex-col gap-4 bg-[var(--paper-alt)]/55">
      <div className="flex items-center justify-between gap-2 pb-2 border-b-2 border-[var(--ink)]">
        <div>
          <CaptionBox>HACKATHONS &amp; HARDWARE</CaptionBox>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)] mt-1.5">
            More Field Builds
          </h2>
        </div>
        <ComicBadge label="07–10" accent="cyan" rotate={4} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
        {archiveRightProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            compact
            onOpen={(id) => setSelectedProjectId(id)}
          />
        ))}
      </div>
    </div>
  );

  // =========================================================================
  // SPREAD 04: HOBBIES & SIDE QUESTS
  // =========================================================================
  const hobbiesLeft = (
    <div className="sunburst-cyan p-6 sm:p-8 h-full min-h-[610px] flex flex-col justify-between gap-4 relative overflow-hidden">
      <div className="space-y-2 relative z-10">
        <div className="flex items-center justify-between gap-2">
          <CaptionBox>SIDE QUEST // COMICS</CaptionBox>
          <ComicBadge label="OFF-KEYBOARD" accent="yellow" rotate={-4} />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] bg-[#FAF7F0] inline-block px-3 py-1 border-2 border-[#111111] shadow-[4px_4px_0_#111111]">
          Hobbies &amp; Side Quests
        </h2>
      </div>

      <div className="relative border-[3px] border-[#111111] bg-[#FAF7F0] shadow-[6px_6px_0_#111111] overflow-hidden aspect-[4/3]">
        {!hobbyImgError ? (
          <img
            src={HOBBY_DESK_ILLUSTRATION}
            alt="Comic desk illustration showing screenplay notebook, comic panels, headphones, and warm lamp"
            referrerPolicy="no-referrer"
            onError={() => setHobbyImgError(true)}
            className="comic-art-blend w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 font-display text-xl font-bold text-[#111111]">
            Late-Night Studio Desk
          </div>
        )}
        <CaptionBox className="absolute top-2.5 left-2.5">
          LEFT BEHIND · 10 EPISODES
        </CaptionBox>
      </div>

      <SpeechBubble tail="top-left">
        &ldquo;Scripts drafted in KIT Scenarist &amp; Better Fountain — plus an original instrumental theme track!&rdquo;{' '}
        <a
          href={PROFILE.hobbyIgUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#E63946] underline ml-1"
        >
          {PROFILE.hobbyIgHandle}
        </a>
      </SpeechBubble>
    </div>
  );

  const hobbiesRight = (
    <div className="p-6 sm:p-8 h-full min-h-[610px] flex flex-col justify-between gap-5">
      <div className="divide-y-2 divide-[var(--rule)]">
        {HOBBIES.map((hobby) => (
          <article key={hobby.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CaptionBox>{hobby.chapter.toUpperCase()} // {hobby.subtitle.toUpperCase()}</CaptionBox>
              {hobby.handleUrl && hobby.handleLabel && (
                <a
                  href={hobby.handleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[var(--comic-indigo)] hover:underline whitespace-nowrap"
                >
                  {hobby.handleLabel} ↗
                </a>
              )}
            </div>
            <h3 className="font-display text-lg font-extrabold text-[var(--ink)]">
              {hobby.title}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {hobby.description}
            </p>
            <p className="text-[11px] font-mono-num text-[var(--ink-muted)]">
              {hobby.details.join(' · ')}
            </p>
          </article>
        ))}
      </div>

      <div className="pt-4 border-t-2 border-[var(--ink)]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[var(--ink)]">
            Spoken languages
          </h3>
          <ComicBadge label="6 TOTAL" accent="indigo" rotate={2} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {SPOKEN_LANGUAGES.map((lang) => (
            <div key={lang.name} className="bg-[var(--paper-alt)] border border-[var(--rule)] px-2.5 py-2">
              <p className="text-sm font-bold text-[var(--ink)]">{lang.name}</p>
              <p className="text-[11px] text-[var(--ink-muted)]">{lang.level}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // =========================================================================
  // SPREAD 05: LIVE GITHUB CENTERFOLD SPLASH SPREAD
  // =========================================================================
  const githubSplash = (
    <div className="p-6 sm:p-9 space-y-6 min-h-[610px] flex flex-col justify-between">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CaptionBox>CENTERFOLD // LIVE GITHUB FEED</CaptionBox>
          <ComicBadge label="AUTO-SYNCED" accent="cyan" rotate={2} />
        </div>
        <GitHubContribChart />
      </div>

      <div className="pt-5 border-t-2 border-[var(--ink)] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold tracking-tight text-[var(--ink)]">
            Skills &amp; Technologies
          </h3>
          <CaptionBox>CRAFT TOOLBELT</CaptionBox>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className={`p-3 bg-[var(--paper-alt)] border-2 border-[var(--ink)] shadow-[3px_3px_0_var(--shadow-ink)] space-y-1 ${
                group.category === 'Currently Learning' ? 'lg:col-span-2' : ''
              }`}
            >
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-[var(--comic-indigo)]">
                {group.category}
              </h4>
              <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // =========================================================================
  // SPREAD 06: EDUCATION & BACK COVER COLOPHON
  // =========================================================================
  const colophonLeft = (
    <div className="p-6 sm:p-9 h-full min-h-[610px] flex flex-col justify-between gap-5">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <CaptionBox>CHAPTER 06 // ORIGIN STORY</CaptionBox>
          <ComicBadge label="BENGALURU" accent="yellow" rotate={-3} />
        </div>
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)]">
          Education &amp; Hackathons
        </h2>

        <div className="p-4 border-2 border-[var(--ink)] bg-[var(--paper-alt)] shadow-[4px_4px_0_var(--shadow-ink)] space-y-1">
          <h3 className="font-display text-lg font-extrabold text-[var(--ink)]">
            {PROFILE.university}
          </h3>
          <p className="text-xs font-bold text-[var(--comic-indigo)]">
            {PROFILE.degree} · {PROFILE.semester}
          </p>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed pt-1">
            {PROFILE.academicNote}
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-xs font-extrabold uppercase tracking-wide text-[var(--ink)]">
            Certifications &amp; learning
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="border border-[var(--rule)] px-3 py-2 bg-[var(--paper)]">
                <p className="text-xs font-bold text-[var(--ink)]">{cert.title}</p>
                <p className="text-[11px] text-[var(--ink-muted)]">{cert.org}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-3 border-t-2 border-[var(--ink)]">
        <h3 className="font-display text-xs font-extrabold uppercase tracking-wide text-[var(--ink)]">
          Hackathons &amp; builds
        </h3>
        <ul className="space-y-1.5 text-xs sm:text-sm">
          {HACKATHONS.map((hack) => (
            <li key={hack.title}>
              <span className="font-bold text-[var(--ink)]">{hack.title}</span>
              <span className="text-[var(--ink-muted)]"> — {hack.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const colophonRight = (
    <div className="sunburst-indigo p-6 sm:p-9 h-full min-h-[610px] flex flex-col justify-between gap-6 relative overflow-hidden">
      <div className="space-y-4 relative z-10">
        <div className="flex items-center justify-between gap-2">
          <CaptionBox>BACK COVER // COLOPHON</CaptionBox>
          <ComicBadge label="SAY HI!" accent="crimson" rotate={5} />
        </div>

        <div className="bg-[#FAF7F0] dark:bg-[#19171C] border-[3px] border-[var(--ink)] shadow-[6px_6px_0_var(--shadow-ink)] p-5 space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.04] text-[var(--ink)]">
            Let&apos;s build something together.
          </h2>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            Open to software engineering internships, hackathons, collaborations, and story-driven builds. {PROFILE.responseTime}.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group relative comic-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              Send an email
              <SfxBurst
                text="WHOOSH!"
                accent="cyan"
                className="absolute -top-3.5 -right-4 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150"
              />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="comic-btn-secondary inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-mono-num font-bold whitespace-nowrap cursor-pointer"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-[var(--comic-crimson)]" /> : <Copy className="w-4 h-4" />}
              {copiedEmail ? 'COPIED!' : PROFILE.email}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#FAF7F0] dark:bg-[#19171C] border-2 border-[var(--ink)] shadow-[4px_4px_0_var(--shadow-ink)] p-4 space-y-2.5 text-sm relative z-10">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[var(--ink-muted)] inline-flex items-center gap-2">
            <Github className="w-4 h-4" /> GitHub
          </span>
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--ink)] hover:text-[var(--comic-crimson)]">
            @{PROFILE.githubUsername}
          </a>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[var(--ink-muted)] inline-flex items-center gap-2">
            <Linkedin className="w-4 h-4" /> LinkedIn
          </span>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--ink)] hover:text-[var(--comic-crimson)]">
            {PROFILE.fullName}
          </a>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[var(--ink-muted)] inline-flex items-center gap-2">
            <Instagram className="w-4 h-4" /> Tech IG
          </span>
          <a href={PROFILE.techIgUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--ink)] hover:text-[var(--comic-crimson)]">
            {PROFILE.techIgHandle}
          </a>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[var(--ink-muted)] inline-flex items-center gap-2">
            <Instagram className="w-4 h-4" /> Comics IG
          </span>
          <a href={PROFILE.hobbyIgUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--ink)] hover:text-[var(--comic-crimson)]">
            {PROFILE.hobbyIgHandle}
          </a>
        </div>
        <div className="flex items-center justify-between gap-4 pt-1 border-t border-[var(--rule)]">
          <span className="text-[var(--ink-muted)]">Phone</span>
          <span className="font-mono-num font-semibold text-[var(--ink)]">{PROFILE.phone}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 text-xs relative z-10">
        <span className="font-mono-num font-semibold text-[#111111] bg-[#FDE047] border-[1.5px] border-[#111111] px-2 py-0.5 shadow-[2px_2px_0_#111111]">
          END OF VOL. 01
        </span>
        {viewMode === 'book' && (
          <button
            type="button"
            onClick={() => requestSpread(0)}
            className="comic-btn-secondary px-3 py-1 text-xs font-bold cursor-pointer inline-flex items-center gap-1"
          >
            Back to cover <ExternalLink className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );

  const bookSpreads: SpreadContent[] = [
    { id: 'cover', left: coverLeft, right: coverRight },
    { id: 'projects-1', left: projectsOneLeft, right: projectsOneRight },
    { id: 'projects-2', left: projectsTwoLeft, right: projectsTwoRight },
    { id: 'hobbies', left: hobbiesLeft, right: hobbiesRight },
    { id: 'github', left: null, right: null, fullSpread: githubSplash },
    { id: 'colophon', left: colophonLeft, right: colophonRight },
  ];

  const currentMeta = BOOK_SPREADS[activeSpread];

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        activeSpread={activeSpread}
        viewMode={viewMode}
        onNavigate={handleNavigate}
      />

      <ZeroGStickers zeroG={zeroG} />

      <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-4">
        {/* Reading Controls Bar (outside header per Top Bar Contract) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-mono-num text-[var(--ink-muted)]">
            <CaptionBox>
              {viewMode === 'book'
                ? `SPREAD ${currentMeta.num} / 0${BOOK_SPREADS.length} · ${currentMeta.label.toUpperCase()}`
                : 'ALL 6 CHAPTERS · SCROLL VIEW'}
            </CaptionBox>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Reading layout mode"
              className="inline-flex items-center border-2 border-[var(--ink)] bg-[var(--paper)] p-0.5 shadow-[2px_2px_0_var(--shadow-ink)]"
            >
              <button
                type="button"
                onClick={() => setViewMode('book')}
                aria-pressed={viewMode === 'book'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold whitespace-nowrap cursor-pointer ${
                  viewMode === 'book'
                    ? 'bg-[var(--ink)] text-[var(--paper)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                3D Book
              </button>
              <button
                type="button"
                onClick={() => setViewMode('scroll')}
                aria-pressed={viewMode === 'scroll'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold whitespace-nowrap cursor-pointer ${
                  viewMode === 'scroll'
                    ? 'bg-[var(--ink)] text-[var(--paper)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <ScrollText className="w-3.5 h-3.5" />
                Scroll
              </button>
            </div>

            <button
              type="button"
              onClick={() => setZeroG((prev) => !prev)}
              aria-pressed={zeroG}
              className={`hidden min-[1380px]:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border-2 border-[var(--ink)] shadow-[2px_2px_0_var(--shadow-ink)] whitespace-nowrap cursor-pointer transition-colors ${
                zeroG
                  ? 'bg-[#FACC15] text-[#111111]'
                  : 'bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper-alt)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Zero-G: {zeroG ? 'On' : 'Off'}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light paper theme' : 'Switch to dark night theme'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border-2 border-[var(--ink)] shadow-[2px_2px_0_var(--shadow-ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper-alt)] whitespace-nowrap cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Paper' : 'Night'}
            </button>
          </div>
        </div>

        {/* Main Book Stage or Continuous Scroll */}
        {viewMode === 'book' ? (
          <>
            <ComicBookStage
              spreads={bookSpreads}
              activeIndex={activeSpread}
              onChangeIndex={setActiveSpread}
              requestedIndex={requestedSpread}
              onClearRequest={() => setRequestedSpread(null)}
            />

            {/* Tactile Comic Page-Turn Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => requestSpread(activeSpread - 1)}
                disabled={activeSpread === 0}
                className="comic-btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-extrabold uppercase tracking-wide whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                PREV
              </button>

              <div className="flex items-center gap-1.5" role="group" aria-label="Jump to spread">
                {BOOK_SPREADS.map((spread, idx) => (
                  <button
                    key={spread.id}
                    type="button"
                    onClick={() => requestSpread(idx)}
                    aria-label={`Go to spread ${spread.num}: ${spread.label}`}
                    aria-current={activeSpread === idx ? 'page' : undefined}
                    className={`w-9 h-9 text-xs font-mono-num font-bold border-2 cursor-pointer transition-colors ${
                      activeSpread === idx
                        ? 'bg-[#E63946] text-[#FAF7F0] border-[#111111] shadow-[2px_2px_0_#111111]'
                        : 'bg-[var(--paper)] text-[var(--ink-muted)] border-[var(--rule)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {spread.num}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => requestSpread(activeSpread + 1)}
                disabled={activeSpread === BOOK_SPREADS.length - 1}
                className="comic-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-extrabold uppercase tracking-wide whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                NEXT
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-8">
            <section id="cover" className="comic-book-shell grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
              {coverLeft}
              {coverRight}
            </section>
            <div className="halftone-band h-3 border-y-2 border-[var(--ink)]" aria-hidden="true" />
            <section id="projects-1" className="comic-book-shell grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
              {projectsOneLeft}
              {projectsOneRight}
            </section>
            <section id="projects-2" className="comic-book-shell grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
              {projectsTwoLeft}
              {projectsTwoRight}
            </section>
            <div className="halftone-band h-3 border-y-2 border-[var(--ink)]" aria-hidden="true" />
            <section id="hobbies" className="comic-book-shell grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
              {hobbiesLeft}
              {hobbiesRight}
            </section>
            <div className="halftone-band h-3 border-y-2 border-[var(--ink)]" aria-hidden="true" />
            <section id="github" className="comic-book-shell overflow-hidden">
              {githubSplash}
            </section>
            <div className="halftone-band h-3 border-y-2 border-[var(--ink)]" aria-hidden="true" />
            <section id="colophon" className="comic-book-shell grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
              {colophonLeft}
              {colophonRight}
            </section>
          </div>
        )}
      </main>

      <footer className="mt-4 border-t border-[var(--rule)] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span>© 2026 {PROFILE.fullName} · Bengaluru, India</span>
          <span>Click page corners, swipe, or press ← / → to flip pages in 3D</span>
        </div>
      </footer>

      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleModalNavigate}
      />
    </div>
  );
}
