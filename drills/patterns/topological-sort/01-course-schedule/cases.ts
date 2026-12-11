import type { Case } from "#harness/verify.ts";

type Args = [numCourses: number, prerequisites: number[][]];

const N = 2000;

/** 0 → 1 → 2 → … → N-1: each course needs the one before it. */
const chain: number[][] = Array.from({ length: N - 1 }, (_, i) => [i + 1, i]);

/** The same chain, closed into a loop by one extra pair. */
const loop: number[][] = [...chain, [0, N - 1]];

/** Deterministic pseudo-random pairs, always from a lower label to a higher one. */
function layered(courses: number, pairs: number): number[][] {
  let x = 207;
  const next = (mod: number) =>
    Math.floor((x = (x * 1103515245 + 12345) % 2147483648) / 65536) % mod;
  const seen = new Set<string>();
  const out: number[][] = [];
  while (out.length < pairs) {
    const a = next(courses);
    const b = next(courses);
    if (a === b) continue;
    const [before, after] = a < b ? [a, b] : [b, a];
    const key = `${after},${before}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push([after, before]);
  }
  return out;
}

const dense = layered(N, 5000);

/** Examples from the statement, plus edge cases the statement does not give. */
export const cases: readonly Case<Args, boolean>[] = [
  { name: "example 1", args: [2, [[1, 0]]], want: true },
  { name: "example 2: two courses that need each other", args: [2, [[1, 0], [0, 1]]], want: false },
  { name: "one course, no prerequisites", args: [1, []], want: true, edge: true },
  { name: "many courses, no prerequisites", args: [5, []], want: true, edge: true },
  { name: "a course that needs itself", args: [1, [[0, 0]]], want: false, edge: true },
  {
    name: "a course with two prerequisites that share one of their own",
    args: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]],
    want: true,
    edge: true,
  },
  {
    name: "a loop that a free course leads into",
    args: [3, [[1, 0], [2, 1], [1, 2]]],
    want: false,
    edge: true,
  },
  {
    name: "a loop in one part, everything else fine",
    args: [5, [[1, 0], [4, 3], [3, 4]]],
    want: false,
    edge: true,
  },
  {
    name: "pairs listed in an order unrelated to the schedule",
    args: [4, [[3, 2], [2, 1], [1, 0]]],
    want: true,
    edge: true,
  },
  {
    name: "a three-course loop",
    args: [3, [[0, 1], [1, 2], [2, 0]]],
    want: false,
    edge: true,
  },
  { name: "2,000 courses in one long chain", args: [N, chain], want: true, edge: true },
  { name: "2,000 courses in one long loop", args: [N, loop], want: false, edge: true },
  {
    name: "2,000 courses, 5,000 scattered pairs, all consistent",
    args: [N, dense],
    want: true,
    edge: true,
  },
  {
    name: "the same 5,000 pairs plus one that closes a loop",
    args: [N, [...dense.slice(0, 4999), [dense[0]![1]!, dense[0]![0]!]]],
    want: false,
    edge: true,
  },
];
