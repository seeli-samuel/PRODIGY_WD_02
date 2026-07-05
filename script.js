let startTime = 0, elapsedTime = 0, timerInterval = null, isRunning = false;
let laps = [];

const display = document.getElementById('display');
const statusEl = document.getElementById('status');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsContainer = document.getElementById('lapsContainer');
const totalTimeEl = document.getElementById('totalTime');
const totalLapsEl = document.getElementById('totalLaps');
const fastestLapEl = document.getElementById('fastestLap');
const avgLapEl = document.getElementById('avgLap');
const clearLapsBtn = document.getElementById('clearLapsBtn');

function formatTime(ms) {
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    const hun = Math.floor((ms % 1000) / 10);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}.${hun.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    const current = Date.now() - startTime + elapsedTime;
    display.textContent = formatTime(current);
    totalTimeEl.textContent = formatTime(current);
}

function updateStats() {
    totalLapsEl.textContent = laps.length;
    if (laps.length === 0) return;

    const lapTimes = laps.map(l => l.lapTime);
    const best = Math.min(...lapTimes);
    const avg = lapTimes.reduce((a, b) => a + b, 0) / lapTimes.length;

    fastestLapEl.textContent = formatTime(best);
    avgLapEl.textContent = formatTime(avg);
}

function renderLaps() {
    lapsContainer.innerHTML = '';
    laps.forEach((lap, i) => {
        const div = document.createElement('div');
        div.className = 'lap-item';
        div.innerHTML = `
            <span>Lap ${String(lap.number).padStart(2, '0')}</span>
            <span>${formatTime(lap.lapTime)}</span>
        `;
        lapsContainer.appendChild(div);
    });
    updateStats();
}

function startTimer() {
    if (isRunning) return;
    startTime = Date.now();
    timerInterval = setInterval(updateDisplay, 10);
    isRunning = true;
    statusEl.style.background = 'rgba(34, 197, 94, 0.9)';
    statusEl.textContent = '● RUNNING';
}

function pauseTimer() {
    clearInterval(timerInterval);
    elapsedTime = Date.now() - startTime + elapsedTime;
    isRunning = false;
    statusEl.style.background = 'rgba(234, 179, 8, 0.9)';
    statusEl.textContent = 'PAUSED';
}

function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = startTime = 0;
    isRunning = false;
    display.textContent = "00:00.00";
    totalTimeEl.textContent = "00:00.00";
    statusEl.style.background = 'rgba(234, 179, 8, 0.9)';
    statusEl.textContent = 'READY';
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', () => {
    if (!isRunning) return;
    const current = Date.now() - startTime + elapsedTime;
    const last = laps.length ? laps[laps.length-1].total : 0;
    
    laps.push({
        number: laps.length + 1,
        total: current,
        lapTime: current - last
    });
    renderLaps();
});

clearLapsBtn.addEventListener('click', () => {
    if (confirm("Clear all laps?")) {
        laps = [];
        renderLaps();
    }
});

// Keyboard Shortcuts
document.addEventListener('keydown', e => {
    if (e.key === " ") { e.preventDefault(); isRunning ? pauseTimer() : startTimer(); }
    if (e.key.toLowerCase() === "l") lapBtn.click();
    if (e.key.toLowerCase() === "r") resetTimer();
});

// Initialize
resetTimer();