//splice method -- add or remove array element ..1

//remove array element
let arr = [12,13,14,15,16,17,19,3];
// arr.splice(5,2);                      //..2
// console.log(arr);                     //..3 -- immutable

// console.log(arr.splice(5,2));         //..4
// arr.splice(5);                        //..5
// console.log(arr);

// let carry = arr.splice(5,2);          //..6
// console.log(carry);
// console.log(arr);

//add and replace array element
let c = arr.splice(5,2,200,100);         //..7
//(start,deleteCount,item1,item2)
console.log(arr);                        //..8
console.log(c);                          //..9

//isArray method -- check the array identity ..1

let arr2 = [12,13,14,15];
Array.isArray(arr2);                       //..2
console.log(arr2);                         //..3 -- immutable

console.log(Array.isArray(arr2));          //..4

let carry = Array.isArray(arr2);           //..5
console.log(carry);

//new Array()
let u = new Array(5); //created an array which length is 5 and all the element are undefined
console.log(u);       //[ <5 empty items> ]
u[1]=1;
console.log(u);       //[ <1 empty item>, 1, <3 empty items> ]
console.log(new Array(3));  //[ <3 empty items> ]
console.log(Array.isArray(u));
console.log(Array.isArray(new Array(3)));
let j = new Array([12,13,14,15]);
console.log(j);       //[ [ 12, 13, 14, 15 ] ]