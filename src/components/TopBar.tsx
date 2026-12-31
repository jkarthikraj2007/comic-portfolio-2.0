import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface TopBarProps {
  activeSpread: number;
  viewMode: 'book' | 'scroll';
  onNavigate: (spreadIndex: number, sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: 'Cover', spreadIndex: 0, sectionId: 'cover' },
  { label: 'Projects', spreadIndex: 1, sectionId: 'projects-1' },
  { label: 'Hobbies', spreadIndex: 3, sectionId: 'hobbies' },
  { label: 'GitHub', spreadIndex: 4, sectionId: 'github' },
  { label: 'About', spreadIndex: 5, sectionId: 'colophon' },
];

export const TopBar: React.FC<TopBarProps> = ({ activeSpread, viewMode, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (spreadIndex: number, sectionId: string) => {
    setMobileOpen(false);
    onNavigate(spreadIndex, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--paper)]/95 backdrop-blur-sm border-b-2 border-[var(--ink)]">
      <div className="mx-auto max-w-[1160px] h-15 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        <a
          href="#cover"
          onClick={(e) => {
            e.preventDefault();
            handleSelect(0, 'cover');
          }}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--comic-indigo)]"
        >
          {PROFILE.fullName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              viewMode === 'book' &&
              (activeSpread === item.spreadIndex ||
                (item.spreadIndex === 1 && activeSpread === 2));
            return (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.spreadIndex, item.sectionId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--comic-indigo)] ${
                  isActive
                    ? 'border-[var(--comic-crimson)] text-[var(--ink)]'
                    : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--ink)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect(5, 'colophon')}
            className="comic-btn-primary hidden sm:inline-flex items-center px-4 py-1.5 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--comic-indigo)]"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border-2 border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t-2 border-[var(--ink)] bg-[var(--paper)] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleSelect(item.spreadIndex, item.sectionId)}
              className="w-full text-left px-3 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--paper-alt)] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleSelect(5, 'colophon')}
            className="comic-btn-primary mt-2 w-full py-2.5 text-sm font-bold text-center cursor-pointer"
          >
            Contact
          </button>
        </nav>
      )}
    </header>
  );
};
