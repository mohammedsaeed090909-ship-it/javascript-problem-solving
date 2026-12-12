# Day 06 - Electronics Shop

## Problem
Find the maximum amount of money that can be spent on one keyboard and one USB drive without exceeding the given budget.

## Approach
- Use nested loops to try every possible keyboard and USB drive combination.
- Calculate the total price of each combination.
- Update `maxSpent` if the total is within the budget and greater than the previous maximum.
- Return `-1` if no valid combination exists.

## Complexity Analysis
- **Time Complexity:** O(n × m)
- **Space Complexity:** O(1)