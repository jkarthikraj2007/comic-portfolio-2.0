export type FlipDirection = 'forward' | 'backward';

export interface FlipPlan {
  fromIndex: number;
  toIndex: number;
  direction: FlipDirection;
}

export function createFlipPlan(
  currentIndex: number,
  targetIndex: number,
  totalSpreads: number
): FlipPlan | null {
  if (totalSpreads <= 0) return null;
  const fromIndex = Math.max(0, Math.min(totalSpreads - 1, Math.floor(currentIndex)));
  const toIndex = Math.max(0, Math.min(totalSpreads - 1, Math.floor(targetIndex)));
  if (fromIndex === toIndex) return null;
  return {
    fromIndex,
    toIndex,
    direction: toIndex > fromIndex ? 'forward' : 'backward',
  };
}

export function detectSwipeDirection(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  minDistance = 52
): FlipDirection | null {
  const dx = endX - startX;
  const dy = endY - startY;
  // Require horizontal swipe to clearly dominate vertical scroll intent
  if (Math.abs(dx) < minDistance || Math.abs(dx) <= Math.abs(dy) * 1.35) {
    return null;
  }
  return dx < 0 ? 'forward' : 'backward';
}
