# Two Sum II — Input Array Is Sorted

*LeetCode 167 — Medium*

Given a **1-indexed** array of integers `numbers` that is already sorted in
**non-decreasing order**, find two numbers such that they add up to a
specific `target` number. Let these two numbers be `numbers[index1]` and
`numbers[index2]` where `1 <= index1 < index2 <= numbers.length`.

Return the indices of the two numbers, `index1` and `index2`, **each
incremented by one**, as an integer array `[index1, index2]` of length 2.

The tests are generated such that there is **exactly one solution**. You may
not use the same element twice.

Your solution must use only constant extra space.

## Examples

**Example 1**

```
numbers = [2,7,11,15], target = 9   →   [1,2]
```

The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2.

**Example 2**

```
numbers = [2,3,4], target = 6   →   [1,3]
```

The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3.

**Example 3**

```
numbers = [-1,0], target = -1   →   [1,2]
```

The sum of -1 and 0 is -1. Therefore index1 = 1, index2 = 2.

## Constraints

- `2 <= numbers.length <= 3 * 10^4`
- `-1000 <= numbers[i] <= 1000`
- `numbers` is sorted in non-decreasing order.
- `-1000 <= target <= 1000`
- The tests are generated such that there is exactly one solution.

## Target

O(n) time, O(1) extra space.

---

Do not read the rung files ahead of the one you are on. `npm run drill`
tells you which one that is.
