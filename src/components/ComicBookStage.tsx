import React, { useEffect, useRef, useState } from 'react';
import { createFlipPlan, detectSwipeDirection, type FlipPlan } from '../utils/bookFlip';

export interface SpreadContent {
  id: string;
  left: React.ReactNode;
  right: React.ReactNode;
  /** Optional full-bleed centerfold content (e.g., 53-week GitHub heatmap) */
  fullSpread?: React.ReactNode;
}

interface ComicBookStageProps {
  spreads: SpreadContent[];
  activeIndex: number;
  onChangeIndex: (targetIndex: number) => void;
  /** External trigger token when user navigates via nav links or keyboard */
  requestedIndex: number | null;
  onClearRequest: () => void;
}

const FLIP_DURATION_MS = 750;

export const ComicBookStage: React.FC<ComicBookStageProps> = ({
  spreads,
  activeIndex,
  onChangeIndex,
  requestedIndex,
  onClearRequest,
}) => {
  const [flipPlan, setFlipPlan] = useState<FlipPlan | null>(null);
  const [mobileFlipDir, setMobileFlipDir] = useState<'forward' | 'backward' | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const startFlip = (targetIndex: number) => {
    const plan = createFlipPlan(activeIndex, targetIndex, spreads.length);
    if (!plan) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onChangeIndex(plan.toIndex);
      return;
    }

    if (flipTimerRef.current) {
      window.clearTimeout(flipTimerRef.current);
    }

    setFlipPlan(plan);
    setMobileFlipDir(plan.direction);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    flipTimerRef.current = window.setTimeout(() => {
      onChangeIndex(plan.toIndex);
      setFlipPlan(null);
      setMobileFlipDir(null);
      flipTimerRef.current = null;
    }, FLIP_DURATION_MS);
  };

  useEffect(() => {
    if (requestedIndex === null) return;
    if (requestedIndex !== activeIndex) {
      startFlip(requestedIndex);
    }
    onClearRequest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedIndex]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const renderPageHalf = (spread: SpreadContent, side: 'left' | 'right') => {
    if (spread.fullSpread) {
      return (
        <div className="relative w-full h-full overflow-hidden bg-[var(--paper)]">
          <div
            className={`w-[200%] h-full ${side === 'right' ? '-translate-x-1/2' : 'translate-x-0'}`}
          >
            {spread.fullSpread}
          </div>
        </div>
      );
    }
    return (
      <div className="w-full h-full bg-[var(--paper)]">
        {side === 'left' ? spread.left : spread.right}
      </div>
    );
  };

  const currentSpread = spreads[activeIndex];
  const fromSpread = flipPlan ? spreads[flipPlan.fromIndex] : currentSpread;
  const toSpread = flipPlan ? spreads[flipPlan.toIndex] : currentSpread;

  // Determine what sits statically underneath the turning 3D leaf
  const baseLeftSpread =
    flipPlan && flipPlan.direction === 'backward' ? toSpread : fromSpread;
  const baseRightSpread =
    flipPlan && flipPlan.direction === 'forward' ? toSpread : fromSpread;

  // Front face of the turning leaf is always the right page of the lower-index side
  const leafFrontSpread =
    flipPlan && flipPlan.direction === 'forward' ? fromSpread : toSpread;
  // Back face of the turning leaf is always the left page of the higher-index side
  const leafBackSpread =
    flipPlan && flipPlan.direction === 'forward' ? toSpread : fromSpread;

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    const t = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !t) return;
    const dir = detectSwipeDirection(start.x, start.y, t.clientX, t.clientY);
    if (!dir) return;
    if (dir === 'forward' && activeIndex < spreads.length - 1) {
      startFlip(activeIndex + 1);
    } else if (dir === 'backward' && activeIndex > 0) {
      startFlip(activeIndex - 1);
    }
  };

  return (
    <div
      className="book-3d-stage relative w-full"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      data-testid="comic-book-3d"
      data-flipping={flipPlan ? flipPlan.direction : 'idle'}
    >
      {/* DESKTOP TWO-PAGE OPEN HARDCOVER SPREAD WITH REAL 3D TURNING LEAF */}
      <div className="hidden lg:block relative comic-book-shell overflow-hidden min-h-[610px]">
        {/* Resting Interactive Spread (shown when not mid-flip for zero 3D hit-test issues) */}
        {!flipPlan ? (
          currentSpread.fullSpread ? (
            <div className="relative w-full min-h-[610px] bg-[var(--paper)]">
              {currentSpread.fullSpread}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 book-spine z-10 opacity-45"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 items-stretch min-h-[610px] relative">
              <div className="border-r border-[var(--rule)] bg-[var(--paper)]">
                {currentSpread.left}
              </div>
              <div className="bg-[var(--paper)]">{currentSpread.right}</div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-12 book-spine z-10"
              />
            </div>
          )
        ) : (
          /* ACTIVE 3D PAGE-TURN COMPOSITE */
          <div className="relative grid grid-cols-2 items-stretch min-h-[610px]">
            {/* Static left base page */}
            <div className="relative overflow-hidden border-r border-[var(--rule)]">
              {renderPageHalf(baseLeftSpread, 'left')}
              {flipPlan.direction === 'backward' && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 under-shadow-bwd" />
              )}
            </div>

            {/* Static right base page */}
            <div className="relative overflow-hidden">
              {renderPageHalf(baseRightSpread, 'right')}
              {flipPlan.direction === 'forward' && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 under-shadow-fwd" />
              )}
            </div>

            {/* Dynamic center spine shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-14 book-spine z-20"
            />

            {/* The physical 3D turning leaf */}
            <div
              aria-hidden="true"
              className={`book-leaf-3d ${
                flipPlan.direction === 'forward' ? 'is-flipping-forward' : 'is-flipping-backward'
              }`}
            >
              {/* Front Face (Right page flipping to Left) */}
              <div className="book-leaf-face book-leaf-front border-r border-[var(--ink)]">
                {renderPageHalf(leafFrontSpread, 'right')}
                <div className="pointer-events-none absolute inset-0 leaf-curl-overlay-front" />
              </div>

              {/* Back Face (Next Left page swinging into view) */}
              <div className="book-leaf-face book-leaf-back border-l border-[var(--ink)]">
                {renderPageHalf(leafBackSpread, 'left')}
                <div className="pointer-events-none absolute inset-0 leaf-curl-overlay-back" />
              </div>
            </div>
          </div>
        )}

        {/* Clickable Corner Dog-Ears */}
        {activeIndex > 0 && !flipPlan && (
          <button
            type="button"
            onClick={() => startFlip(activeIndex - 1)}
            aria-label="Turn to previous spread"
            title="Turn back (←)"
            className="dog-ear-left"
          />
        )}
        {activeIndex < spreads.length - 1 && !flipPlan && (
          <button
            type="button"
            onClick={() => startFlip(activeIndex + 1)}
            aria-label="Turn to next spread"
            title="Turn page (→)"
            className="dog-ear-right"
          />
        )}
      </div>

      {/* MOBILE / TABLET SINGLE-COLUMN STACKED SPREAD WITH 3D FLIP & SWIPE */}
      <div
        className={`lg:hidden comic-book-shell overflow-hidden ${
          mobileFlipDir === 'forward'
            ? 'mobile-flip-fwd'
            : mobileFlipDir === 'backward'
              ? 'mobile-flip-bwd'
              : ''
        }`}
      >
        {currentSpread.fullSpread ? (
          <div>{currentSpread.fullSpread}</div>
        ) : (
          <div className="divide-y-2 divide-[var(--ink)]">
            <div>{currentSpread.left}</div>
            <div>{currentSpread.right}</div>
          </div>
        )}
      </div>
    </div>
  );
};
