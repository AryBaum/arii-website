# Don't Die, web version

The 2023 Java game by Arielle Tetelbaum and Sam Deitz, packaged to run in the browser with [CheerpJ](https://cheerpj.com).
The original lives at https://github.com/tetearie054/DontDie.

- `src/` and `assets/`: the game. Run `sh games/dontdie/build.sh` to rebuild `static/games/dontdie/dontdie.jar`.
- `static/games/dontdie/index.html`: starts the game.
- `src/routes/dontdie/+page.svelte`: the page around it, built on `GamePage.svelte`.

## What differs from the original

- Tapping a lane picks it and starts the cars. The arrow keys work too, next to W, S and Space.
- No name pop-up, since phones can't type into it. The leaderboard lists your best games from this visit instead.
- The third round shows its result before Game Over, and "Next: Trial" shows the right number.
- Cars drive at a steady speed and leave the screen completely. Nothing redraws while the game waits.
