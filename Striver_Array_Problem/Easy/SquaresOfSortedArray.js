var sortedSquares = function (nums) {
    let n = nums.length;
    for (let i = 0; i < n; i++) {
        nums[i] = Math.pow(nums[i], 2);
    }

    for (let i = 0; i <= (n - 2); i++) {
        let isSwap = false;
        for (let j = 0; j < (n - i - 1); j++) {
            if (nums[j] > nums[j + 1]) {
                let temp = nums[j];
                nums[j] = nums[j + 1];
                nums[j + 1] = temp;
                isSwap = true;
            }
        }
        if (isSwap === false) break;
    }
    return nums;
};

console.log(sortedSquares([-4, -1, 0, 3, 10]))