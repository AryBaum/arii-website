<script>
    import GamePage from '$lib/Components/GamePage.svelte';
</script>

<GamePage
    game="rushhour"
    title="Rush Hour"
    description="Play Rush Hour in your browser: a sliding-car puzzle game with six levels, designed and built in Java in 2023 by Arielle Tetelbaum and Sam Deitz."
    width={500}
    height={800}
    logo="/games/rushhour/logo.webp"
>
    <p>
        One of the first games I ever made. Sam Deitz and I designed and built it in 2023, back in
        high school, as a mobile-style take on the classic sliding-car board game. I designed the
        logo in Canva, the pastel colour scheme, and the board and menus.
    </p>
    <p>What you're playing is our original Java game, running right in your browser.</p>

    <h2>How to Play</h2>
    <ul>
        <li>Get the <strong>red car</strong> to the exit on the right side of the board.</li>
        <li>Drag a car along its lane, then <strong>let go</strong> to move it. Cars can't turn or jump.</li>
        <li>There are six levels, from easy to hard. Finish within two moves of the best possible score for three stars.</li>
    </ul>

    <dl>
        <div><dt>Role</dt><dd>Co-designer and co-developer, with Sam Deitz</dd></div>
        <div><dt>Made in</dt><dd>June 2023</dd></div>
        <div><dt>Tools</dt><dd>Java (Swing and AWT), Canva</dd></div>
    </dl>
</GamePage>
