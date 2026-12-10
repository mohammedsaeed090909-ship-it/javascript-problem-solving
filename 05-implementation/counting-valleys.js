
function countingValleys(steps, path) {
    // Write your code here
    let altitude = 0 ;
    let valleys = 0 ;
    for (let i = 0 ; i<steps; i++){
        let step = path[i];
        if(step === "U"){
            altitude += 1;
        }else if(step === "D"){
            altitude -= 1;
        }
        if(step === "U" && altitude === 0){
            valleys ++;
        }
    }
    return valleys
}