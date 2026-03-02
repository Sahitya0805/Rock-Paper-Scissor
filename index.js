const card1 = document.querySelector('.card1');
const card2 = document.querySelector('.card2');
const card3 = document.querySelector('.card3');
const result = document.getElementById('pa');

const choices = ['rock', 'paper', 'scissors'];

function getComputerChoice() {
  return choices[Math.floor(Math.random() * 3)];
}

function playGame(playerChoice) {
  const computerChoice = getComputerChoice();

  if (playerChoice === computerChoice) {
    result.textContent = `Draw. Computer chose ${computerChoice}.`;
  } else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    result.textContent = `You win. Computer chose ${computerChoice}.`;
  } else {
    result.textContent = `You lose. Computer chose ${computerChoice}.`;
  }
}

card1.addEventListener('click', () => playGame('rock'));
card2.addEventListener('click', () => playGame('paper'));
card3.addEventListener('click', () => playGame('scissors'));
