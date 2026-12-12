import { TODO } from "#harness/verify.ts";

/**
 * Rung 1 — Isolated Move.
 * Everything works except one mechanical element. Fill it in.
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
    for (const next of unlocks[c]!) {
      waitingOn[next]!--;
      if (waitingOn[next] === TODO("how many of next's prerequisites are untaken once next can be taken")) {
        ready.push(next);
      }
    }
  }

  return taken === numCourses;
}
