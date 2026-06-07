//1st Class

const country = "bangladesh";
const division = 'dhaka';
const district = `dhaka`;
console.log(typeof district);

const location = new String("mirpur");
console.log(typeof location);
console.log(location);

const capital = 'dha ka';
console.log(capital.length);
console.log(capital[2]);

capital[0] = 'f';
console.log(capital); //string is immutable -- not change 
                      //array is mutable -- you can change the array element

//2nd class

const subject_01 = "chemistry";
const subject_02 = "Chemistry";
console.log(subject_01===subject_02);
console.log(subject_01.toLowerCase()===subject_01.toLowerCase()); //.toUpperCase

const drinks = 'starship      ';
const juice = ' starship   ';
console.log(drinks===juice);
console.log(drinks.trim()===juice.trim());
console.log(drinks.trimStart());
console.log(drinks.trimEnd());

const fruit = "app le  ";
console.log(fruit.trim());

//3rd class

//slice method -- Array to Array but reduce the array ..6 
const arr = 'Sedratul'
const variable = arr.slice(0,3); //..1
console.log(variable);           // 6 things
console.log(arr.slice(0,3));     //..2
console.log(arr.slice(2));       //..3
console.log(arr);                //..4 
arr.slice(2,5);                  //..5

//split method -- string converted into an array ..1
const arr_01 = "MD Sedratul Muntahar is a CSE Student";
console.log(arr_01.split());    //..2
console.log(arr_01.split(""));  //..3
console.log(arr_01.split(" ")); //..4 
console.log(arr_01.split("S")); //..5
console.log(arr_01);            //..6 -- Non-mutable
arr_01.split("S")               //..7 
const s = arr_01.split();       // 8 things
console.log(s);                 //..8

//join method -- array converted into string ..1
const arr_02 = ["FB","Insta","Whatsapp","Telegram"]; 
console.log(arr_02.join());     //..2
console.log(arr_02.join("-"));
console.log(arr_02.join("_"));  // 8 things 
console.log(arr_02.join("`"));
console.log(arr_02.join(":"));  //any symbol can allow ..3
console.log(arr_02.join(""));   //..4
console.log(arr_02.join(" "));  //..5
console.log(arr_02);            //Non-mutable ..6
const u = arr_02.join();
console.log(u);                 //..7
arr_02.join();                  //..8

//concat method -- Non-mutable ..5 -- Array to Array (2 or more Array add) ..6
const a = "MD";
const b = "Sedratul";
const c = "Muntahar"; // 6 things
console.log(a,b,c);   //..1
console.log(a.concat(" ").concat(b).concat(" ").concat(c));  //..2
const g = a.concat(" ").concat(b).concat(" ").concat(c);     //..3
console.log(g);
a.concat(" ").concat(b).concat(" ").concat(c); //.4

//includes method
const str = "Sedratul";
console.log(str.includes("p"));  //4 things(note)
const test = str.includes("q"); 
console.log(test); 
console.log(str); 