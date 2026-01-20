let min = 1;
let max = 100;
let answer = Math.floor(Math.random() * (max - min + 1) + min);
let attempts = 0;
let gameOver = false;

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const feedback = document.getElementById('feedback');
const attemptsDisplay = document.getElementById('attempts');
const resultBox = document.getElementById('resultBox');
const resultMessage = document.getElementById('resultMessage');
const resetBtn = document.getElementById('resetBtn');

// Event listeners
guessBtn.addEventListener('click', handleGuess);
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleGuess();
});
resetBtn.addEventListener('click', resetGame);

function handleGuess() {
    if (gameOver) return;
    
    const guess = parseInt(guessInput.value);
    feedback.textContent = '';
    
    // Validation
    if (isNaN(guess)) {
        feedback.textContent = '⚠️ Please enter a valid number';
        feedback.className = 'feedback feedback-invalid';
        return;
    }
    
    if (guess < min || guess > max) {
        feedback.textContent = `⚠️ Enter a valid number between ${min} and ${max}`;
        feedback.className = 'feedback feedback-invalid';
        return;
    }
    
    attempts++;
    
    // Game logic
    if (guess < answer) {
        feedback.textContent = '📉 Too Low! Try a higher number';
        feedback.className = 'feedback feedback-low';
    } else if (guess > answer) {
        feedback.textContent = '📈 Too High! Try a lower number';
        feedback.className = 'feedback feedback-high';
    } else {
        feedback.textContent = '🎉 Correct!';
        feedback.className = 'feedback feedback-correct';
        gameOver = true;
        endGame();
    }
    
    attemptsDisplay.textContent = `Attempts: ${attempts}`;
    guessInput.value = '';
    guessInput.focus();
}

function endGame() {
    guessBtn.disabled = true;
    guessInput.disabled = true;
    resultBox.classList.remove('hidden');
    resultMessage.textContent = `🏆 You guessed it in ${attempts} attempt${attempts !== 1 ? 's' : ''}! The number was ${answer}.`;
}

function resetGame() {
    min = 1;
    max = 100;
    answer = Math.floor(Math.random() * (max - min + 1) + min);
    attempts = 0;
    gameOver = false;
    
    guessBtn.disabled = false;
    guessInput.disabled = false;
    guessInput.value = '';
    guessInput.focus();
    
    feedback.textContent = '';
    attemptsDisplay.textContent = '';
    resultBox.classList.add('hidden');
    resultMessage.textContent = '';
}