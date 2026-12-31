import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../utils/portfolioFilters';
import { ComicSpotIllustration } from './ComicSpotIllustrations';
import { CaptionBox, ComicBadge, SfxBurst, SpeechBubble } from './ComicElements';

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
  onOpen: (projectId: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  compact = false,
  onOpen,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      aria-label={`Open dossier for ${project.title}`}
      className={`comic-panel comic-panel-interactive group relative text-left flex flex-col w-full h-full overflow-visible cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--comic-indigo)] ${
        compact ? 'p-2.5' : 'p-3.5'
      }`}
    >
      {/* Hover SFX action burst */}
      <SfxBurst
        text={project.sfx}
        accent={project.badgeAccent === 'yellow' ? 'crimson' : 'yellow'}
        className="absolute -top-3 -right-2 z-20 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-180"
      />

      {/* Panel Artwork Plate */}
      <div
        className={`relative w-full overflow-hidden border-2 border-[var(--ink)] bg-[#FACC15] ${
          compact ? 'aspect-[16/8.6] mb-2' : 'aspect-[16/10] mb-3'
        }`}
      >
        {project.imageSrc && !imageError ? (
          <img
            src={project.imageSrc}
            alt={`${project.title} editorial comic panel`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="comic-art-blend w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <ComicSpotIllustration
            kind={project.illustrationKey ?? 'vault'}
            className="transition-transform duration-300 group-hover:scale-[1.04]"
          />
        )}

        {/* Yellow Narrator Caption Box */}
        <CaptionBox className="absolute top-2 left-2 z-10">
          {project.captionBox}
        </CaptionBox>

        {/* Tilted Comic Sticker Badge */}
        <ComicBadge
          label={project.badgeLabel}
          accent={project.badgeAccent}
          rotate={-6}
          className="absolute bottom-2 right-2 z-10"
        />
      </div>

      {/* Speech Bubble Pointer Commentary */}
      <SpeechBubble tail="top-left" className={compact ? 'mb-2 text-[10.5px] py-1 px-2.5' : 'mb-2.5'}>
        &ldquo;{project.speechBubble}&rdquo;
      </SpeechBubble>

      <div className="flex items-start justify-between gap-2 mb-1">
        <h3
          className={`font-display font-extrabold tracking-tight text-[var(--ink)] leading-snug ${
            compact ? 'text-[15px]' : 'text-lg sm:text-xl'
          }`}
        >
          {project.title}
        </h3>
        <ArrowUpRight
          className="w-4 h-4 shrink-0 mt-0.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:text-[var(--comic-crimson)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>

      {!compact && (
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed line-clamp-2 mb-2.5 flex-1">
          {project.summary}
        </p>
      )}

      <div className="mt-auto pt-1.5 border-t border-[var(--rule)] flex items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)] font-mono-num">
        <span className="truncate">{project.stack.slice(0, 3).join(' · ')}</span>
        <span className="font-sans font-bold text-[var(--comic-indigo)] whitespace-nowrap shrink-0">
          Open file →
        </span>
      </div>
    </button>
  );
};
