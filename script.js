let timer;
let seconds = 0;
let minutes = 0;
let hours = 0;
let isRunning = false;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

// Format time
function formatTime() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    return `${h}:${m}:${s}`;
}

// Update display
function updateDisplay() {
    display.textContent = formatTime();
}

// Start
document.getElementById("startBtn").addEventListener("click", function () {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(function () {
            seconds++;

            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }

            if (minutes === 60) {
                minutes = 0;
                hours++;
            }

            updateDisplay();
        }, 1000);
    }
});

// Pause
document.getElementById("pauseBtn").addEventListener("click", function () {
    clearInterval(timer);
    isRunning = false;
});

// Reset
document.getElementById("resetBtn").addEventListener("click", function () {
    clearInterval(timer);
    seconds = 0;
    minutes = 0;
    hours = 0;
    isRunning = false;
    updateDisplay();
    lapList.innerHTML = "";
});

// Lap
document.getElementById("lapBtn").addEventListener("click", function () {
    if (isRunning) {
        const li = document.createElement("li");
        li.textContent = formatTime();
        lapList.appendChild(li);
    }
});
