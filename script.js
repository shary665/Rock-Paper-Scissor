const userResult = document.querySelector(".user_result");
const cpuResult = document.querySelector(".cpu_result");
const resultInfo = document.querySelector(".result-info");
const RockBtn = document.getElementById("Rock");
const PaperBtn = document.getElementById("Paper");
const ScissorsBtn = document.getElementById("Scissors");
const container = document.querySelector('.container')
const playerScore = document.getElementById("player-score");
const cpuScore = document.getElementById("cpu-score");
const clearBtn = document.querySelector(".clear")
const autoPlayBtn = document.querySelector(".auto-play")

let isAutoPlaying = false;
// @ts-ignore
let intervalId;

let result = '';
let yourScore = Number(localStorage.getItem("playerScore"));
let computerScore = Number(localStorage.getItem("cpuScore"));

let cpuImg = cpuResult?.querySelector("img");
const defaultCpuImg = cpuImg?.src;

let playerImg = userResult?.querySelector("img");
const defaultPlayerImg = playerImg?.src;

// @ts-ignore
playerScore.innerText = yourScore;
// @ts-ignore
cpuScore.innerText = computerScore;


RockBtn?.addEventListener("click", () => {
  CalculateResult('Rock')
});
PaperBtn?.addEventListener("click", () => {
  CalculateResult('Paper')
});
ScissorsBtn?.addEventListener("click", () => {
  CalculateResult('Scissor')
});

clearBtn?.addEventListener("click", () => {
    localStorage.removeItem("playerScore");
  localStorage.removeItem("cpuScore");
  yourScore = 0;
  computerScore = 0;
  // @ts-ignore
  playerScore.innerText = yourScore;
  // @ts-ignore
  cpuScore.innerText = computerScore;
  Clearthings();
})

autoPlayBtn?.addEventListener("click", () =>{
 if(!isAutoPlaying){
  isAutoPlaying = true;
      CalculateResult(GenrateRandomMove());
    // @ts-ignore
  clearInterval(intervalId);
  intervalId = setInterval(() => {
      CalculateResult(GenrateRandomMove());
    }, 3000);
 }else{
  isAutoPlaying = false;
  // @ts-ignore
  clearInterval(intervalId);
  Clearthings();
 }
})

function Clearthings(){
 // @ts-ignore
  resultInfo.textContent = 'Start Game';
   // @ts-ignore
    cpuImg.src = defaultCpuImg;
     // @ts-ignore
    playerImg.src = defaultPlayerImg;
}

// @ts-ignore
function CalculateResult(playerMove) {
     // @ts-ignore
    cpuImg.src = defaultCpuImg;
     // @ts-ignore
    playerImg.src = defaultPlayerImg;
  container?.classList.add('start');
  // @ts-ignore
  resultInfo.innerText = "Wait...";
  setTimeout(() => StartGame(playerMove), 2000);
}

function GenrateRandomMove() {
  const move = Math.floor(Math.random() * 3);
  if (move === 0) {
    return 'Rock';
  } else if (move === 1) {
    return 'Paper'
  } else {
    return 'Scissor'
  }
}

// @ts-ignore
function DisplayImg(playerMove,cpuMove){
   if(playerMove === "Rock"){
    // @ts-ignore
    playerImg.src = "./images/rock.png";
   }
 else  if(playerMove === "Paper"){
    // @ts-ignore
    playerImg.src = "./images/paper.png";
   }
 else {
    // @ts-ignore
    playerImg.src = "./images/scissors.png"
   }

   if(cpuMove=== "Rock"){
    // @ts-ignore
    cpuImg.src = "./images/rock.png"
   }
 else  if(cpuMove === "Paper"){
    // @ts-ignore
    cpuImg.src = "./images/paper.png"
   }
 else {
    // @ts-ignore
    cpuImg.src = "./images/scissors.png"
   }


}

// @ts-ignore
function StartGame(playerMove) {

  let ComputerMove = GenrateRandomMove();
  if (playerMove === ComputerMove) {
    result = 'Tie';
  } else if (playerMove === 'Rock' && ComputerMove === 'Paper') {
    result = 'CPU Win';
  }
  else if (playerMove === 'Rock' && ComputerMove === 'Scissor') {
    result = 'You Win';
  }
  else if (playerMove === 'Paper' && ComputerMove === 'Rock') {
    result = 'You Win';
  }
  else if (playerMove === 'Paper' && ComputerMove === 'Scissor') {
    result = 'CPU Win';
  }
  else if (playerMove === 'Scissor' && ComputerMove === 'Rock') {
    result = 'CPU Win';
  } else if (playerMove === 'Scissor' && ComputerMove === 'Paper') {
    result = 'You Win';
  }

  DisplayImg(playerMove,ComputerMove);
   
  if (result === 'You Win') {
    yourScore++;
    // @ts-ignore
    playerScore.innerText = yourScore;
  } else if (result === 'CPU Win') {
    computerScore++;
    // @ts-ignore
    cpuScore.innerText = computerScore;
  }
  localStorage.setItem("playerScore", JSON.stringify(yourScore));
  localStorage.setItem("cpuScore", JSON.stringify(computerScore));
  // @ts-ignore
  resultInfo.innerText = `${result}`;
  container?.classList.remove('start');
  console.log(result);
}