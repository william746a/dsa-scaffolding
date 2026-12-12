import { TODO } from "#harness/verify.ts";

/** A grid position. */
type Cell = [row: number, col: number];
/** A move from one cell to another: how far the row and the column change. */
type Step = [dr: number, dc: number];

/**
 * Rung 3 — Signature Move.
 * The one block that IS the technique is gone. Everything around it stands.
 *
 * Invariant to preserve: at the top of every pass of the `while` loop,
 * `current` holds exactly the oranges that became rotten at minute
 * `minutes` (at minute 0, the ones rotten from the start); `fresh` equals
 * the number of 1s left in the grid; and no cell ever enters `next` twice.
 */
export function orangesRotting(grid: number[][]): number {
  const rows = grid.length;
  const cols = grid[0]!.length;
  const steps: Step[] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let current: Cell[] = [];
  let fresh = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r]![c] === 2) current.push([r, c]);
      else if (grid[r]![c] === 1) fresh++;
    }
  }

  let minutes = 0;
  while (current.length > 0 && fresh > 0) {
    const next: Cell[] = [];
    for (const [cr, cc] of current) {
      for (const [dr, dc] of steps) {
        const nr = cr + dr;
        const nc = cc + dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;

        // TODO: (nr, nc) is a cell of the grid, one step from an orange that
        // rotted at minute `minutes`. Keep the invariant above.
        TODO("handle the cell next to a newly rotten orange");
      }
    }
    current = next;
    minutes++;
  }

  return fresh === 0 ? minutes : -1;
}
