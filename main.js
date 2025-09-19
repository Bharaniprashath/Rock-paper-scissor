const choices = ['rock','paper','scissor'];

const playerDisplay = document.getElementById('playerChoiceDisplay');
const computerDisplay = document.getElementById('computerChoiceDisplay');
const resultDisplay = document.getElementById('resultDisplay');
const playerscore = document.getElementById("playerScore");
const computerscore = document.getElementById("computerScore");

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice){
    let computerChoice = choices[Math.floor(Math.random()*3)];
    
    let result = "IT'S A TIE";
    resultDisplay.classList.remove("greenText", "redText");
    if(playerChoice === computerChoice){
        result = "IT'S A TIE";
    }
    else{
        switch(playerChoice){
        case 'rock':
            result = (computerChoice === "scissor") ? "YOU WIN!":"YOU LOSE";
            break;
        case 'paper':
            result = (computerChoice === "rock") ? 'YOU WIN!':"YOU LOSE";
            break;
        case 'scissor':
            result = (computerChoice === "paper") ? 'YOU WIN!':"YOU LOSE";
            break;
    }}

    switch(result){
        case "YOU WIN!":
            resultDisplay.classList.add("greenText");
            playerScore += 1;
            break;
        case "YOU LOSE":
            resultDisplay.classList.add("redText");
            computerScore += 1;
            break;
    }
    playerDisplay.textContent = `Player Choice: ${playerChoice}`;
    computerDisplay.textContent = `Computer Choice: ${computerChoice}`;
    resultDisplay.textContent = result;

    playerscore.textContent = `Player Score: ${playerScore}`;
    computerscore.textContent = `Computer Score: ${computerScore}`;

}