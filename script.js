// --- Starry Canvas Background ---
const canvas = document.getElementById('stardust-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

function initCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
    }
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random();
        this.fadeSpeed = Math.random() * 0.02 + 0.005;
        this.color = Math.random() > 0.5 ? '#ff7eb3' : '#a1c4fd';
        if (Math.random() > 0.8) this.color = '#ffffff';
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity += this.fadeSpeed;

        if (this.opacity >= 1 || this.opacity <= 0) {
            this.fadeSpeed *= -1;
        }

        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, this.opacity));
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    }
}

function animateCanvas() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateCanvas);
}

window.addEventListener('resize', initCanvas);
initCanvas();
animateCanvas();

// --- Envelope Interaction ---
let envelopeOpened = false;

function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    
    const container = document.querySelector('.envelope-container');
    container.classList.add('open');
    
    // Spawn hearts and sparkles from envelope
    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    spawnMagicalElements('❤️', 30, centerX, centerY);
    spawnMagicalElements('✨', 20, centerX, centerY);

    // Transition to main screen
    setTimeout(() => {
        document.getElementById('intro-screen').classList.remove('active');
        setTimeout(() => {
            document.getElementById('main-screen').classList.add('active');
        }, 800); // slight delay for smooth crossfade
    }, 2000);
}

// --- Content Data ---
const loveNotes = [
    "Myra I love how your eyes hold the entire universe.",
    "Rana Your smile is my absolute favorite piece of magic.",
    "hey hottie Every moment with you feels like a beautiful dream I never want to wake up from.",
    "hey cutie You are the most breathtaking person I've ever known, inside and out.",
    "Baby I love the way my heart skips a beat just hearing your name.",
    "You make the ordinary things in life feel completely extraordinary.",
    "I love you more today than yesterday, but not as much as tomorrow.",
    "Rana I love u so much today tommorrow and day after tommorrow and i will say this same thing tommorrow"
];

const magicQuotes = [
    "You are made of stardust and wishes. ✨",
    "Close your eyes and know that I'm thinking of you right now. 🌙",
    "If I could give you one thing, I'd give you the ability to see yourself through my eyes.",
    "You are my beautiful serendipity. 💫",
    "Sending you a million magical kisses! 💋💋💋"
];

// --- Dashboard Interaction ---
function showSurprise(type) {
    const overlay = document.getElementById('surprise-overlay');
    const contentBox = document.getElementById('surprise-content');
    const closeBtn = document.getElementById('close-overlay-btn');
    let html = '';

    // Hide close button initially, show it smoothly inside if needed, or keep it bottom
    closeBtn.style.display = 'block';

    switch(type) {
        case 'hug':
            html = `
                <img src="https://media1.tenor.com/m/m12G2D9mOqYAAAAd/milk-and-mocha-bear-hug.gif" alt="Warm Hug" class="hug-animation">
                <div class="surprise-text" style="font-size: 3rem;">A gigantic, warm, cozy hug coming your way!</div>
                <p style="font-size: 1.2rem; color: #e2e2e2; margin-top: 10px;">Close your eyes and feel it 🤗</p>
            `;
            spawnMagicalElements('🧸', 15);
            break;
        case 'stress':
            html = `
                <div class="surprise-text" style="font-size: 3.5rem;">Take a slow, deep breath...</div>
                <p style="font-size: 1.2rem; color: #e2e2e2; margin-bottom: 20px;">Pop the bubbles to release the stress 🫧</p>
                <div class="bubble-grid" id="bubble-container"></div>
            `;
            setTimeout(createBubbles, 50);
            break;
        case 'love':
            const note = loveNotes[Math.floor(Math.random() * loveNotes.length)];
            html = `
                <div style="font-size: 5rem; margin-bottom: 20px; text-shadow: 0 0 40px red; animation: pulse 2s infinite;">💗</div>
                <div class="surprise-text">${note}</div>
                <button class="close-btn" style="position: relative; bottom: 0; margin-top: 30px; background: rgba(255,255,255,0.1);" onclick="showSurprise('love')">Tell me another reason</button>
            `;
            closeBtn.style.display = 'none'; // Using inner close button
            spawnMagicalElements('💗', 25);
            break;
        case 'magic':
            const quote = magicQuotes[Math.floor(Math.random() * magicQuotes.length)];
            html = `
                <div style="font-size: 5rem; margin-bottom: 20px; text-shadow: 0 0 40px gold; animation: pulse 2s infinite;">✨</div>
                <div class="surprise-text" style="color: var(--gold); text-shadow: 0 0 30px rgba(249, 212, 35, 0.4);">${quote}</div>
                <button class="close-btn" style="position: relative; bottom: 0; margin-top: 30px; background: rgba(255,255,255,0.1);" onclick="showSurprise('magic')">More Magic!</button>
            `;
            closeBtn.style.display = 'none'; // Using inner close button
            spawnMagicalElements('✨', 25);
            spawnMagicalElements('🌟', 15);
            break;
    }

    contentBox.innerHTML = html;
    overlay.classList.add('active');
}

function closeSurprise() {
    document.getElementById('surprise-overlay').classList.remove('active');
    setTimeout(() => {
        document.getElementById('surprise-content').innerHTML = '';
    }, 500);
}

// --- Bubble Wrap Game ---
function createBubbles() {
    const container = document.getElementById('bubble-container');
    if (!container) return;
    container.innerHTML = '';
    
    for (let i = 0; i < 24; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.onclick = function(e) {
            if (!this.classList.contains('popped')) {
                this.classList.add('popped');
                spawnMagicalElements('🫧', 4, e.clientX, e.clientY);
            }
        };
        container.appendChild(bubble);
    }
}

// --- Magical Particle Spawner (Using JS Web Animations API) ---
function spawnMagicalElements(emoji, count, originX = null, originY = null) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const el = document.createElement('div');
            el.className = 'magic-sparkle';
            el.innerText = emoji;
            
            // Starting position
            const startX = originX !== null ? originX + (Math.random() * 60 - 30) : Math.random() * window.innerWidth;
            const startY = originY !== null ? originY + (Math.random() * 60 - 30) : window.innerHeight + 50;
            
            el.style.left = startX + 'px';
            el.style.top = startY + 'px';
            el.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
            
            document.body.appendChild(el);

            // Animation calculation
            const distanceY = originY !== null ? (Math.random() * -150 - 50) : (Math.random() * -window.innerHeight - 100);
            const distanceX = (Math.random() * 200 - 100);
            const rotation = Math.random() * 360 - 180;
            const duration = originY !== null ? (Math.random() * 1000 + 800) : (Math.random() * 3000 + 3000);

            el.animate([
                { transform: `translate(0, 0) scale(0) rotate(0deg)`, opacity: 0 },
                { transform: `translate(${distanceX * 0.2}px, ${distanceY * 0.2}px) scale(1) rotate(${rotation * 0.5}deg)`, opacity: 1, offset: 0.2 },
                { transform: `translate(${distanceX}px, ${distanceY}px) scale(1.5) rotate(${rotation}deg)`, opacity: 0 }
            ], {
                duration: duration,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                fill: 'forwards'
            });
            
            // Cleanup
            setTimeout(() => {
                el.remove();
            }, duration + 100);
        }, i * 40);c
    }
}
