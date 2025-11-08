// Particle system setup
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Particle class
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 6 - 3;
        this.speedY = Math.random() * 6 - 3;
        this.color = this.randomColor();
        this.life = 100;
        this.decay = Math.random() * 2 + 1;
    }

    randomColor() {
        const colors = [
            '#ff00ff', '#00ffff', '#ffff00',
            '#ff0000', '#00ff00', '#0000ff',
            '#ff00de', '#ffd700', '#ff6b00'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        if (this.size > 0.1) this.size -= 0.05;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.globalAlpha = this.life / 100;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }
}

// Particle array
let particles = [];

// Create background particles continuously
function createBackgroundParticle() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    particles.push(new Particle(x, y));
}

// Animate particles
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Create new background particles randomly
    if (Math.random() > 0.95) {
        createBackgroundParticle();
    }

    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();

        // Remove dead particles
        if (particles[i].life <= 0) {
            particles.splice(i, 1);
        }
    }

    requestAnimationFrame(animateParticles);
}

animateParticles();

// Interactive particle explosion effect
const particleText = document.getElementById('particleText');
let isExploding = false;

particleText.addEventListener('click', function(e) {
    if (isExploding) return;

    isExploding = true;
    const rect = particleText.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Create explosion particles
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle(centerX, centerY));
    }

    // Add explode class
    particleText.classList.add('explode');

    // Reset after animation
    setTimeout(() => {
        particleText.classList.remove('explode');
        isExploding = false;
    }, 1000);
});

// Add hover particle effects to all letters
const allLetters = document.querySelectorAll('.letter');

allLetters.forEach(letter => {
    letter.addEventListener('mouseenter', function(e) {
        const rect = letter.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        // Create small particle burst on hover
        for (let i = 0; i < 10; i++) {
            particles.push(new Particle(x, y));
        }
    });
});

// Add click effects to all animation sections
const animationSections = document.querySelectorAll('.frenzyman');

animationSections.forEach(section => {
    if (!section.id || section.id !== 'particleText') {
        section.addEventListener('click', function(e) {
            const rect = e.target.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;

            // Create particle burst
            for (let i = 0; i < 30; i++) {
                particles.push(new Particle(x, y));
            }
        });
    }
});

// Cool cursor trail effect
let mouseX = 0;
let mouseY = 0;
let trailParticles = [];

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Add trail particle occasionally
    if (Math.random() > 0.9) {
        const particle = new Particle(mouseX, mouseY);
        particle.speedX = 0;
        particle.speedY = 0;
        particle.size = 2;
        particle.decay = 3;
        particles.push(particle);
    }
});

// Rainbow background animation
let hue = 0;
function animateBackground() {
    hue += 0.5;
    if (hue >= 360) hue = 0;

    // Optional: uncomment for animated gradient background
    // document.body.style.background = `linear-gradient(135deg,
    //     hsl(${hue}, 50%, 10%) 0%,
    //     hsl(${(hue + 60) % 360}, 50%, 15%) 50%,
    //     hsl(${hue}, 50%, 10%) 100%)`;

    requestAnimationFrame(animateBackground);
}

animateBackground();

// Add shake effect on double-click
animationSections.forEach(section => {
    section.addEventListener('dblclick', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);

        // Add shake animation
        const letters = this.querySelectorAll('.letter');
        letters.forEach((letter, index) => {
            setTimeout(() => {
                letter.style.transform = 'rotate(10deg)';
                setTimeout(() => {
                    letter.style.transform = 'rotate(-10deg)';
                    setTimeout(() => {
                        letter.style.transform = '';
                    }, 50);
                }, 50);
            }, index * 30);
        });
    });
});

// Keyboard interaction - type to create particles
document.addEventListener('keypress', (e) => {
    const char = e.key.toLowerCase();
    const frenzymanChars = 'frenzyman';

    if (frenzymanChars.includes(char)) {
        // Create particles at random position when typing Frenzyman letters
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;

        for (let i = 0; i < 20; i++) {
            particles.push(new Particle(x, y));
        }

        // Flash effect
        document.body.style.filter = 'brightness(1.3)';
        setTimeout(() => {
            document.body.style.filter = '';
        }, 50);
    }
});

// Console message for the user
console.log('%c Welcome to FRENZYMAN Animations! ',
    'background: linear-gradient(90deg, #ff00ff, #00ffff); color: white; font-size: 20px; font-weight: bold; padding: 10px;');
console.log('%c Try hovering, clicking, and double-clicking the text! ',
    'background: #000; color: #0ff; font-size: 14px; padding: 5px;');
console.log('%c Type F-R-E-N-Z-Y-M-A-N on your keyboard! ',
    'background: #000; color: #f0f; font-size: 14px; padding: 5px;');
