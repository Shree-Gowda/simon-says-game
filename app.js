let gameSeq = [];
let userSeq = [];

let btnColor = ['red','yellow','green','purple'];

let started = false;
let level = 0;
let highScore = 0;

let h2 = document.querySelector('h2');


document.addEventListener("keypress",function () {
    if(started == false){
      console.log("game started");
      started = true;

      levelUp();
    }
});

function gameFlash(btn){
     btn.classList.add("flash");
     setTimeout(function(){
        btn.classList.remove('flash');
     },250)
}

function userFlash(btn){
     btn.classList.add("userflash");
     setTimeout(function(){
        btn.classList.remove('userflash');
     },250)
}


function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`

    let rndIdx = Math.floor(Math.random() * 4);
    rndColor = btnColor[rndIdx];
    let rndBtn  = document.querySelector(`.${rndColor}`)
    // console.log(rndIdx);
    // console.log(rndColor);
    // console.log(rndBtn);
    gameSeq.push(rndColor);
    console.log(gameSeq);
    gameFlash(rndBtn);
}

function checkAns(idx) {
    // console.log("current level : ",level);
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        let score = level ;
        highScore = Math.max(score,highScore);
        h2.innerHTML = `Game over. Your score was <b>${level}</b> <br> Press any key to start the game. Highest score : ${highScore}`;
        document.querySelector('body').style.backgroundColor = 'red';
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor = 'white';
        },250);
        reset();
    }
}


function btnPress(){
    // console.log(this);
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute('id');
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener('click', btnPress)
}

function reset(){
    gameSeq = [];
    userSeq = [];
    level = 0;
    started = false;
}
