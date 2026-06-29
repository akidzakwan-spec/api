const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startMenu = document.getElementById("startMenu");
const startButton = document.getElementById("startButton");

const cloudImage = new Image();
cloudImage.src = 'cloud.png'; 

const birdImage = new Image();
birdImage.src = 'bird.png'; 

let gameRunning = false;
let cloudY = 200;
let velocity = 0;
let gravity = 0.08; 
let jump = -3.0;    
let score = 0;
let scoreInterval;

let obstacles = [];
let obstacleSpeed = 2.5;

startButton.addEventListener("click", () => {
    startMenu.style.display = "none";
    gameRunning = true;
    cloudY = 200;
    velocity = 0;
    score = 0;
    obstacles = []; 
    
    scoreInterval = setInterval(() => {
        if (gameRunning) score++;
    }, 300); 
    
    update();
});

// KAWALAN LAPTOP (Spacebar)
window.addEventListener("keydown", (e) => {
    if (e.code === "Space" && gameRunning) {
        velocity = jump;
    }
});

// KAWALAN TELEFON (Touchscreen)
canvas.addEventListener("touchstart", (e) => {
    if (gameRunning) {
        velocity = jump;
        e.preventDefault(); // Mencegah scroll skrin
    }
}, { passive: false });

function updateObstacles() {
    if (obstacles.length === 0 && Math.random() < 0.02) {
        let numBirds = Math.floor(Math.random() * 3) + 1; 
        
        for (let i = 0; i < numBirds; i++) {
            let height = Math.random() * (canvas.height - 100);
            obstacles.push({ x: canvas.width + (i * 80), y: height, width: 60, height: 60 });
        }
    }

    for (let i = 0; i < obstacles.length; i++) {
        obstacles[i].x -= obstacleSpeed;

        let cloudHitbox = { x: 75 + 15, y: cloudY - 50 + 15, w: 70, h: 70 };
        let birdHitbox = { x: obstacles[i].x + 10, y: obstacles[i].y + 10, w: 40, h: 40 };

        if (
            cloudHitbox.x < birdHitbox.x + birdHitbox.w &&
            cloudHitbox.x + cloudHitbox.w > birdHitbox.x &&
            cloudHitbox.y < birdHitbox.y + birdHitbox.h &&
            cloudHitbox.y + cloudHitbox.h > birdHitbox.y
        ) {
            endGame();
        }

        if (obstacles[i].x + obstacles[i].width < 0) {
            obstacles.splice(i, 1);
            i--;
        }
    }
}

function endGame() {
    clearInterval(scoreInterval);
    alert("Game Over! Final score: " + score);
    gameRunning = false;
    startMenu.style.display = "flex";
}

function update() {
    if (!gameRunning) return;

    velocity += gravity;
    if (velocity > 5) velocity = 5; 
    cloudY += velocity;

    updateObstacles();

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    obstacles.forEach(o => {
        ctx.drawImage(birdImage, o.x, o.y, o.width, o.height);
    });
    
    ctx.drawImage(cloudImage, 75, cloudY - 50, 100, 100);
    
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 20, 30);

    if (cloudY > canvas.height || cloudY < 0) {
        endGame();
    } else {
        requestAnimationFrame(update);
    }
}