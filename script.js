
let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    const choices = ["rock", "paper", "scissors"];

    const computerChoice =
        choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Draw!";
    }

    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You Win!";
        userScore++;
    }

    else {
        result = "Computer Wins!";
        computerScore++;
    }

    document.getElementById("result").innerText = result;

    document.getElementById("message").innerText =
        "You chose " + userChoice +
        " | Computer chose " + computerChoice;

    document.getElementById("userScore").innerText = userScore;

    document.getElementById("computerScore").innerText =
        computerScore;
}

function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("userScore").innerText = 0;

    document.getElementById("computerScore").innerText = 0;

    document.getElementById("result").innerText =
        "Make your move!";

    document.getElementById("message").innerText =
        "Choose Rock, Paper or Scissors";
}
