//1st -- > Brute
// function secondLargest(arr){
//     let n = arr.length;
//     for(let i=0; i<=n-2 ;i++){
//         let swapped = false;
//         for(let j=0; j<(n-i-1); j++){
//             if(arr[j]>arr[j+1]){
//                 let temp = arr[j];
//                 arr[j] = arr[j+1];
//                 arr[j+1] = temp;     //sort --> ascending order (any sorting algorithm) then last index element(largest element)
//                 swapped = true;      //TC --> depends on sorting algorithm + O(n)
//             }                        //SC --> O(1) -- In-Place
//         }
//         if(!swapped) break;
//     }
//     let largest = arr[n-1];
//     let sLargest;
//     for(let i=(n-2); i>=0 ; i--){
//         if(arr[i]<largest){   //if(arr[i]!=largest)
//             sLargest =arr[i];
//             break;
//         }
//     }
//     return sLargest;
// }

// console.log(secondLargest([5,5,5,5,1]));  