# Day 05 – Counting Valleys

**Problem:** HackerRank – Counting Valleys

## Description
Given the number of steps and a path consisting of uphill (U) and downhill (D) steps, count the number of valleys traversed during the hike.

## Approach
- Initialize the altitude and valley counter to zero.
- Iterate through each step in the path.
- Increase altitude by 1 for an uphill step (U).
- Decrease altitude by 1 for a downhill step (D).
- Count a valley whenever an uphill step brings the hiker back to sea level (altitude 0).

## Complexity
- **Time Complexity:** O(n)
- **Space Complexity:** O(1)