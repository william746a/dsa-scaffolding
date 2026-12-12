# Course Schedule

*LeetCode 207 — Medium*

There are a total of `numCourses` courses you have to take, labeled from `0`
to `numCourses - 1`. You are given an array `prerequisites` where
`prerequisites[i] = [ai, bi]` indicates that you **must** take course `bi`
first if you want to take course `ai`.

- For example, the pair `[0, 1]` indicates that to take course `0` you have
  to first take course `1`.

Return `true` if you can finish all courses. Otherwise, return `false`.

## Examples

**Example 1**

```
numCourses = 2, prerequisites = [[1,0]]   →   true
```

There are a total of 2 courses to take. To take course 1 you should have
finished course 0. So it is possible.

**Example 2**

```
numCourses = 2, prerequisites = [[1,0],[0,1]]   →   false
```

There are a total of 2 courses to take. To take course 1 you should have
finished course 0, and to take course 0 you should also have finished
course 1. So it is impossible.

## Constraints

- `1 <= numCourses <= 2000`
- `0 <= prerequisites.length <= 5000`
- `prerequisites[i].length == 2`
- `0 <= ai, bi < numCourses`
- All the pairs `prerequisites[i]` are **unique**.

## Target

O(V + E) time and extra space, where V is `numCourses` and E is
`prerequisites.length`.

---

Do not read the rung files ahead of the one you are on. `npm run drill`
tells you which one that is.
