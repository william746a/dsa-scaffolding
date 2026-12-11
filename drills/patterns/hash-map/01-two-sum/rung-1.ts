import { TODO } from "#harness/verify.ts";

/**
 * Rung 1 — Isolated Move.
 * Everything works except one mechanical element. Fill it in.
 */
export function twoSum(nums: number[], target: number): number[] {
  const indexOf = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const need: number = TODO("the value that would add to nums[i] to make target");
    const j = indexOf.get(need);
    if (j !== undefined) return [j, i];
    indexOf.set(nums[i]!, i);
  }

  return [];
}
