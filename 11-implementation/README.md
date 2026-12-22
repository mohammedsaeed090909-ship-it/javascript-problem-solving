# Day 11 - The Hurdle Race

## Problem
Determine the minimum number of potion doses needed to jump over all hurdles.

## Approach
- Find the maximum hurdle height using Math.max().
- Compare the maximum height with the character's natural jump height.
- Return the difference if the tallest hurdle is higher.
- Otherwise, return 0.

## Complexity
- Time: O(n)
- Space: O(1)