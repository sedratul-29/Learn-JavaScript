function noDuplicateElementArray(arr){
    let uniqueArr = [];
    for(let num of arr){
        if(uniqueArr.includes(num)===false){
            uniqueArr.push(num);
        }
    }
    return uniqueArr;
}
console.log(noDuplicateElementArray([1,2,3,3,3,4,4,4,5,5,5]));

function noDuplicateElementArray2(arr2){
    let uniqueArr2 = [];
    for(let num2 of arr2){
        if(uniqueArr2.indexOf(num2) === -1){
            uniqueArr2.push(num2);
        }
    }
    return uniqueArr2;
}
console.log(noDuplicateElementArray2([1,2,3,3,3,4,4,4,5,5,5,6,6,6,6]));