import { TODO } from "#harness/verify.ts";

/**
 * Rung 4 — Guided Reconstruction.
 * Rebuild the solution from ordered behavioral checkpoints.
 *
 * @param numbers sorted in non-decreasing order; exactly one pair sums to target
 * @returns the pair's positions, 1-indexed, smaller first
 *
 * Target: O(n) time, O(1) extra space.
 */
export function twoSum(numbers: number[], target: number): number[] {
  let left: number = TODO("the lowest position still in play");
  let right: number = TODO("the highest position still in play");

  while (TODO("two different positions are still in play")) {
    const sum: number = TODO("the sum of the values at the two positions in play");
    if (TODO("that sum is the target")) {
      return TODO("the pair's positions, 1-indexed, smaller first");
    }
    TODO("one position leaves play, and it is never one of the answer's");
  }

  return [];
}
