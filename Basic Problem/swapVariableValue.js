//swap with temp
let a = 5;
let b = 7;
console.log(a, b);
let temp = a;
a = b;
b = temp;
console.log(a, b);

//swap with temp(function)
function swap(a, b) {
    let temp = a;
    a = b;
    b = temp;
    return a+" "+b;
}
console.log(swap(5,7));

//swap without temp
let c = 4;
let d = 8;
[c,d] = [d,c];    //destructing
console.log(c,d);

//swap without temp(function)
function swap2(a, b) {
    [a,b] = [b,a];
    return a+" "+b;
}
console.log(swap2(5,10));

