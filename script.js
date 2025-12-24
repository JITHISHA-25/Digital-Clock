// ===============================
// DIGITAL CLOCK + DATE
// ===============================

const timeEl = document.getElementById("time");
const dateEl = document.getElementById("date");

function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Add leading zero
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    timeEl.textContent = `${hours}:${minutes}:${seconds}`;

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };
    dateEl.textContent = now.toLocaleDateString(undefined, options);
}

setInterval(updateClock, 1000);
updateClock();

// ===============================
// ALARM
// ===============================

const alarmTimeEl = document.getElementById("alarm-time");
const setAlarmBtn = document.getElementById("set-alarm-btn");
const clearAlarmBtn = document.getElementById("clear-alarm-btn");

let alarmTime = null;
let alarmTimeout = null;

setAlarmBtn.addEventListener("click", () => {
    const userTime = prompt("Enter alarm time (HH:MM AM/PM)");

    if (!userTime) return;

    alarmTime = userTime.toUpperCase();
    alarmTimeEl.textContent = alarmTime;

    setAlarmBtn.style.display = "none";
    clearAlarmBtn.style.display = "inline-block";

    checkAlarm();
});

clearAlarmBtn.addEventListener("click", () => {
    alarmTime = null;
    alarmTimeEl.textContent = "--:-- --";

    clearTimeout(alarmTimeout);

    setAlarmBtn.style.display = "inline-block";
    clearAlarmBtn.style.display = "none";
});

function checkAlarm() {
    alarmTimeout = setInterval(() => {
        const now = new Date();

        let hours = now.getHours();
        let minutes = now.getMinutes();

        let ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12 || 12;

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;

        const currentTime = `${hours}:${minutes} ${ampm}`;

        if (currentTime === alarmTime) {
            alert("⏰ Alarm Ringing!");
            clearAlarmBtn.click();
        }
    }, 1000);
}

// ===============================
// TIMER
// ===============================

const timerTimeEl = document.getElementById("timer-time");
const timerInput = document.getElementById("timer-input");
const startTimerBtn = document.getElementById("start-timer-btn");
const stopTimerBtn = document.getElementById("stop-timer-btn");

let timerInterval = null;
let remainingSeconds = 0;

startTimerBtn.addEventListener("click", () => {
    const inputSeconds = parseInt(timerInput.value);

    if (isNaN(inputSeconds) || inputSeconds <= 0) {
        alert("Please enter valid seconds");
        return;
    }

    remainingSeconds = inputSeconds;
    updateTimerDisplay();

    startTimerBtn.style.display = "none";
    stopTimerBtn.style.display = "inline-block";

    timerInterval = setInterval(() => {
        remainingSeconds--;
        updateTimerDisplay();

        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            alert("⏳ Timer Finished!");
            resetTimer();
        }
    }, 1000);
});

stopTimerBtn.addEventListener("click", () => {
    resetTimer();
});

function updateTimerDisplay() {
    let hrs = Math.floor(remainingSeconds / 3600);
    let mins = Math.floor((remainingSeconds % 3600) / 60);
    let secs = remainingSeconds % 60;

    hrs = hrs < 10 ? "0" + hrs : hrs;
    mins = mins < 10 ? "0" + mins : mins;
    secs = secs < 10 ? "0" + secs : secs;

    timerTimeEl.textContent = `${hrs}:${mins}:${secs}`;
}

function resetTimer() {
    clearInterval(timerInterval);
    timerTimeEl.textContent = "00:00:00";
    timerInput.value = "";

    startTimerBtn.style.display = "inline-block";
    stopTimerBtn.style.display = "none";
}
