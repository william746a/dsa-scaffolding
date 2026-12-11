import { TODO } from "#harness/verify.ts";

/**
 * Rung 3 — Signature Move.
 * The one block that IS the technique is gone. Everything around it stands.
 *
 * Invariant to preserve: at the top of iteration i, `indexOf` holds exactly
 * the values nums[0..i-1], each mapped to an index where that value occurs —
 * and nothing from position i or later.
 */
export function twoSum(nums: number[], target: number): number[] {
  const indexOf = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]!;

    // TODO: if an earlier element pairs with nums[i], return both indices.
    // Otherwise leave `indexOf` ready for iteration i + 1, keeping the
    // invariant above.
    TODO("answer from earlier elements, or record this one");
  }

  return [];
}
