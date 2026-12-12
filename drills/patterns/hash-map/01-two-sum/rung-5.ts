import { TODO } from "#harness/verify.ts";

/**
 * Rung 5 — Independent Full Body.
 * Sequence the solution without ordered checkpoints.
 *
 * Contract: exactly one pair of distinct positions in nums sums to target.
 * Return those two indices, in either order. An element may not be paired
 * with itself, but two different elements may hold the same value.
 * Invariant: when position i is examined, only positions before i can be
 * offered as its partner.
 * Required behavior, unordered: pass over nums once; remember what has been
 * seen and where; treat index 0 as a real index; never pair an element with
 * itself; stop as soon as the pair is found.
 *
 * Target: O(n) time, O(n) extra space.
 */
export function twoSum(nums: number[], target: number): number[] {
  return TODO("the whole function body");
}
