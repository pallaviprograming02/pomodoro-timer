// Timer variables
let workDuration = 25 * 60; // 25 minutes in seconds
let breakDuration = 5 * 60; // 5 minutes in seconds
let timeLeft = workDuration;
let isRunning = false;
let isWorkSession = true;
let sessionsCompleted = 0;
let timerInterval = null;

// DOM elements
const timeDisplay = document.getElementById('timeDisplay');
const sessionType = document.getElementById('sessionType');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const sessionsCount = document.getElementById('sessionsCount');
const timerDisplay = document.querySelector('.timer-display');

// Format time to MM:SS
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Update display
function updateDisplay() {
    timeDisplay.textContent = formatTime(timeLeft);
    
    if (isWorkSession) {
        sessionType.textContent = 'Work Session';
        timerDisplay.classList.remove('break-session');
    } else {
        sessionType.textContent = 'Break Time';
        timerDisplay.classList.add('break-session');
    }
}

// Start timer
function startTimer() {
    if (isRunning) return;
    
    isRunning = true;
    startBtn.textContent = 'Running...';
    startBtn.disabled = true;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();
        
        // Timer finished
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            isRunning = false;
            startBtn.textContent = 'Start';
            startBtn.disabled = false;
            
            // Switch session type
            if (isWorkSession) {
                sessionsCompleted++;
                sessionsCount.textContent = sessionsCompleted;
                isWorkSession = false;
                timeLeft = breakDuration;
                alert('Work session complete! Time for a break.');
            } else {
                isWorkSession = true;
                timeLeft = workDuration;
                alert('Break time over! Ready for another session?');
            }
            
            updateDisplay();
        }
    }, 1000);
}

// Pause timer
function pauseTimer() {
    if (!isRunning) return;
    
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.textContent = 'Resume';
    startBtn.disabled = false;
}

// Reset timer
function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    isWorkSession = true;
    timeLeft = workDuration;
    startBtn.textContent = 'Start';
    startBtn.disabled = false;
    updateDisplay();
}

// Event listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initial display
updateDisplay();
