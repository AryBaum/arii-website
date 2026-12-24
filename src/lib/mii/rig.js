// Loads Arielle's Mii (arii.glb, exported from her 3D Build) and gives her joints.
// 1 unit = 100 mm: she stands 3 units tall, feet at y = 0, facing +z.
import {
    BufferAttribute,
    BufferGeometry,
    Bone,
    CanvasTexture,
    CylinderGeometry,
    DirectionalLight,
    Group,
    HemisphereLight,
    Mesh,
    MeshBasicMaterial,
    MeshPhongMaterial,
    Skeleton,
    SkinnedMesh,
    SRGBColorSpace,
    Vector2,
    Vector3
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import modelUrl from './arii.glb?url';
import { createFace, neutralFace, FACE } from './face.js';

const RAD = Math.PI / 180;

/** Every joint angle, in degrees. "L" is the viewer's right, because that is her left. */
export const restPose = () => ({
    x: 0, y: 0, z: 0,
    yaw: 0, pitch: 0, roll: 0,
    leanX: 0, leanZ: 0, twist: 0,
    headYaw: 0, headPitch: 0, headRoll: 0,
    raiseL: 23, raiseR: 23,   // arm out to the side: 0 hangs down, 90 is level
    swingL: 6, swingR: 6,     // hanging arm forward
    turnL: 0, turnR: 0,       // raised arm around towards the front
    elbowL: 8, elbowR: 8,     // forearm forward
    bendL: 0, bendR: 0,       // forearm up/out, in the same direction as "raise"
    reachR: 1,                // stretches the waving arm a little
    legL: 0, legR: 0,         // leg forward
    splayL: 0, splayR: 0,     // leg out to the side
    kneeL: 0, kneeR: 0,
    hairX: 0, hairZ: 0,       // how far the hair ends trail behind, in units
    squash: 0,
    face: neutralFace()
});

/** @typedef {ReturnType<typeof restPose>} Pose */

/** @param {BufferGeometry} g  plain float positions, with the node's scale applied @param {number} scale */
function unpack(g, scale) {
    const p = g.getAttribute('position');
    const out = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
        out[i * 3] = p.getX(i) * scale;
        out[i * 3 + 1] = p.getY(i) * scale;
        out[i * 3 + 2] = p.getZ(i) * scale;
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(out, 3));
    geo.setAttribute('normal', g.getAttribute('normal').clone());
    geo.setIndex(g.getIndex());
    return geo;
}

/** @param {BufferGeometry} g */
function mirrored(g) {
    const m = g.clone();
    const p = m.getAttribute('position');
    const n = m.getAttribute('normal');
    for (let i = 0; i < p.count; i++) {
        p.setX(i, -p.getX(i));
        n.setX(i, -n.getX(i));
    }
    const idx = Array.from(/** @type {BufferAttribute} */ (m.getIndex()).array);
    for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
    m.setIndex(idx);
    return m;
}

/**
 * A limb with two joints that bends smoothly at the lower one.
 * @param {BufferGeometry} geo
 * @param {MeshPhongMaterial} material
 * @param {Vector3} top
 * @param {Vector3} bottom
 * @param {number} soft  half the length over which the bend is spread
 */
function limb(geo, material, top, bottom, soft) {
    const p = geo.getAttribute('position');
    const index = new Uint16Array(p.count * 4);
    const weight = new Float32Array(p.count * 4);
    for (let i = 0; i < p.count; i++) {
        const t = Math.min(1, Math.max(0, (bottom.y + soft - p.getY(i)) / (2 * soft)));
        const w = t * t * (3 - 2 * t);
        index[i * 4 + 1] = 1;
        weight[i * 4] = 1 - w;
        weight[i * 4 + 1] = w;
    }
    geo.setAttribute('skinIndex', new BufferAttribute(index, 4));
    geo.setAttribute('skinWeight', new BufferAttribute(weight, 4));
    const upper = new Bone();
    upper.rotation.order = 'YXZ';
    const lower = new Bone();
    upper.position.copy(top);
    lower.position.copy(bottom).sub(top);
    upper.add(lower);
    const mesh = new SkinnedMesh(geo, material);
    mesh.add(upper);
    mesh.updateMatrixWorld(true);
    mesh.bind(new Skeleton([upper, lower]));
    mesh.frustumCulled = false;
    return { mesh, upper, lower };
}

/** Soft studio light like the Mii Channel's. @param {import('three').Scene} scene */
export function addMiiLights(scene) {
    const sky = new HemisphereLight('#ffffff', '#c9a79d', 2.35);
    const key = new DirectionalLight('#fffbe8', 1.75);
    key.position.set(-2.2, 3, 4);
    const rim = new DirectionalLight('#ffffff', 0.7);
    rim.position.set(3, 3, -2);
    scene.add(sky, key, rim);
}

export async function loadMii() {
    const { scene: parts } = await new GLTFLoader().loadAsync(modelUrl);
    /** @param {string} name */
    const geometry = (name) => {
        const mesh = /** @type {Mesh} */ (parts.getObjectByName(name));
        return unpack(mesh.geometry, mesh.scale.x);
    };

    const skin = new MeshPhongMaterial({ color: '#ffd6b4', specular: '#2a2418', shininess: 14 });
    const cloth = new MeshPhongMaterial({ color: '#2b2c29', specular: '#3c3d3b', shininess: 20 });
    const denim = new MeshPhongMaterial({ color: '#6f7a8c', specular: '#3f444c', shininess: 26 });
    const hairMat = new MeshPhongMaterial({ color: '#653018', specular: '#80604e', shininess: 24 });

    // The ends of the hair trail behind when she moves
    const sway = { value: new Vector2() };
    hairMat.onBeforeCompile = (shader) => {
        shader.uniforms.sway = sway;
        shader.vertexShader = shader.vertexShader
            .replace('#include <common>', '#include <common>\nuniform vec2 sway;')
            .replace(
                '#include <begin_vertex>',
                `#include <begin_vertex>
                float loose = smoothstep(2.15, 1.2, position.y);
                transformed.x += sway.x * loose * loose;
                transformed.z += sway.y * loose * loose * (position.z < 0.0 ? 1.0 : 0.4);`
            );
    };

    const root = new Group();
    root.rotation.order = 'YXZ';

    const spine = new Group();
    spine.position.y = 0.88;
    const upperBody = new Group();
    upperBody.position.y = -0.88;
    spine.add(upperBody);

    const neck = new Mesh(new CylinderGeometry(0.07, 0.07, 0.2, 20), cloth);
    neck.position.y = 1.46;
    upperBody.add(new Mesh(geometry('torso'), cloth), neck);

    const head = new Group();
    head.rotation.order = 'YXZ';
    head.position.y = 1.52;
    const headShape = new Group();
    headShape.position.y = -1.52;
    head.add(headShape);
    upperBody.add(head);

    const headGeo = geometry('head');
    headShape.add(new Mesh(headGeo, skin), new Mesh(geometry('hair'), hairMat));

    // The face is a see-through picture on a copy of the front half of the head
    const face = createFace();
    const texture = new CanvasTexture(face.canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    const p = headGeo.getAttribute('position');
    const n = headGeo.getAttribute('normal');
    const uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
        uv[i * 2] = (p.getX(i) * 100 - FACE.left) / FACE.size;
        uv[i * 2 + 1] = (p.getY(i) * 100 - FACE.bottom) / FACE.size;
    }
    const all = /** @type {BufferAttribute} */ (headGeo.getIndex()).array;
    const front = [];
    for (let i = 0; i < all.length; i += 3) {
        const t = [all[i], all[i + 1], all[i + 2]];
        const inside = t.every((v) => uv[v * 2] > 0 && uv[v * 2] < 1 && uv[v * 2 + 1] > 0 && uv[v * 2 + 1] < 1);
        if (inside && t.every((v) => n.getZ(v) > 0.02 && p.getZ(v) > 0)) front.push(...t);
    }
    const faceGeo = new BufferGeometry();
    faceGeo.setAttribute('position', p);
    faceGeo.setAttribute('normal', n);
    faceGeo.setAttribute('uv', new BufferAttribute(uv, 2));
    faceGeo.setIndex(front);
    const faceMesh = new Mesh(
        faceGeo,
        new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
    );
    headShape.add(faceMesh);

    const hips = new Mesh(geometry('hips'), denim);
    root.add(spine, hips);

    const armGeo = geometry('arm');
    const legGeo = geometry('leg');
    const arm = (/** @type {1 | -1} */ side) => {
        const a = limb(side === 1 ? armGeo : mirrored(armGeo), cloth, new Vector3(side * 0.166, 1.34, 0), new Vector3(side * 0.166, 1.106, 0), 0.09);
        a.mesh.position.z = -0.05;
        upperBody.add(a.mesh);
        return a;
    };
    const leg = (/** @type {1 | -1} */ side) => {
        const l = limb(side === 1 ? legGeo : mirrored(legGeo), denim, new Vector3(side * 0.119, 0.78, 0), new Vector3(side * 0.11, 0.42, 0.02), 0.12);
        root.add(l.mesh);
        return l;
    };
    const arms = { L: arm(1), R: arm(-1) };
    const legs = { L: leg(1), R: leg(-1) };

    /** @param {Pose} s */
    function setPose(s) {
        root.position.set(s.x, s.y, s.z);
        root.rotation.set(s.pitch * RAD, s.yaw * RAD, s.roll * RAD);
        root.scale.set(1 + s.squash * 0.5, 1 - s.squash, 1 + s.squash * 0.5);
        spine.rotation.set(s.leanX * RAD, s.twist * RAD, s.leanZ * RAD);
        head.rotation.set(s.headPitch * RAD, s.headYaw * RAD, s.headRoll * RAD);
        arms.L.upper.rotation.set(-s.swingL * RAD, -s.turnL * RAD, s.raiseL * RAD);
        arms.R.upper.rotation.set(-s.swingR * RAD, s.turnR * RAD, -s.raiseR * RAD);
        arms.L.lower.rotation.set(-s.elbowL * RAD, 0, s.bendL * RAD);
        arms.R.lower.rotation.set(-s.elbowR * RAD, 0, -s.bendR * RAD);
        arms.R.upper.scale.y = s.reachR;
        legs.L.upper.rotation.set(-s.legL * RAD, 0, s.splayL * RAD);
        legs.R.upper.rotation.set(-s.legR * RAD, 0, -s.splayR * RAD);
        legs.L.lower.rotation.x = s.kneeL * RAD;
        legs.R.lower.rotation.x = s.kneeR * RAD;
        sway.value.set(s.hairX, s.hairZ);
        if (face.draw(s.face)) texture.needsUpdate = true;
    }

    setPose(restPose());
    return { root, head, setPose };
}
