# Day 1: Arrays and Hashing

**Objective:** Develop a strong understanding of HashMap, HashSet, frequency counting, and two-pointer strategies.

---

## 1. Two Sum

**Approach:** One-pass HashMap

### Solution Summary

Avoid nested loops by storing visited values and indices in a HashMap. For each element, compute the complement required to reach the target and check whether it already exists in the map.

Steps:

1. Compute `complement = target - nums[i]`.
2. If the complement exists in the map, return the current index and the stored index.
3. Otherwise, add the current value and its index to the map.

This yields constant-time lookups and eliminates redundant comparisons.

**Complexity**

- Time: O(n)
- Space: O(n)

---

## 2. Valid Anagram

**Approach:** Frequency counting

### Solution Summary

Rather than sorting both strings, use a frequency counter to compare character counts. Increment for the first string and decrement for the second.

Steps:

1. Increment counts for characters in the first string.
2. Decrement counts for characters in the second string.
3. Verify that all counts are zero.

Because the alphabet size is constant, this approach is efficient in both time and space.

**Complexity**

- Time: O(n)
- Space: O(1)

---

## 3. Valid Palindrome

**Approach:** Two-pointer scan

### Solution Summary

Use a left pointer and a right pointer to scan the string from both ends. Ignore non-alphanumeric characters and compare characters in a case-insensitive manner.

Steps:

1. Advance the left pointer until it reaches an alphanumeric character.
2. Move the right pointer backward until it reaches an alphanumeric character.
3. Compare the normalized characters.
4. Continue until the pointers cross.

This method avoids extra string allocation and keeps the solution space-efficient.

**Complexity**

- Time: O(n)
- Space: O(1)

---

## 4. Contains Duplicate

**Approach:** HashSet membership

### Solution Summary

Traverse the array while tracking seen values in a HashSet. If any value is already present, a duplicate exists.

Steps:

1. Iterate through the array.
2. If the current value exists in the HashSet, return `true`.
3. Otherwise, add the value to the HashSet.

Set membership checks are constant time, making this approach efficient for duplicate detection.

**Complexity**

- Time: O(n)
- Space: O(n)

---

## 5. Merge Sorted Array

**Approach:** Reverse two-pointer merge

### Solution Summary

Merge two sorted arrays in-place by filling the destination array from the end. This prevents overwriting elements that have not yet been processed.

Initialize pointers:

```text
i = m - 1
j = n - 1
k = m + n - 1
```

Steps:

1. Compare `nums1[i]` and `nums2[j]`.
2. Place the larger element at `nums1[k]`.
3. Move the corresponding pointer backward.
4. Continue until all elements are merged.

This technique maintains correctness while using constant extra space.

**Complexity**

- Time: O(m + n)
- Space: O(1)

---

## Summary

| Problem            | Technique                 | Time Complexity | Space Complexity |
| ------------------ | ------------------------- | --------------- | ---------------- |
| Two Sum            | HashMap                   | O(n)            | O(n)             |
| Valid Anagram      | Frequency counting        | O(n)            | O(1)             |
| Valid Palindrome   | Two pointers              | O(n)            | O(1)             |
| Contains Duplicate | HashSet                   | O(n)            | O(n)             |
| Merge Sorted Array | Reverse two-pointer merge | O(m + n)        | O(1)             |

---

## Day 1 Outcomes

- Mastered HashMap usage for complement lookups
- Applied HashSet membership for duplicate detection
- Learned frequency counting for string comparison
- Practiced two-pointer scanning and reverse merging
- Reinforced algorithmic complexity analysis


