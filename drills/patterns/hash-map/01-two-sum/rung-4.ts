import { TODO } from "#harness/verify.ts";

/**
 * Rung 4 — Guided Reconstruction.
 * Rebuild the solution from ordered behavioral checkpoints.
 *
 * @param nums exactly one pair of distinct positions sums to target
 * @returns the pair's indices, in either order
 *
 * Target: O(n) time, O(n) extra space.
 */
export function twoSum(nums: number[], target: number): number[] {
  const indexOf: Map<number, number> = TODO("for each value seen so far, an index where it occurs — none yet");

  for (let i = 0; i < nums.length; i++) {
    const need: number = TODO("the value that would complete a pair with nums[i]");
    const j: number | undefined = TODO("an earlier index holding that value, if any");
    if (TODO("such an earlier index exists")) {
      return TODO("both indices of the pair");
    }
    TODO("nums[i] is now among the values seen so far");
  }

  return [];
}
