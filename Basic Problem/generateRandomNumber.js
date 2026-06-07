//generate a random number between 10 to 20

function randomNum(){
    // let random = Math.random()*10 + 10;
    let random = Math.round(Math.random()*10 + 10);
    console.log(random);
}

randomNum();