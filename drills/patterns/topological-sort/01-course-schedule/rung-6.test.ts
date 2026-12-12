import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases } from "./cases.ts";
import { canFinish } from "./rung-6.ts";

requireRung("patterns/topological-sort/01-course-schedule", 6);
checkCases(canFinish, cases);
