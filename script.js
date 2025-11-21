// source = https://www.theodinproject.com/lessons/foundations-rock-paper-scissors#step-1-setup-the-project-structure

//Step 1: Setup the project structure

//Check if JavaScript is linked correctly
console.log("Hello World");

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
    function playRound(event){
    // Write the code for your playRound function to console.log 
    // a string value representing the round winner, 
    // such as: “You lose! Paper beats Rock”.
    // Increment the humanScore or computerScore variable 
    // based on the round winner.
    human = 1;
    computer = getComputerChoice();
    if (event.target.textContent=="rock") 
        human = 0;
    else if (event.target.textContent=="paper") 
        human = 1;
    else
        human = 2;
        result.innerHTML = "computer choice = " + convertNumberToChoice(computer);
        result.innerHTML += "<br>human choice = " + event.target.textContent;
        //console.log("computer choice = " + convertNumberToChoice(computer));
        //console.log("human choice = " + convertNumberToChoice(human));
        if (human===computer){
            //console.log("tie round")
            result.innerHTML += "<br>tie round";
        } else if ((human===0&&computer===2)||
                    (human===1&&computer===0)||
                    (human===2&&computer===1)){
            //console.log("human wins round")
            result.innerHTML += "<br>human wins round";
            humanScore += 1;
        } else {
            //console.log("computer wins round")
            result.innerHTML += "<br>computer wins round";
            computerScore += 1;
        }
        result.innerHTML += "<br>human score = " + humanScore;
        result.innerHTML += "<br>computer score = " + computerScore;
        if (humanScore>5||computerScore>5) endGame();
    }

    function endGame(){
        //remove event listener after game is over
        rockBtn.removeEventListener("click",playRound);
        paperBtn.removeEventListener("click",playRound);
        scissorsBtn.removeEventListener("click",playRound);
        if (humanScore > computerScore){
            //console.log("human wins game")
            result.innerHTML += "<br>human wins game";
        } else {
            //console.log("computer wins game")
            result.innerHTML += "<br>computer wins game";
        }
        return;
    }

    //create buttons for selection
    const rockBtn = document.createElement("button");
    const paperBtn = document.createElement("button");
    const scissorsBtn = document.createElement("button");

    //add text context for buttons
    rockBtn.textContent = "rock";
    paperBtn.textContent = "paper";
    scissorsBtn.textContent = "scissors";

    //add event listener to buttons
    rockBtn.addEventListener("click",playRound);
    paperBtn.addEventListener("click",playRound);
    scissorsBtn.addEventListener("click",playRound);

    //append button to DOM
    const container = document.body;
    container.appendChild(rockBtn);
    container.appendChild(paperBtn);
    container.appendChild(scissorsBtn);

    //add div for displaying results
    const result = document.createElement("div");
    container.appendChild(result);
}

playGame();
