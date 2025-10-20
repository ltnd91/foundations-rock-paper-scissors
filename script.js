// source = https://www.theodinproject.com/lessons/foundations-rock-paper-scissors#step-1-setup-the-project-structure

//Step 1: Setup the project structure

//Check if JavaScript is linked correctly
console.log("Hello World")

//Step 2: Write the logic to get the computer choice

//Notice human and PC use similar steps
//so create separate function
//instead of rewriting steps for both
function convertNumberToChoice (num) {
    let returnValue;
    switch(num){
        case 0:
            returnValue = "rock"
            break;
        case 1:
            returnValue = "paper"
            break;
        case 2:
            returnValue = "scissors"
            break;
    }
    return returnValue;
}

//Create a new function named getComputerChoice.
function getComputerChoice(){
//Write the code so that getComputerChoice will randomly return 
// one of the string values: “rock”, “paper” or “scissors”.
    let choice = Math.floor(Math.random()*10)%3;
    console.log("computer choice = " + convertNumberToChoice(choice));
    return choice;
}

//Test function returns what you expect using console.log
//getComputerChoice()

//Step 3: Write the logic to get the human choice

//Create a new function named getHumanChoice.
function getHumanChoice(round){
//Write the code so that getHumanChoice will return
//one of the valid choices depending on what the user inputs.
    let choice = parseInt(prompt("Round = " + (round+1) + "\nEnter number choice:\n0 = rock\n1 = paper\n2 = scissors"));
    console.log("human choice = " + convertNumberToChoice(choice));
    return choice;
}

//Test what your function returns by using console.log.
//getHumanChoice()

//Step 6: Write the logic to play the entire game
//Create a new function named playGame.
function playGame(){
//Move your playRound function and score variables 
//so that they’re declared inside of the new playGame function
    //Step 4: Declare the players score variables

    //Create two new variables named humanScore 
    // and computerScore in the global scope.
    //Initialize those variables with the value of 0.
    let humanScore = 0;
    let computerScore = 0;

    //Step 5: Write the logic to play a single round

    // Create a new function named playRound.
    // Define two parameters for playRound: humanChoice and computerChoice. 
    // Use these two parameters to take the 
    // human and computer choices as arguments.
    // Make your function’s humanChoice parameter case-insensitive 
    // so that players can input “rock”, “ROCK”, “RocK”, or other variations.
    function playRound(human,computer){
    // Write the code for your playRound function to console.log 
    // a string value representing the round winner, 
    // such as: “You lose! Paper beats Rock”.
    // Increment the humanScore or computerScore variable 
    // based on the round winner.
        let message = "";
        message += "computer choice = " + convertNumberToChoice(computer);
        message += "\nhuman choice = " + convertNumberToChoice(human);
        //console.log("computer choice = " + convertNumberToChoice(computer));
        //console.log("human choice = " + convertNumberToChoice(human));
        if (human===computer){
            //console.log("tie round")
            message += "\ntie round";
        } else if ((human===0&&computer===2)||
                    (human===1&&computer===0)||
                    (human===2&&computer===1)){
            //console.log("human wins round")
            message += "\nhuman wins round";
            humanScore += 1;
        } else {
            //console.log("computer wins round")
            message += "\ncomputer wins round";
            computerScore += 1;
        }
        alert(message);
    }

    //Play 5 rounds by calling playRound 5 times.
    for(let i = 0; i < 5; i++){
        //console.log("round: " + (i+1));
        playRound(getHumanChoice(i),getComputerChoice());
    }
    //console.log("computer score = " + computerScore);
    //console.log("human score = " + humanScore);
    let message = ""; 
    message += "computer score = " + computerScore;
    message += "\nhuman score = " + humanScore;
    if (humanScore===computerScore){
        //console.log("tie game")
        message += "\ntie game";
    } else if (humanScore > computerScore){
        //console.log("human wins game")
        message += "\nhuman wins game";
    } else {
        //console.log("computer wins game")
        message += "\ncomputer wins game";
    }
    alert(message);
}

playGame()
