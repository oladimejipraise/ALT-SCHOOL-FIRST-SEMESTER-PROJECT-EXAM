//Element references 
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap"); 
const lapsList = document.getElementById("laps");
const themeToggle = document.getElementById("theme-toggle");

// Timer state 
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let running = false;
let lapCounter = 1;

//Helper: format time
function formatTime(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000; // full ms (0–999)

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    milliseconds: String(milliseconds).padStart(3, "0"), // keep 3 digits
    toString() {
      return `${this.hours}:${this.minutes}:${this.seconds}.${this.milliseconds}`;
    },
  };
}

//Update display (inline seconds + milliseconds)
function updateDisplay() {
  const t = formatTime(elapsedTime);
  // Using innerHTML to keep seconds & milliseconds in separate spans (so CSS can style them)
  display.innerHTML = `${t.hours}:${t.minutes}:<span class="seconds">${t.seconds}</span><span class="milliseconds">.${t.milliseconds}</span>`;
}

//Start / Stop / Reset
function startTimer() {
  if (running) return; // prevent multiple intervals
  running = true;
  startTime = Date.now() - elapsedTime;
  timer = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10); // update often for smooth milliseconds
}

function stopTimer() {
  if (!running) return;
  clearInterval(timer);
  timer = null;
  running = false;
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  running = false;
  elapsedTime = 0;
  lapCounter = 1;
  if (lapsList) lapsList.innerHTML = "";
  updateDisplay();
}

//Lap recording
function recordLap() {
  if (elapsedTime <= 0 || !lapsList) return;

  const t = formatTime(elapsedTime);
  const li = document.createElement("li");
  li.textContent = `Lap ${lapCounter}: ${t.toString()}`;

  // Add newest lap on top so user sees it immediately
  if (lapsList.firstChild) {
    lapsList.insertBefore(li, lapsList.firstChild);
  } else {
    lapsList.appendChild(li);
  }

  lapCounter++;
}

//Event listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);

if (lapBtn) {
  lapBtn.addEventListener("click", recordLap);
} else {

  console.warn(
    "No element with id='lap' found in the DOM. Add <button id=\"lap\">Lap</button> inside .buttons to enable lap functionality."
  );
}

//Theme toggle (keeps previous behavior but ensures initial state)
function setInitialTheme() {
  if (
    !document.body.classList.contains("light-mode") &&
    !document.body.classList.contains("dark-mode")
  ) {
    document.body.classList.add("dark-mode");
  }
  // Set the correct icon initially
  if (themeToggle) {
    themeToggle.textContent = document.body.classList.contains("light-mode")
      ? "☀️"
      : "🌙";
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    document.body.classList.toggle("dark-mode");
    themeToggle.textContent = document.body.classList.contains("light-mode")
      ? "☀️"
      : "🌙";
  });
}

//Initialize
updateDisplay();
setInitialTheme();
