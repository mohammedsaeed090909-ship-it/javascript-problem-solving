function getMoneySpent(keyboards, drives, b) {
    // Write your code here.
    let maxSpent = -1;
    for(let i = 0; i<keyboards.length; i++){
        for(let j =0; j<drives.length; j++){
            let total = keyboards[i] + drives[j];
            if(total <= b && total > maxSpent){
                maxSpent = total;
            }
        }
    }
    return maxSpent

}