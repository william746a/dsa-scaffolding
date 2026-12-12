import { TODO } from "#harness/verify.ts";

/**
 * Rung 5 — Independent Full Body.
 * Sequence the solution without ordered checkpoints.
 *
 * Contract: courses are labeled 0..numCourses-1; [a, b] in prerequisites
 * means b must be taken before a. Return true if there is some order that
 * takes every course, false otherwise.
 * Invariant: a course is taken only after every one of its prerequisites has
 * been taken, and no course is taken twice.
 * Required behavior, unordered: handle courses with no prerequisites at all;
 * know, for any course, which courses depend on it; know how many
 * prerequisites each course still waits on; recognise when nothing more can
 * be taken; report whether everything was taken.
 *
 * Target: O(V + E) time and extra space.
 */
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  return TODO("the whole function body");
}
