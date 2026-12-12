import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases } from "./cases.ts";
import { orangesRotting } from "./rung-6.ts";

requireRung("patterns/dfs-bfs/07-rotting-oranges", 6);
checkCases(orangesRotting, cases);
