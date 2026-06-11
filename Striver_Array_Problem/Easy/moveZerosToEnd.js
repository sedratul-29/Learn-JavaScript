function moveZero(arr) {
    let n = arr.length;
    let reserve = [];
    for (let num of arr) {
        //for(let i =0 ; i<n ; i++){
        if (num !== 0) {
            // if(arr[i] !==0){  
            reserve.push(num);
            //reserve.push(arr[i]);
        }
    }

    let x = reserve.length
    for(let i = 0; i<x ; i++){
        arr[i] = reserve[i];
    }

    for(let i = x ; i<n ; i++ ){
        arr[i] = 0;
    }

    return arr;
}

console.log(moveZero([]));

function moveZero2(nums){
    
}