/**
 * Topqonboyev Umurzoq — Portfolio Core Script
 * Modular IIFE architecture:
 * - Preloader & Theme Switcher (Dark/Light)
 * - Live Uzbekistan Clock & Desktop Custom Cursor
 * - GPU-friendly Particles & Typing Effect
 * - Interactive Code Editor (HTML/CSS/JS)
 * - Spring-Damped 3D MacBook Pro Engine + Single rAF Scroll Coordinator
 * - Interactive Terminal, Skill & Project Filters, Project & CV Modals
 * - Validated Dual-Mode Contact (3D Keyboard + Native Form) with Honest Delivery
 */

(() => {
    'use strict';

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = reduceMotionQuery.matches;
    if (typeof reduceMotionQuery.addEventListener === 'function') {
        reduceMotionQuery.addEventListener('change', (e) => {
            reduceMotion = e.matches;
        });
    }

    const EMAIL_ADDRESS = 'topqonboyev@gmail.com';

    /* ============================================================
       SHARED TOAST & CLIPBOARD HELPERS
       ============================================================ */
    let toastTimer = null;
    function showToast(message, variant = 'success') {
        const toast = document.getElementById('toast');
        const msgEl = document.getElementById('toast-message');
        const iconEl = document.getElementById('toast-icon');
        if (!toast || !msgEl) return;

        msgEl.textContent = message;
        toast.classList.remove('is-info', 'is-error');
        if (variant === 'info') {
            toast.classList.add('is-info');
            if (iconEl) iconEl.className = 'fas fa-circle-info';
        } else if (variant === 'error') {
            toast.classList.add('is-error');
            if (iconEl) iconEl.className = 'fas fa-exclamation-circle';
        } else {
            if (iconEl) iconEl.className = 'fas fa-check-circle';
        }

        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 3800);
    }

    async function copyToClipboard(text) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                return true;
            }
        } catch (_) {
            // Fallback below
        }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return ok;
        } catch (_) {
            return false;
        }
    }

    /* ============================================================
       1. PRELOADER
       ============================================================ */
    function initLoader() {
        const loader = document.getElementById('loader');
        if (!loader) return;

        let hidden = false;
        const hideLoader = () => {
            if (hidden) return;
            hidden = true;
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 520);
        };

        if (document.readyState === 'complete') {
            setTimeout(hideLoader, 450);
        } else {
            window.addEventListener('load', () => setTimeout(hideLoader, 500), { once: true });
        }
        setTimeout(hideLoader, 2000);
    }

    /* ============================================================
       2. THEME SWITCHER (DARK / LIGHT)
       ============================================================ */
    function setTheme(theme) {
        const root = document.documentElement;
        const icon = document.getElementById('theme-icon');
        const metaTheme = document.querySelector('meta[name="theme-color"]');

        root.setAttribute('data-theme', theme);
        if (icon) {
            icon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
        }
        if (metaTheme) {
            metaTheme.setAttribute('content', theme === 'light' ? '#f5f3f5' : '#0d0407');
        }
        try {
            localStorage.setItem('portfolio-theme', theme);
        } catch (_) {
            // Ignore storage restrictions
        }
    }

    function initTheme() {
        const toggleBtn = document.getElementById('theme-toggle');
        let saved = 'dark';
        try {
            const stored = localStorage.getItem('portfolio-theme');
            if (stored === 'light' || stored === 'dark') {
                saved = stored;
            }
        } catch (_) {
            // Default to dark
        }
        setTheme(saved);

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme') || 'dark';
                setTheme(current === 'dark' ? 'light' : 'dark');
            });
        }
    }

    /* ============================================================
       3. LIVE UZBEKISTAN CLOCK
       ============================================================ */
    function initClock() {
        const clockEl = document.getElementById('clock-time');
        if (!clockEl) return;

        const formatter = new Intl.DateTimeFormat('uz-UZ', {
            timeZone: 'Asia/Tashkent',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        const update = () => {
            try {
                clockEl.textContent = formatter.format(new Date());
            } catch (_) {
                const now = new Date();
                clockEl.textContent = now.toTimeString().slice(0, 8);
            }
        };

        update();
        let timer = setInterval(update, 1000);
        document.addEventListener('visibilitychange', () => {
            clearInterval(timer);
            if (!document.hidden) {
                update();
                timer = setInterval(update, 1000);
            }
        });
    }

    /* ============================================================
       4. CUSTOM DESKTOP CURSOR
       ============================================================ */
    function initCustomCursor() {
        if (reduceMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const dot = document.getElementById('cursor-dot');
        const ring = document.getElementById('cursor-ring');
        if (!dot || !ring) return;

        let mx = -100;
        let my = -100;
        let rx = -100;
        let ry = -100;
        let visible = false;
        let rafId = null;

        const render = () => {
            rafId = null;
            rx += (mx - rx) * 0.18;
            ry += (my - ry) * 0.18;
            dot.style.transform = `translate3d(${mx - 3.5}px, ${my - 3.5}px, 0)`;
            ring.style.transform = `translate3d(${rx - ring.offsetWidth / 2}px, ${ry - ring.offsetHeight / 2}px, 0)`;
            if (visible && (Math.abs(mx - rx) > 0.3 || Math.abs(my - ry) > 0.3)) {
                rafId = requestAnimationFrame(render);
            }
        };

        window.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            if (!visible) {
                visible = true;
                rx = mx;
                ry = my;
                dot.style.opacity = '1';
                ring.style.opacity = '1';
            }
            if (!rafId) rafId = requestAnimationFrame(render);

            const interactive = e.target.closest('a, button, input, textarea, .ik-key, .msg-input, [role="tab"]');
            ring.classList.toggle('active', Boolean(interactive));
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            visible = false;
            dot.style.opacity = '0';
            ring.style.opacity = '0';
        });
    }

    /* ============================================================
       5. BACKGROUND PARTICLES
       ============================================================ */
    function initParticles() {
        const container = document.getElementById('particles');
        if (!container || reduceMotion) return;
        // GPU sand engine replaces the DOM particles; only fall back to them without WebGL
        if (document.documentElement.classList.contains('webgl-sand')) return;

        const colors = [
            'rgba(123, 80, 84, 0.45)',
            'rgba(192, 132, 252, 0.38)',
            'rgba(220, 224, 227, 0.32)',
            'rgba(244, 114, 182, 0.28)'
        ];

        const count = window.innerWidth < 768 ? 16 : 32;
        const frag = document.createDocumentFragment();

        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = (Math.random() * 3.5 + 1.5).toFixed(1);
            const color = colors[i % colors.length];

            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.background = color;
            p.style.left = `${(Math.random() * 100).toFixed(2)}%`;
            p.style.top = `${(Math.random() * 100).toFixed(2)}%`;
            p.style.setProperty('--tx1', `${(Math.random() * 36 - 18).toFixed(1)}px`);
            p.style.setProperty('--ty1', `${(Math.random() * -45 - 12).toFixed(1)}px`);
            p.style.setProperty('--tx2', `${(Math.random() * 48 - 24).toFixed(1)}px`);
            p.style.setProperty('--ty2', `${(Math.random() * -90 - 20).toFixed(1)}px`);
            p.style.setProperty('--dur', `${(Math.random() * 14 + 12).toFixed(1)}s`);
            p.style.setProperty('--delay', `${(Math.random() * 4).toFixed(1)}s`);
            frag.appendChild(p);
        }
        container.appendChild(frag);
    }

    /* ============================================================
       6. HERO TYPING EFFECT
       ============================================================ */
    function initTyping() {
        const typedTextEl = document.getElementById('typed-text');
        if (!typedTextEl) return;

        const phrases = [
            'Frontend dasturchisi',
            'Muammolarni yechishni yoqtiraman',
            'HTML5, CSS3 & JavaScript',
            'Python & C++ algoritmlari',
            'Interaktiv 3D veb-interfeyslar'
        ];

        if (reduceMotion) {
            typedTextEl.textContent = phrases[0];
            return;
        }

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let timer = null;

        const step = () => {
            if (document.hidden) {
                timer = setTimeout(step, 500);
                return;
            }
            const current = phrases[phraseIndex];
            let delay = 75;

            if (isDeleting) {
                charIndex--;
                typedTextEl.textContent = current.substring(0, charIndex);
                delay = 36;
            } else {
                charIndex++;
                typedTextEl.textContent = current.substring(0, charIndex);
                delay = 72;
            }

            if (!isDeleting && charIndex === current.length) {
                isDeleting = true;
                delay = 2100;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 450;
            }

            timer = setTimeout(step, delay);
        };

        step();
    }

    /* ============================================================
       7. CODE EDITOR INSIDE HERO 3D MACBOOK
       ============================================================ */
    const codeSnippets = {
        html: {
            lang: 'HTML5',
            lines: [
                '<span class="comment">&lt;!-- Topqonboyev Umurzoq · Portfolio --&gt;</span>',
                '<span class="tag">&lt;!DOCTYPE <span class="attr">html</span>&gt;</span>',
                '<span class="tag">&lt;html <span class="attr">lang</span>=<span class="str">"uz"</span>&gt;</span>',
                '<span class="tag">&lt;body&gt;</span>',
                '  <span class="tag">&lt;main <span class="attr">class</span>=<span class="str">"portfolio"</span>&gt;</span>',
                '    <span class="tag">&lt;h1&gt;</span>Topqonboyev Umurzoq<span class="tag">&lt;/h1&gt;</span>',
                '    <span class="tag">&lt;p <span class="attr">class</span>=<span class="str">"role"</span>&gt;</span>Frontend &amp; Software Dev<span class="tag">&lt;/p&gt;</span>',
                '    <span class="tag">&lt;span&gt;</span>// Muammolarni yechishni yoqtiraman<span class="tag">&lt;/span&gt;</span>',
                '    <span class="tag">&lt;div <span class="attr">class</span>=<span class="str">"stack"</span>&gt;</span>HTML · CSS · JS · Python · C++<span class="tag">&lt;/div&gt;</span>',
                '  <span class="tag">&lt;/main&gt;</span>',
                '<span class="tag">&lt;/body&gt;</span>',
                '<span class="tag">&lt;/html&gt;</span>'
            ]
        },
        css: {
            lang: 'CSS3',
            lines: [
                '<span class="comment">/* Matte Silver &amp; Velvet Theme */</span>',
                '<span class="class">:root</span> {',
                '  <span class="prop">--silver</span>: <span class="val">#dce0e3</span>;',
                '  <span class="prop">--burgundy</span>: <span class="val">#3b2326</span>;',
                '  <span class="prop">--accent</span>: <span class="val">#c084fc</span>;',
                '}',
                '',
                '<span class="class">.macbook-3d</span> {',
                '  <span class="prop">transform-style</span>: <span class="val">preserve-3d</span>;',
                '  <span class="prop">perspective</span>: <span class="val">1700px</span>;',
                '  <span class="prop">will-change</span>: <span class="val">transform</span>;',
                '}'
            ]
        },
        js: {
            lang: 'JavaScript',
            lines: [
                '<span class="comment">// Topqonboyev Umurzoq · Core</span>',
                '<span class="keyword">const</span> developer = {',
                '  name: <span class="str">"Topqonboyev Umurzoq"</span>,',
                '  location: <span class="str">"O\'zbekiston"</span>,',
                '  stack: [<span class="str">"JS"</span>, <span class="str">"CSS3"</span>, <span class="str">"Python"</span>, <span class="str">"C++"</span>],',
                '  handle: <span class="str">"@topqonboyev"</span>',
                '};',
                '',
                '<span class="keyword">function</span> <span class="function">solveProblem</span>(task) {',
                '  <span class="keyword">return</span> optimize(cleanArchitecture(task));',
                '}'
            ]
        }
    };

    function initCodeEditor() {
        const tabs = document.querySelectorAll('.editor-tab');
        const lineNumbersEl = document.getElementById('line-numbers');
        const codeContentEl = document.getElementById('code-content');
        const langLabel = document.getElementById('editor-lang-label');
        if (!tabs.length || !lineNumbersEl || !codeContentEl) return;

        function renderCode(key) {
            const snippet = codeSnippets[key] || codeSnippets.html;
            let nums = '';
            for (let i = 1; i <= snippet.lines.length; i++) {
                nums += `${i}<br>`;
            }
            lineNumbersEl.innerHTML = nums;
            codeContentEl.innerHTML = snippet.lines
                .map((line, idx) => `<div class="code-line" style="animation-delay:${(idx * 0.025).toFixed(3)}s">${line || '&nbsp;'}</div>`)
                .join('');
            if (langLabel) langLabel.textContent = snippet.lang;
        }

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                tabs.forEach((t) => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                renderCode(tab.getAttribute('data-tab') || 'html');
            });
        });

        renderCode('html');
    }

    /* ============================================================
       8. 3D MACBOOK ENGINE & SINGLE rAF SCROLL COORDINATOR
       ============================================================ */
    const LID_OPEN = 14;
    const LID_CLOSED = -90;
    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const rigs = [];
    let rigLoopId = null;

    function createRig(el, init) {
        const rig = {
            el,
            lid: init.lid,
            lidV: 0,
            lidT: init.lid,
            rx: init.rx,
            rxT: init.rx,
            ry: init.ry,
            ryT: init.ry,
            float: Boolean(init.float),
            closed: false,
            update: null
        };
        rigs.push(rig);
        return rig;
    }

    function startRigLoop() {
        if (rigLoopId !== null || !rigs.length) return;
        let last = performance.now();

        const frame = (now) => {
            if (document.hidden) {
                rigLoopId = null;
                return;
            }
            const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
            last = now;
            const k = 1 - Math.exp(-dt * 8);

            for (let i = 0; i < rigs.length; i++) {
                const r = rigs[i];
                if (r.update) r.update();

                if (reduceMotion) {
                    r.lid = r.lidT;
                    r.lidV = 0;
                    r.rx = r.rxT;
                    r.ry = r.ryT;
                } else {
                    // Tuned spring-damped MacBook hinge physics
                    r.lidV += ((r.lidT - r.lid) * 105 - r.lidV * 13) * dt;
                    r.lid += r.lidV * dt;
                    r.rx += (r.rxT - r.rx) * k;
                    r.ry += (r.ryT - r.ry) * k;
                }

                const lid = Math.min(30, Math.max(LID_CLOSED, r.lid));
                const open = clamp01((lid - LID_CLOSED) / (LID_OPEN - LID_CLOSED));
                const fy = r.float && !reduceMotion ? Math.sin((now / 1000) * 1.15) * 4.5 * open : 0;

                const s = r.el.style;
                s.setProperty('--lid', `${lid.toFixed(2)}deg`);
                s.setProperty('--rx', `${r.rx.toFixed(2)}deg`);
                s.setProperty('--ry', `${r.ry.toFixed(2)}deg`);
                s.setProperty('--fy', `${fy.toFixed(2)}px`);
                s.setProperty('--glow', Math.pow(open, 1.45).toFixed(3));
                s.setProperty('--sheen', `${(50 + Math.sin((r.ry * Math.PI) / 180) * 42).toFixed(1)}%`);
                s.setProperty('--sh', (0.88 + open * 0.12).toFixed(3));
            }

            rigLoopId = requestAnimationFrame(frame);
        };

        rigLoopId = requestAnimationFrame(frame);
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && rigs.length && rigLoopId === null) {
            startRigLoop();
        }
    });

    function initHeroLaptop() {
        const toggleBtn = document.getElementById('hero-laptop-toggle');
        const toggleText = document.getElementById('nb-toggle-text');
        const heroRigEl = document.getElementById('hero-notebook-rig');
        if (!heroRigEl) return null;

        const rig = createRig(heroRigEl, { lid: LID_OPEN, rx: -20, ry: -18, float: true });
        let manual = null;
        let manualUntil = 0;

        const updateToggleUI = (closed) => {
            if (!toggleBtn || !toggleText) return;
            toggleBtn.setAttribute('aria-pressed', String(closed));
            const icon = toggleBtn.querySelector('i');
            if (icon) icon.className = closed ? 'fas fa-undo' : 'fas fa-laptop';
            toggleText.textContent = closed ? 'Noudbukni ochish' : 'Noudbukni yopish';
        };

        rig.update = () => {
            let closed;
            let p;
            if (manual !== null && performance.now() < manualUntil) {
                closed = manual;
                p = manual ? 1 : 0;
            } else {
                manual = null;
                const y = window.scrollY || 0;
                p = easeIO(clamp01((y - 40) / 240));
                closed = p > 0.7;
            }
            rig.lidT = LID_OPEN + (LID_CLOSED - LID_OPEN) * p;
            heroRigEl.classList.toggle('closed', closed);
            if (rig.closed !== closed) {
                rig.closed = closed;
                updateToggleUI(closed);
            }
        };

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                manual = !rig.closed;
                manualUntil = performance.now() + 4000;
            });
        }

        if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            window.addEventListener('mousemove', (e) => {
                if ((window.scrollY || 0) > window.innerHeight) return;
                const nx = e.clientX / window.innerWidth - 0.5;
                const ny = e.clientY / window.innerHeight - 0.5;
                rig.ryT = -18 + nx * 20;
                rig.rxT = -20 + ny * -10;
            }, { passive: true });
        }

        return rig;
    }

    function animateCount(el, target, duration) {
        if (reduceMotion) {
            el.textContent = String(target);
            return;
        }
        const start = performance.now();
        const tick = (now) => {
            const p = clamp01((now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }

    function initScrollCoordinator() {
        const transitionSection = document.getElementById('notebook-transition');
        const transitionNb = document.querySelector('.transition-nb');
        const captionBadge = document.getElementById('caption-badge');
        const scrollBar = document.getElementById('scroll-progress');
        const navbar = document.getElementById('navbar');
        const backToTop = document.getElementById('back-to-top');
        const aboutScreen = document.getElementById('about-screen');
        const statNums = document.querySelectorAll('.stat-num');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('main > section[id]');

        const transitionRig = transitionNb
            ? createRig(transitionNb, { lid: LID_OPEN, rx: -20, ry: -18 })
            : null;
        let statsAnimated = false;

        function timeline(p) {
            if (p <= 0.3) {
                return {
                    lid: LID_OPEN + (LID_CLOSED - LID_OPEN) * easeIO(p / 0.3),
                    spin: 0,
                    tilt: 0,
                    stage: '01 · Noutbuk yopilmoqda'
                };
            }
            if (p <= 0.7) {
                const q = (p - 0.3) / 0.4;
                return {
                    lid: LID_CLOSED,
                    spin: easeIO(q),
                    tilt: Math.sin(q * Math.PI),
                    stage: '02 · 360° Korpus ko‘rinishi'
                };
            }
            return {
                lid: LID_CLOSED + (LID_OPEN - LID_CLOSED) * easeIO((p - 0.7) / 0.3),
                spin: 1,
                tilt: 0,
                stage: '03 · Men haqimda'
            };
        }

        let scrollScheduled = false;

        const processScroll = () => {
            scrollScheduled = false;
            const scrollTop = window.scrollY || window.pageYOffset || 0;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const overall = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

            if (scrollBar) {
                scrollBar.style.width = `${overall.toFixed(1)}%`;
                scrollBar.setAttribute('aria-valuenow', String(Math.round(overall)));
            }
            if (navbar) navbar.classList.toggle('scrolled', scrollTop > 40);
            if (backToTop) backToTop.classList.toggle('visible', scrollTop > 450);

            // Active navigation section
            let currentId = 'hero';
            for (let i = 0; i < sections.length; i++) {
                const sec = sections[i];
                if (sec.id === 'notebook-transition') continue;
                const top = sec.offsetTop - 140;
                if (scrollTop >= top) currentId = sec.id;
            }
            navLinks.forEach((link) => {
                const active = link.getAttribute('data-section') === currentId;
                link.classList.toggle('active', active);
                if (active) link.setAttribute('aria-current', 'page');
                else link.removeAttribute('aria-current');
            });

            // 3D Scroll transition rig
            if (transitionRig && transitionSection) {
                const rect = transitionSection.getBoundingClientRect();
                const span = transitionSection.offsetHeight - window.innerHeight;
                const p = span > 0 ? clamp01(-rect.top / span) : 0;
                const t = timeline(p);

                transitionRig.lidT = t.lid;
                transitionRig.ryT = -18 + (reduceMotion ? 0 : 360 * t.spin);
                transitionRig.rxT = -20 - (reduceMotion ? 0 : t.tilt * 14);

                if (captionBadge) captionBadge.textContent = t.stage;
                if (aboutScreen) aboutScreen.classList.toggle('visible', p > 0.78);
                if (p > 0.82 && !statsAnimated && statNums.length) {
                    statsAnimated = true;
                    statNums.forEach((num) => {
                        animateCount(num, parseInt(num.getAttribute('data-count') || '0', 10), 1300);
                    });
                }
            }
        };

        const onScroll = () => {
            if (!scrollScheduled) {
                scrollScheduled = true;
                requestAnimationFrame(processScroll);
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        processScroll();
        startRigLoop();
    }

    /* ============================================================
       9. MACBOOK CHICLET KEYBOARD GENERATOR
       ============================================================ */
    const macbookKeyRows = [
        [
            { label: 'esc', cls: 'key-esc', flex: 1.2 },
            { label: 'F1', flex: 1 }, { label: 'F2', flex: 1 }, { label: 'F3', flex: 1 }, { label: 'F4', flex: 1 },
            { label: 'F5', flex: 1 }, { label: 'F6', flex: 1 }, { label: 'F7', flex: 1 }, { label: 'F8', flex: 1 },
            { label: 'F9', flex: 1 }, { label: 'F10', flex: 1 }, { label: 'F11', flex: 1 }, { label: 'F12', flex: 1 },
            { label: '⏻', cls: 'key-touchid', flex: 1.2 }
        ],
        [
            { label: '~', flex: 1 }, { label: '1', flex: 1 }, { label: '2', flex: 1 }, { label: '3', flex: 1 },
            { label: '4', flex: 1 }, { label: '5', flex: 1 }, { label: '6', flex: 1 }, { label: '7', flex: 1 },
            { label: '8', flex: 1 }, { label: '9', flex: 1 }, { label: '0', flex: 1 }, { label: '-', flex: 1 },
            { label: '=', flex: 1 }, { label: 'delete', cls: 'key-delete', flex: 1.8 }
        ],
        [
            { label: 'tab', cls: 'key-tab', flex: 1.6 },
            { label: 'Q', flex: 1 }, { label: 'W', flex: 1 }, { label: 'E', flex: 1 }, { label: 'R', flex: 1 },
            { label: 'T', flex: 1 }, { label: 'Y', flex: 1 }, { label: 'U', flex: 1 }, { label: 'I', flex: 1 },
            { label: 'O', flex: 1 }, { label: 'P', flex: 1 }, { label: '[', flex: 1 }, { label: ']', flex: 1 },
            { label: '\\', flex: 1 }
        ],
        [
            { label: 'caps lock', cls: 'key-caps', flex: 1.9 },
            { label: 'A', flex: 1 }, { label: 'S', flex: 1 }, { label: 'D', flex: 1 }, { label: 'F', flex: 1 },
            { label: 'G', flex: 1 }, { label: 'H', flex: 1 }, { label: 'J', flex: 1 }, { label: 'K', flex: 1 },
            { label: 'L', flex: 1 }, { label: ';', flex: 1 }, { label: "'", flex: 1 },
            { label: 'return', cls: 'key-return', flex: 1.9 }
        ],
        [
            { label: 'shift', cls: 'key-shift', flex: 2.3 },
            { label: 'Z', flex: 1 }, { label: 'X', flex: 1 }, { label: 'C', flex: 1 }, { label: 'V', flex: 1 },
            { label: 'B', flex: 1 }, { label: 'N', flex: 1 }, { label: 'M', flex: 1 }, { label: ',', flex: 1 },
            { label: '.', flex: 1 }, { label: '/', flex: 1 },
            { label: 'shift', cls: 'key-shift', flex: 2.3 }
        ],
        [
            { label: 'fn', flex: 1 },
            { label: 'ctrl', flex: 1.1 },
            { label: 'opt', flex: 1.1 },
            { label: 'cmd', cls: 'key-cmd', flex: 1.4 },
            { label: '', cls: 'key-space', flex: 5.5 },
            { label: 'cmd', cls: 'key-cmd', flex: 1.4 },
            { label: 'opt', flex: 1.1 },
            { label: '◀', cls: 'key-arrow', flex: 0.9 },
            { label: '▲', cls: 'key-arrow', flex: 0.9 },
            { label: '▼', cls: 'key-arrow', flex: 0.9 },
            { label: '▶', cls: 'key-arrow', flex: 0.9 }
        ]
    ];

    function buildKeyboard(containerEl, isInteractive = false) {
        if (!containerEl) return;
        containerEl.innerHTML = '';
        const frag = document.createDocumentFragment();

        macbookKeyRows.forEach((row) => {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'kb-row';

            row.forEach((k) => {
                const keyEl = document.createElement(isInteractive ? 'button' : 'div');
                if (isInteractive) {
                    keyEl.type = 'button';
                    keyEl.setAttribute('aria-label', k.label ? `Tugma ${k.label}` : 'Bo‘sh joy (Space)');
                }
                keyEl.className = `key ${k.cls || ''} ${isInteractive ? 'ik-key' : ''}`.trim();
                keyEl.style.flex = String(k.flex || 1);
                keyEl.setAttribute('data-key', (k.label || ' ').toLowerCase());
                keyEl.textContent = k.label;
                rowDiv.appendChild(keyEl);
            });

            frag.appendChild(rowDiv);
        });

        containerEl.appendChild(frag);
    }

    function initKeyboards() {
        buildKeyboard(document.getElementById('hero-keyboard'), false);
        buildKeyboard(document.getElementById('transition-keyboard'), false);

        const heroEl = document.getElementById('hero');
        const heroKeys = document.querySelectorAll('#hero-keyboard .key');
        if (!heroKeys.length || reduceMotion) return;

        let heroVisible = true;
        if ('IntersectionObserver' in window && heroEl) {
            const io = new IntersectionObserver((entries) => {
                heroVisible = entries[0].isIntersecting;
            }, { threshold: 0.1 });
            io.observe(heroEl);
        }

        setInterval(() => {
            if (document.hidden || !heroVisible) return;
            const key = heroKeys[Math.floor(Math.random() * heroKeys.length)];
            key.classList.add('pressed');
            setTimeout(() => key.classList.remove('pressed'), 220);
        }, 900);
    }

    /* ============================================================
       10. SCROLL REVEAL & SKILLS CATEGORY FILTER
       ============================================================ */
    function initScrollRevealAndSkills() {
        const reveals = document.querySelectorAll('.reveal');
        const skillsSection = document.getElementById('skills');
        const skillFills = document.querySelectorAll('.skill-fill');

        const fillBars = () => {
            skillFills.forEach((bar) => {
                const pct = bar.getAttribute('data-percent') || '0';
                bar.style.width = `${pct}%`;
            });
        };

        if ('IntersectionObserver' in window) {
            const revealObserver = new IntersectionObserver((entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });

            reveals.forEach((el) => revealObserver.observe(el));

            if (skillsSection) {
                const skillObserver = new IntersectionObserver((entries, obs) => {
                    if (entries[0].isIntersecting) {
                        fillBars();
                        obs.disconnect();
                    }
                }, { threshold: 0.2 });
                skillObserver.observe(skillsSection);
            }
        } else {
            reveals.forEach((el) => el.classList.add('visible'));
            fillBars();
        }

        // Skill category filter tabs
        const catBtns = document.querySelectorAll('.skill-cat-btn');
        const skillCards = document.querySelectorAll('#skills-grid .skill-card');
        catBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-skill-cat') || 'all';
                catBtns.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                skillCards.forEach((card) => {
                    const match = cat === 'all' || card.getAttribute('data-cat') === cat;
                    card.classList.toggle('hidden', !match);
                    if (match) card.classList.add('visible');
                });
            });
        });
    }

    /* ============================================================
       11. INTERACTIVE ABOUT TERMINAL
       ============================================================ */
    function initTerminal() {
        const form = document.getElementById('terminal-form');
        const input = document.getElementById('terminal-input');
        const history = document.getElementById('terminal-history');
        const body = document.getElementById('terminal-body');
        const helpBtn = document.getElementById('terminal-help-btn');
        if (!form || !input || !history || !body) return;

        const appendLine = (text, className) => {
            const div = document.createElement('div');
            div.className = `terminal-line ${className || ''}`.trim();
            div.textContent = text;
            history.appendChild(div);
        };

        const runCommand = (raw) => {
            const cmd = raw.trim().toLowerCase();
            if (!cmd) return;

            const cmdRow = document.createElement('div');
            cmdRow.className = 'terminal-line';
            const promptSpan = document.createElement('span');
            promptSpan.className = 't-prompt';
            promptSpan.textContent = '$';
            const textSpan = document.createElement('span');
            textSpan.className = 't-command';
            textSpan.textContent = raw.trim();
            cmdRow.append(promptSpan, textSpan);
            history.appendChild(cmdRow);

            if (cmd === 'clear') {
                history.innerHTML = '';
            } else if (cmd === 'help') {
                appendLine('Mavjud buyruqlar: whoami, skills, projects, contact, date, theme, clear', 't-output');
            } else if (cmd === 'whoami') {
                appendLine('Topqonboyev Umurzoq — Frontend & Software Developer (O‘zbekiston)', 't-output');
            } else if (cmd === 'skills') {
                appendLine('HTML5, CSS3/3D, JavaScript (ES6+), UI/UX, Python, C++, Algorithms, Git', 't-output');
            } else if (cmd === 'projects') {
                appendLine('1) High-Performance Data Engine (Python)  2) Custom Memory Allocator (C++20)  3) Distributed Task Queue (Backend)  4) Network Protocol Analyzer (C++)', 't-output');
            } else if (cmd === 'contact') {
                appendLine(`Email: ${EMAIL_ADDRESS} | Telegram: @topqonboyev | GitHub: github.com/topqonboyev`, 't-output');
            } else if (cmd === 'date') {
                appendLine(new Date().toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' }) + ' (UZT)', 't-output');
            } else if (cmd === 'theme') {
                const current = document.documentElement.getAttribute('data-theme') || 'dark';
                const next = current === 'dark' ? 'light' : 'dark';
                setTheme(next);
                appendLine(`Mavzu o'zgartirildi: ${next}`, 't-output');
            } else {
                appendLine(`Buyruq topilmadi: "${raw.trim()}". Yordam uchun "help" yozing.`, 't-output');
            }

            body.scrollTop = body.scrollHeight;
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            runCommand(input.value);
            input.value = '';
        });

        if (helpBtn) {
            helpBtn.addEventListener('click', () => {
                runCommand('help');
                input.focus();
            });
        }
    }

    /* ============================================================
       12. PROJECTS FILTER & DETAIL MODAL + CV MODAL
       ============================================================ */
    const PROJECTS_DATA = {
        'data-engine': {
            category: 'Python',
            title: 'High-Performance Data Engine',
            desc: "Katta hajmdagi ma'lumotlarni asinxron qayta ishlash va oqimli tahlil qilish uchun mo'ljallangan Python tizimi.",
            points: [
                'AsyncIO va FastAPI asosida bloklanmaydigan API oqimi',
                'Ma’lumotlarni partiyalab (batch) qayta ishlash arxitekturasi',
                'Live demo URL va skrinshotlar hozircha placeholder holatida'
            ],
            tags: ['Python', 'FastAPI', 'AsyncIO'],
            github: 'https://github.com/topqonboyev'
        },
        'memory-allocator': {
            category: 'C++',
            title: 'Custom Memory Allocator',
            desc: 'C++20 standartida yozilgan tezkor xotira ajratish va bo‘shatish (memory pool / slab) mexanizmi.',
            points: [
                'Fragmentatsiyani kamaytirish uchun blokli xotira boshqaruvi',
                'STL konteynerlari bilan moslashuvchan interfeys',
                'Live demo havolasi mavjud emas (tizim darajasidagi C++ loyiha)'
            ],
            tags: ['C++20', 'STL', 'Algorithms'],
            github: 'https://github.com/topqonboyev'
        },
        'task-queue': {
            category: 'Backend & Tizimlar',
            title: 'Distributed Task Queue',
            desc: 'Taqsimlangan tizimlar uchun Redis navbatiga asoslangan asinxron fon vazifalari menejeri.',
            points: [
                'Worker jarayonlari o‘rtasida vazifalarni balanslash',
                'Docker konteynerizatsiyasi orqali izolyatsiyalangan ishga tushirish',
                'Live demo URL va skrinshotlar hozircha placeholder holatida'
            ],
            tags: ['Python', 'Redis', 'Docker'],
            github: 'https://github.com/topqonboyev'
        },
        'protocol-analyzer': {
            category: 'C++',
            title: 'Network Protocol Analyzer',
            desc: 'Tarmoq paketlarini ko‘p oqimli (multithreading) muhitda real vaqt rejimida kuzatish va tahlil qilish vositasi.',
            points: [
                'Raw socket oqimlarini tezkor dekodlash',
                'Ko‘p oqimli (multithreading) paket filtrlash',
                'Live demo havolasi mavjud emas (konsol / C++ ilova)'
            ],
            tags: ['C++', 'Sockets', 'Multithreading'],
            github: 'https://github.com/topqonboyev'
        }
    };

    function bindModal(modalEl, closeBtns) {
        if (!modalEl) return { open: () => {}, close: () => {} };
        let lastTrigger = null;

        const close = () => {
            modalEl.classList.remove('open');
            modalEl.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        };

        const open = (trigger) => {
            lastTrigger = trigger || document.activeElement;
            modalEl.classList.add('open');
            modalEl.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            const firstClose = closeBtns[0];
            if (firstClose) firstClose.focus();
        };

        closeBtns.forEach((btn) => {
            if (btn) btn.addEventListener('click', close);
        });

        modalEl.addEventListener('click', (e) => {
            if (e.target === modalEl) close();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalEl.classList.contains('open')) {
                close();
            }
        });

        return { open, close };
    }

    function initProjectsAndModals() {
        // Project Filters
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter') || 'all';
                filterBtns.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                projectCards.forEach((card) => {
                    const match = filter === 'all' || card.getAttribute('data-category') === filter;
                    card.classList.toggle('hidden', !match);
                    if (match) card.classList.add('visible');
                });
            });
        });

        // Project Detail Modal
        const projModal = document.getElementById('project-modal');
        const projCtrl = bindModal(projModal, [
            document.getElementById('project-modal-close'),
            document.getElementById('modal-close-secondary')
        ]);

        const catEl = document.getElementById('modal-project-category');
        const titleEl = document.getElementById('modal-project-title');
        const descEl = document.getElementById('modal-project-desc');
        const detailsEl = document.getElementById('modal-project-details');
        const tagsEl = document.getElementById('modal-project-tags');
        const ghLink = document.getElementById('modal-github-link');

        document.querySelectorAll('.project-detail-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-project');
                const data = PROJECTS_DATA[id];
                if (!data) return;

                if (catEl) catEl.textContent = data.category;
                if (titleEl) titleEl.textContent = data.title;
                if (descEl) descEl.textContent = data.desc;
                if (ghLink) ghLink.href = data.github;

                if (detailsEl) {
                    detailsEl.innerHTML = '';
                    const ul = document.createElement('ul');
                    data.points.forEach((pt) => {
                        const li = document.createElement('li');
                        li.textContent = pt;
                        ul.appendChild(li);
                    });
                    detailsEl.appendChild(ul);
                }

                if (tagsEl) {
                    tagsEl.innerHTML = '';
                    data.tags.forEach((tag) => {
                        const span = document.createElement('span');
                        span.textContent = tag;
                        tagsEl.appendChild(span);
                    });
                }

                projCtrl.open(btn);
            });
        });

        // CV / Resume Modal
        const cvModal = document.getElementById('cv-modal');
        const cvCtrl = bindModal(cvModal, [
            document.getElementById('cv-modal-close'),
            document.getElementById('cv-close-secondary')
        ]);

        document.querySelectorAll('[data-open-cv]').forEach((btn) => {
            btn.addEventListener('click', () => {
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobileMenu');
                const hamburger = document.getElementById('hamburger');
                if (mobileMenu && mobileMenu.classList.contains('open')) {
                    mobileMenu.classList.remove('open');
                    mobileMenu.setAttribute('aria-hidden', 'true');
                    if (hamburger) {
                        hamburger.classList.remove('active');
                        hamburger.setAttribute('aria-expanded', 'false');
                    }
                }
                cvCtrl.open(btn);
            });
        });

        const printBtn = document.getElementById('cv-print-btn');
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                window.print();
            });
        }
    }

    /* ============================================================
       13. CONTACT SECTION (COPY EMAIL + VALIDATED DUAL-MODE FORM)
       ============================================================ */
    function initContact() {
        // Copy Email button
        const copyEmailBtn = document.getElementById('copy-email-btn');
        if (copyEmailBtn) {
            copyEmailBtn.addEventListener('click', async () => {
                const ok = await copyToClipboard(EMAIL_ADDRESS);
                if (ok) {
                    copyEmailBtn.classList.add('copied');
                    const span = copyEmailBtn.querySelector('span');
                    if (span) span.textContent = 'Nusxalandi';
                    showToast('Email manzili nusxalandi: ' + EMAIL_ADDRESS);
                    setTimeout(() => {
                        copyEmailBtn.classList.remove('copied');
                        if (span) span.textContent = 'Nusxalash';
                    }, 2200);
                } else {
                    showToast('Nusxalash imkoni bo‘lmadi', 'error');
                }
            });
        }

        const contactKb = document.getElementById('contact-keyboard');
        const laptop3d = document.getElementById('contact-notebook-3d');
        const stdForm = document.getElementById('standard-contact-form');
        const modeMacBtn = document.getElementById('mode-macbook-btn');
        const modeStdBtn = document.getElementById('mode-standard-btn');

        const nativeInputs = {
            name: document.getElementById('native-name'),
            email: document.getElementById('native-email'),
            message: document.getElementById('native-message')
        };

        const laptopFields = {
            name: {
                field: document.getElementById('field-name'),
                input: document.getElementById('input-name'),
                error: document.getElementById('error-name'),
                nativeError: document.getElementById('native-error-name')
            },
            email: {
                field: document.getElementById('field-email'),
                input: document.getElementById('input-email'),
                error: document.getElementById('error-email'),
                nativeError: document.getElementById('native-error-email')
            },
            message: {
                field: document.getElementById('field-message'),
                input: document.getElementById('input-message'),
                error: document.getElementById('error-message'),
                nativeError: document.getElementById('native-error-message')
            }
        };

        const state = { name: '', email: '', message: '' };
        const fieldOrder = ['name', 'email', 'message'];
        let activeFieldName = 'name';
        let shiftNext = false;
        let capsLock = false;
        let virtualModeActive = true;

        if (contactKb) {
            buildKeyboard(contactKb, true);
        }

        function setMode(useMacbook) {
            virtualModeActive = useMacbook;
            if (modeMacBtn) modeMacBtn.classList.toggle('active', useMacbook);
            if (modeStdBtn) modeStdBtn.classList.toggle('active', !useMacbook);
            if (laptop3d) laptop3d.classList.toggle('is-hidden', !useMacbook);
            if (stdForm) stdForm.classList.toggle('is-visible', !useMacbook);
        }

        if (modeMacBtn && modeStdBtn) {
            modeMacBtn.addEventListener('click', () => setMode(true));
            modeStdBtn.addEventListener('click', () => setMode(false));
        }

        function renderLaptopField(key) {
            const obj = laptopFields[key];
            if (!obj || !obj.input) return;
            obj.input.textContent = state[key];
            const cursor = document.createElement('span');
            cursor.className = `msg-cursor ${activeFieldName === key ? 'blink' : ''}`.trim();
            cursor.textContent = '|';
            obj.input.appendChild(cursor);
        }

        function syncNativeFromState() {
            fieldOrder.forEach((key) => {
                if (nativeInputs[key] && nativeInputs[key].value !== state[key]) {
                    nativeInputs[key].value = state[key];
                }
            });
        }

        function clearFieldError(key) {
            const f = laptopFields[key];
            if (f) {
                if (f.field) f.field.classList.remove('has-error');
                if (f.error) f.error.textContent = '';
                if (f.nativeError) f.nativeError.textContent = '';
            }
            if (nativeInputs[key] && nativeInputs[key].parentElement) {
                nativeInputs[key].parentElement.classList.remove('has-error');
            }
        }

        function setFieldError(key, msg) {
            const f = laptopFields[key];
            if (f) {
                if (f.field) f.field.classList.add('has-error');
                if (f.error) f.error.textContent = msg;
                if (f.nativeError) f.nativeError.textContent = msg;
            }
            if (nativeInputs[key] && nativeInputs[key].parentElement) {
                nativeInputs[key].parentElement.classList.add('has-error');
            }
        }

        function updateActiveField(newField) {
            if (!laptopFields[newField]) return;
            activeFieldName = newField;
            fieldOrder.forEach((k) => {
                const f = laptopFields[k];
                const active = k === activeFieldName;
                if (f.field) f.field.classList.toggle('active-field', active);
                if (f.input) f.input.classList.toggle('active', active);
                renderLaptopField(k);
            });
        }

        // Sync native inputs -> 3D laptop state
        fieldOrder.forEach((key) => {
            const el = laptopFields[key].input;
            if (el) {
                el.addEventListener('click', () => updateActiveField(key));
                el.addEventListener('focus', () => updateActiveField(key));
            }
            const nativeEl = nativeInputs[key];
            if (nativeEl) {
                nativeEl.addEventListener('input', () => {
                    state[key] = nativeEl.value;
                    renderLaptopField(key);
                    clearFieldError(key);
                });
            }
        });

        updateActiveField('name');

        function handleVirtualChar(rawKey) {
            if (rawKey === 'shift') {
                shiftNext = !shiftNext;
                return;
            }
            if (rawKey === 'caps lock') {
                capsLock = !capsLock;
                return;
            }
            if (['esc', 'fn', 'ctrl', 'opt', 'cmd', '⏻', '◀', '▶', '▲', '▼'].includes(rawKey) || /^f\d+$/i.test(rawKey)) {
                return;
            }

            clearFieldError(activeFieldName);

            if (rawKey === 'delete' || rawKey === 'backspace') {
                if (state[activeFieldName].length > 0) {
                    state[activeFieldName] = state[activeFieldName].slice(0, -1);
                }
            } else if (rawKey === 'return' || rawKey === 'enter') {
                const idx = fieldOrder.indexOf(activeFieldName);
                if (idx < fieldOrder.length - 1) {
                    updateActiveField(fieldOrder[idx + 1]);
                } else {
                    submitContact();
                }
                return;
            } else if (rawKey === 'tab') {
                const idx = fieldOrder.indexOf(activeFieldName);
                updateActiveField(fieldOrder[(idx + 1) % fieldOrder.length]);
                return;
            } else if (rawKey === ' ' || rawKey === 'space') {
                state[activeFieldName] += ' ';
            } else if (rawKey.length === 1) {
                const upper = shiftNext !== capsLock;
                const ch = upper ? rawKey.toUpperCase() : rawKey.toLowerCase();
                state[activeFieldName] += ch;
                shiftNext = false;
            }

            renderLaptopField(activeFieldName);
            syncNativeFromState();
        }

        if (contactKb) {
            contactKb.addEventListener('click', (e) => {
                const keyEl = e.target.closest('.key');
                if (!keyEl) return;
                keyEl.classList.add('pressed');
                setTimeout(() => keyEl.classList.remove('pressed'), 160);
                const val = keyEl.getAttribute('data-key');
                if (val !== null) handleVirtualChar(val);
            });
        }

        // Physical keyboard capture ONLY when user actually focused inside the 3D laptop form/keyboard
        if (laptop3d) {
            laptop3d.addEventListener('keydown', (e) => {
                if (!virtualModeActive || e.target.tagName === 'BUTTON') return;
                if (['Control', 'Alt', 'Meta', 'Shift', 'CapsLock'].includes(e.key)) return;

                const pressed = e.key.toLowerCase();
                let vKey = null;
                if (e.key === ' ') vKey = contactKb ? contactKb.querySelector('.key-space') : null;
                else if (e.key === 'Backspace') vKey = contactKb ? contactKb.querySelector('.key-delete') : null;
                else if (e.key === 'Enter') vKey = contactKb ? contactKb.querySelector('.key-return') : null;
                else if (e.key === 'Tab') vKey = contactKb ? contactKb.querySelector('.key-tab') : null;
                else if (contactKb) vKey = contactKb.querySelector(`[data-key="${CSS.escape(pressed)}"]`);

                if (vKey) {
                    vKey.classList.add('pressed');
                    setTimeout(() => vKey.classList.remove('pressed'), 160);
                }

                if (e.key === 'Backspace') {
                    e.preventDefault();
                    handleVirtualChar('delete');
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    handleVirtualChar('return');
                } else if (e.key === 'Tab') {
                    // Allow normal Shift+Tab or Tab out of last field for accessibility
                    if (!e.shiftKey && activeFieldName !== 'message') {
                        e.preventDefault();
                        handleVirtualChar('tab');
                    }
                } else if (e.key.length === 1) {
                    e.preventDefault();
                    clearFieldError(activeFieldName);
                    state[activeFieldName] += e.key;
                    renderLaptopField(activeFieldName);
                    syncNativeFromState();
                }
            });
        }

        function validateContact() {
            const name = state.name.trim();
            const email = state.email.trim();
            const message = state.message.trim();
            let valid = true;

            fieldOrder.forEach(clearFieldError);

            if (name.length < 2) {
                setFieldError('name', 'Kamida 2 ta belgi kiriting');
                valid = false;
            }
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            if (!emailPattern.test(email)) {
                setFieldError('email', "To'g'ri email manzilini kiriting");
                valid = false;
            }
            if (message.length < 10) {
                setFieldError('message', 'Xabar kamida 10 ta belgidan iborat bo‘lsin');
                valid = false;
            }
            return valid;
        }

        const statusEl = document.getElementById('msg-status');
        const nativeStatusEl = document.getElementById('native-form-status');

        function setDeliveryStatus(text, isError = false) {
            if (statusEl) {
                statusEl.classList.toggle('is-error', isError);
                statusEl.textContent = '';
                const dot = document.createElement('span');
                dot.className = 'status-dot';
                statusEl.append(dot, document.createTextNode(' ' + text));
            }
            if (nativeStatusEl) {
                nativeStatusEl.textContent = text;
                nativeStatusEl.style.color = isError ? 'var(--danger)' : 'var(--text-secondary)';
            }
        }

        function submitContact() {
            if (!validateContact()) {
                setDeliveryStatus("Maydonlarni to'g'ri to'ldiring", true);
                showToast("Iltimos, barcha maydonlarni to'g'ri to'ldiring", 'error');
                return;
            }

            const name = state.name.trim();
            const email = state.email.trim();
            const message = state.message.trim();
            const subject = `Portfolio xabari: ${name}`;
            const body = `${message}\n\n---\nYuboruvchi: ${name}\nEmail: ${email}`;
            const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            // Honest client-side handoff: never claim server delivery without a backend
            setDeliveryStatus('Email ilovangiz ochilmoqda...');
            showToast('Email dasturingiz ochildi — xabarni tasdiqlab yuboring', 'info');

            const anchor = document.createElement('a');
            anchor.href = mailtoUrl;
            anchor.style.display = 'none';
            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);
        }

        async function copyPreparedMessage() {
            if (!validateContact()) {
                setDeliveryStatus("Avval maydonlarni to'ldiring", true);
                showToast("Nusxalashdan oldin maydonlarni to'g'ri to'ldiring", 'error');
                return;
            }
            const formatted = `Kimga: ${EMAIL_ADDRESS}\nIsm: ${state.name.trim()}\nEmail: ${state.email.trim()}\n\nXabar:\n${state.message.trim()}`;
            const ok = await copyToClipboard(formatted);
            if (ok) {
                setDeliveryStatus('Xabar matni nusxalandi');
                showToast('Xabar matni nusxalandi — Telegram yoki Emailga joylashingiz mumkin');
            } else {
                showToast('Nusxalash amalga oshmadi', 'error');
            }
        }

        const laptopForm = document.getElementById('contact-laptop-form');
        if (laptopForm) {
            laptopForm.addEventListener('submit', (e) => {
                e.preventDefault();
                submitContact();
            });
        }
        if (stdForm) {
            stdForm.addEventListener('submit', (e) => {
                e.preventDefault();
                submitContact();
            });
        }

        const copyMsgBtn = document.getElementById('copy-msg-btn');
        const nativeCopyMsgBtn = document.getElementById('native-copy-msg-btn');
        if (copyMsgBtn) copyMsgBtn.addEventListener('click', copyPreparedMessage);
        if (nativeCopyMsgBtn) nativeCopyMsgBtn.addEventListener('click', copyPreparedMessage);
    }

    /* ============================================================
       14. NAVIGATION, MOBILE MENU & BACK TO TOP
       ============================================================ */
    function initNavigation() {
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        const mobileLinks = document.querySelectorAll('.mobile-link');
        const backToTop = document.getElementById('back-to-top');
        const footerYear = document.getElementById('footer-year');

        if (footerYear) {
            footerYear.textContent = String(new Date().getFullYear());
        }

        const closeMobileMenu = () => {
            if (!hamburger || !mobileMenu) return;
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
            mobileMenu.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        if (hamburger && mobileMenu) {
            hamburger.addEventListener('click', () => {
                const opening = !mobileMenu.classList.contains('open');
                hamburger.classList.toggle('active', opening);
                mobileMenu.classList.toggle('open', opening);
                hamburger.setAttribute('aria-expanded', String(opening));
                mobileMenu.setAttribute('aria-hidden', String(!opening));
                document.body.style.overflow = opening ? 'hidden' : '';
            });

            mobileLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
                    closeMobileMenu();
                    hamburger.focus();
                }
            });
        }

        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: reduceMotion ? 'auto' : 'smooth'
                });
            });
        }
    }

    /* ============================================================
       BOOTSTRAP
       ============================================================ */
    document.addEventListener('DOMContentLoaded', () => {
        initLoader();
        initTheme();
        initClock();
        initCustomCursor();
        initParticles();
        initTyping();
        initCodeEditor();
        initKeyboards();
        initHeroLaptop();
        initScrollCoordinator();
        initScrollRevealAndSkills();
        initTerminal();
        initProjectsAndModals();
        initContact();
        initNavigation();
    });
})();
