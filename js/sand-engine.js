/**
 * SandEngine — GPU-driven cinematic golden sand for the portfolio.
 *
 * One THREE.Points draw call. Every particle only stores a random seed;
 * all eight formations are evaluated procedurally in the vertex shader and
 * blended per particle, so morphing costs no CPU time and scroll position is
 * the single source of truth (scrolling up reverses everything).
 *
 * Formations: 0 dust cloud, 1 golden spiral, 2 sphere, 3 vortex,
 *             4 sand wave, 5 tunnel, 6 explosion, 7 geometric lattice.
 */
(() => {
    'use strict';

    const F = { DUST: 0, SPIRAL: 1, SPHERE: 2, VORTEX: 3, WAVE: 4, TUNNEL: 5, EXPLOSION: 6, LATTICE: 7 };

    /* Where each formation lives along the page. `at` is 0..1 inside the section.
       `via` inserts an intermediate formation while travelling to the NEXT keyframe.
       `dim` keeps text readable, `x` shifts the composition away from copy. */
    const KEYFRAMES = [
        { el: 'hero',                at: 0.0, f: F.DUST,   dim: 0.58, x: 0.0, hold: 0.45 },
        { el: 'notebook-transition', at: 0.2, f: F.VORTEX, dim: 0.7,  x: 0.0 },
        { el: 'notebook-transition', at: 0.85, f: F.TUNNEL, dim: 0.65,  x: 0.0 },
        { el: 'about',               at: 0.2, f: F.SPIRAL, dim: 0.5,  x: 0.0 },
        { el: 'skills',              at: 0.2, f: F.LATTICE, dim: 0.42, x: 0.0, via: F.EXPLOSION },
        { el: 'projects',            at: 0.2, f: F.WAVE,   dim: 0.4,  x: 0.0 },
        { el: 'contact',             at: 0.5, f: F.SPHERE, dim: 0.7, x: 0.0 }
    ];

    const VERT = /* glsl */`
        uniform float uTime, uMix, uBurst, uPx, uSize, uFocus, uMouseK, uDim, uOffX, uLight, uDensity;
        uniform int uFrom, uTo;
        uniform vec2 uMouse;
        attribute vec4 aSeed;
        varying float vAlpha;
        varying vec3 vColor;

        const float TAU = 6.28318530718;

        vec3 formation(int id, vec4 s, float t) {
            if (id == 0) { // floating dust cloud
                vec3 p = (s.xyz - 0.5) * vec3(20.0, 11.0, 12.0);
                p += vec3(sin(t * 0.21 + s.w * TAU), cos(t * 0.17 + s.x * TAU), sin(t * 0.13 + s.y * TAU)) * 0.55;
                return p;
            }
            if (id == 1) { // golden spiral (logarithmic arms)
                float a = s.x * TAU * 3.0 + t * 0.12;
                float r = 0.25 + pow(s.y, 1.4) * 6.5;
                float arm = floor(s.w * 3.0) * (TAU / 3.0);
                float ang = log(r + 1.0) * 3.4 + arm + t * 0.1 + a * 0.02;
                return vec3(cos(ang) * r, (s.z - 0.5) * (1.0 + r * 0.25) + sin(r + t * 0.4) * 0.25, sin(ang) * r * 0.7 - 1.0);
            }
            if (id == 2) { // 3D sphere (fibonacci-like from random uv)
                float th = s.x * TAU, ph = acos(2.0 * s.y - 1.0);
                float r = 3.6 + (s.z - 0.5) * 0.18 + sin(t * 0.6 + th * 3.0) * 0.08;
                float c = t * 0.12;
                vec3 p = vec3(sin(ph) * cos(th), cos(ph), sin(ph) * sin(th)) * r;
                return vec3(p.x * cos(c) - p.z * sin(c), p.y, p.x * sin(c) + p.z * cos(c));
            }
            if (id == 3) { // circular vortex / funnel
                float r = 0.35 + s.x * 6.0;
                float ang = s.y * TAU + t * (1.6 / (r + 0.6));
                return vec3(cos(ang) * r, (s.z - 0.5) * 7.0 * (0.25 + r / 6.0) - 0.5, sin(ang) * r - 1.5);
            }
            if (id == 4) { // flowing sand wave
                float x = (s.x - 0.5) * 22.0, z = (s.y - 0.5) * 9.0;
                float y = sin(x * 0.55 + t * 0.55) * 0.9 + sin(z * 0.9 - t * 0.4) * 0.5 + sin(x * 1.3 + z * 0.8 + t * 0.9) * 0.15 - 2.2;
                return vec3(x, y + (s.z - 0.5) * 0.35, z - 1.0);
            }
            if (id == 5) { // particle tunnel (rushes toward the camera)
                float ang = s.x * TAU, r = 3.4 + s.y * 1.1;
                float z = mod(s.z * 34.0 + t * 1.8, 34.0) - 26.0;
                return vec3(cos(ang) * r, sin(ang) * r * 0.78, z);
            }
            if (id == 6) { // expanding explosion
                vec3 d = normalize(s.xyz - 0.5 + 1e-4);
                return d * (1.5 + s.w * 9.0 + sin(t * 0.8 + s.x * TAU) * 0.3);
            }
            // 7: geometric lattice (dots strung along a cubic grid's edges)
            vec3 g = vec3(floor(s.x * 7.0) - 3.0, floor(s.y * 5.0) - 2.0, floor(s.z * 5.0) - 2.0) * vec3(2.2, 1.9, 1.9);
            float along = fract(s.w * 17.0);
            float axis = fract(s.w * 3.0);
            float span = (along - 0.5) * 2.0;
            if (axis < 0.34) g.x += span * 1.1; else if (axis < 0.67) g.y += span * 0.95; else g.z += span * 0.95;
            float c = t * 0.08;
            return vec3(g.x * cos(c) - g.z * sin(c), g.y, g.x * sin(c) + g.z * cos(c));
        }

        void main() {
            vec4 s = aSeed;
            // staggered per-particle morph: a soft sweeping front instead of a uniform lerp
            float m = clamp(uMix * 1.7 - s.w * 0.7, 0.0, 1.0);
            m = m * m * (3.0 - 2.0 * m);
            vec3 a = formation(uFrom, s, uTime);
            vec3 b = formation(uTo, s, uTime);
            vec3 p = mix(a, b, m);

            // transition energy: gentle outward breath + swirl while particles travel
            float travel = sin(clamp(uMix, 0.0, 1.0) * 3.14159) * uBurst;
            p += normalize(p + 1e-3) * travel * (0.8 + s.z * 2.2);
            p.x += uOffX;

            vec4 mv = modelViewMatrix * vec4(p, 1.0);

            // mouse: smooth repel (or attract while pressed), falloff in screen space
            vec4 clip = projectionMatrix * mv;
            vec2 ndc = clip.xy / clip.w;
            vec2 d = ndc - uMouse;
            d.x *= 1.6;
            float fall = exp(-dot(d, d) * 14.0);
            vec2 dir = normalize(d + 1e-4);
            mv.xy += dir * fall * uMouseK * -mv.z * 0.09;
            mv.z += fall * abs(uMouseK) * 0.9;

            gl_Position = projectionMatrix * mv;

            // depth of field: far-from-focus particles grow larger and fainter
            float depth = -mv.z;
            float coc = clamp(abs(depth - uFocus) / uFocus, 0.0, 1.4);
            float glint = step(0.972, fract(s.w * 13.7 + s.x));      // sparse large bokeh grains
            float size = (0.9 + s.y * s.y * 2.6) * uSize * (1.0 + glint * 2.4);
            gl_PointSize = clamp(size * uPx * (36.0 / depth) * (1.0 + coc * 0.9), 1.5, 64.0 * uPx);

            // warm palette: bronze -> gold -> champagne -> warm white
            float k = fract(s.x * 7.31 + s.z * 3.7);
            vec3 bronze = vec3(0.66, 0.42, 0.20), gold = vec3(0.83, 0.65, 0.29);
            vec3 champ = vec3(0.91, 0.83, 0.64), white = vec3(1.0, 0.95, 0.84);
            vec3 col = k < 0.34 ? mix(bronze, gold, k / 0.34) : (k < 0.78 ? mix(gold, champ, (k - 0.34) / 0.44) : mix(champ, white, (k - 0.78) / 0.22));
            vColor = mix(col, col * vec3(0.55, 0.38, 0.22), uLight);

            float twinkle = 0.75 + 0.25 * sin(uTime * (1.2 + s.w * 2.5) + s.x * 40.0);
            float fog = smoothstep(34.0, 6.0, depth);
            vAlpha = mix(1.0, 0.5, uLight) * uDim * uDensity * twinkle * fog * (1.0 - clamp(coc, 0.0, 1.0) * 0.5) * (0.55 + s.z * 0.45) * (1.0 + glint * 0.5);
        }
    `;

    const FRAG = /* glsl */`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
            vec2 c = gl_PointCoord - 0.5;
            float r = dot(c, c) * 4.0;
            if (r > 1.0) discard;
            float core = smoothstep(1.0, 0.0, r);
            float a = vAlpha * (core * 0.55 + pow(core, 6.0) * 0.9);
            gl_FragColor = vec4(mix(vColor, vec3(1.0, 0.96, 0.86), pow(core, 10.0) * 0.6), a);
        }
    `;

    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    const smooth = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
    const lerp = (a, b, t) => a + (b - a) * t;

    function webglOk() {
        try {
            const c = document.createElement('canvas');
            return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
        } catch (e) { return false; }
    }

    function create() {
        const root = document.documentElement;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (!window.THREE || !webglOk()) { root.classList.add('no-webgl'); return null; }

        const small = window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4;
        const tier = {
            max: small ? 7000 : 22000,
            min: small ? 2500 : 6000,
            dpr: small ? 1.5 : 2,
            size: small ? 1.25 : 1
        };
        let count = tier.max;
        let dprCap = tier.dpr;

        const canvas = document.createElement('canvas');
        canvas.id = 'sand-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.prepend(canvas);

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
        } catch (e) { canvas.remove(); root.classList.add('no-webgl'); return null; }
        renderer.setClearColor(0x000000, 0);

        const densityFor = (n) => Math.min(1.3, Math.max(0.5, Math.sqrt(8000 / n)));
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 80);
        camera.position.set(0, 0, 11);

        const seeds = new Float32Array(tier.max * 4);
        for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tier.max * 3), 3)); // required placeholder
        geo.setDrawRange(0, count);

        const uniforms = {
            uTime: { value: 0 }, uMix: { value: 0 }, uBurst: { value: 0.5 }, uPx: { value: 1 },
            uSize: { value: tier.size }, uFocus: { value: 11 }, uMouseK: { value: 0 }, uDim: { value: 1 },
            uOffX: { value: 0 }, uLight: { value: 0 }, uDensity: { value: 1 }, uFrom: { value: F.DUST }, uTo: { value: F.DUST },
            uMouse: { value: new THREE.Vector2(9, 9) }
        };
        const mat = new THREE.ShaderMaterial({
            uniforms, vertexShader: VERT, fragmentShader: FRAG,
            transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending
        });
        uniforms.uDensity.value = densityFor(count);
        const points = new THREE.Points(geo, mat);
        points.frustumCulled = false;
        scene.add(points);

        /* ---------- scroll timeline ---------- */
        let anchors = [];
        const measure = () => {
            const vh = window.innerHeight;
            anchors = KEYFRAMES.map((k) => {
                const el = document.getElementById(k.el);
                const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
                const h = el ? el.offsetHeight : 0;
                return top + k.at * Math.max(0, h - vh * 0.5);
            });
            for (let i = 1; i < anchors.length; i++) anchors[i] = Math.max(anchors[i], anchors[i - 1] + 1);
        };

        const state = { y: window.scrollY, ty: window.scrollY, mx: 9, my: 9, tmx: 9, tmy: 9, k: 0, tk: 0, px: 0, py: 0, hasMouse: false };

        function applyTimeline(y) {
            const probe = y + window.innerHeight * 0.4;
            let i = 0;
            while (i < anchors.length - 2 && probe >= anchors[i + 1]) i++;
            const A = KEYFRAMES[i], B = KEYFRAMES[Math.min(i + 1, KEYFRAMES.length - 1)];
            const raw = clamp01((probe - anchors[i]) / Math.max(1, anchors[i + 1] - anchors[i]));
            // hold each formation while content is read, morph through the middle
            const e = smooth(A.hold !== undefined ? A.hold : 0.12, 0.88, raw);
            let from = A.f, to = B.f, mix = e;
            if (A.via !== undefined) {
                if (e < 0.5) { to = A.via; mix = e * 2; } else { from = A.via; mix = (e - 0.5) * 2; }
            }
            uniforms.uFrom.value = from;
            uniforms.uTo.value = to;
            uniforms.uMix.value = mix;
            uniforms.uBurst.value = A.via !== undefined ? 1.2 : 0.45;
            uniforms.uDim.value = lerp(A.dim, B.dim, e);
            uniforms.uOffX.value = lerp(A.x, B.x, e);
            // slow cinematic camera drift tied to total progress
            const total = clamp01(y / Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
            state.camRot = (total - 0.5) * 0.5;
            state.camY = Math.sin(total * Math.PI * 2) * 0.6;
        }

        /* ---------- sizing ---------- */
        function resize() {
            const w = window.innerWidth, h = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
            renderer.setPixelRatio(dpr);
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.position.z = w < 768 ? 13 : 11;
            uniforms.uFocus.value = camera.position.z;
            camera.updateProjectionMatrix();
            uniforms.uPx.value = dpr * (h / 900);
            measure();
            requestFrame();
        }
        let resizeT = 0;
        const onResize = () => { clearTimeout(resizeT); resizeT = setTimeout(resize, 120); };

        /* ---------- input ---------- */
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const onMove = (e) => {
            state.tmx = (e.clientX / window.innerWidth) * 2 - 1;
            state.tmy = -((e.clientY / window.innerHeight) * 2 - 1);
            state.hasMouse = true;
        };
        const onLeave = () => { state.hasMouse = false; };
        const onDown = () => { state.tk = -1; };
        const onUp = () => { state.tk = 0; };
        const onScroll = () => { state.ty = window.scrollY; requestFrame(); };

        /* ---------- theme (additive glow in dark, normal blend + bronze in light) ---------- */
        const applyTheme = () => {
            const light = root.getAttribute('data-theme') === 'light';
            uniforms.uLight.value = light ? 1 : 0;
            mat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
            mat.needsUpdate = true;
        };
        const themeObs = new MutationObserver(applyTheme);
        themeObs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
        applyTheme();

        /* ---------- render loop (single rAF, suspended when hidden / idle in reduced motion) ---------- */
        let raf = 0, last = performance.now(), running = false, slow = 0, frames = 0, lost = false;
        const t0 = performance.now();

        function frame(now) {
            raf = 0;
            if (document.hidden || lost) { running = false; return; }
            const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
            last = now;
            const rm = reduce.matches;

            state.y += (state.ty - state.y) * (rm ? 1 : 1 - Math.exp(-dt * 7));
            applyTimeline(state.y);

            const target = state.hasMouse && finePointer && !rm ? 1 : 0;
            const tx = target ? state.tmx : 9, ty = target ? state.tmy : 9;
            state.mx += (tx - state.mx) * (1 - Math.exp(-dt * (target ? 10 : 3)));
            state.my += (ty - state.my) * (1 - Math.exp(-dt * (target ? 10 : 3)));
            state.k += (state.tk - state.k) * (1 - Math.exp(-dt * 8));
            uniforms.uMouse.value.set(state.mx, state.my);
            // +1 repels, -1 (while pressed) attracts; strength fades out smoothly with no cursor
            uniforms.uMouseK.value = (1 + state.k * 2) * (target ? 1 : 0.0001) * 0.9;

            // parallax camera
            const px = state.hasMouse && !rm ? state.tmx : 0, py = state.hasMouse && !rm ? state.tmy : 0;
            state.px += (px - state.px) * (1 - Math.exp(-dt * 3));
            state.py += (py - state.py) * (1 - Math.exp(-dt * 3));
            camera.position.x = state.px * 0.7 + Math.sin(state.camRot || 0) * 2.2;
            camera.position.y = state.py * 0.4 + (state.camY || 0);
            camera.lookAt(0, 0, 0);

            uniforms.uTime.value = rm ? 12 : (now - t0) / 1000;
            renderer.render(scene, camera);

            // adaptive quality: shed particles, then resolution, if the GPU struggles
            if (!rm) {
                frames++;
                slow = dt > 0.026 ? slow + 1 : Math.max(0, slow - 2);
                if (slow > 60 && frames > 90) {
                    slow = 0;
                    if (count > tier.min) { count = Math.max(tier.min, Math.floor(count * 0.7)); geo.setDrawRange(0, count); uniforms.uDensity.value = densityFor(count); }
                    else if (dprCap > 1) { dprCap = Math.max(1, dprCap - 0.25); resize(); }
                }
            }
            if (!rm) raf = requestAnimationFrame(frame); else running = false;
        }
        function requestFrame() {
            if (raf || lost) return;
            running = true;
            raf = requestAnimationFrame(frame);
        }

        const onVis = () => { if (!document.hidden) { last = performance.now(); requestFrame(); } };
        const onLost = (e) => { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; };
        const onRestored = () => { lost = false; applyTheme(); resize(); };
        const onMotionChange = () => requestFrame();

        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('mousemove', onMove, { passive: true });
        window.addEventListener('mousedown', onDown, { passive: true });
        window.addEventListener('mouseup', onUp, { passive: true });
        document.addEventListener('mouseleave', onLeave);
        document.addEventListener('visibilitychange', onVis);
        canvas.addEventListener('webglcontextlost', onLost);
        canvas.addEventListener('webglcontextrestored', onRestored);
        if (reduce.addEventListener) reduce.addEventListener('change', onMotionChange);

        // late layout shifts (fonts, images) move section anchors
        let ro = null;
        if ('ResizeObserver' in window) { ro = new ResizeObserver(() => measure()); ro.observe(document.body); }

        root.classList.add('webgl-sand');
        resize();
        state.y = state.ty = window.scrollY;
        requestFrame();

        function destroy() {
            cancelAnimationFrame(raf); raf = 0; lost = true;
            clearTimeout(resizeT);
            window.removeEventListener('resize', onResize);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mousedown', onDown);
            window.removeEventListener('mouseup', onUp);
            document.removeEventListener('mouseleave', onLeave);
            document.removeEventListener('visibilitychange', onVis);
            canvas.removeEventListener('webglcontextlost', onLost);
            canvas.removeEventListener('webglcontextrestored', onRestored);
            if (reduce.removeEventListener) reduce.removeEventListener('change', onMotionChange);
            themeObs.disconnect();
            if (ro) ro.disconnect();
            scene.remove(points);
            geo.dispose(); mat.dispose(); renderer.dispose();
            if (renderer.forceContextLoss) renderer.forceContextLoss();
            canvas.remove();
            root.classList.remove('webgl-sand');
        }
        window.addEventListener('pagehide', destroy, { once: true });

        return { destroy, uniforms, get count() { return count; }, get running() { return running; } };
    }

    document.addEventListener('DOMContentLoaded', () => { window.SandEngine = create(); });
})();
