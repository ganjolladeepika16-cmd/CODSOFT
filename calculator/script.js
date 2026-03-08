let currentInput = '0';
let previousInput = '';
let operator = null;

const currentDisplay = document.getElementById('current-op');
const prevDisplay = document.getElementById('prev-op');
const historyList = document.getElementById('history-list');

// Tactile Click Sound Engine
const playSound = () => {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, audioCtx.currentTime); // Higher pitch for light theme
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
};

function updateDisplay() {
    currentDisplay.innerText = currentInput;
    prevDisplay.innerText = operator ? `${previousInput} ${operator}` : '';
}

function appendNumber(number) {
    playSound();
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function setOperator(op) {
    playSound();
    if (operator !== null) compute();
    previousInput = currentInput;
    operator = op;
    currentInput = '0';
    updateDisplay();
}

function clearAll() {
    playSound();
    currentInput = '0';
    previousInput = '';
    operator = null;
    updateDisplay();
}

function deleteDigit() {
    playSound();
    currentInput = currentInput.slice(0, -1) || '0';
    updateDisplay();
}

function compute() {
    playSound();
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': result = current === 0 ? "Error" : prev / current; break;
        default: return;
    }

    addToHistory(`${previousInput} ${operator} ${currentInput} = ${result}`);
    currentInput = result.toString();
    operator = null;
    previousInput = '';
    updateDisplay();
}

function addToHistory(entry) {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerText = entry;
    historyList.prepend(item);
}

function clearHistory() {
    playSound();
    historyList.innerHTML = '';
}