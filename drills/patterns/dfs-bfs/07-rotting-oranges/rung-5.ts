import { TODO } from "#harness/verify.ts";

/**
 * Rung 5 — Independent Full Body.
 * Sequence the solution without ordered checkpoints.
 *
 * Contract: every cell of grid is 0 (empty), 1 (fresh) or 2 (rotten). Each
 * minute, every fresh orange next to a rotten one — up, down, left or right,
 * never diagonally — becomes rotten. Return the minutes until no orange is
 * fresh: 0 if none is fresh at the start, -1 if some never rots.
 * Invariant: every orange rots at the earliest minute it can, all oranges
 * that rot in the same minute are handled together, and no orange is
 * counted as rotting twice.
 * Required behavior, unordered: start the rot from every rotten orange at
 * once; never step off the grid; stop the clock once nothing is fresh or
 * nothing more can rot; tell "everything rotted" apart from "some never
 * will"; step in exactly four directions.
 *
 * Target: O(m · n) time and extra space.
 */
export function orangesRotting(grid: number[][]): number {
  return TODO("the whole function body");
}
