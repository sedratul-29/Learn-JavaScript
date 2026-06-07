// 1st and 2nd class 

const arr = [12,13,14,15,16,17]; //Array
const laptop = {    //Object
  //Property name or Key : Property-Value,
    brand :'walton',       //String
    color :'naviblue',
    price : 41545,         //Number
    isGood : true,         //Boolean
    features : ['HDMI','Intel CORE i3','Dolby Atmos'],  //Array
    'color option' : {     //Object
        color01 : 'white',
        color02 : 'black',
    },
    color_option : {       //Object
        color01 : 'purple',
        color02 : 'pink',
        mix_color : {
            mix_color_01 : "white black",
            mix_color_02 : "pink purple",
            mix_color_03 : "red yellow orange"
        }
    },
    // start:function (){
    //     console.log("the laptop is ON");
    // } 
    start(){               //Function
        console.log("the laptop is ON");
    }
};

//Array,String,Object -- Non-Primitive Data Type

laptop.start(); //this is a right system to call a method or function
console.log(laptop.start()); //this is wrong -- here the output is function =and lastly undefined

//3rd class

console.log(laptop); // full object print

//Dot notation
console.log(laptop.color);
const a = laptop.features;
console.log(a);

//Bracket notation -- third bracket['']
console.log(laptop['color']);
const b = laptop['features'];
console.log(b);
// laptop['start()']; Wrong
laptop["start"]();

//Sometimes dot notation doesnot work properly 
// console.log(laptop.color option);
console.log(laptop['color option']); 

laptop.color = 'red';
laptop['price'] = '42000';
console.log(laptop); //dot and bracket notation -- update property

//Dynamic property access
const c = 'color';
console.log(c);           //output : property name 
console.log(laptop[c]);   //output : property value

laptop[c] = 'black';
console.log(laptop[c]); 

//4th class

console.log(Object.keys(laptop));
const q = Object.keys(laptop);
console.log(q);

console.log(Object.values(laptop));
const w = Object.values(laptop);
console.log(w);

console.log(laptop.color_option);

console.log(laptop.color_option.color01);

laptop.color_option.color02 = 'red';
console.log(laptop.color_option.color02); //nested object property update -- dot notation

console.log(laptop.features[2]);

laptop.features[2] = "Dolby_Atmos";
console.log(laptop.features[2]);

console.log(laptop['color_option']['color01']); // bracket notation

delete laptop.color;   // delete laptop["color"];
console.log(laptop);
console.log(laptop.color); //new variable then new variable print -- undefined
const e = delete laptop.color;
console.log(e);  //true

//5th class

const mobile = {
    brand : 'Tecno',
    price : 12500,
    color : 'black',
    camera : '12mp'
}
for(const prop in mobile){          //for of : Array & for in : Object
    console.log(prop);              //output : property name
    console.log(mobile[prop]);      //output : property value
}

const keys = Object.keys(mobile);
console.log(keys);                  //output : property name -- String-Array

for(const key of keys){
    console.log(key);               //output : property name
    console.log(keys[key]);         //output : undefined
    console.log(mobile[key]);       //output : property value
}

// 6th class