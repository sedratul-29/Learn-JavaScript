const a = [23,24,25,27];                       //number Array
const b = [true,false];                        //boolean Array
const c = ['mun','orni','shafin','salma'];     //string Array
const mixArray = ['mun',24,true,3.1416];       //mixed Array

const d = c.length;
console.log(mixArray.length);
console.log(d);

console.log(a);

b[1]=true;
console.log(b); 
console.log(b[0]);

const arr = [12,13,14,15,16];
const a = arr.push(17);
console.log(arr);
console.log(a);    //array length

const arr = [12,13,14,15,16];
console.log(arr.pop());

const arr = [12,13,14,15,16];
const a = arr.shift();
console.log(arr);
console.log(a);

const arr = [12,13,14,15,16];
const a = arr.unshift(11);
console.log(arr);
console.log(a);