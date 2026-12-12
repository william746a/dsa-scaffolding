import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases } from "./cases.ts";
// @ts-ignore — rung-7.ts is a blank page until you write the export.
import { orangesRotting } from "./rung-7.ts";

requireRung("patterns/dfs-bfs/07-rotting-oranges", 7);
checkCases(orangesRotting as (grid: number[][]) => number, cases);
