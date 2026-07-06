// ==========================================
// 1. GLOBAL INITIALIZATION & LOGGING
// ==========================================
console.log("%c LIKHITH M - PORTFOLIO ENGINE ACTIVE ", "background: #111; color: #00b4d8; font-size: 14px; font-weight: bold; padding: 4px; border-radius: 4px;");

window.addEventListener('scroll', () => {
    const body = document.body;
    if (window.scrollY > 20) {
        body.classList.remove('at-top');
    } else {
        body.classList.add('at-top');
    }

    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        if (window.scrollY < heroHeight * 0.7) {
            body.classList.add('in-hero');
        } else {
            body.classList.remove('in-hero');
        }
    }
});

let idleTimer;
function resetIdleTimer() {
    document.body.classList.remove('is-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        document.body.classList.add('is-idle');
    }, 5000);
}
['mousemove', 'mousedown', 'scroll', 'keypress', 'touchstart'].forEach(evt => {
    window.addEventListener(evt, resetIdleTimer, { passive: true });
});
resetIdleTimer();

// ==========================================
// 2. HERO SECTION TYPEWRITER ENGINE
// ==========================================
const words = ["Business Analyst", "Applied ML Engineer", "Data Analytics Professional", "Predictive Modeling Expert"];
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typewriterSpan = document.getElementById("typewriter");

function type() {
    const currentWord = words[wordIdx];
    if (isDeleting) {
        typewriterSpan.textContent = currentWord.substring(0, charIdx - 1);
        charIdx--;
    } else {
        typewriterSpan.textContent = currentWord.substring(0, charIdx + 1);
        charIdx++;
    }

    let typeSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && charIdx === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}
if (typewriterSpan) {
    document.addEventListener("DOMContentLoaded", type);
}

// ==========================================
// 3. INTERACTIVE CUSTOM CURSOR & TOASTS
// ==========================================
const customCursor = document.getElementById('customCursor');
if (customCursor) {
    document.addEventListener('mousemove', (e) => {
        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('a, button, .card, .tag, .rps-btn').forEach(elem => {
        elem.addEventListener('mouseenter', () => customCursor.classList.add('hovered'));
        elem.addEventListener('mouseleave', () => customCursor.classList.remove('hovered'));
    });
}

window.addEventListener('load', () => {
    const toast = document.getElementById('darkModeToast');
    if (toast && !localStorage.getItem('themePreference')) {
        setTimeout(() => {
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 8000);
        }, 1500);
    }
});

// ==========================================
// 4. THEME SWITCH CONFIGURATION (DARK / LIGHT)
// ==========================================
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    const currentTheme = localStorage.getItem('themePreference') || 'light';
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('themePreference', 'light');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('themePreference', 'dark');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    });
}

// ==========================================
// 5. PROJECT CARDS SYSTEM & PORTFOLIO MODALS
// ==========================================
function filterProjects(category) {
    const cards = document.querySelectorAll('#project-grid .new-project-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

const modal = document.getElementById('project-modal');
const closeBtn = document.querySelector('.project-close-btn');

document.querySelectorAll('.modal-trigger').forEach(card => {
    card.addEventListener('click', function() {
        if (!modal) return;
        
        document.getElementById('modal-title').innerText = this.getAttribute('data-title');
        document.getElementById('modal-tech').innerText = this.getAttribute('data-tech');
        document.getElementById('modal-overview').innerHTML = this.getAttribute('data-overview');
        
        const ghLink = this.getAttribute('data-github');
        const webLink = this.getAttribute('data-website');
        
        const ghBtn = document.getElementById('modal-github');
        const webBtn = document.getElementById('modal-website');

        if (ghLink) { ghBtn.href = ghLink; ghBtn.style.display = 'inline-block'; } 
        else { ghBtn.style.display = 'none'; }
        
        if (webLink) { webBtn.href = webLink; webBtn.style.display = 'inline-block'; } 
        else { webBtn.style.display = 'none'; }

        modal.classList.add('open');
    });
});

if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
}
window.addEventListener('click', (e) => {
    if (modal && e.target === modal) modal.classList.remove('open');
});

// ==========================================
// 6. SCROLL RACE TRACK CAR ANIMATION & CELEBRATION
// ==========================================
const raceCar = document.getElementById('raceCar');
const raceTrack = document.getElementById('raceTrack');
let triggeredCelebration = false;

window.addEventListener('scroll', () => {
    if (!raceCar || !raceTrack) return;

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    raceCar.style.left = `calc(${scrollPercent}% - 30px)`;

    if (scrollPercent >= 99 && !triggeredCelebration) {
        triggeredCelebration = true;
        triggerConfettiCascade();
    }
});

function triggerConfettiCascade() {
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.8 } });
    const celebModal = document.getElementById('celebrationModal');
    const progressBar = document.getElementById('modalProgressBar');
    
    if (celebModal && progressBar) {
        celebModal.classList.add('open');
        progressBar.style.width = '100%';
        setTimeout(() => {
            closeModal();
        }, 6000);
    }
}

function closeModal() {
    const celebModal = document.getElementById('celebrationModal');
    if (celebModal) celebModal.classList.remove('open');
}

// ==========================================
// 7. INTERACTIVE MARKOV CHAIN PREDICTIVE AI BOT (RPS)
// ==========================================
let scores = { user: 0, ai: 0 };
let history = "";

function playRPS(userMove) {
    let aiPrediction = predictMove();
    let aiMove = "rock";

    if (aiPrediction === "rock") aiMove = "paper";
    else if (aiPrediction === "paper") aiMove = "scissors";
    else if (aiPrediction === "scissors") aiMove = "rock";

    let result = "";
    if (userMove === aiMove) {
        result = "It's a tie! 🤝";
    } else if (
        (userMove === "rock" && aiMove === "scissors") ||
        (userMove === "paper" && aiMove === "rock") ||
        (userMove === "scissors" && aiMove === "paper")
    ) {
        result = "You win! 🎉";
        scores.user++;
    } else {
        result = "AI wins! 🤖";
        scores.ai++;
    }

    document.getElementById('userScore').innerText = scores.user;
    document.getElementById('aiScore').innerText = scores.ai;

    const emojiMap = { rock: "✊", paper: "✋", scissors: "✌️" };
    const logBox = document.getElementById('gameLog');
    
    if (logBox) {
        logBox.innerHTML = `
            <div style="font-size:1.15rem; margin-bottom:5px;">You played <b>${emojiMap[userMove]}</b> vs AI's <b>${emojiMap[aiMove]}</b></div>
            <div style="font-weight:bold; color: var(--accent);">${result}</div>
            <p style="font-size:0.85rem; color:var(--text-muted); margin:5px 0 0 0;">
                AI Analytics: Predicted you'd play <i>${aiPrediction || 'randomly'}</i> based on prior metrics.
            </p>
        `;
    }

    history += userMove[0];
    if (history.length > 50) history = history.substring(1);
}

function predictMove() {
    if (history.length < 3) {
        const structuralOptions = ["rock", "paper", "scissors"];
        return structuralOptions[Math.floor(Math.random() * 3)];
    }

    let lastTwo = history.slice(-2);
    let counts = { r: 0, p: 0, s: 0 };

    for (let i = 0; i < history.length - 2; i++) {
        if (history.substring(i, i + 2) === lastTwo) {
            let nextChar = history[i + 2];
            if (counts[nextChar] !== undefined) counts[nextChar]++;
        }
    }

    if (counts.r > counts.p && counts.r > counts.s) return "rock";
    if (counts.p > counts.r && counts.p > counts.s) return "paper";
    if (counts.s > counts.r && counts.s > counts.p) return "scissors";

    const choiceMatrix = ["rock", "paper", "scissors"];
    return choiceMatrix[Math.floor(Math.random() * 3)];
}

// ==========================================
// 8. CUSTOM 3D BACKGROUND ENGINE (THREE.JS)
// ==========================================
const bgContainer = document.getElementById('llm-3d-bg');
if (bgContainer) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    bgContainer.appendChild(renderer.domElement);

    const particleCount = 240;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
        const k = Math.floor(i / 3);
        const clusterBias = k % 3;
        
        let offsetX = (clusterBias === 0) ? -15 : (clusterBias === 1 ? 15 : 0);
        let offsetY = (clusterBias === 0) ? 10 : (clusterBias === 1 ? -10 : 2);
        
        positions[i] = (Math.random() - 0.5) * 35 + offsetX;
        positions[i+1] = (Math.random() - 0.5) * 25 + offsetY;
        positions[i+2] = (Math.random() - 0.5) * 20 - 10;
        sizes[k] = Math.random() * 2 + 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMaterial = new THREE.PointsMaterial({
        color: 0x0056b3,
        size: 0.6,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending
    });

    const pointCloud = new THREE.Points(geometry, pMaterial);
    scene.add(pointCloud);

    camera.position.z = 25;

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX - window.innerWidth / 2) * 0.0015;
        mouseY = (e.clientY - window.innerHeight / 2) * 0.0015;
    });

    function animateBackground() {
        requestAnimationFrame(animateBackground);
        const speedMultiplier = document.body.classList.contains('is-idle') ? 0.2 : 1.0;
        
        pointCloud.rotation.y += 0.0012 * speedMultiplier;
        pointCloud.rotation.x += 0.0006 * speedMultiplier;

        camera.position.x += (mouseX * 4 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 4 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animateBackground();
}