# 🐍 Snake Game

A beautiful, modern snake game with a mobile-inspired UI featuring wall wrapping mechanics and a 5-stage progression system.

![Snake Game](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### 🎮 Gameplay
- **Wall Wrapping**: Snake goes through walls and appears on the opposite side - no wall collision death!
- **5-Stage Progression**: Complete 5 increasingly difficult stages
- **Progressive Difficulty**: Each stage requires 10 points and increases game speed
- **Arrow Key Controls**: Smooth, responsive controls using arrow keys
- **Smart Food Generation**: Food never spawns on the snake

### 🎯 Stage System
| Stage | Difficulty | Speed | Points Required |
|-------|-----------|-------|-----------------|
| 1 | Beginner | 150ms | 10 |
| 2 | Easy | 120ms | 10 |
| 3 | Medium | 90ms | 10 |
| 4 | Hard | 70ms | 10 |
| 5 | Expert | 50ms | 10 |

### 🎨 Beautiful UI
- Dark gradient background with animated overlay
- Glassmorphism effects with backdrop blur
- Glowing snake head and food
- Smooth animations and transitions
- Stage completion animations
- Real-time score and stage display
- High score tracking (persisted in localStorage)
- Fully responsive design

## 🚀 How to Play

1. Open `index.html` in your web browser
2. Click **"Start Game"**
3. Use **arrow keys** (↑ ↓ ← →) to control the snake
4. Eat the green food to score points and grow
5. Go through walls to appear on the opposite side!
6. Score 10 points to complete each stage
7. Progress through all 5 stages
8. Avoid hitting yourself (only collision that ends the game)

## 📁 Project Structure

```
.
├── index.html      # Main HTML structure
├── style.css       # Styling with modern design
├── game.js         # Game logic and mechanics
└── README.md       # This file
```

## 🛠️ Technologies Used

- **HTML5 Canvas** - For game rendering
- **CSS3** - Modern styling with gradients, animations, and glassmorphism
- **Vanilla JavaScript** - Game logic and event handling
- **Google Fonts** - Poppins font family
- **localStorage** - High score persistence

## 🎯 Game Mechanics

### Wall Wrapping
When the snake moves off any edge of the game board, it wraps around and appears on the opposite side:
- Move left through the left wall → appear on the right
- Move right through the right wall → appear on the left
- Move up through the top wall → appear at the bottom
- Move down through the bottom wall → appear at the top

### Stage Progression
- Each stage requires exactly **10 points** to complete
- Upon completion, a stage complete animation displays for 2 seconds
- Game automatically advances to the next stage with increased speed
- Stage display updates to show current stage number and difficulty name

### Collision Detection
- **Self-collision**: Game ends when snake head hits its own body
- **Wall collision**: No longer ends the game - snake wraps around instead
- **Food collision**: Snake grows and score increases

## 🎨 Design Features

- **Color Palette**: Indigo/purple primary colors with green accents
- **Typography**: Poppins font for modern, clean look
- **Animations**: Pulse effects, slide-up transitions, hover states
- **Gradients**: Linear and radial gradients for depth
- **Glow Effects**: Shadow blur for snake head and food
- **Responsive**: Adapts to different screen sizes

## 📝 License

This project is open source and available for personal and educational use.

## 🎮 Enjoy!

Have fun playing and try to beat your high score across all 5 stages! 🐍✨
