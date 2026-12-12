import { TODO } from "#harness/verify.ts";

/**
 * Rung 2 — Supporting Logic.
 * One index update is missing.
 */
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const unlocks: number[][] = Array.from({ length: numCourses }, () => []);
  const waitingOn = new Array<number>(numCourses).fill(0);
  for (const [course, before] of prerequisites) {
    unlocks[before!]!.push(course!);
    waitingOn[course!] = TODO("the count for course, with this prerequisite added");
  }

  const ready: number[] = [];
  for (let c = 0; c < numCourses; c++) {
    if (waitingOn[c] === 0) ready.push(c);
  }

  let taken = 0;
  for (let head = 0; head < ready.length; head++) {
    const c = ready[head]!;
    taken++;
    for (const next of unlocks[c]!) {
      waitingOn[next]!--;
      if (waitingOn[next] === 0) ready.push(next);
    }
  }

  return taken === numCourses;
}
