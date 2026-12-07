# Day 03 – Sales by Match


**Problem:** HackerRank – Sales by Match

## Description
Given an array of sock colors, count how many matching pairs can be formed.

## Approach
- Use an object to count the frequency of each sock color.
- Get the frequency values using `Object.values()`.
- Divide each frequency by 2 and use `Math.floor()` to count complete pairs.
- Return the total number of pairs.

## Complexity
- **Time Complexity:** O(n)
- **Space Complexity:** O(n)