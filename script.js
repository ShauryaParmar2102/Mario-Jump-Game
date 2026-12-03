// Load sound effects
const jumpSound = new Audio('./sounds/jump.mp3');
const scoreSound = new Audio('./sounds/score.mp3');
const gameOverSound = new Audio('./sounds/game-over.mp3');

const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

// Coin element
const coin = document.querySelector('.coin');

// Tracks whether the coin has been collected
let coinCollected = false;

const scoreDisplay = document.querySelector('.score');

// Game over screen elements
const gameOverScreen = document.getElementById('game-over');
const finalScore = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');
const menuBtn = document.getElementById('menu-btn');

// Start screen elements
const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const gameBoard = document.querySelector('.game-board');

// Track whether the game has started
let gameStarted = false;

let score = 0;
let pipePassed = false;

const jump = () => {

    // Prevent jumping before the game starts
    if (!gameStarted) return;

    mario.classList.add('jump');

    // Play jumping sound
    jumpSound.currentTime = 0;
    jumpSound.play();

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
}

const loop = setInterval(() => {

// Do not run game logic until the game starts
if (!gameStarted) return;
    
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    // Increase score when Mario clears the pipe
    if (pipePosition <= 0 && !pipePassed) {
        score += 2; //points when jumping over pipe

        // Play scoring sound
        scoreSound.currentTime = 0;
        scoreSound.play();

        scoreDisplay.textContent = `Score: ${score}`;
        pipePassed = true;
    }

    // Reset when the next pipe approaches
    if (pipePosition > 150) {
        pipePassed = false;
    }

    // Get Mario and coin positions
    const marioRect = mario.getBoundingClientRect();
    const coinRect = coin.getBoundingClientRect();

    // Check whether Mario collects the coin
    if (
        !coinCollected &&
        marioRect.left < coinRect.right &&
        marioRect.right > coinRect.left &&
        marioRect.top < coinRect.bottom &&
        marioRect.bottom > coinRect.top
    ) {
        // Award five bonus points
        score += 5;
        scoreDisplay.textContent = `Score: ${score}`;

        // Play collection sound
        scoreSound.currentTime = 0;
        scoreSound.play();

        // Hide the collected coin
        coinCollected = true;
        coin.style.visibility = 'hidden';
    }

    // Check whether Mario has collided with the pipe
    if (pipePosition < 100 && pipePosition > 0 && marioPosition < pipe.offsetHeight - 20) {

        // Stop the pipe animation
        pipe.style.animation = 'none';

        // Stop the coin animation
        coin.style.animationPlayState = 'paused';

        // Freeze the pipe at its current position
        pipe.style.left = `${pipePosition}px`;

        // Stop Mario's jumping animation
        mario.style.animation = 'none';

         // Freeze Mario at his current vertical position
        mario.style.bottom = `${marioPosition}px`;

        // Change Mario's sprite to the game-over image
        mario.src = './images/game-over.png';

        // Play game-over sound
        gameOverSound.play();

        // Resize the game-over sprite
        mario.style.width = '75px'

        // Adjust Mario's horizontal position
        mario.style.marginLeft = '25px'

        // Stop the game loop and collision detection
        clearInterval(loop);

        // Disable jumping after game over
        document.removeEventListener('keydown', jump);

        // Display the player's final score
        finalScore.textContent = `Final Score: ${score}`;

        // Show the game over screen
        gameOverScreen.style.display = 'flex';

    }

// Run the game loop every 10 milliseconds
}, 10)

// Listen for keyboard input to trigger Mario's jump
document.addEventListener('keydown', jump);

// Restart without showing the main menu
restartBtn.addEventListener('click', () => {
    sessionStorage.setItem('restartGame', 'true');
    window.location.reload();
});

// Respawn the coin after each animation cycle
coin.addEventListener('animationiteration', () => {

    coinCollected = false;
    coin.style.visibility = 'visible';

    // Generate a random coin height
    const randomHeight = 140 + Math.random() * 80;

    coin.style.bottom = `${randomHeight}px`;
});

// Start the game when the button is clicked
startBtn.addEventListener('click', () => {

    // Hide the start screen
    startScreen.style.display = 'none';

    // Enable gameplay
    gameStarted = true;

    // Resume game animations
    gameBoard.classList.add('started');

    // Remove focus from the start button
    startBtn.blur();

});

// Return to the main menu
menuBtn.addEventListener('click', () => {
    sessionStorage.removeItem('restartGame');
    window.location.reload();
});

// Skip the main menu when restarting
if (sessionStorage.getItem('restartGame') === 'true') {
    sessionStorage.removeItem('restartGame');
    startBtn.click();
}