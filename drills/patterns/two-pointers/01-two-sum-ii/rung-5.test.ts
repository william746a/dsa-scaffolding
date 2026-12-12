import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases } from "./cases.ts";
import { twoSum } from "./rung-5.ts";

requireRung("patterns/two-pointers/01-two-sum-ii", 5);
checkCases(twoSum, cases);
