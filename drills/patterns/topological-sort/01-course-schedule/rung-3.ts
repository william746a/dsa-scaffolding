import { TODO } from "#harness/verify.ts";

/**
 * Rung 3 — Signature Move.
 * The one block that IS the technique is gone. Everything around it stands.
 *
 * Invariant to preserve: waitingOn[x] always equals the number of x's
 * prerequisites that have not yet been taken; and a course is appended to
 * `ready` exactly once — at the moment it has nothing left to wait on.
 */
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const unlocks: number[][] = Array.from({ length: numCourses }, () => []);
  const waitingOn = new Array<number>(numCourses).fill(0);
  for (const [course, before] of prerequisites) {
    unlocks[before!]!.push(course!);
    waitingOn[course!]!++;
  }

  const ready: number[] = [];
  for (let c = 0; c < numCourses; c++) {
    if (waitingOn[c] === 0) ready.push(c);
  }

  let taken = 0;
  for (let head = 0; head < ready.length; head++) {
    const c = ready[head]!;
    taken++;

    // TODO: course c has just been taken. Every course that listed c as a
    // prerequisite is in unlocks[c]. Keep the invariant above.
    TODO("account for c being taken");
  }

  return taken === numCourses;
}
