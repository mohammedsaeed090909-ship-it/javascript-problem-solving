function bonAppetit(bill, k, b) {
    let commonCategories = 0;

    for (let i = 0; i < bill.length; i++) {
        if (i !== k) {
            commonCategories += bill[i];
        }
    }

    let annaShare = commonCategories / 2;

    if (annaShare === b) {
        console.log("Bon Appetit");
    } else {
        console.log(b - annaShare);
    }
}