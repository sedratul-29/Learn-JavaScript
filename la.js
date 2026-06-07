//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100) {
        return "Invalid";
    }
    return (currentPrice - ((currentPrice * discount) / 100)).toFixed(3);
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

