const pages = document.querySelectorAll('.page');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentPageSpan = document.getElementById('currentPage');
let currentPage = 0;
const totalPages = pages.length;

// Navigation Logic
function updateNavigation() {
    pages.forEach((page, index) => {
        if (index === currentPage) {
            page.classList.add('active');
            initPage(index);
        } else {
            page.classList.remove('active');
        }
    });

    currentPageSpan.textContent = currentPage + 1;

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === totalPages - 1;
}

prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        updateNavigation();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages - 1) {
        currentPage++;
        updateNavigation();
    }
});

// Canvas Setup
const canvases = [
    document.getElementById('canvas1'),
    document.getElementById('canvas2'),
    document.getElementById('canvas3'),
    document.getElementById('canvas4'),
    document.getElementById('canvas5')
];

const ctxs = canvases.map(c => c.getContext('2d'));

function resizeCanvases() {
    canvases.forEach(c => {
        c.width = window.innerWidth;
        c.height = window.innerHeight;
    });
}

window.addEventListener('resize', resizeCanvases);
resizeCanvases();

let animationId;

function initPage(pageIndex) {
    if (animationId) cancelAnimationFrame(animationId);

    const ctx = ctxs[pageIndex];
    const canvas = canvases[pageIndex];
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    switch (pageIndex) {
        case 0: animatePage1(ctx, width, height); break;
        case 1: animatePage2(ctx, width, height); break;
        case 2: animatePage3(ctx, width, height); break;
        case 3: animatePage4(ctx, width, height); break;
        case 4: animatePage5(ctx, width, height); break;
    }
}

// --- PAGE 1: THE BALANCE ---
// Perfect symmetry, slowly becoming asymmetric
let p1_time = 0;

function animatePage1(ctx, width, height) {
    p1_time += 0.01;

    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const size = Math.min(width, height) * 0.3;

    ctx.save();
    ctx.translate(cx, cy);

    // Left side (perfect)
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.rect(-size, -size / 2, size, size);
    ctx.stroke();

    // Right side (slowly tilting)
    const tilt = Math.sin(p1_time * 0.5) * 0.1;
    ctx.save();
    ctx.rotate(tilt);
    ctx.strokeStyle = '#ff3333';
    ctx.beginPath();
    ctx.rect(0, -size / 2, size, size);
    ctx.stroke();
    ctx.restore();

    // Center line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -height / 2);
    ctx.lineTo(0, height / 2);
    ctx.stroke();

    ctx.restore();

    animationId = requestAnimationFrame(() => animatePage1(ctx, width, height));
}

// --- PAGE 2: THE TILT ---
// Everything starts tilting, gravity defying
let p2_angle = 0;

function animatePage2(ctx, width, height) {
    p2_angle += 0.02;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    ctx.save();
    ctx.translate(cx, cy);

    // Multiple tilting rectangles
    for (let i = 0; i < 5; i++) {
        const offset = i * 80 - 160;
        const tilt = Math.sin(p2_angle + i * 0.5) * 0.5;
        const size = 60 + i * 10;

        ctx.save();
        ctx.translate(offset, Math.sin(p2_angle * 2 + i) * 50);
        ctx.rotate(tilt);

        ctx.strokeStyle = `hsl(${i * 30}, 100%, 50%)`;
        ctx.lineWidth = 2;
        ctx.strokeRect(-size / 2, -size / 2, size, size);

        ctx.restore();
    }

    ctx.restore();

    animationId = requestAnimationFrame(() => animatePage2(ctx, width, height));
}

// --- PAGE 3: THE BREAK ---
// Shattered geometry
let p3_particles = [];

function initPage3() {
    p3_particles = [];
    for (let i = 0; i < 50; i++) {
        p3_particles.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 5,
            vy: (Math.random() - 0.5) * 5,
            size: Math.random() * 30 + 10,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.1
        });
    }
}

function animatePage3(ctx, width, height) {
    if (p3_particles.length === 0) initPage3();

    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, width, height);

    p3_particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        // Bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        ctx.strokeStyle = '#ff3333';
        ctx.lineWidth = 2;
        ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);

        // Broken line
        ctx.strokeStyle = 'rgba(255, 107, 53, 0.5)';
        ctx.beginPath();
        ctx.moveTo(-p.size / 2, 0);
        ctx.lineTo(p.size / 2, 0);
        ctx.stroke();

        ctx.restore();
    });

    animationId = requestAnimationFrame(() => animatePage3(ctx, width, height));
}

// --- PAGE 4: THE STRUGGLE ---
// Chaotic movement, resistance
let p4_time = 0;

function animatePage4(ctx, width, height) {
    p4_time += 0.05;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    // Struggling lines
    for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 100 + Math.sin(p4_time * 3 + i) * 50;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;

        ctx.strokeStyle = `hsl(${(p4_time * 50 + i * 18) % 360}, 100%, 50%)`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();

        // Endpoint
        ctx.fillStyle = '#ff3333';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    }

    animationId = requestAnimationFrame(() => animatePage4(ctx, width, height));
}

// --- PAGE 5: THE ACCEPTANCE ---
// Calm chaos, beauty in brokenness
let p5_time = 0;

function animatePage5(ctx, width, height) {
    p5_time += 0.01;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;

    // Gentle broken patterns
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + p5_time * 0.2;
        const radius = 150 + Math.sin(p5_time + i) * 30;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle + p5_time);

        // Asymmetric shape
        ctx.strokeStyle = `rgba(255, ${51 + i * 20}, ${51 + i * 10}, 0.6)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -20);
        ctx.lineTo(15, 10);
        ctx.lineTo(-15, 10);
        ctx.closePath();
        ctx.stroke();

        ctx.restore();
    }

    // Center "억까"
    ctx.fillStyle = `rgba(255, 51, 51, ${0.3 + Math.sin(p5_time) * 0.2})`;
    ctx.font = '80px "Bebas Neue"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('억까', cx, cy);

    animationId = requestAnimationFrame(() => animatePage5(ctx, width, height));
}

// Start
initPage(0);
