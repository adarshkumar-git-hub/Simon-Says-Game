let level = 0;
let started = false;
let h3 = document.querySelector('h3');
let colours = ["pink", "blue", "purple", "orange"];
let userSeq = [];
let gameSeq = [];
let boxes = document.querySelectorAll('.box');
let body = document.querySelector('body');
let score = 0;

async function levelUp() {
    level++;
    h3.innerText = `Level : ${level}`;
    generateRand();
    await playSequence();
    for(let box of boxes) {
        box.addEventListener('click', btnPressed);
    }
}

async function playSequence() {
  for (let col of gameSeq) {
    let btn = document.getElementById(`${col}`);
    await sleep(500);   
    flashBtn(btn);
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

document.addEventListener("keypress", ()=>{
    if(started == false) {
        started = true;
        levelUp();
    }
});

function flashBtn(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 100);
}

function generateRand() {
    let randIdx = Math.floor(Math.random()*4);
    let col = colours[randIdx];
    gameSeq.push(col);
}

function check() {
    let idx = userSeq.length - 1;
    if(userSeq[idx] === gameSeq[idx]) {
        score++;
        if(userSeq.length === gameSeq.length) {
            userSeq = [];
            removeEvents();
            levelUp();
        }
    }
    else {
        reset();
    }
}

function removeEvents() {
    for(let box of boxes) {
        box.removeEventListener('click', btnPressed);
    }
}

function reset() {
    removeEvents();
    userSeq = [];
    gameSeq = [];
    h3.innerHTML = `Game Over! Your score is : ${score} </br> Press any key to restart the game.`;
    level = 0;
    started = false;
    body.classList.add('warning');
    setTimeout(() => {
        body.classList.remove("warning");
    }, 200);
    score = 0;
}

function btnPressed() {
    flashBtn(this);
    let btnid = this.getAttribute("id");
    userSeq.push(btnid);
    check();
}