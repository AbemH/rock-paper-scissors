function getComputerChoice(){
    let randoo = Math.random() * 3;

    if(randoo > 2){
    return("rock");
}else if (randoo < 1){
    return("paper");
}else {
    return("scissors");
}
}
 
let humanScore = 0;
let computerScore = 0;
let gameOver = false;

function playRound(humanChoice, computerChoice){
    if(humanChoice === computerChoice) {
        return "Tie";
    }else if(humanChoice ==="rock" && computerChoice==="paper"){
        computerScore++;
        return "Computer Wins";
    }else if(humanChoice ==="scissors" && computerChoice==="rock"){
        computerScore++;
        return "Computer Wins";
    }else if(humanChoice ==="paper" && computerChoice==="scissors"){
        computerScore++;
        return "Computer Wins";
    }else if(humanChoice ==="paper" && computerChoice==="rock"){
        humanScore++;
        return "You Win";
    }else if(humanChoice ==="rock" && computerChoice==="scissors"){
        humanScore++;
        return "You Win";
    }else if(humanChoice ==="scissors" && computerChoice==="paper"){
        humanScore++;
        return "You Win";
    }else{
        return "Incorrect input";
    }
}

const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const resultDisplay = document.querySelector("#result");
const scoreDisplay = document.querySelector("#score");
const restartBtn = document.querySelector("#restart");

rockBtn.addEventListener("click",() => {
    if (gameOver) return;
    const computerSelection = getComputerChoice();
    const result = playRound("rock",computerSelection);
    resultDisplay.textContent = `You chose Rock | Computer chose ${computerSelection} | ${result}`;    scoreDisplay.textContent = `You: ${humanScore} | Computer: ${computerScore}` ;
    const finalResult = checkGameOver();
    if (finalResult) {
        resultDisplay.textContent = finalResult;
    }
})

paperBtn.addEventListener("click",() => {
    if (gameOver) return;
    const computerSelection = getComputerChoice();
    const result = playRound("paper",computerSelection);
    resultDisplay.textContent = `You chose Paper | Computer chose ${computerSelection} | ${result}`;    scoreDisplay.textContent = `You: ${humanScore} | Computer: ${computerScore}` ;
    const finalResult = checkGameOver();
    if (finalResult) {
        resultDisplay.textContent = finalResult;
    }
})

scissorsBtn.addEventListener("click",() => {
    if (gameOver) return;
    const computerSelection = getComputerChoice();
    const result = playRound("scissors",computerSelection);
    resultDisplay.textContent = `You chose Scissors | Computer chose ${computerSelection} | ${result}`;
    scoreDisplay.textContent = `You: ${humanScore} | Computer: ${computerScore}` ;
    const finalResult = checkGameOver();
    if (finalResult) {
        resultDisplay.textContent = finalResult;
    }
})

function checkGameOver() {
    if (humanScore === 5 || computerScore === 5) {
        gameOver = true;

        if (humanScore === 5) {
            return "You won the game!";
        } else {
            return "Computer won the game!";
        }
    }
}