/**
 * ============================================================================
 * ZADANIE REKRUTACYJNE: NEON SPACE SHOOTER
 * ============================================================================
 * * Czas na wykonanie: 3 godziny.
 * * Poniższy kod to prototyp prostej gry zręcznościowej. Posiada on jednak
 * kilka krytycznych błędów oraz brakuje mu podstawowych funkcjonalności.
 * * TWOJE ZADANIA:
 * * ZADANIE 1 (Naprawa): Zablokuj ruch statku, aby nie mógł opuścić ekranu 
 * (wylatuje poza lewą i prawą krawędź).
 * * ZADANIE 2 (Optymalizacja): Napraw wyciek pamięci. Obecnie pociski i wrogowie 
 * nigdy nie są usuwani z tablic, nawet gdy opuszczą ekran.
 * * ZADANIE 3 (Logika): Zaimplementuj proste wykrywanie kolizji (pocisk vs wróg). 
 * Po trafieniu wróg znika, a gracz dostaje 100 pkt. (Uwaga: aktualna logika 
 * przyznawania punktów jest błędna i wymaga usunięcia/poprawy).
 * * ZADANIE 4 (Nowa funkcja - Trudne): Dodaj system "Żyć". Gracz zaczyna z 3 życiami. 
 * Jeśli wróg dotknie dolnej krawędzi ekranu, gracz traci życie. Przy 0 życiach 
 * gra się zatrzymuje (koniec pętli) i na środku wyświetla się napis "GAME OVER".
 * * Powodzenia!
 * ============================================================================
 */

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let score = 0;
let player = { x: 225, y: 600, width: 50, height: 50, speed: 6 };
let bullets = [];
let enemies = [];
let keys = {};

window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    
    // Strzał (Spacja)
    if (e.code === 'Space') {
        bullets.push({
            x: player.x + player.width / 2 - 2,
            y: player.y,
            width: 4,
            height: 15,
            speed: 10
        });
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

// Główna funkcja aktualizująca logikę
function update() {
    // BUG 1: Brak granic - statek może opuścić płótno
    if (keys['ArrowLeft'] || keys['KeyA']) {
        player.x -= player.speed;
    }
    if (keys['ArrowRight'] || keys['KeyD']) {
        player.x += player.speed;
    }

    // Aktualizacja pozycji pocisków 
    // BUG 2: Pociski nie są usuwane po opuszczeniu ekranu
    for (let i = 0; i < bullets.length; i++) {
        bullets[i].y -= bullets[i].speed;
    }

    // Generowanie wrogów
    if (Math.random() < 0.03) {
        enemies.push({
            x: Math.random() * (canvas.width - 40),
            y: -40,
            size: 40,
            speed: 3
        });
    }

    // Aktualizacja pozycji wrogów
    // BUG 2: Wrogowie nie są usuwani po opuszczeniu ekranu
    for (let i = 0; i < enemies.length; i++) {
        enemies[i].y += enemies[i].speed;
    }

    // BUG 3: Zła logika punktacji - punkty wpadają za sam fakt istnienia wrogów na ekranie
    if (enemies.length > 0) {
        score += 1; 
    }
}


function draw() {

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // gracz
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#0ff';
    ctx.fillStyle = '#0ff';
    ctx.beginPath();
    ctx.moveTo(player.x + player.width / 2, player.y);
    ctx.lineTo(player.x, player.y + player.height);
    ctx.lineTo(player.x + player.width, player.y + player.height);
    ctx.closePath();
    ctx.fill();

    // pociski
    ctx.shadowColor = '#ff0';
    ctx.fillStyle = '#ff0';
    for (let i = 0; i < bullets.length; i++) {
        let b = bullets[i];
        ctx.fillRect(b.x, b.y, b.width, b.height);
    }

    // wrogowie
    ctx.shadowColor = '#f0f';
    ctx.fillStyle = '#f0f';
    for (let i = 0; i < enemies.length; i++) {
        let e = enemies[i];
        ctx.fillRect(e.x, e.y, e.size, e.size);
    }

    // interfejs
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#fff';
    ctx.font = '20px Courier New';
    ctx.fillText(`SCORE: ${score}`, 20, 40);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();