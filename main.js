// Завдання 1

let count = 0;

let timer = setInterval(() => {
  count++;
  console.log(`Повідомлення №${count}`);

  if (count === 5) {
    clearInterval(timer);
    console.log("Інтервал зупинено");
  }
}, 1000);

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

// Завдання 2

document.addEventListener("DOMContentLoaded", () => {
  let box = document.querySelector(".box");
  let circle = document.querySelector(".circle");

  let size = 50;
  let pos = 0;
  let growing = true;

  setInterval(() => {
    if (growing) {
      size += 5;
      if (size >= 150) growing = false;
    } else {
      size -= 5;
      if (size <= 50) growing = true;
    }
    box.style.width = size + "px";
    box.style.height = size + "px";

    pos += 10;
    if (pos > 200) pos = 0;
    circle.style.transform = `translateX(${pos}px)`;
  }, 200);
});

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// Завдання 3

document.addEventListener("DOMContentLoaded", () => {
  const gameArea = document.getElementById("gameArea");
  const scoreDisplay = document.getElementById("score");
  const timeDisplay = document.getElementById("time");
  const startBtn = document.getElementById("startBtn");

  let score = 0;
  let timeLeft = 10;
  let timerInterval;
  let spawnInterval;

  function startGame() {
    score = 0;
    timeLeft = 10;
    scoreDisplay.textContent = "Очки: " + score;
    timeDisplay.textContent = "Час: " + timeLeft;

    startBtn.disabled = true;
    gameArea.innerHTML = "";

    timerInterval = setInterval(() => {
      timeLeft--;
      timeDisplay.textContent = "Час: " + timeLeft;
      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);

    spawnInterval = setInterval(spawnTarget, 1000);
  }

  function spawnTarget() {
    const target = document.createElement("div");
    target.classList.add("target");

    const x = Math.random() * (gameArea.clientWidth - 50);
    const y = Math.random() * (gameArea.clientHeight - 50);
    target.style.left = x + "px";
    target.style.top = y + "px";

    target.addEventListener("click", () => {
      score++;
      scoreDisplay.textContent = "Очки: " + score;
      target.remove();
    });

    gameArea.appendChild(target);

    setTimeout(() => target.remove(), 800);
  }

  function endGame() {
    clearInterval(timerInterval);
    clearInterval(spawnInterval);
    startBtn.disabled = false;
    alert("Гра закінчена! Ваш рахунок: " + score);
  }

  startBtn.addEventListener("click", startGame);
});

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
// Завдання 4

const timeInput = document.getElementById("timeInput");
const timerBtn = document.getElementById("timerBtn");
const timerMessage = document.getElementById("timerMessage");

timerBtn.addEventListener("click", () => {
  const seconds = parseInt(timeInput.value);

  if (isNaN(seconds) || seconds <= 0) {
    timerMessage.textContent = "Будь ласка, введіть правильне число!";
    timerMessage.style.color = "red";
    return;
  }

  timerMessage.textContent = `⏳ Таймер запущено на ${seconds} секунд...`;
  timerMessage.style.color = "black";

  setTimeout(() => {
    timerMessage.textContent = "⏰ Час вийшов!";
    timerMessage.style.color = "green";
  }, seconds * 1000);
});

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
