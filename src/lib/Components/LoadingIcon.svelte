<script>
    import { onMount } from 'svelte';

    // Arielle's 2023 Java animation (github.com/AryBaum/Loading-Icon), drawn on a canvas with the
    // same points, movements and timing. The original runs in a 400 x 400 window.

    export let playing = true;
    export let label = 'A star breaks into a pentagon and five triangles, which spin all the way around and join up again';

    const TRIANGLES = [
        [[225, 175], [175, 175], [200, 125]],
        [[240, 220], [225, 175], [275, 175]],
        [[200, 250], [240, 220], [250, 275]],
        [[160, 220], [200, 250], [150, 275]],
        [[175, 175], [160, 220], [125, 175]]
    ];
    const PENTAGON = [[175, 175], [160, 220], [200, 250], [240, 220], [225, 175]];
    // How far each triangle moves per step
    const MOVES = [[0, -3], [2, -1], [1, 2], [-1, 2], [-2, -1]];

    const LOOP = 416;
    const STEPS_PER_SECOND = 62.5;
    // The original paints see-through black (35 of 255) over each frame, so old shapes fade by this much
    const FADE = 1 - 35 / 255;
    const TRAIL = 34;

    /** @param {number[]} p @param {number} degrees */
    const turn = ([x, y], degrees) => {
        const a = (degrees * Math.PI) / 180;
        const dx = x - 200;
        const dy = y - 200;
        return [dx * Math.cos(a) + dy * Math.sin(a) + 200, -dx * Math.sin(a) + dy * Math.cos(a) + 200];
    };

    /** The six shapes at one step of the loop: out for 25 steps, one full turn, back in, short rest
     * @param {number} step */
    const shapesAt = (step) => {
        const out = step < 25 ? step : step <= 385 ? 25 : Math.max(0, 410 - step);
        const spin = Math.min(360, Math.max(0, step - 25));
        return [
            ...TRIANGLES.map((t, i) => t.map(([x, y]) => turn([x + MOVES[i][0] * out, y + MOVES[i][1] * out], spin))),
            PENTAGON.map((p) => turn(p, -spin))
        ];
    };

    const randomHue = () => Math.floor(Math.random() * 360);

    /** @type {HTMLCanvasElement} */
    let canvas;
    let step = 0;
    let hue = 165;
    /** @type {{ shapes: number[][][], hue: number }[]} */
    let trail = [{ shapes: shapesAt(0), hue }];

    export const newColour = () => {
        // Far enough from the last one to notice
        hue = (hue + 60 + Math.random() * 240) % 360;
        trail = trail.map((t, i) => (i === trail.length - 1 ? { ...t, hue } : t));
        draw();
    };

    const draw = () => {
        const g = canvas?.getContext('2d');
        if (!g) return;
        const size = canvas.width;
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.fillStyle = 'black';
        g.fillRect(0, 0, size, size);
        g.scale(size / 400, size / 400);
        trail.forEach(({ shapes, hue }, i) => {
            // Darker instead of see-through, so overlapping shapes don't add up and blur the corners
            g.fillStyle = `hsl(${hue} 100% ${50 * Math.pow(FADE, trail.length - 1 - i)}%)`;
            for (const s of shapes) {
                g.beginPath();
                s.forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y)));
                g.fill();
            }
        });
    };

    onMount(() => {
        const fit = () => {
            canvas.width = canvas.height = Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio || 1));
            draw();
        };
        const watch = new ResizeObserver(fit);
        watch.observe(canvas);

        let last = performance.now();
        let owed = 0;
        let frame = requestAnimationFrame(function loop(now) {
            frame = requestAnimationFrame(loop);
            const passed = Math.min(0.1, (now - last) / 1000);
            last = now;
            if (!playing) return;
            owed += passed * STEPS_PER_SECOND;
            if (owed < 1) return;
            while (owed >= 1) {
                owed -= 1;
                step += 1;
                if (step === LOOP) {
                    step = 0;
                    hue = randomHue();
                }
                trail.push({ shapes: shapesAt(step), hue });
                if (trail.length > TRAIL) trail.shift();
            }
            draw();
        });
        return () => {
            cancelAnimationFrame(frame);
            watch.disconnect();
        };
    });
</script>

<div role="img" aria-label={label}>
    <canvas bind:this={canvas}></canvas>
</div>

<style>
    div,
    canvas {
        display: block;
        width: 100%;
        height: 100%;
        background: black;
    }
</style>
