/* ==========================================================================
   Smooth 3-Phase Scroll Crossfade (Sunrise -> Sunset -> Night)
   ========================================================================== */
const initAtmosphericCanvas = () => {
    const bgSunset = document.getElementById('bg-sunset');
    const bgNight = document.getElementById('bg-night');
    if (!bgSunset || !bgNight) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const total = document.documentElement.scrollHeight - window.innerHeight;
                const scrollProgress = total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 0;

                // Phase 1 (0% to 50% scroll): Sunrise melts smoothly into Sunset
                // Phase 2 (50% to 100% scroll): Sunset melts smoothly into Night
                if (scrollProgress <= 0.5) {
                    const sunsetOpacity = scrollProgress / 0.5;
                    bgSunset.style.opacity = sunsetOpacity;
                    bgNight.style.opacity = 0;
                } else {
                    bgSunset.style.opacity = 1;
                    const nightOpacity = (scrollProgress - 0.5) / 0.5;
                    bgNight.style.opacity = nightOpacity;
                }

                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
};

/* ==========================================================================
   Continuous Top-Left Name Animation & Hero 3D Kinetic Name Animations
   ========================================================================== */
const initCelebrationEntrance = () => {
    const container = document.getElementById('identity-container');
    const tiltWrapper = document.getElementById('name-tilt-wrapper');
    const target = document.getElementById('particle-target');
    
    if (container && tiltWrapper && target) {
        gsap.to(tiltWrapper, {
            y: -6,
            rotationZ: 0.8,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(tiltWrapper, {
                rotationY: (x / rect.width) * 24,
                rotationX: -(y / rect.height) * 24,
                transformPerspective: 900,
                ease: 'power2.out',
                duration: 0.25
            });
        });

        container.addEventListener('mouseleave', () => {
            gsap.to(tiltWrapper, {
                rotationY: 0,
                rotationX: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.5)'
            });
        });

        const colors = ['#D4AF37', '#FFFFFF', '#FFD700', '#0284c7', '#38BDF8'];
        const spawnParticle = () => {
            const p = document.createElement('div');
            p.classList.add('particle');
            const size = Math.random() * 5 + 3;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            const rect = target.getBoundingClientRect();
            p.style.left = `${Math.random() * rect.width}px`;
            p.style.top = `${Math.random() * rect.height}px`;
            target.appendChild(p);

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 60 + 20;
            gsap.to(p, {
                x: Math.cos(angle) * velocity,
                y: Math.sin(angle) * velocity,
                opacity: 0,
                duration: Math.random() * 1.4 + 0.5,
                ease: "power2.out",
                onComplete: () => p.remove()
            });
        };

        for (let i = 0; i < 20; i++) {
            setTimeout(spawnParticle, i * 40);
        }
        setInterval(spawnParticle, 350);
    }

    // Hero Main Name 3D Kinetic Animation & Mouse Parallax
    const heroNameContainer = document.querySelector('.hero-name-container');
    const heroTitle = document.querySelector('.hero-3d-title');
    if (heroNameContainer && heroTitle) {
        gsap.fromTo(heroTitle,
            { opacity: 0, y: 30, rotationX: -30, scale: 0.95 },
            { opacity: 1, y: 0, rotationX: 0, scale: 1, duration: 1.4, ease: "power3.out", delay: 0.3 }
        );

        gsap.to(heroTitle, {
            y: -5,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        heroNameContainer.addEventListener('mousemove', (e) => {
            const rect = heroNameContainer.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(heroTitle, {
                rotationY: (x / rect.width) * 16,
                rotationX: -(y / rect.height) * 16,
                transformPerspective: 1000,
                ease: 'power2.out',
                duration: 0.2
            });
        });

        heroNameContainer.addEventListener('mouseleave', () => {
            gsap.to(heroTitle, {
                rotationY: 0,
                rotationX: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.4)'
            });
        });
    }
};

/* ==========================================================================
   Clean, Symmetrical Apple Liquid Glass Heading Membrane
   ========================================================================== */
const initLiquidHeadings = () => {
    const headings = document.querySelectorAll('.liquid-heading');

    headings.forEach(heading => {
        const words = heading.textContent.trim().split(/\s+/);
        heading.innerHTML = words.map(w => `<span class="word-wrap">${w}</span>`).join('&nbsp;');

        const membrane = document.createElement('div');
        membrane.className = 'liquid-heading-membrane';
        heading.prepend(membrane);

        heading.addEventListener('mouseenter', () => {
            membrane.style.opacity = '1';
        });

        heading.addEventListener('mousemove', (e) => {
            const rect = heading.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * 100;
            const relY = ((e.clientY - rect.top) / rect.height) * 100;

            membrane.style.setProperty('--mouse-x', `${relX}%`);
            membrane.style.setProperty('--mouse-y', `${relY}%`);

            const wordsEl = heading.querySelectorAll('.word-wrap');
            wordsEl.forEach(w => {
                const wRect = w.getBoundingClientRect();
                const dist = Math.abs(e.clientX - (wRect.left + wRect.width / 2));
                if (dist < 80) {
                    w.style.transform = `translateY(-1.5px) scale(1.015)`;
                    w.style.textShadow = `0 2px 14px rgba(2, 132, 199, 0.35)`;
                } else {
                    w.style.transform = `translateY(0) scale(1)`;
                    w.style.textShadow = `none`;
                }
            });
        });

        heading.addEventListener('mouseleave', () => {
            membrane.style.opacity = '0';
            const wordsEl = heading.querySelectorAll('.word-wrap');
            wordsEl.forEach(w => {
                w.style.transform = `translateY(0) scale(1)`;
                w.style.textShadow = `none`;
            });
        });
    });
};

/* ==========================================================================
   Top Navigation Matched Geometry Liquid Glass Slider with Hover-to-Jump
   ========================================================================== */
const initLiquidNav = () => {
    const navBar = document.getElementById('liquid-nav');
    const navItems = document.querySelectorAll('.liquid-nav-item');
    const lens = document.getElementById('nav-active-lens');
    if (!navBar || !lens || !navItems.length) return;

    let activeItem = navItems[0];

    const moveLensTo = (target) => {
        if (!target) return;
        const navRect = navBar.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        const offsetLeft = targetRect.left - navRect.left;
        lens.style.opacity = '1';
        lens.style.width = `${targetRect.width}px`;
        lens.style.transform = `translate(${offsetLeft}px, -50%)`;
    };

    moveLensTo(activeItem);

    navItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            moveLensTo(item);
            const targetId = item.getAttribute('data-target');
            if (targetId) {
                const section = document.getElementById(targetId);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    navBar.addEventListener('mouseleave', () => moveLensTo(activeItem));
};

/* ==========================================================================
   Universal Reusable Magnetic Badge Physics & Micro-Interactions
   ========================================================================== */
const initMagneticGlassBadges = () => {
    const stage = document.getElementById('liquid-glass-stage');
    const badges = document.querySelectorAll('.liquid-badge');
    if (!stage || !badges.length) return;

    stage.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        badges.forEach((badge) => {
            const rect = badge.getBoundingClientRect();
            const badgeCenterX = rect.left + rect.width / 2;
            const badgeCenterY = rect.top + rect.height / 2;

            const distX = mouseX - badgeCenterX;
            const distY = mouseY - badgeCenterY;
            const distance = Math.sqrt(distX * distX + distY * distY);

            if (distance < 130) {
                const power = (1 - distance / 130);
                const pullX = (distX / distance) * power * 8;
                const pullY = (distY / distance) * power * 8;
                badge.style.transform = `translate(${pullX}px, ${pullY}px) scale(${1 + power * 0.05})`;
            } else {
                badge.style.transform = 'translate(0px, 0px) scale(1)';
            }
        });
    });

    stage.addEventListener('mouseleave', () => {
        badges.forEach(b => {
            b.style.transform = 'translate(0px, 0px) scale(1)';
        });
    });

    badges.forEach((badge) => {
        badge.addEventListener('click', () => {
            badge.classList.add('popped');
            setTimeout(() => badge.classList.remove('popped'), 600);
        });
    });
};

/* ==========================================================================
   Cursor-Aware Section Activation & HUD Controller
   ========================================================================== */
const initLivingWorldHUD = () => {
    const sections = document.querySelectorAll('.world-zone');
    const realmDot = document.getElementById('realm-dot');
    const realmName = document.getElementById('realm-name');
    let activeSectionId = '';

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetSection = entry.target;
                const id = targetSection.getAttribute('id');
                if (activeSectionId === id) return;
                activeSectionId = id;

                sections.forEach(s => s.classList.remove('is-active'));
                targetSection.classList.add('is-active');

                const name = targetSection.getAttribute('data-name') || 'ORIGIN';
                if (realmName) realmName.textContent = `Realm: ${name}`;
            }
        });
    }, { threshold: 0.35 });

    sections.forEach(sec => observer.observe(sec));
};

/* ==========================================================================
   3D Spatial Tilt & Spotlight Tracking on Cards (GPU optimized via transform)
   ========================================================================== */
const initCardTiltAndSpotlights = () => {
    const cards = document.querySelectorAll('.glass-card');
    const progressBar = document.getElementById('scroll-progress');

    window.addEventListener('mousemove', (e) => {
        cards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    cards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const rotX = -(y / rect.height) * 3.5;
            const rotY = (x / rect.width) * 3.5;
            card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        });
    });

    window.addEventListener('scroll', () => {
        if (!progressBar) return;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = `${progress}%`;
    }, { passive: true });
};

/* ==========================================================================
   Draggable Sun & Moon Celestial Scroller Indicator (GPU Optimized)
   ========================================================================== */
const initJourneyScroller = () => {
    const celestialMarker = document.getElementById('scroller-celestial');
    const celestialIcon = document.getElementById('celestial-icon');
    if (!celestialMarker) return;

    let isDragging = false;

    celestialMarker.addEventListener('mousedown', (e) => {
        isDragging = true;
        e.preventDefault();
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        let percentage = Math.max(0, Math.min(1, e.clientY / window.innerHeight));
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({
            top: percentage * totalScroll,
            behavior: 'auto'
        });
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });

    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScroll <= 0) return;

        const progress = Math.min(Math.max((window.scrollY / totalScroll) * 100, 0), 100);
        celestialMarker.style.transform = `translate(-50%, ${progress * 5}px)`;

        if (celestialIcon) {
            if (progress < 25) celestialIcon.textContent = '🌅';
            else if (progress < 65) celestialIcon.textContent = '☀️';
            else if (progress < 88) celestialIcon.textContent = '🌇';
            else celestialIcon.textContent = '🌙';
        }
    }, { passive: true });
};

/* ==========================================================================
   Statistics Number Counters
   ========================================================================== */
const initNumberCounters = () => {
    const counters = document.querySelectorAll('.stat-counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseFloat(el.getAttribute('data-target'));
                const suffix = el.getAttribute('data-suffix') || '';
                const isDecimal = target % 1 !== 0;

                gsap.to({ val: 0 }, {
                    val: target,
                    duration: 1.6,
                    ease: 'power2.out',
                    onUpdate: function () {
                        el.textContent = (isDecimal ? this.targets()[0].val.toFixed(1) : Math.round(this.targets()[0].val)) + suffix;
                    }
                });
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
};

/* ==========================================================================
   Minigames: Easy Node Catcher & Telemetry Ping
   ========================================================================== */
let matrixScore = 0;
let matrixStreak = 0;
let activeNode = -1;

window.startMatrixGame = () => {
    matrixScore = 0;
    matrixStreak = 0;
    document.getElementById('matrix-score').textContent = matrixScore;
    document.getElementById('matrix-status').textContent = matrixStreak;
    nextMatrixRound();
};

const nextMatrixRound = () => {
    const nodes = document.querySelectorAll('.matrix-node');
    nodes.forEach(n => {
        n.classList.remove('bg-[#0284c7]', 'text-white', 'scale-105', 'shadow-md');
        n.classList.add('bg-white/60', 'text-stone-800');
    });
    activeNode = Math.floor(Math.random() * nodes.length);
    const target = document.querySelector(`.matrix-node[data-id="${activeNode}"]`);
    if (target) {
        target.classList.remove('bg-white/60', 'text-stone-800');
        target.classList.add('bg-[#0284c7]', 'text-white', 'scale-105', 'shadow-md');
    }
};

window.clickMatrixNode = (id) => {
    if (id === activeNode) {
        matrixScore += 10;
        matrixStreak += 1;
        document.getElementById('matrix-score').textContent = matrixScore;
        document.getElementById('matrix-status').textContent = matrixStreak;
        nextMatrixRound();
    }
};

let pingCount = 0;
window.sendNetworkPing = () => {
    pingCount++;
    const scoreEl = document.getElementById('ping-score');
    const latencyEl = document.getElementById('ping-latency');
    const meterEl = document.getElementById('ping-meter');
    const statusEl = document.getElementById('ping-status');

    scoreEl.textContent = pingCount;
    const randomLatency = Math.floor(Math.random() * 14) + 8;
    latencyEl.textContent = `${randomLatency}ms`;
    meterEl.style.width = `${Math.min(100, 15 + pingCount * 12)}%`;
    statusEl.innerHTML = `<span class="text-[#0284c7] font-bold">Packet delivered!</span> (RTT Latency: ${randomLatency}ms)`;
};

window.handleForm = (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Transmission Sent ✓';
    btn.classList.add('bg-[#0284c7]', 'text-white');
    setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('bg-[#0284c7]', 'text-white');
        e.target.reset();
    }, 3000);
};

document.addEventListener('DOMContentLoaded', () => {
    initAtmosphericCanvas();
    initCelebrationEntrance();
    initLiquidHeadings();
    initLiquidNav();
    initMagneticGlassBadges();
    initLivingWorldHUD();
    initCardTiltAndSpotlights();
    initNumberCounters();
    initJourneyScroller();
});