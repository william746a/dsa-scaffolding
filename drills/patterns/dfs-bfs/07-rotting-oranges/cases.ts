import type { Case } from "#harness/verify.ts";

type Args = [grid: number[][]];

/** One string per row, so a grid reads the way it looks: g("211", "110"). */
const g = (...rows: string[]): number[][] =>
  rows.map((row) => [...row].map(Number));

/**
 * A 10 x 10 corridor, one cell wide, winding through the whole grid, with
 * the only rotten orange at its start. Every cell on the path is a fresh
 * orange; the rest are empty.
 */
function serpentine(): number[][] {
  const grid = Array.from({ length: 10 }, (_, r) => {
    if (r % 2 === 0) return new Array<number>(10).fill(1);
    const row = new Array<number>(10).fill(0);
    row[r % 4 === 1 ? 9 : 0] = 1;
    return row;
  });
  grid[0]![0] = 2;
  return grid;
}

/** Examples from the statement, plus edge cases the statement does not give. */
export const cases: readonly Case<Args, number>[] = [
  { name: "example 1", args: [g("211", "110", "011")], want: 4 },
  {
    name: "example 2: an orange no rot can reach",
    args: [g("211", "011", "101")],
    want: -1,
  },
  { name: "example 3: nothing fresh at the start", args: [g("02")], want: 0 },
  { name: "a single empty cell", args: [g("0")], want: 0, edge: true },
  { name: "a single fresh orange, no rot anywhere", args: [g("1")], want: -1, edge: true },
  { name: "a single rotten orange", args: [g("2")], want: 0, edge: true },
  {
    name: "rot spreads from both ends at once",
    args: [g("21112")],
    want: 2,
    edge: true,
  },
  {
    name: "two routes reach the same orange in the same minute",
    args: [g("21", "11")],
    want: 2,
    edge: true,
  },
  {
    name: "rot does not spread diagonally",
    args: [g("20", "01")],
    want: -1,
    edge: true,
  },
  {
    name: "all rotten already",
    args: [g("22", "22")],
    want: 0,
    edge: true,
  },
  {
    name: "an empty column walls off one side",
    args: [g("1101", "2101")],
    want: -1,
    edge: true,
  },
  {
    name: "rot at the centre reaches every corner",
    args: [g("11111", "11111", "11211", "11111", "11111")],
    want: 4,
    edge: true,
  },
  {
    name: "10 x 10 winding corridor",
    args: [serpentine()],
    want: 54,
    edge: true,
  },
  {
    name: "10 x 10 all fresh but one corner",
    args: [Array.from({ length: 10 }, (_, r) =>
      Array.from({ length: 10 }, (_, c) => (r === 0 && c === 0 ? 2 : 1)))],
    want: 18,
    edge: true,
  },
];
