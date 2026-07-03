const minutesInput = document.getElementById("minutes");
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const statusEl = document.getElementById("status");
const presetButtons = document.querySelectorAll(".preset-btn");

let remainingSeconds = 25 * 60;
let timerId = null;
let isRunning = false;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function updateDisplay() {
  display.textContent = formatTime(remainingSeconds);
}

function setTimerFromInput() {
  const minutes = Math.max(1, parseInt(minutesInput.value, 10) || 25);
  minutesInput.value = minutes;
  remainingSeconds = minutes * 60;
  updateDisplay();
}

function updateStatus(message) {
  statusEl.textContent = message;
}

function clearTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startTimer() {
  if (isRunning) return;

  if (remainingSeconds <= 0) {
    setTimerFromInput();
  }

  isRunning = true;
  updateStatus("タイマー動作中");
  timerId = setInterval(() => {
    remainingSeconds -= 1;
    updateDisplay();

    if (remainingSeconds <= 0) {
      clearTimer();
      isRunning = false;
      updateStatus("終了しました！");
      playBell();
    }
  }, 1000);
}

function pauseTimer() {
  if (!isRunning) return;
  clearTimer();
  isRunning = false;
  updateStatus("一時停止中");
}

function resetTimer() {
  clearTimer();
  isRunning = false;
  setTimerFromInput();
  updateStatus("準備完了");
}

function playBell() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const audioContext = new AudioContext();
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = "triangle";
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  const now = audioContext.currentTime;
  oscillator.start(now);

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.2, now + 0.02);
  gainNode.gain.setValueAtTime(0.2, now + 0.2);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.26);

  oscillator.frequency.setValueAtTime(880, now + 0.3);
  gainNode.gain.setValueAtTime(0.2, now + 0.32);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.58);

  oscillator.frequency.setValueAtTime(1047, now + 0.6);
  gainNode.gain.setValueAtTime(0.2, now + 0.62);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.92);

  oscillator.stop(now + 0.95);
  setTimeout(() => audioContext.close(), 1000);
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
minutesInput.addEventListener("change", setTimerFromInput);
presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    minutesInput.value = button.dataset.minutes;
    setTimerFromInput();
    updateStatus(`${button.dataset.minutes}分に設定しました`);
  });
});

setTimerFromInput();
