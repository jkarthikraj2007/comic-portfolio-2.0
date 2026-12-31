import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../utils/portfolioFilters';
import { ComicSpotIllustration } from './ComicSpotIllustrations';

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
      className={`comic-panel comic-panel-interactive group text-left flex flex-col w-full h-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cobalt)] ${
        compact ? 'p-3.5' : 'p-4'
      }`}
    >
      <div
        className={`relative w-full overflow-hidden border-2 border-[var(--ink)] bg-[var(--paper-alt)] ${
          compact ? 'aspect-[16/9] mb-3' : 'aspect-[4/3] mb-3.5'
        }`}
      >
        {project.imageSrc && !imageError ? (
          <img
            src={project.imageSrc}
            alt={`${project.title} editorial comic panel`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="comic-art-blend w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <ComicSpotIllustration
            kind={project.illustrationKey ?? 'vault'}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] font-mono-num mb-1">
        <span>{project.index}</span>
        <span aria-hidden="true">·</span>
        <span>{project.category}</span>
        <span aria-hidden="true">·</span>
        <span>{project.year}</span>
      </div>

      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3
          className={`font-display font-bold tracking-tight text-[var(--ink)] leading-snug ${
            compact ? 'text-lg' : 'text-xl'
          }`}
        >
          {project.title}
        </h3>
        <ArrowUpRight
          className="w-4 h-4 shrink-0 mt-1 text-[var(--ink-muted)] transition-transform duration-200 group-hover:text-[var(--cobalt)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>

      <p className="text-sm text-[var(--ink-muted)] leading-relaxed line-clamp-3 mb-3 flex-1">
        {project.summary}
      </p>

      <div className="pt-2.5 border-t border-[var(--rule)] flex items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
        <span className="truncate">{project.stack.slice(0, 3).join(' · ')}</span>
        <span className="font-semibold text-[var(--cobalt)] whitespace-nowrap shrink-0">
          Read dossier
        </span>
      </div>
    </button>
  );
};
