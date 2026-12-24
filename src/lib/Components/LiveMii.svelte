<script>
    import { onMount } from 'svelte';
    import { playSound } from '$lib/sound.js';
    import selectSfx from '$lib/assets/sfx/Select.wav';
    import MiiPoster from '$lib/assets/channels/MiiPoster.webp';

    /** She gets starry-eyed while this is true */
    export let excited = false;

    /** @type {HTMLCanvasElement} */
    let canvas;
    /** @type {Awaited<ReturnType<typeof import('$lib/mii/live.js').createLiveMii>> | undefined} */
    let mii;

    $: mii?.setExcited(excited);

    // The 3D part loads after the page is up. Until then (or if the browser
    // can't draw 3D) visitors see a still picture in exactly the same pose.
    onMount(() => {
        let gone = false;
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        import('$lib/mii/live.js')
            .then(({ createLiveMii }) => (gone ? undefined : createLiveMii(canvas, { calm })))
            .then((made) => {
                if (gone) made?.destroy();
                else mii = made;
            })
            .catch(() => {});
        return () => {
            gone = true;
            mii?.destroy();
        };
    });

    /** @param {PointerEvent} e */
    const follow = (e) => mii?.lookAt(e.clientX, e.clientY, e.pointerType !== 'mouse');

    function poke() {
        if (!mii) return;
        playSound(selectSfx, 0.35);
        mii.poke();
    }
</script>

<svelte:window on:pointermove={follow} on:pointerdown={follow} />
<svelte:document on:pointerleave={() => mii?.lookAway()} />

<div class="live-mii" class:ready={mii}>
    <div class="stage">
        <img src={MiiPoster} alt="Arielle's Mii" width="680" height="624" />
        <canvas bind:this={canvas} aria-hidden="true"></canvas>
    </div>
    <button type="button" aria-label="Poke Arielle's Mii" disabled={!mii} on:click={poke}></button>
</div>

<style>
    .live-mii {
        position: relative;
        aspect-ratio: 500 / 624;
    }

    /* Wider than her box, so hair and stars can swing out past the sides */
    .stage {
        position: absolute;
        inset: 0 -18%;
        pointer-events: none;
        /* She's cut off at the waist, so fade her out instead of a hard edge */
        -webkit-mask-image: linear-gradient(to bottom, #000 86%, transparent);
        mask-image: linear-gradient(to bottom, #000 86%, transparent);
    }

    img,
    canvas {
        position: absolute;
        inset: 0;
        display: block;
        width: 100%;
        height: 100%;
    }

    canvas { opacity: 0; }
    .ready canvas { opacity: 1; }
    .ready img { visibility: hidden; }

    button {
        position: absolute;
        inset: 0;
        padding: 0;
        border: none;
        border-radius: 24px;
        background: none;
        -webkit-tap-highlight-color: transparent;
    }

    button:focus-visible {
        outline: 2px solid var(--wii-blue-dark);
        outline-offset: -4px;
    }
</style>
