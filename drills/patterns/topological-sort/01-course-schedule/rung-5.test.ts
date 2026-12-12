import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases } from "./cases.ts";
import { canFinish } from "./rung-5.ts";

requireRung("patterns/topological-sort/01-course-schedule", 5);
checkCases(canFinish, cases);
