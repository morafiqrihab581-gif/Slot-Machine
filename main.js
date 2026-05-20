const symbols = ["🍒", "🍋", "🍉", "🍇", "⭐", "💎"];

const reel1 = document.getElementById("reel1");
const reel2 = document.getElementById("reel2");
const reel3 = document.getElementById("reel3");
const message = document.getElementById("message");

function randomSymbol() {
  return symbols[Math.floor(Math.random() * symbols.length)];
}

function spin() {
  message.textContent = "";

  // spinning animation effect
  let spins = 10;
  let interval = setInterval(() => {
    reel1.textContent = randomSymbol();
    reel2.textContent = randomSymbol();
    reel3.textContent = randomSymbol();

    spins--;

    if (spins <= 0) {
      clearInterval(interval);
      checkResult();
    }
  }, 100);
}

function checkResult() {
  const r1 = reel1.textContent;
  const r2 = reel2.textContent;
  const r3 = reel3.textContent;

  if (r1 === r2 && r2 === r3) {
    message.textContent = "🎉 JACKPOT!";
  } else if (r1 === r2 || r2 === r3 || r1 === r3) {
    message.textContent = "✨ Small Win!";
  } else {
    message.textContent = "😢 Try Again!";
  }
}