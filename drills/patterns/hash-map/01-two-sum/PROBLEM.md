# Two Sum

*LeetCode 1 — Easy*

Given an array of integers `nums` and an integer `target`, return the
**indices** of the two numbers such that they add up to `target`.

You may assume that each input has **exactly one solution**, and you may not
use the same element twice.

You can return the answer in any order.

## Examples

**Example 1**

```
nums = [2,7,11,15], target = 9   →   [0,1]
```

Because nums[0] + nums[1] == 9, we return [0, 1].

**Example 2**

```
nums = [3,2,4], target = 6   →   [1,2]
```

**Example 3**

```
nums = [3,3], target = 6   →   [0,1]
```

## Constraints

- `2 <= nums.length <= 10^4`
- `-10^9 <= nums[i] <= 10^9`
- `-10^9 <= target <= 10^9`
- Only one valid answer exists.

## Target

Better than O(n²) time: O(n) time, O(n) extra space.

---

Do not read the rung files ahead of the one you are on. `npm run drill`
tells you which one that is.
