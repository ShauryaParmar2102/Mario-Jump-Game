# 🍄 Mario Jump

A retro-style endless runner game built using HTML, CSS and JavaScript. The player controls Mario by jumping over approaching pipes, earning points for successfully avoiding obstacles.

This project was developed by following a tutorial and extending it with additional features and gameplay improvements.

## 🎮 Features

- 🏃 Animated Mario running sprite
- ⬆️ Keyboard-controlled jumping
- 🟢 Moving pipe obstacles
- 💥 Collision detection
- 💀 Game-over sprite
- ☁️ Animated clouds
- 🏆 Score tracking system
- 🔊 Retro sound effects
- 🎨 Classic Mario-inspired visuals
- 🖥️ Centred game board

## 🕹️ How to Play

### 🎮 Gameplay
- ⌨️ Press **W** to jump (default jump key).
- 🟢 Jump over approaching pipes to earn 2 points.
- 🪙 Collect gold coins to earn 5 bonus points.
- 💥 Avoid colliding with pipes, as this will end the game.
- ⏱️ Time your jumps carefully to avoid obstacles and collect coins.
- 🏆 Try to beat your personal high score.

### ⌨️ Keyboard Controls

| Key | Action |
| --- | --- |
| W | Jump (Default) |
| P | Pause / Resume |
| ESC | Pause / Resume |

The jump key can be customised in the Settings menu.

### ⏸️ Pause Menu
- ▶️ Click **Resume Game** to continue playing.
- ⚙️ Click **Settings** to customise your preferences.
- 🔄 Click **Restart Game** to begin a new game.
- 🏠 Click **Main Menu** to return to the main menu.

### ⚙️ Settings
- 🔊 Enable or disable sound effects.
- 🎚️ Adjust the sound volume from 0% to 100%.
- ⌨️ Choose between W, Spacebar and Up Arrow as your jump key.
- 💾 Settings are automatically saved using localStorage.
- 🔄 Click **Reset to Defaults** to restore the original settings.
- ⬅️ Click **Back** to return to the previous menu.

### 🏆 Scoring System
- 🟢 Successfully jumping over a pipe: **+2 points**.
- 🪙 Collecting a gold coin: **+5 points**.
- 🥇 Beat your previous high score to establish a new personal record.
- 💾 Your highest score is automatically saved in your browser.
- 📈 Your high score remains saved after restarting or refreshing the game.

### 💀 Game Over
- Your game ends when Mario collides with a pipe.
- Your final score and personal high score are displayed.
- 🔄 Click **Restart Game** to try again.
- 🏠 Click **Main Menu** to return to the instructions screen.

## 🛠️ Technologies Used

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Visual Studio Code](https://img.shields.io/badge/Visual%20Studio%20Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google%20Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)

## 📚 Skills Learned and Practised

Throughout this project, I learned and practised:

- DOM manipulation using JavaScript.
- CSS keyframes and animations.
- Keyboard event handling.
- Collision detection between game objects.
- Game loops using `setInterval()`.
- Timing functions using `setTimeout()`.
- Managing CSS classes dynamically.
- Implementing scoring and coin collection systems.
- Integrating animated GIF sprites.
- Playing audio using the JavaScript Audio API.
- Game state management (start, pause, resume and game over).
- Developing interactive menus and settings screens.
- Saving high scores and player preferences using `localStorage`.
- Using `sessionStorage` to manage game restarts.
- Working with JavaScript objects and spread operators.
- JSON serialisation and parsing.
- Implementing customisable keyboard controls.
- Managing audio volume and mute settings.
- Handling HTML form inputs, sliders and dropdown menus.
- Using CSS animation events.
- Integrating external fonts using Google Fonts.
- Applying the Press Start 2P retro pixel font.
- Customising typography using CSS font properties.
- Designing retro arcade-style user interfaces.
- Implementing button hover and press animations.
- Styling pixelated game sprites using CSS.
- Debugging and troubleshooting.
- Testing gameplay mechanics and user interactions.
- Version control using Git and GitHub.
- Extending an existing project with custom features.
- Removing stored data using localStorage.removeItem().
- Implementing confirmation dialogs for destructive actions.
- Synchronising data across multiple user interface elements.

## 📂 Project Structure

```text
Mario-Jump/
├── index.html
├── styles.css
├── script.js
├── images/
├── sounds/
│   ├── jump.mp3
│   ├── score.mp3
│   └── game-over.mp3
└── README.md

```

## 📷 Screenshots

### Main Menu:
<img width="1917" height="871" alt="image" src="https://github.com/user-attachments/assets/c8c5030b-e843-48dc-a89d-8a1d5d58f0fe" />

### Gameplay:
<img width="1917" height="867" alt="image" src="https://github.com/user-attachments/assets/15cd7ede-a898-42d5-a4ee-147edec903e4" />

### Game Over:
<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/06d4a9d2-52b3-4314-b7e8-9715b18d8b42" />

### Settings: 
<img width="1917" height="867" alt="image" src="https://github.com/user-attachments/assets/8917f314-aec6-4f44-aaf8-4d449915d395" />



## ⚙️ Running the Game

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using Live Server or a web browser.
4. Start playing!

## 🚀 Future Improvements

- [ ] Additional enemies such as Goombas
- [ ] Mushroom power-ups
- [ ] Mobile touch controls
- [ ] Additional backgrounds and sprite animations
- [ ] Pause and resume functionality
- [ ] Sound and mute controls

## 👨‍💻 Author

Made by **Shaurya Parmar**



