function removeDuplicates(arr) {
    let unique = [...new Set(arr)];
    arr.length = unique.length;
    for (let i = 0; i < arr.length; i++) {        //⏱ Time Complexity --> O(n) + O(n) + O(n) = O(3n) → O(n)
        arr[i] = unique[i];                       //💾 Space Complexity --> Set O(n) + [...]array O(n) = O(2n) → O(n)
    }
    return arr.length;
}

console.log(removeDuplicates([]));

function removeDuplicates2(arr2) {
    let unique = [];
    for (let num of arr2) {
        if (unique.includes(num) === false) {  //unique.indexOf(num)===-1
            unique.push(num);
        }
    }
    arr2.length = unique.length;
    for (let i = 0; i < arr2.length; i++) {
        arr2[i] = unique[i];
    }
    return unique.length;
}

console.log(removeDuplicates2([]));

function removeDuplicates3(arr3) {
    if (arr3.length === 0) return arr3.length;
    let i = 0;
    for (let j = 1; j < arr3.length; j++) {      //⏱ Time Complexity --> single pass loop → O(n)
        if (arr3[i] != arr3[j]) {                //💾 Space Complexity --> no extra array / set → O(1)
            arr3[i + 1] = arr3[j];
            i++;
        }
    }
    arr3.length = (i + 1);
    return (i + 1);
}

console.log(removeDuplicates3([]));

function removeDuplicates4(arr4) {
    let unique = [...new Set(arr4)];
    arr4.splice(0, arr4.length, ...unique);
    return arr4.length;
}

console.log(removeDuplicates4([]));

function removeDuplicates5(arr5) {
    let unique = [];
    for (let num of arr5) {
        if (unique.length === 0 || unique[unique.length - 1] !== num) {
            unique.push(num);
        }
    }
    arr5.length = unique.length;
    for (let i = 0; i < arr5.length; i++) {        //⏱ Time Complexity --> O(n) + O(n) = O(2n) → O(n)
        arr5[i] = unique[i];                       //💾 Space Complexity --> array O(n) → O(n)
    }
    return arr5.length;
}
