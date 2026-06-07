// 0dd Average in a Array

// function oddAvg(arr){
//     let i,avg,sum = 0,count =0;
//     for( i=0 ; i<arr.length ; i++){
//         if(arr[i] % 2 != 0){
//             sum = sum + arr[i];
//             count++;
//         }
//     }
//     avg = sum/count;
//     return avg;
// }

// function oddAvg(arr) {
//     let avg,sum = 0,count =0;
//     for (let num of arr) {
//         if (num % 2 != 0) {
//             sum = sum + num;
//             count++;
//         }
//     }
//     avg = sum/count;
//     return avg;
// }

function oddAvg(arr) {
    let oddArr = [];
    for (let num of arr) {
        if (num % 2 != 0) {
            oddArr.push(num);
        }
    }
    let sum = 0;
    let count = oddArr.length;
    for(const oddNum of oddArr){
        sum = sum + oddNum;
    }
    let avg = sum / count;
    return avg;
}

console.log(oddAvg([13, 15, 16, 88, 100, 34, 103]));  