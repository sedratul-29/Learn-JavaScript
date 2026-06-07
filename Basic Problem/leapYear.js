function leapYear(yr){
    if(((yr%4===0)&&(yr%100!==0))||(yr%400===0)) return "Leap Year";  //return true;
    return "Not Leap year";                                           //return false;
}
console.log(leapYear(2004));