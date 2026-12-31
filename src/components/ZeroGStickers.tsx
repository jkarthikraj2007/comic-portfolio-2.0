import React, { useEffect, useRef, useState } from 'react';
import { INITIAL_STICKERS } from '../data/portfolioData';

interface StickerState {
  id: string;
  label: string;
  accent: 'indigo' | 'crimson' | 'yellow' | 'cyan';
  x: number;
  y: number;
  rotate: number;
  vx: number;
  vy: number;
}

interface ZeroGStickersProps {
  zeroG: boolean;
}

const ACCENT_STYLES: Record<StickerState['accent'], string> = {
  indigo: 'bg-[#4338CA] text-[#FAF7F0]',
  crimson: 'bg-[#E63946] text-[#FAF7F0]',
  yellow: 'bg-[#FACC15] text-[#111111]',
  cyan: 'bg-[#06B6D4] text-[#111111]',
};

export const ZeroGStickers: React.FC<ZeroGStickersProps> = ({ zeroG }) => {
  const [stickers, setStickers] = useState<StickerState[]>(() =>
    INITIAL_STICKERS.map((s, idx) => ({
      ...s,
      vx: (idx % 2 === 0 ? 1 : -1) * 0.45,
      vy: (idx === 1 ? -1 : 1) * 0.32,
    }))
  );

  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    if (!zeroG) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frameId = 0;
    const tick = () => {
      setStickers((prev) =>
        prev.map((s) => {
          if (dragRef.current?.id === s.id) return s;
          let nx = s.x + s.vx;
          let ny = s.y + s.vy;
          let nvx = s.vx;
          let nvy = s.vy;

          if (nx < -52 || nx > 52) nvx = -nvx;
          if (ny < 72 || ny > 540) nvy = -nvy;

          nx = Math.max(-52, Math.min(52, nx));
          ny = Math.max(72, Math.min(540, ny));

          return {
            ...s,
            x: nx,
            y: ny,
            vx: nvx,
            vy: nvy,
            rotate: s.rotate + nvx * 0.08,
          };
        })
      );
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [zeroG]);

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>, sticker: StickerState) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      id: sticker.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const active = dragRef.current;
    if (!active) return;
    const dx = e.clientX - active.startX;
    const dy = e.clientY - active.startY;
    setStickers((prev) =>
      prev.map((s) =>
        s.id === active.id
          ? { ...s, x: active.origX + dx, y: active.origY + dy }
          : s
      )
    );
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      className="hidden min-[1380px]:block pointer-events-none fixed inset-0 z-20"
      aria-label="Interactive desk stickers"
    >
      {stickers.map((s, idx) => {
        const anchorSide = idx === 1 ? 'right-5' : 'left-5';
        return (
          <button
            key={s.id}
            type="button"
            onPointerDown={(e) => onPointerDown(e, s)}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            aria-label={`Drag sticker: ${s.label}`}
            className={`pointer-events-auto fixed top-0 ${anchorSide} px-2.5 py-1 text-[11px] font-display font-extrabold uppercase tracking-wide border-2 border-[#111111] shadow-[3px_3px_0_#111111] select-none cursor-grab active:cursor-grabbing whitespace-nowrap ${ACCENT_STYLES[s.accent]}`}
            style={{
              transform: `translate3d(${s.x}px, ${s.y}px, 0) rotate(${s.rotate.toFixed(1)}deg)`,
            }}
          >
            {s.label}
          </button>
        );
      })}
    </div>
  );
};
