import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases } from "./cases.ts";
import { twoSum } from "./rung-3.ts";

requireRung("patterns/two-pointers/01-two-sum-ii", 3);
checkCases(twoSum, cases);
