import test from 'node:test';
import assert from 'node:assert/strict';
import { createFlipPlan, detectSwipeDirection } from './bookFlip';

test('createFlipPlan computes forward and backward flips within bounds', () => {
  assert.deepEqual(createFlipPlan(0, 1, 6), {
    fromIndex: 0,
    toIndex: 1,
    direction: 'forward',
  });
  assert.deepEqual(createFlipPlan(4, 1, 6), {
    fromIndex: 4,
    toIndex: 1,
    direction: 'backward',
  });
  assert.equal(createFlipPlan(2, 2, 6), null);
  assert.equal(createFlipPlan(5, 99, 6), null);
  assert.equal(createFlipPlan(0, -1, 6), null);
});

test('detectSwipeDirection ignores vertical scrolls and short drags', () => {
  assert.equal(detectSwipeDirection(200, 100, 80, 110), 'forward');
  assert.equal(detectSwipeDirection(80, 100, 210, 108), 'backward');
  assert.equal(detectSwipeDirection(150, 100, 120, 102), null);
  assert.equal(detectSwipeDirection(150, 100, 80, 240), null);
});
