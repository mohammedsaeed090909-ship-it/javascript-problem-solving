# Day 04 – Drawing Book

**Problem:** HackerRank – Drawing Book

## Description
Given the total number of pages in a book and a target page, find the minimum number of page turns required to reach the target page, starting from either the front or the back.

## Approach
- Calculate the number of turns from the front using `Math.floor(p / 2)`.
- Calculate the number of turns from the back using `Math.floor(n / 2) - Math.floor(p / 2)`.
- Use `Math.min()` to return the minimum number of turns.

## Complexity
- **Time Complexity:** O(1)
- **Space Complexity:** O(1)