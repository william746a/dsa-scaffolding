import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases, equals } from "./cases.ts";
import { twoSum } from "./rung-1.ts";

requireRung("patterns/hash-map/01-two-sum", 1);
checkCases(twoSum, cases, { equals: equals });
