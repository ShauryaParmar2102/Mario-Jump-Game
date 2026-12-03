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

// High-score display elements
const highScoreDisplay = document.querySelector('.high-score');
const finalHighScore = document.getElementById('final-high-score');
const menuHighScore = document.getElementById('menu-high-score');

// Load the saved high score or start at zero
let highScore = Number(localStorage.getItem('marioHighScore')) || 0;

// Display the saved high score
highScoreDisplay.textContent = `🏆 High Score: ${highScore}`;
menuHighScore.textContent = `🏆 High Score: ${highScore}`;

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

// Pause menu elements
const pauseBtn = document.getElementById('pause-btn');
const pauseMenu = document.getElementById('pause-menu');
const resumeBtn = document.getElementById('resume-btn');
const pauseRestartBtn = document.getElementById('pause-restart-btn');
const pauseMenuBtn = document.getElementById('pause-menu-btn');

// Track whether the game is paused
let isPaused = false;

// Settings menu elements
const settingsMenu = document.getElementById('settings-menu');
const settingsBtn = document.getElementById('settings-btn');
const pauseSettingsBtn = document.getElementById('pause-settings-btn');
const settingsBackBtn = document.getElementById('settings-back-btn');
const resetSettingsBtn = document.getElementById('reset-settings-btn');

// Reset high score button
const resetScoreBtn = document.getElementById('reset-score-btn');

const soundToggle = document.getElementById('sound-toggle');
const volumeSlider = document.getElementById('volume-slider');
const volumeValue = document.getElementById('volume-value');
const jumpKeySelect = document.getElementById('jump-key');

// Track which menu opened the settings
let previousMenu = null;
let settingsOpen = false;

// Default game settings
const defaultSettings = {
    soundEnabled: true,
    volume: 100,
    jumpKey: 'KeyW'
};

// Load saved settings
let settings = {
    ...defaultSettings,
    ...JSON.parse(localStorage.getItem('marioSettings') || '{}')
};

let score = 0;
let pipePassed = false;

// Update and save the high score
const updateHighScore = () => {
    if (score > highScore) {
        highScore = score;

        // Save the new high score
        localStorage.setItem('marioHighScore', highScore);

        // Update the high-score displays
        highScoreDisplay.textContent = `🏆 High Score: ${highScore}`;
        menuHighScore.textContent = `🏆 High Score: ${highScore}`;
    }
};

const jump = (event) => {

    // Only jump when the selected jump key is pressed
        if (
            !gameStarted ||
            isPaused ||
            settingsOpen ||
            event.code !== settings.jumpKey
        ) return;

    // Prevent the Spacebar from scrolling the page
    event.preventDefault();

    // Prevent repeated jumps while Mario is airborne
    if (mario.classList.contains('jump') || event.repeat) return;

    mario.classList.add('jump');

    // Play jumping sound
    jumpSound.currentTime = 0;
    jumpSound.play();

    mario.addEventListener('animationend', () => {
    mario.classList.remove('jump');
    }, { once: true });
}

const loop = setInterval(() => {

// Do not run game logic until the game starts
if (!gameStarted || isPaused) return;
    
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    // Increase score when Mario clears the pipe
    if (pipePosition <= 0 && !pipePassed) {
        score += 2; //points when jumping over pipe

        // Check for a new high score
        updateHighScore();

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

        // Check for a new high score
        updateHighScore();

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

        // Mark the game as no longer active
        gameStarted = false;

        // Hide the pause button after game over
        pauseBtn.hidden = true;

        // Disable jumping after game over
        document.removeEventListener('keydown', jump);

        // Display the player's final score
        finalScore.textContent = `Final Score: ${score}`;

        // Display the saved high score
        finalHighScore.textContent = `🏆 High Score: ${highScore}`;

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

    pauseBtn.hidden = false;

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

// Pause the game
const pauseGame = () => {
    if (!gameStarted || isPaused) return;

    isPaused = true;
    gameBoard.classList.add('paused');
    pauseMenu.style.display = 'flex';
};

// Resume the game
const resumeGame = () => {
    isPaused = false;
    gameBoard.classList.remove('paused');
    pauseMenu.style.display = 'none';
    resumeBtn.blur();
};

// Pause and resume buttons
pauseBtn.addEventListener('click', pauseGame);
resumeBtn.addEventListener('click', resumeGame);

// Restart from the pause menu
pauseRestartBtn.addEventListener('click', () => {
    sessionStorage.setItem('restartGame', 'true');
    window.location.reload();
});

// Return to the main menu
pauseMenuBtn.addEventListener('click', () => {
    sessionStorage.removeItem('restartGame');
    window.location.reload();
});

// Press Escape or P to pause or resume the game
document.addEventListener('keydown', (event) => {
    if (
        (event.key === 'Escape' || event.key.toLowerCase() === 'p') &&
        gameStarted &&
        !settingsOpen &&
        !event.repeat
    ) {
        if (isPaused) {
            // Resume the game
            resumeGame();
        } else {
            // Pause the game
            pauseGame();
        }
    }
});

// Save settings to localStorage
const saveSettings = () => {
    localStorage.setItem('marioSettings', JSON.stringify(settings));
};

// Apply the current settings
const applySettings = () => {

    // Update sound effect settings
    const sounds = [jumpSound, scoreSound, gameOverSound];

    sounds.forEach(sound => {
        sound.volume = settings.volume / 100;
        sound.muted = !settings.soundEnabled;
    });

    // Update settings controls
    soundToggle.checked = settings.soundEnabled;
    volumeSlider.value = settings.volume;
    volumeValue.textContent = `${settings.volume}%`;
    jumpKeySelect.value = settings.jumpKey;

    // Disable volume control when sounds are muted
    volumeSlider.disabled = !settings.soundEnabled;
};

// Open settings from the main menu
settingsBtn.addEventListener('click', () => {
    previousMenu = startScreen;
    startScreen.style.display = 'none';

    settingsOpen = true;
    settingsMenu.style.display = 'flex';
});

// Open settings from the pause menu
pauseSettingsBtn.addEventListener('click', () => {
    previousMenu = pauseMenu;
    pauseMenu.style.display = 'none';

    settingsOpen = true;
    settingsMenu.style.display = 'flex';
});

// Return to the previous menu
settingsBackBtn.addEventListener('click', () => {
    settingsMenu.style.display = 'none';
    settingsOpen = false;

    if (previousMenu) {
        previousMenu.style.display = 'flex';
    }
});

// Enable or disable sound effects
soundToggle.addEventListener('change', () => {
    settings.soundEnabled = soundToggle.checked;

    applySettings();
    saveSettings();
});

// Change the sound volume
volumeSlider.addEventListener('input', () => {
    settings.volume = Number(volumeSlider.value);

    applySettings();
    saveSettings();
});

// Change the jump key
jumpKeySelect.addEventListener('change', () => {
    settings.jumpKey = jumpKeySelect.value;

    applySettings();
    saveSettings();
});

// Restore the default settings
resetSettingsBtn.addEventListener('click', () => {
    settings = { ...defaultSettings };

    applySettings();
    saveSettings();
});

// Apply saved settings when the game loads
applySettings();

// Reset the saved high score
resetScoreBtn.addEventListener('click', () => {

    // Ask the player to confirm the reset
    const confirmed = confirm(
        'Are you sure you want to reset your high score?'
    );

    if (!confirmed) return;

    // Reset the high score
    highScore = 0;

    // Remove the saved high score from localStorage
    localStorage.removeItem('marioHighScore');

    // Update all high-score displays
    highScoreDisplay.textContent = '🏆 High Score: 0';
    menuHighScore.textContent = '🏆 High Score: 0';
    finalHighScore.textContent = '🏆 High Score: 0';
});