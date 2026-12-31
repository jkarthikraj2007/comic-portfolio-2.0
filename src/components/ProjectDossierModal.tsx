import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../utils/portfolioFilters';
import { ComicSpotIllustration } from './ComicSpotIllustrations';
import { CaptionBox, ComicBadge, SpeechBubble } from './ComicElements';

interface ProjectDossierModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export const ProjectDossierModal: React.FC<ProjectDossierModalProps> = ({
  project,
  onClose,
  onNavigate,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="comic-book-shell relative w-full max-w-3xl max-h-[90vh] overflow-y-auto p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[var(--ink)]">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <CaptionBox>{project.captionBox}</CaptionBox>
              <ComicBadge label={project.badgeLabel} accent={project.badgeAccent} rotate={-2} />
            </div>
            <h2
              id="dossier-title"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)] pt-1"
            >
              {project.title}
            </h2>
            <p className="text-sm text-[var(--ink-muted)] font-mono-num">
              {project.role} · {project.year}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="comic-btn-secondary inline-flex items-center justify-center w-10 h-10 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-5 border-2 border-[var(--ink)] bg-[#FACC15] overflow-hidden aspect-[16/9]">
          {project.imageSrc && !imageError ? (
            <img
              src={project.imageSrc}
              alt={`${project.title} illustration`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="comic-art-blend w-full h-full object-cover"
            />
          ) : (
            <ComicSpotIllustration kind={project.illustrationKey ?? 'vault'} />
          )}
        </div>

        <SpeechBubble tail="top-left" className="mb-5">
          &ldquo;{project.speechBubble}&rdquo;
        </SpeechBubble>

        <div className="space-y-5">
          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[var(--ink)] mb-1.5">
              Problem statement
            </h3>
            <p className="text-sm sm:text-[15px] text-[var(--ink-muted)] leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-[var(--ink)] mb-2">
              Key highlights
            </h3>
            <ul className="space-y-2 text-sm sm:text-[15px] text-[var(--ink)] leading-relaxed list-disc pl-5">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[var(--rule)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs font-mono-num text-[var(--ink-muted)]">
              Stack: {project.stack.join(' · ')}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm font-bold whitespace-nowrap"
                >
                  <Github className="w-4 h-4" />
                  Source code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm font-bold whitespace-nowrap"
                >
                  Live demo
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t-2 border-[var(--ink)] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] hover:text-[var(--comic-crimson)] cursor-pointer py-1"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous project
          </button>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] hover:text-[var(--comic-crimson)] cursor-pointer py-1"
          >
            Next project
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
