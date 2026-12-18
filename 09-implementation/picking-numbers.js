function pickingNumbers(a) {
    // Write your code here
let frequency = {};
let maxLength = 0;

for (let num of a) {
    frequency[num] = (frequency[num] || 0) + 1;
}
for (let num in frequency) {
    let currentLength = frequency[num] + (frequency[Number(num) + 1] || 0);
    maxLength = Math.max(maxLength, currentLength);
}
    return maxLength
}
