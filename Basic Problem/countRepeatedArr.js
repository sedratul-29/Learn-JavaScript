function countRepeated(arr,num){
    let count = 0;
    for(let element of arr){
        if(element===num){
            count++;
        }
    }
    return count;
}

console.log(countRepeated([5,6,11,12,98,5],25));