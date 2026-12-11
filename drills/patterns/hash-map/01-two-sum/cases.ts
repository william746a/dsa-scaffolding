import type { Case } from "#harness/verify.ts";

type Args = [nums: number[], target: number];

/** The answer may come back in either order. */
export const equals = (actual: number[], want: number[]): boolean =>
  Array.isArray(actual) &&
  actual.length === 2 &&
  Math.min(actual[0]!, actual[1]!) === Math.min(want[0]!, want[1]!) &&
  Math.max(actual[0]!, actual[1]!) === Math.max(want[0]!, want[1]!);

const N = 10_000;

/** Distinct values 1..N-2 (no two sum to the target), with the pair at the end. */
const pairAtEnd = [
  ...Array.from({ length: N - 2 }, (_, i) => i + 1),
  -1_000_000_000,
  1_000_000_000,
];

/** Examples from the statement, plus edge cases the statement does not give. */
export const cases: readonly Case<Args, number[]>[] = [
  { name: "example 1: [2,7,11,15], 9", args: [[2, 7, 11, 15], 9], want: [0, 1] },
  {
    name: "example 2: [3,2,4], 6 — 3 + 3 would use one element twice",
    args: [[3, 2, 4], 6],
    want: [1, 2],
  },
  { name: "example 3: [3,3], 6", args: [[3, 3], 6], want: [0, 1] },
  {
    name: "the partner is at index 0, found late",
    args: [[5, 1, 2, 9], 14],
    want: [0, 3],
    edge: true,
  },
  {
    name: "half the target appears once, the real pair is elsewhere",
    args: [[4, 1, 7, 3], 8],
    want: [1, 2],
    edge: true,
  },
  {
    name: "negatives summing to zero",
    args: [[-3, 4, 3, 90], 0],
    want: [0, 2],
    edge: true,
  },
  {
    name: "two zeros",
    args: [[0, 4, 3, 0], 0],
    want: [0, 3],
    edge: true,
  },
  {
    name: "values at the limits of the constraints",
    args: [[1_000_000_000, -999_999_999, 7], 1],
    want: [0, 1],
    edge: true,
  },
  {
    name: "unsorted, with a repeated value that is not part of the answer",
    args: [[6, 1, 6, 9, 2], 11],
    want: [3, 4],
    edge: true,
  },
  {
    name: "10,000 elements, the pair is the last two",
    args: [pairAtEnd, 0],
    want: [N - 2, N - 1],
    edge: true,
  },
];
