const choices = document.querySelectorAll(".choice");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");
const scoreEl = document.getElementById("score");

let score = 0;

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const player = choice.dataset.choice;
    const computer = getComputerChoice();

    const result = getResult(player, computer);

    if (result === "win") {
      score++;
      resultText.textContent = "YOU WIN";
    } else if (result === "lose") {
      score--;
      resultText.textContent = "YOU LOSE";
    } else {
      resultText.textContent = "DRAW";
    }

    scoreEl.textContent = score;
    resultBox.classList.remove("hidden");
  });
});

function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * 3)];
}

function getResult(player, computer) {
  if (player === computer) return "draw";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "win";
  }

  return "lose";
}

function playAgain() {
  resultBox.classList.add("hidden");
}