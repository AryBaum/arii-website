<script>
    import GamePage from '$lib/Components/GamePage.svelte';
</script>

<GamePage
    game="dontdie"
    title="Don't Die"
    description="Play Don't Die in your browser: a quick game of luck with four lanes and three cars, made in Java in 2023 by Arielle Tetelbaum and Sam Deitz."
    width={1300}
    height={800}
    maxWidth={860}
    logo="/games/dontdie/logo.webp"
    colors={{ back: '#b6dd7b', text: '#1d2b0c', track: '#000000', fill: '#f8a21e' }}
    keyboard
    wide
>
    <p>
        A friend needed a game for their booth at a school fair, so Sam Deitz and I put this one together in November 2023.
        Players bet pennies, the fair's own currency, and tried to win more to spend on the other games.
    </p>
    <p>
        It had to be quick to explain and quick to play: four lanes, three cars, and pure luck. I designed it, and the
        cover is still my favourite part.
    </p>

    <h2>How to Play</h2>
    <ul>
        <li><strong>Tap a lane</strong> to stand in it, and the cars start driving.</li>
        <li>On a keyboard, choose with W and S or the arrow keys, then press Space.</li>
        <li>You get three rounds. Survive all three for 10 pennies.</li>
    </ul>

    <h2>Can You Beat It?</h2>
    <p>
        Not for long. You have a 1 in 4 chance each round, and only 1 game in 64 survives all three. A game costs 2
        pennies and pays back about 1.6 on average, so the booth always comes out ahead in the end.
    </p>

    <dl>
        <div><dt>Role</dt><dd>Designer, and co-developer with Sam Deitz</dd></div>
        <div><dt>Made in</dt><dd>November 2023</dd></div>
        <div><dt>Tools</dt><dd>Java</dd></div>
    </dl>
</GamePage>
