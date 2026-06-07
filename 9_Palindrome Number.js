var isPalindrome = function(x) {
    let ld;
    let newNum=0;
    let num = x;
    while(x>0){
        ld = x%10;
        newNum = newNum*10+ld;
        x = Math.trunc(x/10);
        // x = Math.floor(x/10);
    }
    if(num === newNum) return true;
    else return false;
};

console.log(isPalindrome(121));