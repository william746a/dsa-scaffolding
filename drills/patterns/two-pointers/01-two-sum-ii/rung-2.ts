import { TODO } from "#harness/verify.ts";

/**
 * Rung 2 — Supporting Logic.
 * One index computation is missing.
 */
export function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left]! + numbers[right]!;
    if (sum === target) {
      return TODO(
        "the two positions of the pair, as the problem numbers them, smaller first",
      );
    }

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}
