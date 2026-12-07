function sockMerchant(n, ar) {
    // Write your code here
    
    let frequency = {};
    for (let i =0; i<ar.length; i++){
        let color = ar[i]
        if (frequency[color]){
            frequency[color]++;
        }else{
            frequency[color] = 1;
        }
    }
    let pairs = 0;

    let counts = Object.values(frequency);

    for (let i = 0; i < counts.length; i++) {
        pairs += Math.floor(counts[i]/2)

    }
    return pairs;
}