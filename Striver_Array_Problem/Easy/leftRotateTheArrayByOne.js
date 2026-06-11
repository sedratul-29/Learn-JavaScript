function leftRotateTheArrayOne(arr) {
    let n = arr.length;
    let lastIndex = arr[0];
    for (let i = 1; i < n; i++) {
        arr[i - 1] = arr[i];
    }
    arr[n - 1] = lastIndex;
    return arr;
}

console.log(leftRotateTheArrayOne([67, 34, 5, -2, -5, 83]));

function leftRotateTheArrayOne2(arr) {
    let n = arr.length;
    let lastIndex = arr[0];
    for (let i = 0; i < n - 1; i++) {
        arr[i] = arr[i + 1];
    }
    arr[n - 1] = lastIndex;
    return arr;
}

console.log(leftRotateTheArrayOne([67, 34, 5, -2, -5, 83]));