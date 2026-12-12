import { TODO } from "#harness/verify.ts";

/** A grid position. */
type Cell = [row: number, col: number];
/** A move from one cell to another: how far the row and the column change. */
type Step = [dr: number, dc: number];

/**
 * Rung 4 — Guided Reconstruction.
 * Rebuild the solution from ordered behavioral checkpoints.
 *
 * @returns the minutes until no orange is fresh, or -1 if that never happens
 *
 * Target: O(m · n) time and extra space.
 */
export function orangesRotting(grid: number[][]): number {
  const rows = grid.length;
  const cols = grid[0]!.length;
  const steps: Step[] = TODO("the moves that lead from a cell to each cell adjacent to it");
  let current: Cell[] = TODO("oranges that rotted at the latest minute — none found yet");
  let fresh: number = TODO("fresh oranges counted so far");

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      TODO("(r, c) is accounted for: rotten from the start, or counted as fresh");
    }
  }

  let minutes: number = TODO("minutes elapsed so far");
  while (TODO("another minute can still change something")) {
    const next: Cell[] = TODO("oranges that rot during this minute — none yet");
    for (const [cr, cc] of current) {
      for (const [dr, dc] of steps) {
        const nr = cr + dr;
        const nc = cc + dc;
        if (TODO("the grid has no cell at row nr, column nc")) continue;
        if (TODO("(nr, nc) holds a fresh orange")) {
          TODO("(nr, nc) is rotten, counted as no longer fresh, and rots this minute");
        }
      }
    }
    TODO("this minute is over: its new rot becomes the latest, and the clock moves on");
  }

  return TODO("the minutes elapsed, or -1 if a fresh orange remains");
}
