// Draws the Mii's face onto a canvas that gets wrapped onto the front of her head.
// All coordinates are millimetres on the 3D model, seen from the front:
// x runs -50 to 50 across the face, y runs 150 (chin) to 250 (forehead).

export const FACE = { left: -50, bottom: 150, size: 100 };
const PIXELS = 768;

const INK = '#0d0b0a';
const BROW = '#552512';
const IRIS = '#5c4713';

/** @typedef {'open' | 'closed' | 'laugh' | 'wink' | 'sparkle' | 'dizzy' | 'wide'} Eyes */
/** @typedef {'smile' | 'grin' | 'laugh' | 'oh' | 'flat' | 'frown' | 'wobble'} Mouth */
/**
 * @typedef {object} FaceState
 * @property {Eyes} eyes
 * @property {Mouth} mouth
 * @property {number} gazeX   -1 (viewer's left) to 1 (viewer's right)
 * @property {number} gazeY   -1 (down) to 1 (up)
 * @property {number} browTilt  degrees; positive lifts the inner ends (worried)
 * @property {number} browLift  millimetres
 * @property {number} time    seconds, drives the spirals and the shimmer
 */

/** @returns {FaceState} */
export const neutralFace = () => ({
    eyes: 'open',
    mouth: 'smile',
    gazeX: 0,
    gazeY: 0,
    browTilt: 0,
    browLift: 0,
    time: 0
});

/** @typedef {[number, number]} P */

/**
 * Smooth curve through every point.
 * @param {CanvasRenderingContext2D} c
 * @param {P[]} pts
 * @param {boolean} [move]
 */
function curve(c, pts, move = true) {
    if (move) c.moveTo(...pts[0]);
    for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[Math.max(0, i - 1)];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[Math.min(pts.length - 1, i + 2)];
        c.bezierCurveTo(
            p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6,
            p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6,
            p2[0], p2[1]
        );
    }
}

/**
 * @param {CanvasRenderingContext2D} c
 * @param {number} width
 * @param {() => void} path
 */
function ink(c, width, path) {
    c.beginPath();
    path();
    c.lineWidth = width;
    c.strokeStyle = INK;
    c.stroke();
}

/** @type {P[]} */
const EYE_TOP = [[10.45, 210.45], [11.42, 214.9], [14.35, 218.94], [18.52, 220.89], [22.98, 221.59], [27.44, 220.89], [31.75, 218.11], [35.52, 214.21]];
/** @type {P[]} */
const EYE_BOTTOM = [[30.64, 210.86], [26.46, 208.91], [22.28, 208.22], [16.02, 208.77], [10.45, 210.45]];
/** @type {P[]} */
const LID_TOP = [[7.1, 210.45], [8.08, 215.6], [11.42, 221.17], [16.71, 224.79], [22.98, 226.04], [29.25, 225.07], [34.26, 221.73], [38.72, 216.71]];

/**
 * @param {CanvasRenderingContext2D} c
 * @param {1 | -1} side
 * @param {FaceState} s
 */
function openEye(c, side, s) {
    const wide = s.eyes === 'wide';
    c.save();
    c.beginPath();
    curve(c, EYE_TOP);
    c.lineTo(...EYE_BOTTOM[0]);
    curve(c, EYE_BOTTOM, false);
    c.closePath();
    c.fillStyle = '#fdfdfb';
    c.fill();
    c.clip();
    // The eye is drawn mirrored on one side, so the gaze is flipped back
    const x = 22.56 + s.gazeX * side * 6.2;
    const y = 216.02 - 0.9 + s.gazeY * 4.2;
    c.fillStyle = IRIS;
    c.beginPath();
    c.arc(x, y, wide ? 6 : 7.88, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = INK;
    c.beginPath();
    c.arc(x, y, wide ? 2.6 : 3.9, 0, Math.PI * 2);
    c.fill();
    c.restore();

    // Upper lid, then two short lashes at the outer corner
    c.fillStyle = INK;
    c.beginPath();
    curve(c, LID_TOP);
    c.lineTo(40.95, 212.81);
    c.lineTo(31.89, 206.82);
    c.lineTo(30.36, 209.47);
    c.lineTo(35.52, 214.21);
    curve(c, [...EYE_TOP].reverse(), false);
    c.closePath();
    c.fill();
    c.lineCap = 'butt';
    ink(c, 2.23, () => {
        c.moveTo(44.57, 217.55);
        c.lineTo(38.72, 215.04);
        c.moveTo(38.72, 222.01);
        c.lineTo(34.54, 218.94);
    });
}

/** Big glassy eyes with trembling highlights @param {CanvasRenderingContext2D} c @param {1 | -1} side @param {number} time */
function sparkleEye(c, side, time) {
    const shake = (/** @type {number} */ speed, /** @type {number} */ phase) => Math.sin(time * speed + phase);
    c.save();
    c.translate(23, 214.5);
    c.scale(side, 1); // both eyes catch the light from the same side
    c.beginPath();
    c.ellipse(0, 0, 14.6, 11.4, 0, 0, Math.PI * 2);
    c.fillStyle = '#fff';
    c.fill();
    c.save();
    c.clip();
    c.fillStyle = IRIS;
    c.beginPath();
    c.ellipse(-0.5, 0.5, 12.4, 11.4, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = INK;
    c.beginPath();
    c.ellipse(-0.3, 0.3, 7.4, 7, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fff';
    c.beginPath();
    c.ellipse(5.2 + shake(17, 0) * 0.7, 4.4 + shake(23, 1) * 0.6, 6.6, 4.6 + shake(13, 0) * 0.4, -0.3, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.ellipse(-5.6 + shake(19, 2) * 0.7, -3.8 + shake(21, 0) * 0.6, 7.2, 4 + shake(15, 2) * 0.4, -0.3, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.ellipse(5.4 + shake(25, 3) * 0.5, -5.4 + shake(18, 1) * 0.5, 2.3, 1.7, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(-5 + shake(22, 1) * 0.4, 5.2 + shake(16, 2) * 0.4, 1.7, 0, Math.PI * 2);
    c.fill();
    c.restore();
    ink(c, 3.3, () => c.ellipse(0, 0, 14.6, 11.4, 0, 0, Math.PI * 2));
    c.restore();
}

/** @param {CanvasRenderingContext2D} c @param {1 | -1} side @param {number} time */
function dizzyEye(c, side, time) {
    c.save();
    c.translate(23, 214);
    c.scale(side, 1);
    c.rotate(-time * 9);
    c.lineCap = 'round';
    ink(c, 2.9, () => {
        const turns = 2.6;
        for (let i = 0; i <= 90; i++) {
            const a = (i / 90) * turns * Math.PI * 2;
            const r = 0.8 + (i / 90) * 12.6;
            const x = Math.cos(a) * r;
            const y = Math.sin(a) * r;
            if (i === 0) c.moveTo(x, y);
            else c.lineTo(x, y);
        }
    });
    c.restore();
}

/** @param {CanvasRenderingContext2D} c @param {1 | -1} side @param {FaceState} s */
function eye(c, side, s) {
    c.lineJoin = 'round';
    if (s.eyes === 'open' || s.eyes === 'wide') return openEye(c, side, s);
    if (s.eyes === 'sparkle') return sparkleEye(c, side, s.time);
    if (s.eyes === 'dizzy') return dizzyEye(c, side, s.time);
    // She winks with the eye on the viewer's right; the other one stays open
    if (s.eyes === 'wink' && side === -1) return openEye(c, side, s);
    c.lineCap = 'round';
    if (s.eyes === 'laugh') {
        ink(c, 3.6, () => curve(c, [[36.77, 207.24], [35.93, 212.81], [32.59, 218.38], [27.86, 221.45], [22.28, 222.56], [16.71, 221.45], [11.98, 218.38], [8.64, 212.81], [7.8, 207.24]]));
    } else if (s.eyes === 'wink') {
        c.lineJoin = 'miter';
        c.lineCap = 'butt';
        ink(c, 3.6, () => {
            c.moveTo(28.97, 224.23);
            c.lineTo(10.03, 216.71);
            c.lineTo(28.41, 208.36);
        });
        ink(c, 3, () => {
            c.moveTo(31.2, 216.43);
            c.lineTo(14.48, 216.43);
        });
    } else {
        ink(c, 3.6, () => curve(c, [[8.4, 213.6], [15, 210.4], [22.6, 209.3], [30.4, 210.5], [37.6, 214.2]]));
        ink(c, 2.23, () => {
            c.moveTo(36, 213);
            c.lineTo(41.8, 211.6);
        });
    }
}

/** @param {CanvasRenderingContext2D} c @param {FaceState} s */
function brow(c, s) {
    c.save();
    c.translate(21.4, 231.5 + s.browLift);
    c.rotate((-s.browTilt * Math.PI) / 180);
    c.translate(-21.4, -231.5);
    c.fillStyle = BROW;
    c.beginPath();
    curve(c, [[7.38, 232.31], [13.93, 233.57], [22.28, 234.68], [29.94, 235.1], [35.38, 235.1]]);
    c.lineTo(35.38, 231.75);
    curve(c, [[35.38, 231.75], [29.94, 231.62], [23.68, 231.2], [16.02, 229.81], [8.36, 227.86]], false);
    c.closePath();
    c.fill();
    c.restore();
}

/** @param {CanvasRenderingContext2D} c @param {FaceState} s */
function mouth(c, s) {
    c.fillStyle = INK;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    switch (s.mouth) {
        case 'smile':
            return ink(c, 3, () => curve(c, [[-21.73, 179.67], [-15.04, 176.04], [-7.52, 173.68], [0, 172.98], [7.52, 173.68], [15.04, 176.04], [21.73, 179.67]]));
        case 'frown':
            return ink(c, 3, () => curve(c, [[-17.27, 169.36], [-8.91, 174.37], [0, 176.04], [8.91, 174.37], [17.27, 169.36]]));
        case 'flat':
            return ink(c, 3, () => {
                c.moveTo(-15.5, 174);
                c.lineTo(15.5, 173.4);
            });
        case 'wobble':
            return ink(c, 3, () => {
                /** @type {P[]} */
                const pts = [];
                for (let i = 0; i <= 8; i++) pts.push([-16 + i * 4, 173.5 + Math.sin(i * 1.57 + s.time * 16) * 2]);
                curve(c, pts);
            });
        case 'oh':
            c.beginPath();
            c.ellipse(0, 172.5, 6.8, 8.6, 0, 0, Math.PI * 2);
            return c.fill();
        case 'laugh':
            c.beginPath();
            c.moveTo(-20.5, 180.5);
            c.lineTo(20.5, 180.5);
            curve(c, [[20.5, 180.5], [19.6, 173], [15, 165.4], [8, 160.8], [0, 159.4], [-8, 160.8], [-15, 165.4], [-19.6, 173], [-20.5, 180.5]], false);
            c.closePath();
            c.fill();
            return ink(c, 2, () => {
                c.moveTo(-20.5, 180.5);
                c.lineTo(20.5, 180.5);
            });
        case 'grin':
            c.beginPath();
            c.moveTo(-22.28, 179.39);
            c.lineTo(22.28, 179.39);
            c.lineTo(22.28, 177.16);
            curve(c, [[22.28, 177.16], [16.99, 171.87], [11.42, 168.66], [5.57, 166.99], [0, 166.43], [-5.57, 166.99], [-11.42, 168.66], [-16.99, 171.87], [-22.28, 177.16]], false);
            c.closePath();
            c.fill();
            c.fillStyle = '#fff';
            c.beginPath();
            c.moveTo(-17.83, 177.3);
            for (const [x, y] of [[17.83, 177.3], [15.6, 175.07], [12.81, 173.12], [-12.81, 173.12], [-15.6, 175.07]]) c.lineTo(x, y);
            c.closePath();
            return c.fill();
    }
}

export function createFace() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = PIXELS;
    const c = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d'));
    const scale = PIXELS / FACE.size;
    let last = '';

    /**
     * Redraws only when something visible changed.
     * @param {FaceState} s
     * @returns {boolean} true if the picture changed
     */
    function draw(s) {
        const moving = s.eyes === 'dizzy' || s.eyes === 'sparkle' || s.mouth === 'wobble';
        const key = [s.eyes, s.mouth, s.gazeX.toFixed(2), s.gazeY.toFixed(2), s.browTilt.toFixed(1), s.browLift.toFixed(1), moving ? s.time.toFixed(3) : ''].join();
        if (key === last) return false;
        last = key;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, PIXELS, PIXELS);
        for (const side of /** @type {(1 | -1)[]} */ ([1, -1])) {
            c.setTransform(side * scale, 0, 0, -scale, -FACE.left * scale, (FACE.bottom + FACE.size) * scale);
            brow(c, s);
            eye(c, side, s);
        }
        c.setTransform(scale, 0, 0, -scale, -FACE.left * scale, (FACE.bottom + FACE.size) * scale);
        c.lineCap = 'butt';
        ink(c, 2.9, () => curve(c, [[-2.09, 209.61], [-3.48, 204.04], [-6.41, 198.61], [-7.94, 193.73], [-6.41, 189.69], [-2.79, 187.88], [0.97, 187.6]]));
        mouth(c, s);
        return true;
    }

    return { canvas, draw };
}
