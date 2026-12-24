// The Mii on the About page: waves hello, watches the pointer, gets excited and gets dizzy.
import { DoubleSide, Group, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, Shape, ShapeGeometry, WebGLRenderer } from 'three';
import { addMiiLights, loadMii, restPose } from './rig.js';
import { chase, clamp, ease, mix, thrilled, wave } from './motions.js';

// The part of her that's in view, in rig units (she is 3 tall): waist up, with room for stars
const VIEW = { middle: 2.09, height: 2.14, fov: 18 };
const WAVE_FROM = 0.35;
const WAVE_TO = 2.5;

function makeStars() {
    const ring = new Group();
    const star = new Shape();
    for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 0.45 : 1;
        const a = Math.PI / 2 + (i * Math.PI) / 5;
        if (i) star.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        else star.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    const geo = new ShapeGeometry(star);
    const edge = new MeshBasicMaterial({ color: '#e08a00', side: DoubleSide });
    const fill = new MeshBasicMaterial({ color: '#ffd83d', side: DoubleSide });
    for (let i = 0; i < 4; i++) {
        const s = new Group();
        const back = new Mesh(geo, edge);
        back.scale.setScalar(1.45);
        back.position.z = -0.05;
        s.add(back, new Mesh(geo, fill));
        ring.add(s);
    }
    ring.visible = false;
    return ring;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ calm?: boolean }} [options]  calm: only change expression, never move (reduced motion)
 */
export async function createLiveMii(canvas, { calm = false } = {}) {
    const mii = await loadMii();
    const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new Scene();
    addMiiLights(scene);
    const stars = makeStars();
    scene.add(mii.root, stars);
    const camera = new PerspectiveCamera(VIEW.fov, 1, 0.5, 30);
    camera.position.set(0, VIEW.middle, VIEW.height / 2 / Math.tan((VIEW.fov * Math.PI) / 360));

    let time = 0;
    let excited = false;
    let thrill = 0;
    let dizzy = 0;        // seconds of dizziness left
    let recover = 0;      // seconds left of shaking it off
    let bump = 0;
    let bumpSpeed = 0;
    let nextBlink = 3.4;
    let glance = { x: 0, y: 0, until: 0 };
    const look = { yaw: 0, pitch: 0, gazeX: 0, gazeY: 0 };
    const hair = { x: 0, speed: 0, last: 0 };
    /** @type {{ x: number, y: number, until: number } | null} */
    let pointer = null;

    /** Where she wants to look: -1 to 1 across and up/down */
    function target() {
        if (pointer && time < pointer.until) {
            const box = canvas.getBoundingClientRect();
            const dx = pointer.x - (box.left + box.width / 2);
            const dy = pointer.y - (box.top + box.height * 0.45);
            return { x: Math.atan(dx / 380) / 1.4, y: Math.atan(-dy / 300) / 1.4 };
        }
        // Nobody to follow: mostly look at the visitor, sometimes glance around
        if (time > glance.until) {
            const away = Math.random() < 0.45;
            glance = {
                x: away ? Math.random() * 1.1 - 0.55 : 0,
                y: away ? Math.random() * 0.5 - 0.15 : 0,
                until: time + 1.2 + Math.random() * 2.2
            };
        }
        return glance;
    }

    /** @param {number} dt */
    function step(dt) {
        time += dt;
        const p = restPose();
        const f = p.face;
        f.time = time;

        const woozy = ease(dizzy, 0, 0.45);
        const shake = ease(recover, 0, 0.2) * ease(0.75 - recover, 0, 0.1);
        thrill = chase(thrill, excited && dizzy <= 0 && recover <= 0 ? 1 : 0, 12, dt);
        const hello = calm ? 0 : ease(time, WAVE_FROM, WAVE_FROM + 0.35) * (1 - ease(time, WAVE_TO, WAVE_TO + 0.4)) * (1 - woozy) * (1 - thrill);

        // Eyes jump to the pointer first, then the head follows
        const to = calm ? { x: 0, y: 0 } : target();
        const attention = (1 - woozy) * (1 - 0.5 * hello);
        // Not too far round while she's excited, so the starry eyes stay in view
        const turn = 38 * attention * (1 - 0.5 * thrill);
        look.yaw = chase(look.yaw, to.x * turn, 6, dt);
        look.pitch = chase(look.pitch, (to.y > 0 ? -17 : -24) * to.y * attention, 6, dt);
        look.gazeX = chase(look.gazeX, clamp((to.x * turn - look.yaw) / 22 + to.x * 0.75, -1, 1), 20, dt);
        look.gazeY = chase(look.gazeY, clamp((to.y * 20 * attention + look.pitch) / 14 + to.y * 0.8, -1, 1), 20, dt);
        p.headYaw = look.yaw;
        p.headPitch = look.pitch;
        p.headRoll = -look.yaw * 0.07;
        p.twist = look.yaw * 0.28;
        f.gazeX = look.gazeX;
        f.gazeY = look.gazeY;
        f.browLift = Math.max(0, look.gazeY) * 1.6;

        // Breathing
        if (!calm) {
            const breath = Math.sin(time * 2.1);
            p.y += 0.006 * breath;
            p.raiseL += breath;
            p.raiseR += breath;
        }

        if (hello > 0) {
            wave(p, time, hello);
            if (hello > 0.4) f.mouth = 'grin';
        }
        // A wink to finish the hello
        if (!calm && time > WAVE_TO + 0.15 && time < WAVE_TO + 0.75) {
            f.eyes = 'wink';
            f.mouth = 'grin';
        }
        if (time > nextBlink) {
            f.eyes = 'closed';
            if (time > nextBlink + 0.12) nextBlink = time + (Math.random() < 0.2 ? 0.16 : 2 + Math.random() * 3);
        }

        if (thrill > 0.01) thrilled(p, calm ? 0 : time, thrill);
        if (thrill > 0.35) {
            f.eyes = 'sparkle';
            f.mouth = 'laugh';
            f.browTilt = 15;
            f.browLift = 1.5;
        }

        if (dizzy > 0) {
            dizzy = Math.max(0, dizzy - dt);
            if (dizzy === 0) recover = 0.75;
            f.eyes = 'dizzy';
            f.mouth = dizzy > 1.1 ? 'wobble' : 'flat';
            f.browTilt = 15;
            f.browLift = 2;
            if (!calm) {
                const a = time * 5.4;
                p.headRoll += woozy * 13 * Math.sin(a);
                p.headPitch += woozy * 9 * Math.cos(a);
                p.leanZ += woozy * -5 * Math.sin(a - 0.6);
                p.leanX += woozy * 3 * Math.cos(a - 0.6);
                p.raiseL += woozy * (16 + 9 * Math.sin(a));
                p.raiseR += woozy * (16 - 9 * Math.sin(a));
            }
        } else if (recover > 0) {
            recover = Math.max(0, recover - dt);
            f.eyes = recover > 0.18 ? 'closed' : 'wide';
            f.mouth = 'flat';
            if (!calm) p.headYaw += shake * 17 * Math.sin(recover * 34);
        }

        // Springy squash when she's poked
        if (!calm) {
            bumpSpeed += (-420 * bump - 15 * bumpSpeed) * dt;
            bump += bumpSpeed * dt;
            p.squash = clamp(bump, -0.1, 0.14);
        }

        // Hair trails behind the head
        const side = p.headYaw * 0.012 - p.headRoll * 0.02;
        const push = dt > 0 ? clamp((side - hair.last) / dt, -2, 2) : 0;
        hair.last = side;
        hair.speed += (-130 * hair.x - 9 * hair.speed - push * 14) * dt;
        hair.x = clamp(hair.x + hair.speed * dt, -0.22, 0.22);
        p.hairX = hair.x;

        mii.setPose(p);

        stars.visible = woozy > 0.01;
        if (stars.visible) {
            stars.position.set(-p.headRoll * 0.011, 2.86, 0);
            stars.children.forEach((s, i) => {
                const a = (calm ? 0.6 : time * 4.6) + (i * Math.PI) / 2;
                s.position.set(Math.cos(a) * 0.66, Math.sin(a) * 0.055, Math.sin(a) * 0.66);
                s.scale.setScalar(0.075 * woozy * mix(0.75, 1.1, (Math.sin(a) + 1) / 2));
                s.rotation.z = Math.sin(a * 1.5) * 0.35;
            });
        }
        renderer.render(scene, camera);
    }

    function resize() {
        const { clientWidth: w, clientHeight: h } = canvas;
        if (!w || !h) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
    }

    let frame = 0;
    let previous = 0;
    let onScreen = true;
    /** @param {number} now */
    function loop(now) {
        frame = requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - previous) / 1000);
        previous = now;
        // Small steps keep the springs steady on slow screens
        const steps = dt > 0.02 ? 2 : 1;
        for (let i = 1; i < steps; i++) step(dt / steps);
        step(dt / steps);
    }
    function play() {
        cancelAnimationFrame(frame);
        if (calm || !onScreen || document.hidden) return;
        previous = performance.now();
        frame = requestAnimationFrame(loop);
    }

    /** @type {ReturnType<typeof setTimeout> | undefined} */
    let calmTimer;
    /** Without motion, jump straight to the finished expression */
    function settle() {
        if (!calm) return;
        nextBlink = Infinity;
        thrill = excited && dizzy <= 0 ? 1 : 0;
        recover = 0;
        step(0);
    }

    const resizer = new ResizeObserver(resize);
    const watcher = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        play();
    });
    resizer.observe(canvas);
    watcher.observe(canvas);
    document.addEventListener('visibilitychange', play);
    resize();
    if (calm) settle();
    else step(0);

    return {
        /** @param {number} x @param {number} y  position in the window @param {boolean} touch */
        lookAt(x, y, touch) {
            // A finger leaves no pointer behind, so she loses interest after a moment
            pointer = { x, y, until: time + (touch ? 2 : 12) };
        },
        lookAway() {
            pointer = null;
        },
        /** @param {boolean} on */
        setExcited(on) {
            excited = on;
            settle();
        },
        poke() {
            dizzy = Math.min(dizzy + 2.6, 4.5);
            recover = 0;
            bumpSpeed = 2.6;
            if (calm) {
                settle();
                clearTimeout(calmTimer);
                calmTimer = setTimeout(() => {
                    dizzy = 0;
                    settle();
                }, 2600);
            }
        },
        destroy() {
            cancelAnimationFrame(frame);
            clearTimeout(calmTimer);
            resizer.disconnect();
            watcher.disconnect();
            document.removeEventListener('visibilitychange', play);
            renderer.dispose();
        }
    };
}
