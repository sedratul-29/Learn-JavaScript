//write a function to find the longest word in a given string

function longWord(str){
    let arr = str.split(" ");
    let max = arr[0].length;
    let long_word = arr[0];
    for(let word of arr){
        if(word.length>max){
            max=word.length;
            long_word=word;
        }
    }
    return long_word;
}

console.log(longWord("MD Sedratul Muntahar is a CSE Student"));

function longWord(str){
    let arr = str.trim().split(" ");
    let long_word = arr[0];
    for(let word of arr){
        if(word.length>long_word.length){
            long_word=word;
        }
    }
    return long_word;
}

console.log(longWord("MD Sedratul Muntahar is a CSE Student"));