// Movements shared by the About Mii page and the menu clip.

/** @param {number} v @param {number} [lo] @param {number} [hi] */
export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
/** @param {number} a @param {number} b @param {number} k */
export const mix = (a, b, k) => a + (b - a) * k;
/** 0 before `a`, 1 after `b`, easing in between @param {number} t @param {number} a @param {number} b */
export const ease = (t, a, b) => {
    const k = clamp((t - a) / (b - a));
    return k * k * (3 - 2 * k);
};
/** Moves towards a target at the same speed on any screen refresh rate @param {number} v @param {number} to @param {number} speed @param {number} dt */
export const chase = (v, to, speed, dt) => mix(to, v, Math.exp(-speed * dt));

/** @typedef {import('./rig.js').Pose} Pose */

/** A big hello with her right hand @param {Pose} p @param {number} t @param {number} k  0 to 1 */
export function wave(p, t, k) {
    const s = Math.sin(t * 11);
    p.raiseR = mix(p.raiseR, 104 + 6 * s, k);
    p.turnR = mix(p.turnR, 40, k);
    p.swingR = mix(p.swingR, 0, k);
    p.elbowR = mix(p.elbowR, 0, k);
    p.bendR = mix(p.bendR, 26 + 28 * s, k);
    p.reachR = mix(p.reachR, 1.16, k);
    // Lean away from the raised arm, so the hand has room beside her hair
    p.headRoll += k * (8 + 2.5 * Math.sin(t * 5.5));
    p.leanZ += k * -6;
}

/** Fists up by her cheeks, wriggling with joy @param {Pose} p @param {number} t @param {number} k */
export function thrilled(p, t, k) {
    const s = Math.sin(t * 15);
    for (const side of /** @type {const} */ (['L', 'R'])) {
        const flip = side === 'L' ? 1 : -1;
        p[`raise${side}`] = mix(p[`raise${side}`], 44, k);
        p[`swing${side}`] = mix(p[`swing${side}`], 48 + 5 * s * flip, k);
        p[`elbow${side}`] = mix(p[`elbow${side}`], 88 + 8 * s, k);
        p[`turn${side}`] = mix(p[`turn${side}`], 0, k);
        p[`bend${side}`] = mix(p[`bend${side}`], 0, k);
    }
    p.y += k * 0.028 * Math.abs(Math.sin(t * 7.5));
    p.headRoll += k * 4 * Math.sin(t * 7.5);
}

/** @param {Pose} p @param {number} phase  one full turn is two steps @param {number} k */
export function walk(p, phase, k) {
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    p.legL += k * 27 * s;
    p.legR += k * -27 * s;
    p.kneeL += k * (6 + 34 * Math.max(0, c));
    p.kneeR += k * (6 + 34 * Math.max(0, -c));
    p.swingL += k * -30 * s;
    p.swingR += k * 30 * s;
    p.elbowL += k * 22;
    p.elbowR += k * 22;
    p.raiseL -= k * 9;
    p.raiseR -= k * 9;
    p.y += k * 0.05 * Math.abs(c);
    p.roll += k * 2.5 * c;
    p.headRoll -= k * 3 * c;
    p.twist += k * 5 * s;
}
