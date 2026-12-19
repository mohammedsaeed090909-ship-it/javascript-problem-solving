# Day 10 - Climbing the Leaderboard

## Problem
Determine the player's rank after each game using Dense Ranking.

## Approach
- Remove duplicate scores using Set.
- Use a pointer starting from the lowest leaderboard score.
- Compare each player score with the leaderboard scores.
- Move the pointer left while the player's score is greater than or equal to the current score.
- Calculate the rank and store it in the result array.

## Complexity
- Time: O(n + m), where n is the leaderboard size and m is the number of games.
- Space: O(n), for the unique leaderboard scores and result array.