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

function getHumanChoice(){
        let choice = prompt("Rock Paper Scissors!:");
            return choice.toLowerCase();
}
 

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    if(humanChoice === computerChoice) {
        console.log("Tie");
    }else if(humanChoice ==="rock" && computerChoice==="paper"){
        console.log("Computer Wins");
        computerScore++;
    }else if(humanChoice ==="scissors" && computerChoice==="rock"){
        console.log("Computer Wins");
        computerScore++;
    }else if(humanChoice ==="paper" && computerChoice==="scissors"){
        console.log("Computer Wins");
        computerScore++;
    }else if(humanChoice ==="paper" && computerChoice==="rock"){
        console.log("Human Wins");
        humanScore++;
    }else if(humanChoice ==="rock" && computerChoice==="scissors"){
        console.log("Human Wins");
        humanScore++;
    }else if(humanChoice ==="scissors" && computerChoice==="paper"){
        console.log("Human Wins");
        humanScore++;
    }else{
        console.log("Incorrect input");
    }
}


function playGame(){
    for(let i =1;i<=5;i++){
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        
        console.log("Round " + i);
        console.log("Computer chose: " + computerSelection);
        playRound(humanSelection,computerSelection);

        console.log("Human score: " + humanScore);
        console.log("Computer score: " + computerScore);
    }
     if (humanScore > computerScore) {
        console.log("You won!");

    } else if (computerScore > humanScore) {
        console.log("Computer won!");

    } else {
        console.log("Its a tie!");
    }
}
playGame();