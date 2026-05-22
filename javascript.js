const timerDisplay = document.getElementById("timer");

const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let totalSeconds = 0;
let timerInterval = null;
let isRunning = false;

function updateDisplay() {

    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    timerDisplay.textContent = `${minutes}:${seconds}`;
}

startBtn.addEventListener("click", () => {

    if (isRunning) return;

    if (totalSeconds === 0) {

        const mins = parseInt(minutesInput.value) || 0;
        const secs = parseInt(secondsInput.value) || 0;

        totalSeconds = (mins * 60) + secs;
    }

    if (totalSeconds <= 0) return;

    isRunning = true;

    timerInterval = setInterval(() => {

        totalSeconds--;

        updateDisplay();

        if (totalSeconds <= 0) {

            clearInterval(timerInterval);

            isRunning = false;

            totalSeconds = 0;

            updateDisplay();

            alert("Prayer time completed ✝");
        }

    }, 1000);

});

pauseBtn.addEventListener("click", () => {

    clearInterval(timerInterval);

    isRunning = false;
});

resetBtn.addEventListener("click", () => {

    clearInterval(timerInterval);

    isRunning = false;

    totalSeconds = 0;

    minutesInput.value = "";
    secondsInput.value = "";

    updateDisplay();
});

updateDisplay();