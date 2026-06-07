//inch to feet
function inchToFeet(inch){
    let feet = inch / 12;
    return feet.toFixed(3); //console.log(.tofixed);
}
console.log(inchToFeet(67));

function inchToFeet2(inch){
    let feetFloat = (inch / 12).toFixed(3); //correct
    let feetInt = Math.floor(feetFloat);    //parseInt(feetFloat);
    let inch2 = (feetFloat-feetInt)*12;
    return feetInt+" ft "+inch2+" inch";
}
console.log(inchToFeet2(67));

function inchToFeet2(inch){
    let feetFloat = inch / 12;
    let feetInt = Math.floor(feetFloat);  //parseInt(feetFloat);
    // let inch2 = inch - (feetInt*12); 
    // let inch2 = inch % 12;          
    let inch2 = inch%(feetInt*12);      
    return feetInt+" ft "+inch2+" inch";
}
console.log(inchToFeet2(67));

//feet to inch
function feetToInch(feet){
    let inch = feet * 12;
    return inch;
}
console.log(feetToInch(5)); 