import { TODO } from "#harness/verify.ts";

/**
 * Rung 3 — Signature Move.
 * The one block that IS the technique is gone. Everything around it stands.
 *
 * Invariant to preserve: if the answer pair is (i, j), then at the top of
 * every iteration left <= i and j <= right — no position that belongs to
 * the answer has been stepped past.
 */
export function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left]! + numbers[right]!;
    if (sum === target) return [left + 1, right + 1];

    // TODO: numbers[left] + numbers[right] is not the target. Narrow the
    // range left..right by one position, keeping the invariant above.
    TODO("narrow the range without stepping past the answer");
  }

  return [];
}
