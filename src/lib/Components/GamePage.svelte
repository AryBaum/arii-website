<script>
    import { onMount } from 'svelte';
    import { playSound } from '$lib/sound.js';
    import { launchTo } from '$lib/transitions.js';
    import footerSfx from '$lib/assets/sfx/Footer.wav';

    // Page for a Java game that runs in the browser (see /games in the repo).
    // The default slot is the text beside it. Use the "screen" slot to show something else instead of a game.

    /** Folder in static/games, and the name the game uses in its messages */
    export let game;
    export let title;
    export let description;
    /** Size the game draws at. The whole frame is scaled to fit the space. */
    export let width;
    export let height;
    /** Widest it should appear, in CSS pixels */
    export let maxWidth = 500;
    export let logo = '';
    /** Loading screen colours, taken from the game */
    export let colors = { back: '#b3c7e2', text: '#3d426b', track: '#f2c4e5', fill: '#f8f1ae' };
    /** Set for games played with WASD or the arrow keys */
    export let keyboard = false;
    /** Landscape games go above the text instead of beside it */
    export let wide = false;

    /** @type {'loading' | 'ready' | 'error'} */
    let status = 'loading';
    let slotWidth = 0;
    let windowHeight = 0;
    let attempt = 0;
    let mounted = false;
    /** @type {HTMLIFrameElement | undefined} */
    let frame;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    let giveUp;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    let patience;
    /** Slow phones and connections need a while, so say so */
    let slow = false;

    // Keep the whole board on screen: nobody should have to scroll in the middle of a move
    $: scale = Math.min(maxWidth / width, slotWidth / width || 0, Math.max(wide ? 0 : 420, windowHeight - 110) / height || 1);

    const stopClock = () => {
        clearTimeout(patience);
        clearTimeout(giveUp);
    };

    const startClock = () => {
        stopClock();
        slow = false;
        patience = setTimeout(() => (slow = true), 12000);
        giveUp = setTimeout(() => { if (status === 'loading') status = 'error'; }, 120000);
    };

    onMount(() => {
        mounted = true;
        if (!$$slots.screen) startClock();
        return stopClock;
    });

    /** @param {MessageEvent} e */
    const onMessage = (e) => {
        if (e.origin !== location.origin || e.data?.game !== game) return;
        stopClock();
        status = e.data.state;
        if (keyboard && status === 'ready') frame?.contentWindow?.focus();
    };

    // If the page has focus instead of the game, arrow keys should play, not scroll
    /** @param {KeyboardEvent} e */
    const onKey = (e) => {
        if (!keyboard || status !== 'ready' || e.ctrlKey || e.metaKey || e.altKey) return;
        if (!/^(Arrow(Up|Down|Left|Right)|[wasd ])$/i.test(e.key)) return;
        // Space still presses whichever button or link is selected
        if (e.key === ' ' && e.target instanceof Element && e.target.closest('a, button')) return;
        e.preventDefault();
        frame?.contentWindow?.focus();
        frame?.contentWindow?.postMessage({ key: e.key }, location.origin);
    };

    const retry = () => {
        status = 'loading';
        attempt += 1;
        startClock();
    };

    const backToMenu = () => {
        playSound(footerSfx, 0.5);
        launchTo('/');
    };
</script>

<svelte:head>
    <title>{title} — Arii</title>
    <meta name="description" content={description} />
</svelte:head>

<svelte:window bind:innerHeight={windowHeight} on:message={onMessage} on:keydown={onKey} />

<div
    class="game-page channel-in"
    style:--game-back={colors.back}
    style:--game-text={colors.text}
    style:--game-track={colors.track}
    style:--game-fill={colors.fill}
>
    <div class="breadcrumb">
        <button on:click={backToMenu}>&lt; Arii Menu</button>
        <span class="crumb-sep">/</span>
        <span>{title}</span>
    </div>

    <div class="layout" class:wide>
        <div class="slot" bind:clientWidth={slotWidth}>
            <div class="screen" style:width="{width * scale}px" style:height="{height * scale}px">
                {#if $$slots.screen}
                    <slot name="screen" />
                {:else}
                    {#if mounted}
                        {#key attempt}
                            <iframe
                                bind:this={frame}
                                src="/games/{game}/index.html"
                                title="{title} game"
                                {width}
                                {height}
                                style:transform="scale({scale})"
                            ></iframe>
                        {/key}
                    {/if}
                    {#if status !== 'ready'}
                        <div class="cover" aria-live="polite">
                            <img src={logo} alt={title} />
                            {#if status === 'loading'}
                                <div class="bar"><span></span></div>
                                <p>{slow ? 'Almost there. The first time takes a little longer.' : 'Starting the game…'}</p>
                            {:else}
                                <p>The game didn't load. Check your connection and try again.</p>
                                <button class="btn" on:click={retry}>Try again</button>
                            {/if}
                        </div>
                    {/if}
                {/if}
            </div>
        </div>

        <div class="info">
            <h1>{title}</h1>
            <slot />
            {#if !$$slots.screen}
                <p class="credit">Built with <a href="https://cheerpj.com" target="_blank" rel="noopener">CheerpJ</a>, which runs Java in the browser.</p>
            {/if}
        </div>
    </div>
</div>

<style>
    .game-page {
        max-width: 1000px;
        margin: 0 auto;
        padding: 32px 24px 60px;
        color: #4a4a4a;
        font-family: "Continuum", sans-serif;
        box-sizing: border-box;
    }

    .channel-in { animation: channel-in 0.6s cubic-bezier(0.22, 0.8, 0.3, 1) both; }

    /* "Channel boot": content settles in as the white flash fades */
    @keyframes channel-in {
        from { opacity: 0; transform: translateY(14px) scale(0.985); }
        to { opacity: 1; transform: none; }
    }

    .breadcrumb {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 20px;
        font-size: 0.95rem;
        color: #888;
    }

    .breadcrumb button {
        background: none;
        border: none;
        color: var(--wii-blue);
        font-weight: bold;
        cursor: pointer;
        font-size: 0.95rem;
        padding: 8px 4px;
        margin: -8px -4px;
    }

    .crumb-sep { color: #ccc; }

    .layout {
        display: grid;
        grid-template-columns: minmax(0, 500px) minmax(0, 1fr);
        gap: 40px;
        align-items: start;
    }

    .layout.wide { grid-template-columns: minmax(0, 1fr); gap: 32px; max-width: 860px; margin: 0 auto; }

    .slot { display: flex; justify-content: center; }

    .screen {
        position: relative;
        flex: none;
        overflow: hidden;
        background: var(--game-back);
        border-radius: 20px;
        box-shadow: 0 0 0 3px white, 0 0 0 5px #e0e0e0, 0 6px 20px rgba(0, 0, 0, 0.1);
    }

    iframe {
        display: block;
        border: 0;
        transform-origin: 0 0;
    }

    .cover {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        padding: 24px;
        text-align: center;
        background: var(--game-back);
        color: var(--game-text);
        font-weight: bold;
    }

    .cover img { width: 80%; }
    .cover p { margin: 0; }

    .bar {
        width: 60%;
        height: 14px;
        border-radius: 10px;
        overflow: hidden;
        background: var(--game-track);
        border: 3px solid var(--game-text);
        box-sizing: border-box;
    }

    .bar span {
        display: block;
        height: 100%;
        background: var(--game-fill);
        transform-origin: 0 50%;
        animation: fill 13s cubic-bezier(0.2, 0.7, 0.3, 1) both;
    }

    @keyframes fill {
        from { transform: scaleX(0.04); }
        to { transform: scaleX(0.94); }
    }

    .btn {
        min-height: 44px;
        padding: 0 24px;
        border-radius: 30px;
        border: 2px solid #ddd;
        background: white;
        color: #555;
        font: inherit;
        cursor: pointer;
    }

    .btn:hover { border-color: var(--wii-blue); }

    .btn:focus-visible,
    .breadcrumb button:focus-visible,
    .credit a:focus-visible {
        outline: 2px solid var(--wii-blue-dark);
        outline-offset: 2px;
    }

    h1 {
        margin: 0 0 12px;
        font-size: 2rem;
        color: #333;
    }

    .info :global(h2) {
        margin: 28px 0 12px;
        padding-left: 12px;
        border-left: 4px solid var(--wii-blue);
        font-size: 1.3rem;
        color: #333;
    }

    .info :global(p),
    .info :global(li) { line-height: 1.6; color: #555; }

    .info :global(p) { margin: 0 0 12px; }

    .info :global(ul) { margin: 0; padding-left: 20px; list-style: disc; }
    .info :global(li) { margin-bottom: 8px; }
    .info :global(li::marker) { color: var(--wii-blue); }

    .info :global(dl) {
        margin: 24px 0 18px;
        padding: 6px 18px;
        background: white;
        border: 2px solid #e0e0e0;
        border-radius: 14px;
    }

    .info :global(dl div) { display: flex; gap: 14px; padding: 9px 0; }
    .info :global(dl div + div) { border-top: 2px solid #f0f0f0; }
    .info :global(dt) { flex: 0 0 70px; font-weight: bold; color: #333; }
    .info :global(dd) { margin: 0; color: #555; }

    .info p.credit { font-size: 0.85rem; color: #707070; }
    .credit a { color: #333; text-decoration-color: var(--wii-blue); text-decoration-thickness: 2px; text-underline-offset: 3px; }

    @media (max-width: 820px) {
        .layout { grid-template-columns: minmax(0, 1fr); gap: 28px; }
    }

    @media (max-width: 600px) {
        .game-page { padding: 16px 16px 48px; }
        .breadcrumb { margin-bottom: 14px; }
    }

    @media (prefers-reduced-motion: reduce) {
        .channel-in { animation: none; }
        .bar span { animation: none; transform: scaleX(0.6); }
    }
</style>
