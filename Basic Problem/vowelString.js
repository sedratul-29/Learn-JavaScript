//write a function to count the number of vowels in a string 

function vowelString(str){
    let vowelStr = "aeiouAEIOU";
    let count = 0;
    for(let word of str){
        if(vowelStr.includes(word)===true){
            count++;
        }
    }
    return count;
}

console.log(vowelString("Sedratul Muntahar"));

function vowelString(str){
    let vowelStr = "aeiou";
    let count = 0;
    for(let word of str.toLowerCase()){
        if(vowelStr.includes(word)===true){
            count++;
        }
    }
    return count;
}
console.log(vowelString("Sedratul Muntahar"));