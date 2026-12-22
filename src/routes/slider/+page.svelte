<script>
    import GamePage from '$lib/Components/GamePage.svelte';
</script>

<GamePage
    game="slider"
    title="Slider"
    description="Play Slider in your browser: a sliding-ball puzzle game with seven levels across three maps, designed and built in Java in 2023 by Arielle Tetelbaum."
    width={748}
    height={1520}
    maxWidth={440}
    logo="/games/slider/logo.svg"
    colors={{ back: '#d5edd6', text: '#1c502a', track: '#f7d9d9', fill: '#f09090' }}
    keyboard
>
    <p>
        My first original game. I designed and built it on my own in Java in January 2023, back in high school. It was
        inspired by mobile games where a ball slides around until it has painted the whole area. I wanted something
        trickier, so here you have to reach one exact spot, and nothing shows you the way.
    </p>

    <h2>How to Play</h2>
    <ul>
        <li>Get the ball to the <strong>blue square</strong>, and make it <strong>stop</strong> there.</li>
        <li>Swipe, drag, or use the arrow keys or WASD. The ball slides until it hits a wall.</li>
        <li>Nothing stops it at the edges. Slide off the map and you start the level again.</li>
        <li>There are seven levels across three maps. Try to match the best possible number of moves.</li>
    </ul>

    <h2>Designing the Maps</h2>
    <p>
        I worked out each map and its path on my iPad first. Then I kept only the blocks the ball needs to make its turns
        and took out the rest. That hides the path and leaves plenty of ways to slide off the map, which is what makes it
        a puzzle.
    </p>
    <p>
        The maps, colours and rules are all from the original. In December 2026 I came back to add a logo, a level list, a
        move counter and swipe controls.
    </p>

    <dl>
        <div><dt>Role</dt><dd>Solo designer and developer</dd></div>
        <div><dt>Made in</dt><dd>January 2023</dd></div>
        <div><dt>Tools</dt><dd>Java, iPad sketches</dd></div>
    </dl>
</GamePage>
