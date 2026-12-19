
function climbingLeaderboard(ranked, player) {
    // Write your code here
let uniqueRanked = [...new Set(ranked)];
let result = [];
let i = uniqueRanked.length - 1;
let rank = 0
for (let score of player) {
    while( i >= 0 && score >= uniqueRanked[i]){
        i -= 1 ;
    }
        rank = i+2;
        result.push(rank)
}
return result
}