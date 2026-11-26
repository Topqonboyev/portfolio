/**
 * Topqonboyev Umurzoq — Portfolio Core Script
 * Features:
 * - 1:1 Authentic MacBook Pro 3D Geometry & Animation
 * - Full-width chiclet keyboard with 6 rows & ambient backlight
 * - Interactive Python & C++ IDE with tab switching
 * - Typed tagline ("Muammolarni yechishni yoqtiraman", "Python & C++ dasturchisi")
 * - Scroll-driven 3D notebook transition (fold -> 360 spin -> reopen with About Me)
 * - Interactive Virtual Keyboard typing for Contact form
 * - Floating tooltip social buttons with authentic brand colors
 */

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initParticles();
    initTyping();
    initCodeEditor();
    initLaptopToggle();
    initKeyboards();
    initScrollTransition();
    initContactKeyboard();
    initNavigation();
});

/* ============================================================
   1. LOADER
   ============================================================ */
function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        }, 1200);
    });

    // Fallback if load already fired or takes too long
    setTimeout(() => {
        if (loader && loader.style.display !== 'none') {
            loader.classList.add('fade-out');
            setTimeout(() => { loader.style.display = 'none'; }, 600);
        }
    }, 2800);
}

/* ============================================================
   2. BACKGROUND PARTICLES (Burgundy & Rosewood Palette)
   ============================================================ */
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const colors = [
        'rgba(123, 80, 84, 0.45)',    // Rosewood #7B5054
        'rgba(192, 132, 252, 0.4)',    // Royal Violet
        'rgba(220, 224, 227, 0.35)',   // Matte Silver #DCE0E3
        'rgba(244, 114, 182, 0.3)',    // Soft Rose
        'rgba(59, 35, 38, 0.6)'        // Burgundy #3B2326
    ];

    const particleCount = window.innerWidth < 768 ? 25 : 45;
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        const size = Math.random() * 4 + 1.5;
        p.style.position = 'absolute';
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.borderRadius = '50%';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.left = `${Math.random() * 100}%`;
        p.style.top = `${Math.random() * 100}%`;
        p.style.boxShadow = `0 0 ${size * 3}px ${p.style.background}`;
        p.style.pointerEvents = 'none';
        p.style.opacity = (Math.random() * 0.7 + 0.3).toString();

        const duration = Math.random() * 18 + 12;
        const delay = Math.random() * 5;
        p.style.animation = `floatParticle ${duration}s ease-in-out ${delay}s infinite alternate`;

        container.appendChild(p);
    }

    if (!document.getElementById('particle-keyframes')) {
        const style = document.createElement('style');
        style.id = 'particle-keyframes';
        style.textContent = `
            @keyframes floatParticle {
                0% { transform: translate(0, 0) scale(1); opacity: 0.3; }
                50% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * -60 - 20}px) scale(1.3); opacity: 0.8; }
                100% { transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * -120 - 40}px) scale(0.9); opacity: 0.2; }
            }
        `;
        document.head.appendChild(style);
    }
}

/* ============================================================
   3. TYPING EFFECT (Topqonboyev Umurzoq — Frontend Developer)
   ============================================================ */
function initTyping() {
    const typedTextEl = document.getElementById('typed-text');
    if (!typedTextEl) return;

    const phrases = [
        "Frontend dasturchisi",
        "Muammolarni yechishni yoqtiraman",
        "HTML5, CSS3 & JavaScript",
        "Interaktiv veb-saytlar va 3D UI",
        "Zamonaviy Frontend muhandisi"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 70;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 35;
        } else {
            typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 75;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2200; // Pause when complete
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/* ============================================================
   4. CODE EDITOR (HTML, CSS & JS Frontend Snippets)
   ============================================================ */
const codeSnippets = {
    html: {
        file: "index.html",
        lang: "HTML5",
        lines: [
            '<span class="comment">&lt;!-- Topqonboyev Umurzoq · Frontend --&gt;</span>',
            '<span class="tag">&lt;!DOCTYPE <span class="attr">html</span>&gt;</span>',
            '<span class="tag">&lt;html <span class="attr">lang</span>=<span class="str">"uz"</span>&gt;</span>',
            '<span class="tag">&lt;head&gt;</span>',
            '  <span class="tag">&lt;title&gt;</span>Topqonboyev Umurzoq | Frontend<span class="tag">&lt;/title&gt;</span>',
            '  <span class="tag">&lt;link <span class="attr">rel</span>=<span class="str">"stylesheet"</span> <span class="attr">href</span>=<span class="str">"style.css"</span>&gt;</span>',
            '<span class="tag">&lt;/head&gt;</span>',
            '<span class="tag">&lt;body&gt;</span>',
            '  <span class="tag">&lt;main <span class="attr">class</span>=<span class="str">"portfolio"</span>&gt;</span>',
            '    <span class="tag">&lt;h1&gt;</span>Topqonboyev Umurzoq<span class="tag">&lt;/h1&gt;</span>',
            '    <span class="tag">&lt;p <span class="attr">class</span>=<span class="str">"role"</span>&gt;</span>Frontend Dasturchi<span class="tag">&lt;/p&gt;</span>',
            '    <span class="tag">&lt;span&gt;</span>// Muammolarni yechishni yoqtiraman<span class="tag">&lt;/span&gt;</span>',
            '    <span class="tag">&lt;div <span class="attr">class</span>=<span class="str">"skills"</span>&gt;</span>HTML · CSS · JS · 3D<span class="tag">&lt;/div&gt;</span>',
            '  <span class="tag">&lt;/main&gt;</span>',
            '  <span class="tag">&lt;script <span class="attr">src</span>=<span class="str">"app.js"</span>&gt;&lt;/script&gt;</span>',
            '<span class="tag">&lt;/body&gt;</span>',
            '<span class="tag">&lt;/html&gt;</span>'
        ]
    },
    css: {
        file: "style.css",
        lang: "CSS3",
        lines: [
            '<span class="comment">/* Topqonboyev Umurzoq · Frontend Styles */</span>',
            '<span class="class">:root</span> {',
            '  <span class="prop">--matte-silver</span>: <span class="val">#dce0e3</span>;',
            '  <span class="prop">--burgundy</span>: <span class="val">#3b2326</span>;',
            '  <span class="prop">--accent</span>: <span class="val">#c084fc</span>;',
            '}',
            '',
            '<span class="class">.portfolio</span> {',
            '  <span class="prop">display</span>: <span class="val">flex</span>;',
            '  <span class="prop">align-items</span>: <span class="val">center</span>;',
            '  <span class="prop">background</span>: <span class="val">linear-gradient(135deg, #19091e, #3b2326)</span>;',
            '  <span class="prop">transform-style</span>: <span class="val">preserve-3d</span>;',
            '  <span class="prop">transition</span>: <span class="val">all 0.5s cubic-bezier(0.16, 1, 0.3, 1)</span>;',
            '}',
            '',
            '<span class="class">.role</span> {',
            '  <span class="prop">color</span>: <span class="val">var(--accent)</span>;',
            '  <span class="prop">font-weight</span>: <span class="val">700</span>;',
            '}'
        ]
    },
    js: {
        file: "app.js",
        lang: "JavaScript",
        lines: [
            '<span class="comment">// Topqonboyev Umurzoq · Frontend Logic</span>',
            '<span class="keyword">const</span> developer = {',
            '  name: <span class="str">"Topqonboyev Umurzoq"</span>,',
            '  role: <span class="str">"Frontend Dasturchi"</span>,',
            '  motto: <span class="str">"Muammolarni yechishni yoqtiraman"</span>,',
            '  skills: [<span class="str">"HTML5"</span>, <span class="str">"CSS3"</span>, <span class="str">"JavaScript"</span>, <span class="str">"UI/UX"</span>],',
            '  handle: <span class="str">"@topqonboyev"</span>',
            '};',
            '',
            '<span class="keyword">function</span> <span class="function">initPortfolio</span>() {',
            '  console.log(<span class="str">`🚀 ${developer.name} - ${developer.role}`</span>);',
            '  console.log(<span class="str">`💡 ${developer.motto}`</span>);',
            '}',
            '',
            'initPortfolio();'
        ]
    }
};

function initCodeEditor() {
    const tabs = document.querySelectorAll('.editor-tab');
    const lineNumbersEl = document.getElementById('line-numbers');
    const codeContentEl = document.getElementById('code-content');
    if (!tabs.length || !lineNumbersEl || !codeContentEl) return;

    function renderCode(key) {
        const snippet = codeSnippets[key] || codeSnippets.html;
        
        // Line numbers
        let lineNums = '';
        for (let i = 1; i <= snippet.lines.length; i++) {
            lineNums += `${i}<br>`;
        }
        lineNumbersEl.innerHTML = lineNums;

        // Code lines
        codeContentEl.innerHTML = snippet.lines.map(l => `<div class="code-line">${l || '&nbsp;'}</div>`).join('');
    }

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const key = tab.getAttribute('data-tab') || 'html';
            renderCode(key);
        });
    });

    // Initial render
    renderCode('html');
}

/* ============================================================
   4.1 INTERACTIVE LAPTOP TOGGLE (Button to Open / Close)
   ============================================================ */
function initLaptopToggle() {
    const toggleBtn = document.getElementById('hero-laptop-toggle');
    const toggleText = document.getElementById('nb-toggle-text');
    const heroRig = document.getElementById('hero-notebook-rig');
    const heroLid = document.getElementById('notebook-lid');

    if (!toggleBtn || !heroRig) return;

    let isClosed = false;

    toggleBtn.addEventListener('click', () => {
        isClosed = !isClosed;
        heroRig.classList.add('manual-toggle');
        setTimeout(() => heroRig.classList.remove('manual-toggle'), 3500);

        if (isClosed) {
            heroRig.classList.add('closed');
            if (heroLid) heroLid.style.transform = 'rotateX(-175deg) translateZ(8px)';
            if (toggleText) toggleText.textContent = "Noudbukni ochish";
            toggleBtn.innerHTML = '<i class="fas fa-undo"></i> <span id="nb-toggle-text">Noudbukni ochish</span>';
        } else {
            heroRig.classList.remove('closed');
            if (heroLid) heroLid.style.transform = 'rotateX(-12deg)';
            if (toggleText) toggleText.textContent = "Noudbukni yopish";
            toggleBtn.innerHTML = '<i class="fas fa-laptop"></i> <span id="nb-toggle-text">Noudbukni yopish</span>';
        }
    });
}

/* ============================================================
   5. FULL-WIDTH AUTHENTIC MACBOOK PRO KEYBOARD GENERATOR
   Generates 6 complete chiclet rows spanning 100% width
   ============================================================ */
const macbookKeyRows = [
    // Row 1: Function Keys
    [
        { label: "esc", cls: "key-esc", flex: 1.2 },
        { label: "F1", flex: 1 }, { label: "F2", flex: 1 }, { label: "F3", flex: 1 }, { label: "F4", flex: 1 },
        { label: "F5", flex: 1 }, { label: "F6", flex: 1 }, { label: "F7", flex: 1 }, { label: "F8", flex: 1 },
        { label: "F9", flex: 1 }, { label: "F10", flex: 1 }, { label: "F11", flex: 1 }, { label: "F12", flex: 1 },
        { label: "⏻", cls: "key-touchid", flex: 1.2 }
    ],
    // Row 2: Number Row
    [
        { label: "~", flex: 1 }, { label: "1", flex: 1 }, { label: "2", flex: 1 }, { label: "3", flex: 1 },
        { label: "4", flex: 1 }, { label: "5", flex: 1 }, { label: "6", flex: 1 }, { label: "7", flex: 1 },
        { label: "8", flex: 1 }, { label: "9", flex: 1 }, { label: "0", flex: 1 }, { label: "-", flex: 1 },
        { label: "=", flex: 1 }, { label: "delete", cls: "key-delete", flex: 1.8 }
    ],
    // Row 3: Tab / QWERTY
    [
        { label: "tab", cls: "key-tab", flex: 1.6 },
        { label: "Q", flex: 1 }, { label: "W", flex: 1 }, { label: "E", flex: 1 }, { label: "R", flex: 1 },
        { label: "T", flex: 1 }, { label: "Y", flex: 1 }, { label: "U", flex: 1 }, { label: "I", flex: 1 },
        { label: "O", flex: 1 }, { label: "P", flex: 1 }, { label: "[", flex: 1 }, { label: "]", flex: 1 },
        { label: "\\", flex: 1 }
    ],
    // Row 4: Caps / Home Row
    [
        { label: "caps lock", cls: "key-caps", flex: 1.9 },
        { label: "A", flex: 1 }, { label: "S", flex: 1 }, { label: "D", flex: 1 }, { label: "F", flex: 1 },
        { label: "G", flex: 1 }, { label: "H", flex: 1 }, { label: "J", flex: 1 }, { label: "K", flex: 1 },
        { label: "L", flex: 1 }, { label: ";", flex: 1 }, { label: "'", flex: 1 },
        { label: "return", cls: "key-return", flex: 1.9 }
    ],
    // Row 5: Shift / Bottom Letters
    [
        { label: "shift", cls: "key-shift", flex: 2.3 },
        { label: "Z", flex: 1 }, { label: "X", flex: 1 }, { label: "C", flex: 1 }, { label: "V", flex: 1 },
        { label: "B", flex: 1 }, { label: "N", flex: 1 }, { label: "M", flex: 1 }, { label: ",", flex: 1 },
        { label: ".", flex: 1 }, { label: "/", flex: 1 },
        { label: "shift", cls: "key-shift", flex: 2.3 }
    ],
    // Row 6: Modifiers & Spacebar
    [
        { label: "fn", flex: 1 },
        { label: "control", flex: 1.1 },
        { label: "option", flex: 1.1 },
        { label: "command", cls: "key-cmd", flex: 1.4 },
        { label: "", cls: "key-space", flex: 5.5 },
        { label: "command", cls: "key-cmd", flex: 1.4 },
        { label: "option", flex: 1.1 },
        { label: "◀", cls: "key-arrow", flex: 0.9 },
        { label: "▲", cls: "key-arrow", flex: 0.9 },
        { label: "▼", cls: "key-arrow", flex: 0.9 },
        { label: "▶", cls: "key-arrow", flex: 0.9 }
    ]
];

function buildKeyboard(containerEl, isInteractive = false) {
    if (!containerEl) return;
    containerEl.innerHTML = '';

    macbookKeyRows.forEach((row) => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'kb-row';

        row.forEach((k) => {
            const keyDiv = document.createElement('div');
            keyDiv.className = `key ${k.cls || ''} ${isInteractive ? 'ik-key' : ''}`.trim();
            keyDiv.style.flex = (k.flex || 1).toString();
            keyDiv.setAttribute('data-key', (k.label || ' ').toLowerCase());
            keyDiv.textContent = k.label;
            rowDiv.appendChild(keyDiv);
        });

        containerEl.appendChild(rowDiv);
    });
}

function initKeyboards() {
    buildKeyboard(document.getElementById('hero-keyboard'), false);
    buildKeyboard(document.getElementById('transition-keyboard'), false);

    // Subtle ambient backlight ripple on hero keyboard
    const heroKeys = document.querySelectorAll('#hero-keyboard .key');
    if (heroKeys.length) {
        setInterval(() => {
            const randIdx = Math.floor(Math.random() * heroKeys.length);
            const key = heroKeys[randIdx];
            key.classList.add('pressed');
            setTimeout(() => key.classList.remove('pressed'), 250);
        }, 850);
    }
}

/* ============================================================
   6. SCROLL-DRIVEN NOTEBOOK TRANSITION
   Phase 1 (0 to 0.3): Lid folds closed (108deg -> 0deg)
   Phase 2 (0.3 to 0.7): Spins 360deg along Y-axis showing Matte Silver unibody
   Phase 3 (0.7 to 1.0): Lid reopens (0deg -> 108deg) revealing About Me
   ============================================================ */
function initScrollTransition() {
    const transitionSection = document.getElementById('notebook-transition');
    const transitionLid = document.getElementById('transition-lid');
    const transitionBase = document.querySelector('.transition-nb');
    const scrollBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const statNums = document.querySelectorAll('.stat-num');
    let statsAnimated = false;

    if (!transitionSection || !transitionLid || !transitionBase) return;

    function handleScroll() {
        const scrollTop = window.scrollY || window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const overallProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        // Update top progress bar
        if (scrollBar) {
            scrollBar.style.width = `${Math.min(100, Math.max(0, overallProgress))}%`;
        }

        // Navbar blur state
        if (navbar) {
            if (scrollTop > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        }

        // Hero notebook folds closed on scroll
        const heroRig = document.getElementById('hero-notebook-rig');
        const heroLid = document.getElementById('notebook-lid');
        const heroToggleText = document.getElementById('nb-toggle-text');
        if (heroLid && heroRig && !heroRig.classList.contains('manual-toggle')) {
            if (scrollTop < 400) {
                const p = Math.min(1, Math.max(0, (scrollTop - 40) / 220));
                // Folds from -12deg (open) to -175deg (closed flat on keyboard)
                const lidAngle = -12 - p * 163;
                heroLid.style.transform = `rotateX(${lidAngle}deg) translateZ(${p * 8}px)`;
                if (p > 0.7) {
                    heroRig.classList.add('closed');
                    if (heroToggleText) heroToggleText.textContent = "Noudbukni ochish";
                } else {
                    heroRig.classList.remove('closed');
                    if (heroToggleText) heroToggleText.textContent = "Noudbukni yopish";
                }
            }
        }

        // Transition section kinematics
        const rect = transitionSection.getBoundingClientRect();
        const sectionHeight = transitionSection.offsetHeight - window.innerHeight;
        
        if (sectionHeight > 0 && rect.top <= 0 && rect.bottom >= window.innerHeight) {
            const progress = Math.min(1, Math.max(0, -rect.top / sectionHeight));

            const aboutScreen = document.getElementById('about-screen');

            if (progress <= 0.3) {
                // PHASE 1: Folding closed over keyboard (-12deg -> -175deg)
                const p = progress / 0.3; // 0 -> 1
                const lidAngle = -12 - p * 163;
                transitionLid.style.transform = `rotateX(${lidAngle}deg) translateZ(${p * 8}px)`;
                transitionBase.style.transform = `rotateX(${15 - p * 5}deg) rotateY(${p * -5}deg)`;
                if (aboutScreen) aboutScreen.classList.remove('visible');
            } else if (progress <= 0.7) {
                // PHASE 2: Lid completely closed, laptop spins 360deg showing Matte Silver back & edges
                const p = (progress - 0.3) / 0.4; // 0 -> 1
                transitionLid.style.transform = `rotateX(-175deg) translateZ(8px)`;
                const spinY = p * 360;
                const tiltX = 10 + Math.sin(p * Math.PI) * 15;
                transitionBase.style.transform = `rotateX(${tiltX}deg) rotateY(${spinY}deg)`;
                if (aboutScreen) aboutScreen.classList.remove('visible');
            } else {
                // PHASE 3: Reopening to reveal About Me (-175deg -> -12deg)
                const p = (progress - 0.7) / 0.3; // 0 -> 1
                const lidAngle = -175 + p * 163;
                transitionLid.style.transform = `rotateX(${lidAngle}deg) translateZ(${(1 - p) * 8}px)`;
                transitionBase.style.transform = `rotateX(${10 + p * 5}deg) rotateY(360deg)`;
                if (aboutScreen && p > 0.4) aboutScreen.classList.add('visible');

                // Animate stats counter
                if (p > 0.5 && !statsAnimated && statNums.length) {
                    statsAnimated = true;
                    statNums.forEach(num => {
                        const target = parseInt(num.getAttribute('data-count') || '0', 10);
                        animateCount(num, target, 1500);
                    });
                }
            }
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

function animateCount(el, target, duration) {
    let start = 0;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            el.textContent = target;
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start);
        }
    }, stepTime);
}

/* ============================================================
   7. INTERACTIVE CONTACT KEYBOARD (Types onto Laptop Screen)
   ============================================================ */
function initContactKeyboard() {
    const contactKb = document.getElementById('contact-keyboard');
    if (!contactKb) return;

    buildKeyboard(contactKb, true);

    const fields = {
        name: { input: document.getElementById('input-name'), val: "" },
        email: { input: document.getElementById('input-email'), val: "" },
        message: { input: document.getElementById('input-message'), val: "" }
    };

    let activeFieldName = 'name';
    const fieldOrder = ['name', 'email', 'message'];

    function updateActiveField(newField) {
        if (!fields[newField]) return;
        activeFieldName = newField;

        // Update UI active styles & cursor
        document.querySelectorAll('.msg-field').forEach(f => f.classList.remove('active-field'));
        document.querySelectorAll('.msg-cursor').forEach(c => c.classList.remove('blink'));

        const fieldEl = document.getElementById(`field-${activeFieldName}`);
        if (fieldEl) fieldEl.classList.add('active-field');

        const curEl = fields[activeFieldName].input.querySelector('.msg-cursor');
        if (curEl) curEl.classList.add('blink');
    }

    // Click on input fields switches focus
    Object.keys(fields).forEach(key => {
        const el = document.getElementById(`field-${key}`);
        if (el) {
            el.addEventListener('click', () => updateActiveField(key));
        }
    });

    updateActiveField('name');

    function renderField(key) {
        const obj = fields[key];
        if (!obj || !obj.input) return;
        const isBlinking = activeFieldName === key ? 'blink' : '';
        obj.input.innerHTML = `${escapeHtml(obj.val)}<span class="msg-cursor ${isBlinking}">|</span>`;
    }

    function escapeHtml(text) {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    function handleKeyInput(char) {
        const cur = fields[activeFieldName];
        if (!cur) return;

        if (char === 'delete' || char === 'backspace') {
            if (cur.val.length > 0) {
                cur.val = cur.val.slice(0, -1);
                renderField(activeFieldName);
            }
        } else if (char === 'return' || char === 'enter') {
            const idx = fieldOrder.indexOf(activeFieldName);
            if (idx < fieldOrder.length - 1) {
                updateActiveField(fieldOrder[idx + 1]);
            } else {
                handleSend();
            }
        } else if (char === 'tab') {
            const idx = fieldOrder.indexOf(activeFieldName);
            updateActiveField(fieldOrder[(idx + 1) % fieldOrder.length]);
        } else if (char === ' ' || char === 'space') {
            cur.val += ' ';
            renderField(activeFieldName);
        } else if (char.length === 1) {
            cur.val += char;
            renderField(activeFieldName);
        }
    }

    // Virtual keyboard mouse click handler
    contactKb.addEventListener('click', (e) => {
        const keyEl = e.target.closest('.key');
        if (!keyEl) return;

        // Visual press effect
        keyEl.classList.add('pressed');
        setTimeout(() => keyEl.classList.remove('pressed'), 180);

        const keyVal = keyEl.getAttribute('data-key');
        if (keyVal === 'delete') {
            handleKeyInput('delete');
        } else if (keyVal === 'return') {
            handleKeyInput('return');
        } else if (keyVal === 'tab') {
            handleKeyInput('tab');
        } else if (keyVal === ' ' || keyEl.classList.contains('key-space')) {
            handleKeyInput(' ');
        } else if (keyVal && keyVal.length === 1) {
            handleKeyInput(keyVal);
        }
    });

    // Physical keyboard listener when user types anywhere in contact section
    window.addEventListener('keydown', (e) => {
        // Only capture when viewing contact section
        const contactSec = document.getElementById('contact');
        if (!contactSec) return;
        const rect = contactSec.getBoundingClientRect();
        if (rect.top > window.innerHeight || rect.bottom < 0) return;

        if (['Control', 'Alt', 'Meta', 'Shift', 'CapsLock'].includes(e.key)) return;

        // Highlight matching virtual key
        const pressedKey = e.key.toLowerCase();
        let virtualKey = null;

        if (e.key === ' ') {
            virtualKey = contactKb.querySelector('.key-space');
        } else if (e.key === 'Backspace') {
            virtualKey = contactKb.querySelector('.key-delete');
        } else if (e.key === 'Enter') {
            virtualKey = contactKb.querySelector('.key-return');
        } else if (e.key === 'Tab') {
            virtualKey = contactKb.querySelector('.key-tab');
        } else {
            virtualKey = contactKb.querySelector(`[data-key="${pressedKey}"]`);
        }

        if (virtualKey) {
            virtualKey.classList.add('pressed');
            setTimeout(() => virtualKey.classList.remove('pressed'), 180);
        }

        if (e.key === 'Backspace') {
            e.preventDefault();
            handleKeyInput('delete');
        } else if (e.key === 'Enter') {
            e.preventDefault();
            handleKeyInput('return');
        } else if (e.key === 'Tab') {
            e.preventDefault();
            handleKeyInput('tab');
        } else if (e.key.length === 1) {
            handleKeyInput(e.key);
        }
    });

    // Send Button logic
    const sendBtn = document.getElementById('send-btn');
    const toast = document.getElementById('toast');
    const statusEl = document.getElementById('msg-status');

    function handleSend() {
        const name = fields.name.val.trim();
        const email = fields.email.val.trim();
        const message = fields.message.val.trim();

        if (!name || !message) {
            if (statusEl) {
                statusEl.innerHTML = `<span class="status-dot" style="background:#ef4444"></span> Maydonlarni to'ldiring!`;
                setTimeout(() => {
                    statusEl.innerHTML = `<span class="status-dot"></span> Tayyor`;
                }, 2500);
            }
            return;
        }

        if (sendBtn) {
            sendBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...`;
            sendBtn.disabled = true;
        }

        setTimeout(() => {
            // Success
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 4000);
            }

            if (statusEl) {
                statusEl.innerHTML = `<span class="status-dot" style="background:#10b981"></span> Yuborildi!`;
            }

            // Create mailto link for user convenience
            const mailto = `mailto:topqonboyev@gmail.com?subject=Portfolio xabari: ${encodeURIComponent(name)}&body=${encodeURIComponent(message + "\n\nEmail: " + email)}`;
            window.open(mailto, '_blank');

            // Reset
            fields.name.val = "";
            fields.email.val = "";
            fields.message.val = "";
            renderField('name');
            renderField('email');
            renderField('message');
            updateActiveField('name');

            if (sendBtn) {
                sendBtn.innerHTML = `<i class="fas fa-paper-plane"></i> Yuborish`;
                sendBtn.disabled = false;
            }
        }, 900);
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', handleSend);
    }
}

/* ============================================================
   8. NAVIGATION & MOBILE MENU
   ============================================================ */
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
            });
        });
    }

    // Smooth scroll for nav links & active state highlight
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { passive: true });
}
