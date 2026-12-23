<script>
    import { page } from '$app/stores';
    import { SITE_URL, AUTHOR } from '$lib/seo.js';

    // Page title, search description and link preview. Every page should have one of these.

    /** @type {string} */
    export let title;
    /** @type {string} */
    export let description;
    /** Link preview picture (JPG or PNG, 1200 x 630), as a path in static/ */
    export let image = '/og-image.jpg';
    /** Keeps the page out of search results */
    export let noindex = false;
    /** Structured data for search engines (schema.org) @type {object | null} */
    export let jsonLd = null;

    $: url = SITE_URL + $page.url.pathname;
    // Escaping "<" means the text can never close the script tag early
    $: json = jsonLd
        ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...jsonLd }).replace(/</g, '\\u003c')}<` + '/script>'
        : '';
</script>

<svelte:head>
    <title>{title}</title>
    <meta name="description" content={description} />
    {#if noindex}
        <meta name="robots" content="noindex" />
    {:else}
        <link rel="canonical" href={url} />
    {/if}

    <!-- Shown when the page is shared on LinkedIn, Discord, iMessage, etc. -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={AUTHOR} />
    <meta property="og:url" content={url} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={SITE_URL + image} />
    <meta name="twitter:card" content="summary_large_image" />

    <!-- eslint-disable-next-line svelte/no-at-html-tags (our own data, escaped above) -->
    {@html json}
</svelte:head>
