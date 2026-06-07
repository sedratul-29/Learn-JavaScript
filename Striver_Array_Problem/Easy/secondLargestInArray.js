//1st -- > Brute
function secondLargest(arr){
    let n = arr.length;
    for(let i=0; i<=n-2 ;i++){
        let swapped = false;
        for(let j=0; j<(n-i-1); j++){
            if(arr[j]>arr[j+1]){
                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;     //sort --> ascending order (any sorting algorithm) then last index element(largest element)
                swapped = true;      //TC --> depends on sorting algorithm + O(n)
            }                        //SC --> O(1) -- In-Place
        }
        if(!swapped) break;
    }
    let largest = arr[n-1];
    let sLargest;
    for(let i=(n-2); i>=0 ; i--){
        if(arr[i]<largest){   //if(arr[i]!=largest)
            sLargest =arr[i];
            break;
        }
    }
    return sLargest;
}

console.log(secondLargest([5,5,5,5,1]));  

//2nd
function secondLargest2(arr2){
    let max = arr2[0];
    for(let num of arr2){   //for(let i=1; i<arr.length; i++)
        if(num > max){      //if(arr[i]>max){
            max = num;      //max = arr[i];
        }                   //}
    }
    let sLargest = -Infinity;
    for(let i=0; i<arr2.length-1 ; i++) {
        if(arr2[i]>sLargest && arr2[i]<max){
            sLargest = arr2[i];
        }
    }
    return sLargest;          //TC --> O(n) 
}                           //SC --> O(1) -- In-Place

console.log(secondLargest2([45,23,90,134,2,45]));  

function secondLargest(arr3){
    let max = arr[0];
    let sMax = -Infinity;
    for()
}