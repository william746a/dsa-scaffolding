import { TODO } from "#harness/verify.ts";

/**
 * Rung 2 — Supporting Logic.
 * One guard is missing.
 */
export function twoSum(nums: number[], target: number): number[] {
  const indexOf = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]!;
    const j = indexOf.get(need);
    if (TODO("an earlier element holds the value `need` — whatever its index")) {
      return [j!, i];
    }
    indexOf.set(nums[i]!, i);
  }

  return [];
}
