# Day 08 - Forming a Magic Square

## Problem
Convert a 3×3 matrix into a valid magic square with the minimum possible cost.

## Approach
- Store all 8 possible 3×3 magic squares.
- Iterate through each possible magic square.
- Compare each element with the corresponding element in the input matrix.
- Calculate the conversion cost using `Math.abs()`.
- Track the minimum total cost using `Math.min()`.
- Return the minimum cost.

## Complexity Analysis
- **Time Complexity:** O(1) — 8 fixed magic squares, each containing 9 elements.
- **Space Complexity:** O(1) — a fixed number of magic squares.