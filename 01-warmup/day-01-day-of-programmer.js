function dayOfProgrammer(year) {
    // Write your code here
    function isLeapYear(year) {
        if((year % 400 === 0) || ((year % 4) === 0)&&(year % 100 !== 0)){
            return true
        }else{
            return false
        }
    }
    let day;

if (year === 1918) {
    day = 26
} else if (year < 1918) {
    if(year % 4 === 0){
        day = 256 - 244
    }else{
        day = 256 - 243
    }
} else {
    if(isLeapYear(year)){
        day = 256 - 244
    }else{
        day = 256 - 243
    }
}

return `${String(day).padStart(2, "0")}.09.${year}`;
}