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

const CATEGORIES: ProjectCategory[] = ['All', 'Web', 'AI / ML', 'Web3', 'Mobile', 'Concept', 'IoT'];

export default function App() {
  const [activeSpread, setActiveSpread] = useState<number>(0);
  const [turnDirection, setTurnDirection] = useState<'next' | 'prev'>('next');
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

  const archiveProjects = useMemo(
    () => (category === 'All' ? PROJECTS.slice(3) : filteredProjects),
    [category, filteredProjects]
  );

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
        goToSpread(activeSpread + 1);
      } else if (e.key === 'ArrowLeft') {
        goToSpread(activeSpread - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const goToSpread = (nextIndex: number) => {
    const clamped = clampSpreadIndex(nextIndex, BOOK_SPREADS.length);
    if (clamped === activeSpread) return;
    setTurnDirection(clamped > activeSpread ? 'next' : 'prev');
    setActiveSpread(clamped);
  };

  const handleNavigate = (spreadIndex: number, sectionId: string) => {
    if (viewMode === 'book') {
      goToSpread(spreadIndex);
      window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const spreadAnimClass = turnDirection === 'next' ? 'animate-turn-next' : 'animate-turn-prev';

  const renderFilterBar = () => (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-nowrap overflow-x-auto items-center gap-1.5 pb-1"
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
            className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 border-2 cursor-pointer transition-colors ${
              active
                ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                : 'bg-[var(--paper)] text-[var(--ink-muted)] border-[var(--rule)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
            }`}
          >
            {cat} <span className="font-mono-num opacity-75">{categoryCounts[cat]}</span>
          </button>
        );
      })}
    </div>
  );

  const renderCoverSpread = () => (
    <section
      id="cover"
      aria-label="Cover spread"
      className={`comic-book-shell relative overflow-hidden ${viewMode === 'book' ? spreadAnimClass : ''}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[580px] relative">
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 book-spine z-10" />

        {/* Left Page */}
        <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 border-b-2 lg:border-b-0 lg:border-r border-[var(--rule)]">
          <div className="flex items-center justify-between gap-4 text-xs font-mono-num text-[var(--ink-muted)]">
            <span>Issue 01 · Bengaluru Edition</span>
            <span>REVA &apos;29</span>
          </div>

          <div className="space-y-5 max-w-lg">
            <p className="text-sm font-medium text-[var(--cobalt)]">
              {PROFILE.degree}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.03] text-[var(--ink)]">
              {PROFILE.fullName}
            </h1>
            <p className="text-base sm:text-[17px] text-[var(--ink-muted)] leading-relaxed">
              {PROFILE.bioLead}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleNavigate(1, 'projects-1')}
                className="comic-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                Open projects
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="comic-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-[var(--cobalt)]" /> : <Copy className="w-4 h-4" />}
                {copiedEmail ? 'Email copied' : 'Copy email'}
              </button>
            </div>
          </div>

          <div className="pt-5 border-t border-[var(--rule)] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)]">
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-[var(--cobalt)] transition-colors">
              GitHub @{PROFILE.githubUsername}
            </a>
            <span aria-hidden="true">·</span>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-[var(--cobalt)] transition-colors">
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a href={PROFILE.techIgUrl} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-[var(--cobalt)] transition-colors">
              {PROFILE.techIgHandle}
            </a>
          </div>
        </div>

        {/* Right Page */}
        <div className="p-6 sm:p-10 lg:p-10 flex flex-col justify-between bg-[var(--paper-alt)]/55">
          <div className="flex-1 relative border-2 border-[var(--ink)] bg-[var(--paper)] overflow-hidden min-h-[340px]">
            {!heroImgError ? (
              <img
                src={HERO_ILLUSTRATION}
                alt="Editorial comic-book portrait illustration of J Karthik Raj holding a sketchbook and fountain pen"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="comic-art-blend w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 text-center">
                <p className="font-display text-2xl font-bold text-[var(--ink)]">J Karthik Raj</p>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[var(--ink-muted)] font-mono-num">
            <span>{PROFILE.location}</span>
            <span>{PROFILE.availability}</span>
          </div>
        </div>
      </div>

      {/* Full-width glance row below hero split */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-t-2 border-[var(--ink)] bg-[var(--paper)] divide-y-2 sm:divide-y-0 divide-x-0 sm:divide-x-2 divide-[var(--rule)]">
        <div className="px-6 py-4">
          <p className="text-xs text-[var(--ink-muted)]">Shipped projects</p>
          <p className="font-mono-num text-2xl font-semibold text-[var(--ink)] mt-0.5">10</p>
        </div>
        <div className="px-6 py-4">
          <p className="text-xs text-[var(--ink-muted)]">Public repositories</p>
          <p className="font-mono-num text-2xl font-semibold text-[var(--ink)] mt-0.5">18</p>
        </div>
        <div className="px-6 py-4">
          <p className="text-xs text-[var(--ink-muted)]">Spoken languages</p>
          <p className="font-mono-num text-2xl font-semibold text-[var(--ink)] mt-0.5">6</p>
        </div>
        <div className="px-6 py-4">
          <p className="text-xs text-[var(--ink-muted)]">Current standing</p>
          <p className="font-mono-num text-2xl font-semibold text-[var(--ink)] mt-0.5">3rd Sem</p>
        </div>
      </div>
    </section>
  );

  const renderProjectsOneSpread = () => (
    <section
      id="projects-1"
      aria-label="Selected works spread one"
      className={`comic-book-shell p-6 sm:p-10 space-y-6 ${viewMode === 'book' ? spreadAnimClass : ''}`}
    >
      <div className="space-y-4 pb-5 border-b-2 border-[var(--ink)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-mono-num text-[var(--ink-muted)] mb-1">
              Chapter 02 · Featured Case Files
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
              Selected Works
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-muted)] max-w-md sm:text-right">
            Full-stack systems, forensics, and machine learning built from scratch. Click any panel to read the full dossier.
          </p>
        </div>
        {renderFilterBar()}
      </div>

      {featuredProjects.length === 0 ? (
        <div className="py-16 text-center text-sm text-[var(--ink-muted)]">
          No projects match this filter yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={(id) => setSelectedProjectId(id)}
            />
          ))}
        </div>
      )}

      {viewMode === 'book' && category === 'All' && (
        <div className="pt-4 border-t border-[var(--rule)] flex items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <span>Showing flagships 01–03 of 10</span>
          <button
            type="button"
            onClick={() => goToSpread(2)}
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--cobalt)] hover:underline cursor-pointer"
          >
            Turn to Web3, Mobile &amp; Concepts (04–10)
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </section>
  );

  const renderProjectsTwoSpread = () => (
    <section
      id="projects-2"
      aria-label="Selected works archive spread"
      className={`comic-book-shell p-6 sm:p-10 space-y-6 ${viewMode === 'book' ? spreadAnimClass : ''}`}
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b-2 border-[var(--ink)]">
        <div>
          <p className="text-xs font-mono-num text-[var(--ink-muted)] mb-1">
            Chapter 03 · Field Archive
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
            Web3, Mobile &amp; Experiments
          </h2>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Privacy contracts, offline-first Flutter apps, hackathon concepts, and hardware builds.
          </p>
        </div>
        {category !== 'All' && (
          <button
            type="button"
            onClick={() => setCategory('All')}
            className="comic-btn-secondary px-3 py-1.5 text-xs font-semibold cursor-pointer self-start lg:self-auto"
          >
            Clear filter ({category})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {archiveProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            compact
            onOpen={(id) => setSelectedProjectId(id)}
          />
        ))}
      </div>
    </section>
  );

  const renderHobbiesSpread = () => (
    <section
      id="hobbies"
      aria-label="Hobbies and side quests spread"
      className={`comic-book-shell overflow-hidden ${viewMode === 'book' ? spreadAnimClass : ''}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch relative">
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 book-spine z-10" />

        {/* Left Page: Desk Illustration + Left Behind Spotlight */}
        <div className="p-6 sm:p-10 flex flex-col gap-5 border-b-2 lg:border-b-0 lg:border-r border-[var(--rule)] bg-[var(--paper-alt)]/40">
          <div>
            <p className="text-xs font-mono-num text-[var(--ink-muted)] mb-1">
              Chapter 04 · Off the Keyboard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
              Hobbies &amp; Side Quests
            </h2>
          </div>

          <div className="border-2 border-[var(--ink)] bg-[var(--paper)] overflow-hidden aspect-[4/3]">
            {!hobbyImgError ? (
              <img
                src={HOBBY_DESK_ILLUSTRATION}
                alt="Illustration of a late-night writer's desk with comic sketchbook, screenplay notebook, headphones, and warm lamp"
                referrerPolicy="no-referrer"
                onError={() => setHobbyImgError(true)}
                className="comic-art-blend w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 text-center">
                <p className="font-display text-xl font-bold text-[var(--ink)]">Late-Night Studio Desk</p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-xl font-bold text-[var(--ink)]">
              Featured series: Left Behind
            </h3>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              A 10-episode illustrated slice-of-life and romance comic series built from script to panels and instrumental theme music.
            </p>
            <a
              href={PROFILE.hobbyIgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--vermilion)] hover:underline pt-1"
            >
              Read drafts at {PROFILE.hobbyIgHandle}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right Page: Hobby strips + Spoken Languages */}
        <div className="p-6 sm:p-10 flex flex-col justify-between gap-7">
          <div className="divide-y divide-[var(--rule)]">
            {HOBBIES.map((hobby) => (
              <article key={hobby.id} className="py-5 first:pt-0 last:pb-0 space-y-2">
                <p className="text-xs font-mono-num text-[var(--ink-muted)]">
                  {hobby.chapter} · {hobby.subtitle}
                </p>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                    {hobby.title}
                  </h3>
                  {hobby.handleUrl && hobby.handleLabel && (
                    <a
                      href={hobby.handleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[var(--cobalt)] hover:underline whitespace-nowrap shrink-0 mt-1"
                    >
                      {hobby.handleLabel}
                    </a>
                  )}
                </div>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {hobby.description}
                </p>
                <p className="text-xs font-mono-num text-[var(--ink-muted)] pt-1">
                  {hobby.details.join(' · ')}
                </p>
              </article>
            ))}
          </div>

          <div className="pt-5 border-t-2 border-[var(--ink)]">
            <h3 className="font-display text-sm font-bold text-[var(--ink)] mb-3">
              Spoken languages
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
              {SPOKEN_LANGUAGES.map((lang) => (
                <div key={lang.name}>
                  <p className="text-sm font-semibold text-[var(--ink)]">{lang.name}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{lang.level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const renderGithubSpread = () => (
    <section
      id="github"
      aria-label="Live GitHub contributions and tech stack spread"
      className={`comic-book-shell p-6 sm:p-10 space-y-8 ${viewMode === 'book' ? spreadAnimClass : ''}`}
    >
      <GitHubContribChart />

      <div className="pt-6 border-t-2 border-[var(--ink)] space-y-5">
        <div>
          <p className="text-xs font-mono-num text-[var(--ink-muted)] mb-1">
            Craft &amp; Toolbelt
          </p>
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink)]">
            Skills &amp; Technologies
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className={`space-y-1.5 ${
                group.category === 'Currently Learning' ? 'lg:col-span-2' : ''
              }`}
            >
              <h4 className="font-display text-sm font-bold text-[var(--ink)]">
                {group.category}
              </h4>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const renderColophonSpread = () => (
    <section
      id="colophon"
      aria-label="Education and contact colophon spread"
      className={`comic-book-shell overflow-hidden ${viewMode === 'book' ? spreadAnimClass : ''}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch relative">
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 book-spine z-10" />

        {/* Left Page: Education & Hackathons */}
        <div className="p-6 sm:p-10 space-y-7 border-b-2 lg:border-b-0 lg:border-r border-[var(--rule)]">
          <div>
            <p className="text-xs font-mono-num text-[var(--ink-muted)] mb-1">
              Chapter 06 · Academic Foundation
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)]">
              Education &amp; Hackathons
            </h2>
          </div>

          <div className="space-y-1.5 pb-5 border-b border-[var(--rule)]">
            <h3 className="font-display text-xl font-bold text-[var(--ink)]">
              {PROFILE.university}
            </h3>
            <p className="text-sm font-medium text-[var(--cobalt)]">
              {PROFILE.degree} · {PROFILE.semester}
            </p>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed pt-1">
              {PROFILE.academicNote}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold text-[var(--ink)]">
              Certifications &amp; learning
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title}>
                  <p className="text-sm font-semibold text-[var(--ink)]">{cert.title}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{cert.org}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[var(--rule)]">
            <h3 className="font-display text-sm font-bold text-[var(--ink)]">
              Hackathons &amp; builds
            </h3>
            <ul className="space-y-2.5 text-sm">
              {HACKATHONS.map((hack) => (
                <li key={hack.title}>
                  <span className="font-semibold text-[var(--ink)]">{hack.title}</span>
                  <span className="text-[var(--ink-muted)]"> — {hack.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Page: Back Cover Contact */}
        <div className="p-6 sm:p-10 flex flex-col justify-between gap-8 bg-[var(--paper-alt)]/55">
          <div className="space-y-4">
            <p className="text-xs font-mono-num text-[var(--ink-muted)]">
              Back Cover · Colophon
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-[var(--ink)]">
              Let&apos;s build something together.
            </h2>
            <p className="text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed max-w-md">
              Open to software engineering internships, hackathons, collaborations, and story-driven builds. {PROFILE.responseTime}.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="comic-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                Send an email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="comic-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-[var(--cobalt)]" /> : <Copy className="w-4 h-4" />}
                {copiedEmail ? 'Copied!' : PROFILE.email}
              </button>
            </div>
          </div>

          <div className="space-y-3 border-t-2 border-[var(--ink)] pt-5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--ink-muted)] inline-flex items-center gap-2">
                <Github className="w-4 h-4" /> GitHub
              </span>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--ink)] hover:text-[var(--cobalt)]">
                @{PROFILE.githubUsername}
              </a>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--ink-muted)] inline-flex items-center gap-2">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </span>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--ink)] hover:text-[var(--cobalt)]">
                {PROFILE.fullName}
              </a>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--ink-muted)] inline-flex items-center gap-2">
                <Instagram className="w-4 h-4" /> Tech IG
              </span>
              <a href={PROFILE.techIgUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--ink)] hover:text-[var(--cobalt)]">
                {PROFILE.techIgHandle}
              </a>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--ink-muted)] inline-flex items-center gap-2">
                <Instagram className="w-4 h-4" /> Comics IG
              </span>
              <a href={PROFILE.hobbyIgUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--ink)] hover:text-[var(--cobalt)]">
                {PROFILE.hobbyIgHandle}
              </a>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[var(--ink-muted)]">Phone</span>
              <span className="font-mono-num text-[var(--ink)]">{PROFILE.phone}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--rule)] text-xs text-[var(--ink-muted)]">
            <span>© 2026 {PROFILE.fullName} · {PROFILE.timezone}</span>
            {viewMode === 'book' && (
              <button
                type="button"
                onClick={() => goToSpread(0)}
                className="font-semibold text-[var(--cobalt)] hover:underline cursor-pointer"
              >
                Back to cover
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );

  const spreads = [
    renderCoverSpread,
    renderProjectsOneSpread,
    renderProjectsTwoSpread,
    renderHobbiesSpread,
    renderGithubSpread,
    renderColophonSpread,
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

      <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5">
        {/* Reading Controls Bar (outside header per Top Bar Contract) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs font-mono-num text-[var(--ink-muted)]">
            <span>
              {viewMode === 'book'
                ? `Spread ${currentMeta.num} / 0${BOOK_SPREADS.length} · ${currentMeta.label}`
                : 'Continuous Scroll · All 6 Chapters'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Reading layout mode"
              className="inline-flex items-center border-2 border-[var(--ink)] bg-[var(--paper)] p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('book')}
                aria-pressed={viewMode === 'book'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  viewMode === 'book'
                    ? 'bg-[var(--ink)] text-[var(--paper)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Book
              </button>
              <button
                type="button"
                onClick={() => setViewMode('scroll')}
                aria-pressed={viewMode === 'scroll'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer ${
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
              className={`hidden min-[1380px]:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border-2 border-[var(--ink)] whitespace-nowrap cursor-pointer transition-colors ${
                zeroG
                  ? 'bg-[var(--ochre)] text-[#181412]'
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border-2 border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper-alt)] whitespace-nowrap cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Paper' : 'Night'}
            </button>
          </div>
        </div>

        {/* Main Content */}
        {viewMode === 'book' ? (
          <>
            {spreads[activeSpread]()}

            {/* Book Page-Turn Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => goToSpread(activeSpread - 1)}
                disabled={activeSpread === 0}
                className="comic-btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous spread
              </button>

              <div className="flex items-center gap-1.5" role="group" aria-label="Jump to spread">
                {BOOK_SPREADS.map((spread, idx) => (
                  <button
                    key={spread.id}
                    type="button"
                    onClick={() => goToSpread(idx)}
                    aria-label={`Go to spread ${spread.num}: ${spread.label}`}
                    aria-current={activeSpread === idx ? 'page' : undefined}
                    className={`w-8 h-8 text-xs font-mono-num font-semibold border-2 cursor-pointer transition-colors ${
                      activeSpread === idx
                        ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
                        : 'bg-[var(--paper)] text-[var(--ink-muted)] border-[var(--rule)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {spread.num}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => goToSpread(activeSpread + 1)}
                disabled={activeSpread === BOOK_SPREADS.length - 1}
                className="comic-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next spread
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-10">
            {renderCoverSpread()}
            <div className="halftone-band h-3 border-y border-[var(--rule)]" aria-hidden="true" />
            {renderProjectsOneSpread()}
            {category === 'All' && renderProjectsTwoSpread()}
            <div className="halftone-band h-3 border-y border-[var(--rule)]" aria-hidden="true" />
            {renderHobbiesSpread()}
            <div className="halftone-band h-3 border-y border-[var(--rule)]" aria-hidden="true" />
            {renderGithubSpread()}
            <div className="halftone-band h-3 border-y border-[var(--rule)]" aria-hidden="true" />
            {renderColophonSpread()}
          </div>
        )}
      </main>

      <footer className="mt-6 border-t border-[var(--rule)] py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span>© 2026 {PROFILE.fullName} · Bengaluru, India</span>
          <span>Use Left / Right arrow keys to flip spreads in Book mode</span>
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
