import { TODO } from "#harness/verify.ts";

/**
 * Rung 5 — Independent Full Body.
 * Sequence the solution without ordered checkpoints.
 *
 * Contract: numbers is sorted in non-decreasing order and exactly one pair
 * of distinct positions sums to target. Return those positions, 1-indexed,
 * smaller first. An element may not be paired with itself.
 * Invariant: the answer's positions always lie inside the range still in
 * play.
 * Required behavior, unordered: report positions the way the problem numbers
 * them; never pair a position with itself; shrink the range by one position
 * per step; use only a constant amount of extra memory; stop as soon as the
 * pair is found.
 *
 * Target: O(n) time, O(1) extra space.
 */
export function twoSum(numbers: number[], target: number): number[] {
  return TODO("the whole function body");
}
