//1st -- > Brute
function largest(arr){
    let n = arr.length;
    for(let i=0; i<=n-2 ;i++){
        let swapped = false;
        for(let j=0; j<(n-i-1); j++){
            if(arr[j]>arr[j+1]){
                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;     //sort --> ascending order (any sorting algorithm) then print last index element(largest element)
                swapped = true;      //TC --> depends on sorting algorithm
            }                        //SC --> O(1) -- In-Place
        }
        if(!swapped) break;
    }
    return arr[n-1];
}

console.log(largest([]));  

//2nd -- > Optimal
function largest2(arr2){
    let max = arr2[0];
    for(let num of arr2){   //for(let i=1; i<arr.length; i++)
        if(num > max){      //if(arr[i]>max){
            max = num;      //max = arr[i];
        }                   //}
    }
    return max;             //TC --> O(n) 
}                           //SC --> O(1) -- In-Place

console.log(largest2([45,23,90,134,2,45]));  
