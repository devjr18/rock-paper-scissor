function getComputerChoice() {
    let randNum = Math.floor(Math.random()*10);

    if ( randNum <= 3) {
        return 'rock';
    } else if (randNum <= 6) {
        return 'paper';
    } else {
        return 'scissor';
    }
}

function getHumanChoice() {
    let humanChoices = prompt("You choose: rock, paper, scissor?").toLowerCase();
    
    if (humanChoices === 'rock') {
        return 'rock';
    } else if (humanChoices === 'paper') {
        return 'paper';
    } else if (humanChoices === 'scissor') {
        return 'scissor';
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if ( humanChoice === computerChoice) {
        console.log("You've choose the same!");
        humanScore = 0;
        computerScore = 0;
    }
    else if ( humanChoice === 'rock' ) {
        if ( computerChoice === 'paper' ) {
            console.log("You lose! paper beats rock.");
            computerScore++;
        } else if ( computerChoice === 'scissor') {
            console.log("You win! rock beats scissor.");
            humanScore++;
        }
    } else if ( humanChoice === 'paper' ) {
        if ( computerChoice === 'rock' ) {
            console.log("You win! paper beats rock.");
            humanScore++;
        } else if ( computerChoice === 'scissor') {
            console.log("You lose! scisssor beats paper.");
            computerScore++;
        }
    } else if ( humanChoice === 'scissor' ) {
        if ( computerChoice === 'paper' ) {
            console.log("You win! scissor beats paper.");
            humanScore++;
        } else if ( computerChoice === 'rock') {
            console.log("You lose! rock beats scissor.");
            computerScore++;
        }
    }
    humanScore = humanScore;
    console.log(humanScore);
    computerScore = computerScore;
    console.log(computerScore);
}


function playGame(rounds) {
    let totalHumanScore = 0;
    let totalComputerScore = 0;
    console.log(`rounds:${rounds}`);
    for(i = 1; i <= rounds; i++){
        humanScore = 0;
        computerScore = 0;
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection); 
        totalHumanScore += humanScore;
        totalComputerScore += computerScore;
    } 
 
    if ( totalHumanScore > totalComputerScore ) {
        console.log(`You win! Your score: ${totalHumanScore} & Computer score: ${totalComputerScore}`);
    } else if ( totalComputerScore > totalHumanScore ) {
        console.log(`Sorry you lost! Your score: ${totalHumanScore} & Computer score: ${totalComputerScore}`);
    } else {
        console.log("It's a tie!");
    }
}

playGame(5);
