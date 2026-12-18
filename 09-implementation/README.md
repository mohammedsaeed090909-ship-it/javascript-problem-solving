# Day 09 - Picking Numbers

## Problem
Find the longest subarray where the absolute difference between any two elements is less than or equal to 1.

## Approach
- Count the frequency of each number using an object.
- Iterate through the unique numbers.
- Calculate the group length using the current number and the next consecutive number.
- Track the maximum group length.

## Complexity
- Time: O(n + k), where k is the number of unique elements.
- Space: O(k), where k is the number of unique elements.