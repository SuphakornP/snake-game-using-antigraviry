// Game configuration
const GRID_SIZE = 20;
const CELL_SIZE = 20;
const POINTS_PER_STAGE = 10;
const TOTAL_STAGES = 5;

// Stage configurations - each stage gets progressively harder
const STAGE_CONFIG = [
    { stage: 1, speed: 150, name: "Beginner" },
    { stage: 2, speed: 120, name: "Easy" },
    { stage: 3, speed: 90, name: "Medium" },
    { stage: 4, speed: 70, name: "Hard" },
    { stage: 5, speed: 50, name: "Expert" }
];

// Game state
let canvas, ctx;
let snake = [];
let food = {};
let direction = 'right';
let nextDirection = 'right';
let score = 0;
let highScore = 0;
let currentStage = 1;
let stageScore = 0;
let gameLoop = null;
let gameSpeed = STAGE_CONFIG[0].speed;
let isGameRunning = false;
let showStageComplete = false;

// DOM elements
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const startScreen = document.getElementById('startScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const stageElement = document.getElementById('stage');
const stageNameElement = document.getElementById('stageName');
const finalScoreElement = document.getElementById('finalScore');
const finalHighScoreElement = document.getElementById('finalHighScore');

// Initialize game
function init() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = GRID_SIZE * CELL_SIZE;
    canvas.height = GRID_SIZE * CELL_SIZE;

    // Load high score from localStorage
    highScore = parseInt(localStorage.getItem('snakeHighScore')) || 0;
    highScoreElement.textContent = highScore;

    // Event listeners
    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', restartGame);
    document.addEventListener('keydown', handleKeyPress);
}

// Start game
function startGame() {
    resetGame();
    startScreen.classList.add('hidden');
    isGameRunning = true;
    gameLoop = setInterval(update, gameSpeed);
}

// Restart game
function restartGame() {
    gameOverScreen.classList.add('hidden');
    startGame();
}

// Reset game state
function resetGame() {
    // Initialize snake in the middle
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];

    direction = 'right';
    nextDirection = 'right';
    score = 0;
    stageScore = 0;
    currentStage = 1;
    gameSpeed = STAGE_CONFIG[0].speed;
    showStageComplete = false;
    scoreElement.textContent = score;
    stageElement.textContent = currentStage;
    stageNameElement.textContent = STAGE_CONFIG[0].name;

    generateFood();
}

// Generate food at random position
function generateFood() {
    let foodPosition;
    let isOnSnake;

    do {
        isOnSnake = false;
        foodPosition = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
        };

        // Check if food is on snake
        for (let segment of snake) {
            if (segment.x === foodPosition.x && segment.y === foodPosition.y) {
                isOnSnake = true;
                break;
            }
        }
    } while (isOnSnake);

    food = foodPosition;
}

// Handle keyboard input
function handleKeyPress(e) {
    if (!isGameRunning) return;

    const key = e.key;

    // Prevent default arrow key behavior (scrolling)
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        e.preventDefault();
    }

    // Change direction based on arrow keys
    if (key === 'ArrowUp' && direction !== 'down') {
        nextDirection = 'up';
    } else if (key === 'ArrowDown' && direction !== 'up') {
        nextDirection = 'down';
    } else if (key === 'ArrowLeft' && direction !== 'right') {
        nextDirection = 'left';
    } else if (key === 'ArrowRight' && direction !== 'left') {
        nextDirection = 'right';
    }
}

// Update game state
function update() {
    if (showStageComplete) return;

    direction = nextDirection;

    // Calculate new head position
    const head = { ...snake[0] };

    switch (direction) {
        case 'up':
            head.y--;
            break;
        case 'down':
            head.y++;
            break;
        case 'left':
            head.x--;
            break;
        case 'right':
            head.x++;
            break;
    }

    // Wall wrapping - snake goes through walls to the other side
    if (head.x < 0) {
        head.x = GRID_SIZE - 1;
    } else if (head.x >= GRID_SIZE) {
        head.x = 0;
    }

    if (head.y < 0) {
        head.y = GRID_SIZE - 1;
    } else if (head.y >= GRID_SIZE) {
        head.y = 0;
    }

    // Check self collision
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameOver();
            return;
        }
    }

    // Add new head
    snake.unshift(head);

    // Check food collision
    if (head.x === food.x && head.y === food.y) {
        score++;
        stageScore++;
        scoreElement.textContent = score;

        // Update high score
        if (score > highScore) {
            highScore = score;
            highScoreElement.textContent = highScore;
            localStorage.setItem('snakeHighScore', highScore);
        }

        // Check stage completion
        if (stageScore >= POINTS_PER_STAGE && currentStage < TOTAL_STAGES) {
            completeStage();
            return;
        }

        generateFood();
    } else {
        // Remove tail if no food eaten
        snake.pop();
    }

    draw();
}

// Draw game
function draw() {
    // Clear canvas
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid (subtle)
    ctx.strokeStyle = 'rgba(99, 102, 241, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(canvas.width, i * CELL_SIZE);
        ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
        const x = segment.x * CELL_SIZE;
        const y = segment.y * CELL_SIZE;

        // Gradient for snake body
        const gradient = ctx.createLinearGradient(x, y, x + CELL_SIZE, y + CELL_SIZE);

        if (index === 0) {
            // Head - brighter
            gradient.addColorStop(0, '#818cf8');
            gradient.addColorStop(1, '#6366f1');
        } else {
            // Body - gradient fade
            const opacity = 1 - (index / snake.length) * 0.3;
            gradient.addColorStop(0, `rgba(129, 140, 248, ${opacity})`);
            gradient.addColorStop(1, `rgba(99, 102, 241, ${opacity})`);
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2);

        // Add glow effect to head
        if (index === 0) {
            ctx.shadowBlur = 15;
            ctx.shadowColor = 'rgba(99, 102, 241, 0.8)';
            ctx.fillRect(x + 1, y + 1, CELL_SIZE - 2, CELL_SIZE - 2);
            ctx.shadowBlur = 0;
        }
    });

    // Draw food with glow
    const foodX = food.x * CELL_SIZE;
    const foodY = food.y * CELL_SIZE;

    // Food gradient
    const foodGradient = ctx.createRadialGradient(
        foodX + CELL_SIZE / 2,
        foodY + CELL_SIZE / 2,
        0,
        foodX + CELL_SIZE / 2,
        foodY + CELL_SIZE / 2,
        CELL_SIZE / 2
    );
    foodGradient.addColorStop(0, '#34d399');
    foodGradient.addColorStop(1, '#10b981');

    ctx.fillStyle = foodGradient;
    ctx.shadowBlur = 20;
    ctx.shadowColor = 'rgba(16, 185, 129, 0.8)';

    // Draw food as circle
    ctx.beginPath();
    ctx.arc(
        foodX + CELL_SIZE / 2,
        foodY + CELL_SIZE / 2,
        CELL_SIZE / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;
}

// Complete current stage and advance to next
function completeStage() {
    showStageComplete = true;
    clearInterval(gameLoop);

    // Show stage complete message
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Stage complete text
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 24px Poppins, sans-serif';
    ctx.shadowBlur = 20;
    ctx.shadowColor = 'rgba(16, 185, 129, 0.8)';
    ctx.fillText(`Stage ${currentStage} Complete!`, canvas.width / 2, canvas.height / 2 - 30);

    ctx.fillStyle = '#818cf8';
    ctx.font = '18px Poppins, sans-serif';
    ctx.shadowBlur = 10;
    ctx.shadowColor = 'rgba(129, 140, 248, 0.6)';
    ctx.fillText(`Starting Stage ${currentStage + 1}...`, canvas.width / 2, canvas.height / 2 + 20);
    ctx.shadowBlur = 0;

    // Advance to next stage after delay
    setTimeout(() => {
        currentStage++;
        stageScore = 0;
        gameSpeed = STAGE_CONFIG[currentStage - 1].speed;

        // Update UI
        stageElement.textContent = currentStage;
        stageNameElement.textContent = STAGE_CONFIG[currentStage - 1].name;

        showStageComplete = false;
        gameLoop = setInterval(update, gameSpeed);
    }, 2000);
}

// Game over
function gameOver() {
    isGameRunning = false;
    clearInterval(gameLoop);

    finalScoreElement.textContent = score;
    finalHighScoreElement.textContent = highScore;

    gameOverScreen.classList.remove('hidden');
}

// Initialize game when page loads
window.addEventListener('load', init);
