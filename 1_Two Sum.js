// function twoSum(nums,target){
//     for(let i=0 ; i<nums.length ; i++){
//         for(let j=i+1; j<nums.length ; j++){
//             if(nums[i]+nums[j]==target){
//                 return [i,j];
//                 break;
//             }
//         }
//     }
// }

// let hi = twoSum([5,2,4,7],9);
// console.log(twoSum([5,2,4,7],9));

let twoSum = function (nums,target){
    for(let i=0 ; i<nums.length ; i++){
        for(let j=i+1; j<nums.length ; j++){
            if(nums[i]+nums[j]==target){
                return [i,j];
                break;
            }
        }
    }
};

console.log(twoSum([5,2,4,7],9));