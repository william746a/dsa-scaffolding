import type { Case } from "#harness/verify.ts";

type Args = [numbers: number[], target: number];

const N = 30_000;

/** The pair sits at the very front; everything after it is too large to use. */
const pairAtFront = [-1000, 600, ...new Array<number>(N - 2).fill(999)];

/** The pair sits at the very back; everything before it is too small to use. */
const pairAtBack = [...new Array<number>(N - 2).fill(-999), 300, 700];

/** Examples from the statement, plus edge cases the statement does not give. */
export const cases: readonly Case<Args, number[]>[] = [
  { name: "example 1: [2,7,11,15], 9", args: [[2, 7, 11, 15], 9], want: [1, 2] },
  { name: "example 2: [2,3,4], 6", args: [[2, 3, 4], 6], want: [1, 3] },
  { name: "example 3: [-1,0], -1", args: [[-1, 0], -1], want: [1, 2] },
  {
    name: "only two elements, equal values",
    args: [[5, 5], 10],
    want: [1, 2],
    edge: true,
  },
  {
    name: "the pair is two equal values next to each other",
    args: [[1, 2, 3, 4, 4, 9, 56, 90], 8],
    want: [4, 5],
    edge: true,
  },
  {
    name: "the pair is two zeros at the front",
    args: [[0, 0, 3, 4], 0],
    want: [1, 2],
    edge: true,
  },
  {
    name: "the pair is the first and last element",
    args: [[1, 2, 3, 4, 5, 6, 7, 100], 101],
    want: [1, 8],
    edge: true,
  },
  {
    name: "all negative, negative target",
    args: [[-10, -8, -5, -1], -11],
    want: [1, 4],
    edge: true,
  },
  {
    name: "the pair is in the middle: both ends have to give ground",
    args: [[1, 3, 4, 6, 8, 11], 10],
    want: [3, 4],
    edge: true,
  },
  {
    name: "30,000 elements, pair at the front",
    args: [pairAtFront, -400],
    want: [1, 2],
    edge: true,
  },
  {
    name: "30,000 elements, pair at the back",
    args: [pairAtBack, 1000],
    want: [N - 1, N],
    edge: true,
  },
];
