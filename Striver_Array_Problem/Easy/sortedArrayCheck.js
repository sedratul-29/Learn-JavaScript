function isSort(arr) {
    let n = arr.length;
    for (let i = 1; i < n; i++) {
        if (arr[i] >= arr[i - 1]) {

        }
        else return false;
    }
    return true;
}

console.log(isSort([2, 2, 3, 5, 5]));

function isSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        if (arr[i] <= arr[i + 1]) {

        }
        else return false;
    }
    return true;
}


console.log(isSort([2, 9, 3, 5, 5]));