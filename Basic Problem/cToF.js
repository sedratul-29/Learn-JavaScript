// Celsius to Fahrenheit

function cToF(C){
    let F = 32+(9*C)/5;
    return F;
}
console.log(cToF(35));

// Fahrenheit to Celsius

function fToC(F){
    let C = (5*(F-32))/9;
    return C;
}
console.log(fToC(95));