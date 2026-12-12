import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases } from "./cases.ts";
// @ts-ignore — rung-7.ts is a blank page until you write the export.
import { twoSum } from "./rung-7.ts";

requireRung("patterns/two-pointers/01-two-sum-ii", 7);
checkCases(twoSum as (numbers: number[], target: number) => number[], cases);
