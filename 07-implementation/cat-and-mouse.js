function catAndMouse(x, y, z) {
    let CatA = Math.abs(x - z);
    let CatB = Math.abs(y - z);

    if (CatA < CatB) {
        return "Cat A";
    } else if (CatB < CatA) {
        return "Cat B";
    } else {
        return "Mouse C";
    }
}