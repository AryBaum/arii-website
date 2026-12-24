// The About Mii channel clip: she strolls into the plaza, says hi, then the pointer
// hand picks her up by the hair, shakes her and throws her off the right side.
// Every frame depends only on its time, so frames can be drawn in any order.
import { CanvasTexture, Color, Fog, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry, Scene, SRGBColorSpace, Vector3, WebGLRenderer } from 'three';
import { addMiiLights, loadMii, restPose } from '../../src/lib/mii/rig.js';
import { clamp, ease, mix, walk, wave } from '../../src/lib/mii/motions.js';

const W = 960;
const H = 530;
const SHARP = 2; // drawn at double size, then scaled down
export const LENGTH = 12;
// The loop opens on the wave, so the still poster and the first frame match
const OPENS_AT = 4.3;

// --- When things happen (seconds) ---
const ENTER = 0;
const STOP = 2.75;
const TURN = 3.2;
const WAVE = 3.45;
const WAVE_END = 5.25;
const ARRIVE = 6.55;
const WINK = 6.7;
const WINK_END = 7.35;
const GRAB = 8.0;
const DIZZY = 9.35;
const WINDUP = 10.35;
const THROW = 10.9;
const HAND_GONE = 11.9;

const FAR = { x: -1.15, z: -1.7 };
const NEAR = { x: 0, z: 1.1 };
const HAIR_TOP = 2.9; // where the hand holds her

/** Bouncy arrival @param {number} t @param {number} a @param {number} b */
const pop = (t, a, b) => {
    const k = clamp((t - a) / (b - a));
    return k === 0 ? 0 : 1 + 2 * (k - 1) ** 3 + (k - 1) ** 2;
};

/** Where the hand holds her, in the upright plane she's standing in @param {number} t */
function handAt(t) {
    const lift = pop(t, GRAB + 0.05, GRAB + 0.45);
    // Shaking gets wider and faster, then stops for the wind-up
    const k = ease(t, GRAB + 0.55, GRAB + 1.5) * (1 - ease(t, WINDUP - 0.15, WINDUP + 0.1));
    const since = Math.max(0, t - GRAB - 0.55);
    const swing = Math.sin(since * 9 + since * since * 1.7);
    const back = ease(t, WINDUP, WINDUP + 0.33);
    const fling = clamp((t - WINDUP - 0.36) / (THROW - WINDUP - 0.36));
    return {
        x: NEAR.x + k * 0.92 * swing - back * 1.3 + fling * fling * 1.9,
        y: HAIR_TOP + 0.5 * lift + k * 0.14 * Math.abs(swing) - back * 0.12 + 0.3 * fling * fling
    };
}

// She hangs from the hand like a pendulum. Worked out once for the whole clip.
const RATE = 480;
const swings = (() => {
    const steps = Math.ceil((LENGTH + 1) * RATE);
    const angle = new Float32Array(steps);
    const legs = new Float32Array(steps);
    let a = 0, va = 0, l = 0, vl = 0;
    const h = 1 / RATE;
    for (let i = 0; i < steps; i++) {
        const t = i * h;
        if (t > GRAB && t < THROW) {
            const push = (handAt(t + h).x - 2 * handAt(t).x + handAt(t - h).x) / (h * h);
            const squirm = 26 * Math.sin(t * 13) * ease(t, GRAB + 0.1, GRAB + 0.4) * (1 - ease(t, WINDUP - 0.2, WINDUP));
            va += (-34 * Math.sin(a) - 3.4 * va - 0.42 * push * Math.cos(a) + squirm) * h;
            a += va * h;
            if (Math.abs(a) > 1.05) { a = Math.sign(a) * 1.05; va *= -0.2; }
            vl += (190 * (a - l) - 13 * vl) * h;
            l += vl * h;
        }
        angle[i] = a;
        legs[i] = l;
    }
    return { angle, legs };
})();
/** @param {Float32Array} list @param {number} t */
const read = (list, t) => list[clamp(Math.round(t * RATE), 0, list.length - 1)];

/** @param {number} t */
function pose(t) {
    const p = restPose();
    const f = p.face;
    f.time = t;
    let grip = false;

    if (t < TURN + 0.4) {
        // In from the left, then she spots us
        const k = clamp((t - ENTER) / (STOP - ENTER));
        const strolled = k < 0.88 ? k / 0.94 : 1 - ((1 - k) ** 2) / (0.12 * 2 * 0.94);
        p.x = mix(-6.1, FAR.x, strolled);
        p.z = FAR.z;
        walk(p, (p.x - FAR.x) * 4.4, 1 - ease(t, STOP - 0.3, STOP));
        const spot = ease(t, STOP + 0.02, STOP + 0.2);
        const turn = ease(t, TURN - 0.05, TURN + 0.3);
        p.yaw = mix(66, 0, turn);
        p.headYaw = -58 * spot * (1 - turn);
        p.headPitch = -6 * spot;
        f.gazeX = 0.35 * (1 - spot);
        const hop = clamp((t - STOP - 0.06) / 0.34);
        p.y += 0.3 * 4 * hop * (1 - hop);
        p.raiseL += 22 * Math.sin(hop * Math.PI);
        p.raiseR += 22 * Math.sin(hop * Math.PI);
        if (spot > 0.5 && t < TURN + 0.1) Object.assign(f, { eyes: 'wide', mouth: 'oh', browLift: 3 });
    } else if (t < GRAB) {
        // Walks up to us
        const k = ease(t, WAVE_END, ARRIVE);
        p.x = mix(FAR.x, NEAR.x, k);
        p.z = mix(FAR.z, NEAR.z, k);
        p.yaw = 16 * Math.sin(k * Math.PI);
        walk(p, k * Math.PI * 7, ease(t, WAVE_END, WAVE_END + 0.25) * (1 - ease(t, ARRIVE - 0.3, ARRIVE)));
        p.headPitch = -6;
        p.headYaw = -p.yaw * 0.7;
    } else if (t < THROW) {
        grip = true;
    }

    const hello = ease(t, WAVE, WAVE + 0.3) * (1 - ease(t, WAVE_END - 0.25, WAVE_END + 0.1));
    if (hello > 0) wave(p, t, hello);
    if (t > TURN + 0.1 && t < GRAB) f.mouth = t < WAVE_END + 0.1 || (t > WINK - 0.1 && t < WINK_END + 0.1) ? 'grin' : 'smile';
    if (t > WINK && t < WINK_END) f.eyes = 'wink';
    const cheeky = ease(t, WINK - 0.1, WINK + 0.1) * (1 - ease(t, WINK_END, WINK_END + 0.2));
    p.headRoll += 11 * cheeky;
    p.leanZ -= 4 * cheeky;

    // Notices the hand coming down
    const looksUp = ease(t, WINK_END + 0.12, WINK_END + 0.3) * (1 - ease(t, GRAB, GRAB + 0.1));
    if (looksUp > 0) {
        p.headPitch -= 9 * looksUp;
        f.gazeY = looksUp;
        f.gazeX = 0.5 * looksUp * (1 - ease(t, WINK_END + 0.2, GRAB));
        f.browLift = 2.5 * looksUp;
        if (looksUp > 0.6) f.mouth = 'oh';
    }
    for (const blink of [4.05, 6.0]) if (t > blink && t < blink + 0.12) f.eyes = 'closed';

    if (grip || t >= THROW) {
        const loose = Math.max(0, t - THROW);
        const a = read(swings.angle, Math.min(t, THROW - 0.01));
        const l = read(swings.legs, Math.min(t, THROW - 0.01));
        const held = ease(t, GRAB, GRAB + 0.2);
        const deg = 180 / Math.PI;
        const kick = Math.sin(t * 21);
        const flail = Math.sin(t * 17);
        p.z = NEAR.z;
        p.roll = a * deg;
        p.headRoll = -a * deg * 0.62;
        p.headPitch = -5;
        // Legs trail behind the body and kick
        const trail = clamp((l - a) * deg * 0.8, -13, 13);
        p.splayL = trail + 5 * held;
        p.splayR = -trail + 5 * held;
        p.legL = held * (10 + 24 * kick);
        p.legR = held * (10 - 24 * kick);
        p.kneeL = held * (24 + 26 * Math.cos(t * 21));
        p.kneeR = held * (24 - 26 * Math.cos(t * 21));
        p.raiseL = mix(23, 92 + 30 * flail - a * deg * 0.4, held);
        p.raiseR = mix(23, 92 - 30 * flail + a * deg * 0.4, held);
        p.turnL = p.turnR = 22 * held;
        p.bendL = held * (18 + 30 * Math.cos(t * 17));
        p.bendR = held * (18 - 30 * Math.cos(t * 17));
        p.elbowL = p.elbowR = 8 * (1 - held);
        p.hairX = -(l - a) * 0.35;
        f.browTilt = 16 * held;
        f.browLift = 2.5;
        if (t < DIZZY) Object.assign(f, { eyes: 'wide', mouth: t < GRAB + 0.45 ? 'oh' : 'wobble' });
        else Object.assign(f, { eyes: 'dizzy', mouth: t > WINDUP + 0.3 ? 'oh' : 'wobble' });
        if (loose > 0) p.roll -= loose * 520;
        return { p, loose, grip: true };
    }
    return { p, loose: 0, grip: false };
}

// --- The plaza floor: pale stones laid in rings, like the Mii Plaza ---
function paving() {
    const size = 8192;
    const span = 44; // units across
    const u = size / span;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d'));
    g.fillStyle = '#fbfcfa';
    g.fillRect(0, 0, size, size);
    g.translate(size / 2, size / 2);
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const tints = ['#e2e7e0', '#e6e8e1', '#e9e8e1', '#dfe6e1', '#e8e7e0'];
    /** @param {number} x @param {number} y @param {number} a @param {number} w @param {number} h */
    const stone = (x, y, a, w, h) => {
        g.save();
        g.translate(x * u, y * u);
        g.rotate(a);
        g.fillStyle = tints[Math.floor(rand() * tints.length)];
        g.beginPath();
        g.roundRect((-w / 2) * u, (-h / 2) * u, w * u, h * u, 0.07 * u);
        g.fill();
        g.restore();
    };
    const step = 1.42;
    const inner = 3.3;
    // Diamonds in the middle circle
    for (let i = -4; i <= 4; i++) {
        for (let j = -4; j <= 4; j++) {
            const x = (i + j) * 0.8;
            const y = (i - j) * 0.8;
            if (Math.hypot(x, y) < inner - 0.35) stone(x, y, Math.PI / 4, 0.86, 0.86);
        }
    }
    for (let r = inner + 0.6; r < 31; r += step) {
        const n = Math.round((2 * Math.PI * r) / (step * 1.18));
        const start = rand() * Math.PI;
        for (let i = 0; i < n; i++) {
            const a = start + (i / n) * Math.PI * 2;
            stone(Math.cos(a) * r, Math.sin(a) * r, a + (rand() - 0.5) * 0.24, step * 0.7, step * 0.88);
        }
    }
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 16;
    const floor = new Mesh(new PlaneGeometry(span, span), new MeshBasicMaterial({ map: t }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 1.6);
    return floor;
}

function softShadow() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d'));
    const fade = g.createRadialGradient(128, 128, 10, 128, 128, 126);
    fade.addColorStop(0, 'rgba(60,66,64,0.62)');
    fade.addColorStop(0.45, 'rgba(60,66,64,0.4)');
    fade.addColorStop(1, 'rgba(60,66,64,0)');
    g.fillStyle = fade;
    g.fillRect(0, 0, 256, 256);
    const m = new Mesh(new PlaneGeometry(1.7, 1.25), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.01;
    return m;
}

// --- The "1" pointer hand, in the same style as the site's cursor (128 px tall art) ---
/** @param {CanvasRenderingContext2D} g @param {boolean} holding */
function drawHand(g, holding) {
    const path = new Path2D(
        holding
            ? 'M20 74 C6 60 3 66 4 78 C5 92 15 98 21 107 L24 122 H74 L78 107 C86 98 89 88 89 74 V62 C89 50 76 49 74 58 V54 C74 43 59 43 58 53 V51 C58 40 42 40 41 51 V54 C40 43 25 44 24 55 Z'
            : 'M20 72 C9 58 2 66 3 79 C4 92 15 97 21 107 L24 122 H74 L78 107 C86 98 89 88 89 74 V59 C89 49 76 47 74 55 C73 43 60 43 57 51 C55 42 43 42 41 48 V12 C41 -1 20 -1 20 12 Z'
    );
    const shade = g.createLinearGradient(0, 40, 0, 122);
    shade.addColorStop(0, '#ffffff');
    shade.addColorStop(0.45, '#f4fbff');
    shade.addColorStop(1, '#a9ddfb');
    g.save();
    g.shadowColor = 'rgba(0,0,0,0.28)';
    g.shadowBlur = 10;
    g.shadowOffsetX = 5;
    g.shadowOffsetY = 7;
    g.lineJoin = 'round';
    g.lineCap = 'round';
    g.lineWidth = 13;
    g.strokeStyle = '#000';
    g.stroke(path);
    g.restore();
    g.fillStyle = shade;
    g.fill(path);
    // Creases between the fingers
    g.lineCap = 'round';
    g.lineWidth = 5.5;
    g.strokeStyle = '#000';
    g.beginPath();
    for (const [x, y] of holding ? [[41, 54], [58, 56], [74, 60]] : [[41, 48], [57, 53], [74, 57]]) {
        g.moveTo(x, y);
        g.lineTo(x, y + 11);
    }
    g.stroke();
    g.fillStyle = '#1e90ff';
    g.beginPath();
    g.moveTo(41, 74);
    g.lineTo(55, 74);
    g.lineTo(55, 110);
    g.lineTo(47, 110);
    g.lineTo(47, 81);
    g.lineTo(41, 81);
    g.fill();
}

/** Four-pointed twinkle @param {CanvasRenderingContext2D} g @param {number} x @param {number} y @param {number} r @param {string} colour */
function twinkle(g, x, y, r, colour) {
    if (r <= 0) return;
    g.save();
    g.translate(x, y);
    g.beginPath();
    g.moveTo(0, -r);
    for (let i = 0; i < 4; i++) {
        g.quadraticCurveTo(0, 0, r, 0);
        g.rotate(Math.PI / 2);
    }
    g.fillStyle = colour;
    g.fill();
    g.lineWidth = 2;
    g.lineJoin = 'round';
    g.strokeStyle = '#fff';
    g.stroke();
    g.fill();
    g.restore();
}

export async function createClip() {
    await document.fonts.load('40px Continuum');
    const mii = await loadMii();
    const gl = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    gl.setPixelRatio(SHARP);
    gl.setSize(W, H);
    const scene = new Scene();
    scene.background = new Color('#fbfcfa');
    scene.fog = new Fog('#fbfcfa', 15, 34);
    addMiiLights(scene);
    const shadow = softShadow();
    scene.add(paving(), shadow, mii.root);
    const camera = new PerspectiveCamera(24, W / H, 1, 80);
    camera.position.set(0, 6.3, 11);
    camera.lookAt(0, 1.22, 0);
    camera.updateMatrixWorld();

    const out = document.createElement('canvas');
    out.width = W * SHARP;
    out.height = H * SHARP;
    const g = /** @type {CanvasRenderingContext2D} */ (out.getContext('2d'));
    const v = new Vector3();
    /** @param {number} x @param {number} y @param {number} z */
    const onScreen = (x, y, z) => {
        v.set(x, y, z).project(camera);
        return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H };
    };

    /** Moves her so that one point of her body lands exactly on x, y @param {import('../../src/lib/mii/rig.js').Pose} p @param {boolean} byHair @param {number} x @param {number} y */
    function pin(p, byHair, x, y) {
        p.x = p.y = 0;
        mii.setPose(p);
        mii.root.updateMatrixWorld(true);
        if (byHair) mii.head.localToWorld(v.set(0, HAIR_TOP - 1.52, 0));
        else mii.root.localToWorld(v.set(0, 1.6, 0));
        p.x = x - v.x;
        p.y = y - v.y;
        mii.setPose(p);
    }

    const letGo = handAt(THROW - 0.001);
    pin(pose(THROW - 0.001).p, true, letGo.x, letGo.y);
    const release = mii.root.localToWorld(new Vector3(0, 1.6, 0));

    /** @param {number} seconds */
    function draw(seconds) {
        const t = (((seconds + OPENS_AT) % LENGTH) + LENGTH) % LENGTH;
        const { p, loose, grip } = pose(t);
        if (grip && !loose) {
            const h = handAt(t);
            pin(p, true, h.x, h.y);
        } else if (loose) {
            // From wherever her middle was when the hand let go, tumbling in a flat arc
            pin(p, false, release.x + loose * 7.4, release.y + loose * 2.6 - loose * loose * 5);
        } else {
            mii.setPose(p);
        }
        mii.root.visible = p.x > -6.5 && p.x < 9;
        const height = grip ? Math.max(0, p.y) : Math.max(0, p.y * 0.8);
        shadow.visible = mii.root.visible;
        shadow.position.x = p.x;
        shadow.position.z = p.z;
        shadow.scale.setScalar(1 + height * 0.35);
        /** @type {MeshBasicMaterial} */ (shadow.material).opacity = clamp(1 - height * 0.55, 0.15, 1) * (1 - ease(loose, 0.15, 0.5));
        gl.render(scene, camera);

        g.setTransform(1, 0, 0, 1, 0, 0);
        g.drawImage(gl.domElement, 0, 0);
        g.setTransform(SHARP, 0, 0, SHARP, 0, 0);

        // Channel name
        g.font = '58px Continuum, sans-serif';
        g.textAlign = 'center';
        g.lineJoin = 'round';
        g.lineWidth = 13;
        g.strokeStyle = '#2f7fae';
        g.strokeText('About Mii', W / 2, 505);
        g.lineWidth = 2.5;
        g.strokeStyle = g.fillStyle = '#fff';
        g.strokeText('About Mii', W / 2, 505);
        g.fillText('About Mii', W / 2, 505);

        // Wink sparkle, beside the closed eye
        const w = clamp((t - WINK - 0.04) / 0.5);
        if (w > 0 && w < 1) {
            const eye = onScreen(p.x + 0.72, 2.3, p.z + 0.5);
            const r = Math.sin(w * Math.PI);
            twinkle(g, eye.x + 18 * w, eye.y - 14 * w, 21 * r, '#ffd23d');
            twinkle(g, eye.x + 34 + 10 * w, eye.y + 12, 10 * r, '#5bc8f5');
        }

        // The hand: glides in, grabs, throws, wanders off
        if (t > WINK_END - 0.05 && t < HAND_GONE) {
            const holding = t >= GRAB && t < THROW;
            const h = handAt(clamp(t, GRAB, THROW));
            const grab = onScreen(h.x, h.y, NEAR.z + 0.35);
            let { x, y } = grab;
            if (t < GRAB) {
                const k = ease(t, WINK_END - 0.05, GRAB - 0.1);
                x = mix(W + 90, grab.x, k);
                y = mix(-60, grab.y, k) - 60 * Math.sin(k * Math.PI);
            } else if (t >= THROW) {
                const k = t - THROW;
                x = grab.x + 130 * ease(k, 0, 0.2) + 900 * Math.max(0, k - 0.45) ** 2;
                y = grab.y - 16 * ease(k, 0, 0.2) - 900 * Math.max(0, k - 0.45) ** 1.6;
            }
            g.save();
            g.translate(x, y);
            g.scale(0.72, 0.72);
            g.rotate(holding ? -read(swings.angle, t) * 0.25 : 0);
            // Hold by the middle of the fist; point with the fingertip
            g.translate(-46, holding ? -70 : mix(-6, -40, ease(t, GRAB - 0.2, GRAB)));
            drawHand(g, holding);
            g.restore();
        }
        return out;
    }

    return { draw, canvas: out, LENGTH };
}

const clip = await createClip();
document.body.append(clip.canvas);
/** @param {number} t */
Object.assign(window, { clip });
if (location.search.includes('play')) {
    const loop = (/** @type {number} */ now) => {
        clip.draw(now / 1000);
        requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
}
