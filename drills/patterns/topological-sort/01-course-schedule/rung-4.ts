import { TODO } from "#harness/verify.ts";

/**
 * Rung 4 — Guided Reconstruction.
 * Rebuild the solution from ordered behavioral checkpoints.
 *
 * @param prerequisites [a, b] means course b must be taken before course a
 * @returns whether every course can be taken
 *
 * Target: O(V + E) time and extra space.
 */
export function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const unlocks: number[][] = TODO("for every course, the courses that list it as a prerequisite — none yet");
  const waitingOn: number[] = TODO("for every course, how many prerequisites it still waits on — none counted yet");
  for (const [course, before] of prerequisites) {
    TODO("this pair is recorded from both sides: who it unlocks, and who now waits");
  }

  const ready: number[] = TODO("courses that can be taken right now, and later ones as they free up");
  for (let c = 0; c < numCourses; c++) {
    TODO("course c is ready if nothing holds it back");
  }

  let taken: number = TODO("courses taken so far");
  for (let head = 0; head < ready.length; head++) {
    const c: number = TODO("the next ready course to take");
    TODO("one more course is taken");
    for (const next of unlocks[c]!) {
      TODO("next waits on one fewer course");
      if (TODO("next waits on nothing any more")) {
        TODO("next is ready");
      }
    }
  }

  return TODO("whether every course got taken");
}
