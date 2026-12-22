<script>
    import { onMount } from 'svelte';
    import GamePage from '$lib/Components/GamePage.svelte';
    import LoadingIcon from '$lib/Components/LoadingIcon.svelte';

    let playing = false;
    /** @type {LoadingIcon} */
    let icon;

    // Starts by itself, unless someone asks their device for less motion
    onMount(() => (playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches));
</script>

<GamePage
    game="loadingicon"
    title="Loading Icon"
    description="A looping animation made in Java in 2023 by Arielle Tetelbaum: a star breaks into a pentagon and five triangles that spin around and join up again."
    width={500}
    height={500}
>
    <svelte:fragment slot="screen">
        <LoadingIcon bind:this={icon} {playing} />
    </svelte:fragment>

    <p>
        A star breaks apart, its five points spin all the way around while the middle turns the other way, and then
        everything clicks back together. I made it in Java in May 2023 while I was learning animation.
    </p>

    <div class="controls">
        <button on:click={() => (playing = !playing)}>{playing ? 'Pause' : 'Play'}</button>
        <button on:click={() => icon.newColour()}>New Colour</button>
    </div>

    <h2>How It Works</h2>
    <ul>
        <li>The star is really <strong>six shapes</strong>: one pentagon and five triangles.</li>
        <li>The glow is a trail. Each frame covers the last one with almost see-through black, so old shapes fade away slowly.</li>
        <li>Each time the star comes back together, it picks a new random colour.</li>
    </ul>

    <dl>
        <div><dt>Role</dt><dd>Solo designer and developer</dd></div>
        <div><dt>Made in</dt><dd>May 2023</dd></div>
        <div><dt>Tools</dt><dd>Java, redrawn for the web with the same shapes and timing</dd></div>
    </dl>
</GamePage>

<style>
    .controls {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin: 20px 0 0;
    }

    button {
        min-width: 110px;
        min-height: 44px;
        padding: 0 22px;
        border-radius: 30px;
        border: 2px solid #ddd;
        background: white;
        color: #555;
        font: inherit;
        font-size: 0.9rem;
        font-weight: bold;
        cursor: pointer;
        transition: border-color 0.15s, transform 0.15s;
    }

    button:hover {
        border-color: var(--wii-blue);
        transform: translateY(-1px);
    }

    button:focus-visible {
        outline: 2px solid var(--wii-blue-dark);
        outline-offset: 2px;
    }
</style>
