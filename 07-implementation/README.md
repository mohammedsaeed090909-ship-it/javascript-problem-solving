# Day 07 - Cats and a Mouse

## Problem
Determine which cat reaches the mouse first based on their starting positions.

## Approach
- Calculate the absolute distance between Cat A and the mouse using `Math.abs()`.
- Calculate the absolute distance between Cat B and the mouse.
- Compare the two distances:
  - Return `"Cat A"` if Cat A is closer.
  - Return `"Cat B"` if Cat B is closer.
  - Return `"Mouse C"` if both distances are equal.

## Complexity Analysis
- **Time Complexity:** O(1)
- **Space Complexity:** O(1)