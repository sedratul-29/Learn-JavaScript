//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100) {
        return "Invalid";
    }
    return (currentPrice - ((currentPrice * discount) / 100)).toFixed(3);
}

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
    if (typeof otp !== "string") return "Invalid";

    if (otp.startsWith("ph-") && otp.length === 8) return true;
    return false;
}

//Problem-03: BCS Final Score Calculator
function finalScore(omr){
    if(typeof omr !== "object" || Array.isArray(omr) === true) return "Invalid";
    else if(omr.right + omr.wrong + omr.skip !== 100) return "Invalid";
    let totalScore =( omr.right*1) - (omr.wrong*0.5);
    return Math.round(totalScore);
}

//Problem-04: Upcoming Gono Vote
function gonoVote(array){
    if(Array.isArray(array) === false) return "Invalid";
    let haCount = 0;
    let naCount = 0;
    for(let num of array){
        if(num === "ha") haCount++;
        else if(num === "na") naCount++;
        else return "Invalid";
    }
    if(haCount > naCount) return true;
    else if(haCount < naCount) return false;
    else if(haCount === naCount) return "equal";
}

//Problem-05: Text Analyzer for an AI Company
function analyzeText(str) {

    if(typeof str !== "string") return "Invalid";
    if(str.trim() === "") return "Invalid";

    let arr = str.trim().split(/\s+/);
    let maxWord = arr[0];
    for (let word of arr) {
        if (word.length > maxWord.length) {
            maxWord = word;
        }
    }
    let total_Word_WithOut_Space = arr.join("").length;
    let obj = {
        longwords: maxWord,
        token: total_Word_WithOut_Space
    }
    return obj;
}

