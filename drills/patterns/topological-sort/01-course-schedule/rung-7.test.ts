import { requireRung } from "#harness/gate.ts";
import { checkCases } from "#harness/verify.ts";
import { cases } from "./cases.ts";
// @ts-ignore — rung-7.ts is a blank page until you write the export.
import { canFinish } from "./rung-7.ts";

requireRung("patterns/topological-sort/01-course-schedule", 7);
checkCases(canFinish as (numCourses: number, prerequisites: number[][]) => boolean, cases);
