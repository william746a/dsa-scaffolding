import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases, equals } from "./cases.ts";
// @ts-ignore — rung-7.ts is a blank page until you write the export.
import { twoSum } from "./rung-7.ts";

requireRung("patterns/hash-map/01-two-sum", 7);
checkCases(twoSum as (nums: number[], target: number) => number[], cases, { equals: equals });
