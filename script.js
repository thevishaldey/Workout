const TOTAL_EXERCISES = 10;
const DURATION = 180;

let intervals = {};
let remaining = {};
let paused = {};
let completed = new Set();

let audio = new Audio(
    "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
);
audio.volume = 0.5;

/* Start */
function startTimer(id) {
    stopTimer(id);
    remaining[id] = DURATION;
    paused[id] = false;
    runTimer(id);
}

/* Core timer */
function runTimer(id) {
    const display = document.getElementById("timer" + id);

    intervals[id] = setInterval(() => {
        if (paused[id]) return;

        let min = Math.floor(remaining[id] / 60);
        let sec = remaining[id] % 60;

        display.textContent =
            `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;

        if (remaining[id] === 0) {
            clearInterval(intervals[id]);
            audio.play();
            completed.add(id);
            updateProgress();
            return;
        }

        remaining[id]--;
    }, 1000);
}

/* Pause / Resume */
function pauseResume(id) {
    paused[id] = !paused[id];
}

/* Stop */
function stopTimer(id) {
    clearInterval(intervals[id]);
}

/* Volume */
function setVolume(val) {
    audio.volume = val;
}

/* Progress */
function updateProgress() {
    const percent = Math.round(
        (completed.size / TOTAL_EXERCISES) * 100
    );
    document.getElementById("progress-bar").style.width = percent + "%";
    document.getElementById("progress-text").textContent =
        percent + "% Completed";
}

/* Spotify */
function openSpotify() {
    window.open(
        "https://open.spotify.com/playlist/0IJ0PF5axHOW3D5YZwMbS4?si=KSAQLdQLTQGQeXjSUKeSLA",
        "_blank"
    );
}

// Load saved mode
if (localStorage.getItem("darkMode") === "on") {
    document.body.classList.add("dark");
}

// Toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("darkMode", "on");
    } else {
        localStorage.setItem("darkMode", "off");
    }
}
