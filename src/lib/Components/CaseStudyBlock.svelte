<script>
    import { onMount } from 'svelte';

    /** @type {any} */
    export let block;

    // Videos play by themselves, unless someone asks their device for less motion
    let autoplay = false;
    onMount(() => (autoplay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches));

    /** @param {Event} e */
    function handleImgError(e) {
        const img = /** @type {HTMLImageElement} */ (e.currentTarget);
        img.src = '/placeholder.png';
        img.classList.add('img-missing');
    }
</script>

{#if block.type === "text"}
    <p class="block-text">{block.content}</p>

{:else if block.type === "subheading"}
    <h3 class="block-subheading">{block.content}</h3>

{:else if block.type === "list"}
    <ul class="block-list">
        {#each block.items as item}<li>{item}</li>{/each}
    </ul>

{:else if block.type === "image"}
    <figure class="block-image" class:narrow={block.narrow}>
        <img src={block.src} alt={block.caption || ""} loading="lazy" on:error={handleImgError} />
        {#if block.caption}<figcaption>{block.caption}</figcaption>{/if}
    </figure>

{:else if block.type === "video"}
    <figure class="block-image">
        {#key autoplay}
            <video src={block.src} poster={block.poster} aria-label={block.caption} {autoplay} loop muted playsinline controls preload="metadata"></video>
        {/key}
        {#if block.caption}<figcaption>{block.caption}</figcaption>{/if}
    </figure>

{:else if block.type === "imageRow"}
    <div class="block-image-row" class:compact={block.compact}>
        {#each block.images as img}
            <figure>
                <img src={img.src} alt={img.caption || ""} loading="lazy" on:error={handleImgError} />
                {#if img.caption}<figcaption>{img.caption}</figcaption>{/if}
            </figure>
        {/each}
    </div>

{:else if block.type === "quote"}
    <blockquote class="block-quote">
        <p>"{block.content}"</p>
        {#if block.attribution}— {block.attribution}{/if}
    </blockquote>

{:else if block.type === "decision"}
    <div class="decision-card">
        <p class="decision-title">{block.decision}</p>
        <p class="decision-why"><span class="dot">Why</span>{block.why}</p>
        {#if block.tradeoff}
            <p class="decision-tradeoff"><span class="dot">Trade-off</span>{block.tradeoff}</p>
        {/if}
    </div>
{/if}

<style>
    .block-text {
        line-height: 1.7;
        color: #555;
        font-size: 1rem;
        margin: 0 0 20px;
        white-space: pre-line;
    }

    .block-subheading {
        font-size: 1.1rem;
        color: #333;
        margin: 28px 0 8px;
    }

    .block-list {
        line-height: 1.6;
        color: #555;
        font-size: 1rem;
        margin: 0 0 20px;
        padding-left: 22px;
        list-style: disc;
    }

    .block-list li {
        margin-bottom: 8px;
    }

    .block-list li::marker {
        color: var(--wii-blue);
    }

    .block-image {
        margin: 0 0 24px;
    }

    /* Tall images (e.g. portrait sketches) shouldn't fill the whole column */
    .block-image.narrow {
        max-width: 520px;
        margin-left: auto;
        margin-right: auto;
    }

    .block-image img {
        width: 100%;
        border-radius: 12px;
        border: 1px solid #eee;
        display: block;
        min-height: 160px;
        background: #f4f4f4;
        object-fit: contain;
    }

    .block-image video {
        width: 100%;
        border-radius: 12px;
        display: block;
    }

    .block-image figcaption {
        margin-top: 8px;
        font-size: 0.85rem;
        color: #999;
        text-align: center;
        font-style: italic;
    }

    .block-image-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 16px;
        align-items: start;
        margin: 0 0 24px;
    }

    /* Phone screens: keep each one phone-sized instead of stretching to fill the row */
    .block-image-row.compact {
        grid-template-columns: repeat(auto-fit, minmax(180px, 260px));
        justify-content: center;
    }

    .block-image-row img {
        width: 100%;
        border-radius: 12px;
        border: 1px solid #eee;
        display: block;
        min-height: 160px;
        background: #f4f4f4;
        object-fit: contain;
    }

    .block-image-row figcaption {
        margin-top: 6px;
        font-size: 0.8rem;
        color: #999;
        text-align: center;
        font-style: italic;
    }

    :global(.img-missing) {
        opacity: 0.5;
    }

    .block-quote {
        border-left: 4px solid var(--wii-blue);
        padding: 4px 20px;
        margin: 0 0 24px;
        color: #444;
    }

    .block-quote p {
        font-size: 1.1rem;
        font-style: italic;
        margin: 0 0 6px;
    }

    .decision-card {
        background: white;
        border: 2px solid #e0e0e0;
        border-radius: 14px;
        padding: 18px;
        margin-bottom: 16px;
    }

    .decision-title {
        font-weight: bold;
        color: #333;
        margin: 0 0 10px;
    }

    .decision-why, .decision-tradeoff {
        font-size: 0.9rem;
        color: #666;
        margin: 0 0 6px;
        line-height: 1.5;
    }

    .dot {
        display: inline-block;
        color: var(--wii-blue);
        font-weight: bold;
        font-size: 0.75rem;
        text-transform: uppercase;
        margin-right: 8px;
    }

    @media (max-width: 600px) {
        .block-image-row {
            grid-template-columns: 1fr;
        }
    }
</style>