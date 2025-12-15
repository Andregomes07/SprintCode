// Criar canvas e contexto
const container = document.getElementById('gameContainer');
const canvas = document.createElement('canvas');
canvas.width = 800;
canvas.height = 600;
container.appendChild(canvas);
const ctx = canvas.getContext('2d');

// Variáveis do jogador
const player = {
    x: 375,
    y: 550,
    width: 50,
    height: 50,
    speed: 7,
    dx: 0
};

// Array para armazenar obstáculos
const obstacles = [];
let score = 0;
let gameRunning = true;
let spawnRate = 1000; // Intervalo em ms

// Controles
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        player.dx = -player.speed;
    }
    if (e.key === 'ArrowRight') {
        player.dx = player.speed;
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        player.dx = 0;
    }
});

// Criar obstáculos
function spawnObstacle() {
    if (!gameRunning) return;
    obstacles.push({
        x: Math.random() * (canvas.width - 40),
        y: -40,
        width: 40,
        height: 40,
        speed: 4 + (Math.floor(score / 5) * 0.5) // Aumenta dificuldade
    });
}

// Detectar colisão
function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// Atualizar jogo
function update() {
    if (!gameRunning) return;

    // Atualizar posição do jogador
    player.x += player.dx;
    
    // Limites de tela
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
    
    // Atualizar obstáculos
    for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.y += obs.speed;
        
        // Verificar colisão com jogador
        if (checkCollision(player, obs)) {
            endGame();
            return;
        }
        
        // Remover obstáculo se saiu da tela
        if (obs.y > canvas.height) {
            obstacles.splice(i, 1);
            score++;
            
            // Aumentar dificuldade a cada 5 pontos
            if (score % 5 === 0) {
                spawnRate = Math.max(500, spawnRate - 50);
                clearInterval(spawnInterval);
                spawnInterval = setInterval(spawnObstacle, spawnRate);
            }
        }
    }
}

// Desenhar jogo
function draw() {
    // Fundo
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Desenhar jogador
    ctx.fillStyle = '#FF6B6B';
    ctx.fillRect(player.x, player.y, player.width, player.height);
    
    // Olhos do jogador (detalhe)
    ctx.fillStyle = '#000';
    ctx.fillRect(player.x + 12, player.y + 10, 6, 6);
    ctx.fillRect(player.x + 32, player.y + 10, 6, 6);
    
    // Desenhar obstáculos
    ctx.fillStyle = '#333333';
    obstacles.forEach(obs => {
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        // Borda dos obstáculos
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);
    });
    
    // Desenhar score
    ctx.fillStyle = '#000';
    ctx.font = 'bold 24px Arial';
    ctx.fillText('Score: ' + score, 20, 40);
    
    // Dificuldade (baseada na velocidade)
    ctx.font = '16px Arial';
    ctx.fillText('Dificuldade: ' + Math.floor(score / 5), 20, 70);
}

// Tela de fim de jogo
function endGame() {
    gameRunning = false;
    clearInterval(spawnInterval);
    
    // Desenhar overlay de game over
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 40);
    
    ctx.font = '32px Arial';
    ctx.fillText('Score Final: ' + score, canvas.width / 2, canvas.height / 2 + 30);
    
    ctx.font = '20px Arial';
    ctx.fillText('Pressione F5 para jogar novamente', canvas.width / 2, canvas.height / 2 + 80);
    ctx.textAlign = 'left';
}

// Loop do jogo
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Iniciar jogo
let spawnInterval = setInterval(spawnObstacle, spawnRate);
gameLoop();

console.log('🎮 SprintCode iniciado! Use as setas para se mover.');