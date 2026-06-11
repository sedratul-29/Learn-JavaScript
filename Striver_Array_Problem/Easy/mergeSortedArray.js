var merge = function (nums1, m, nums2, n) {
    let x = nums1.length;
    let j = 0;
    for (let i = m; i < x; i++) {
        nums1[i] = nums2[j];
        j++;
    }

    for(let i = 0; i<=(x-2) ; i++){
        let isSwap = false;
        for(let j = 0 ; j < (x-i-1) ; j++){
            if(nums1[j]>nums1[j+1]){
                let temp = nums1[j];
                nums1[j] = nums1[j+1];
                nums1[j+1] = temp;
                isSwap = true;
            }
        }
        if(isSwap === false) break;
    }
    return nums1;
};

console.log(merge([0], 0, [1], 1));