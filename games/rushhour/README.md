# Rush Hour, web version

The 2023 Java game by Arielle Tetelbaum and Sam Deitz, packaged to run in the browser with [CheerpJ](https://cheerpj.com).
The original lives at https://github.com/samdeitz/rushhour.

- `src/` and `assets/`: the game. Run `sh games/rushhour/build.sh` to rebuild `static/games/rushhour/rushhour.jar`.
- `static/games/rushhour/index.html`: starts the game.
- `src/routes/rushhour/+page.svelte`: the page around it.

## What differs from the original

- Images and levels load from inside the jar, and the window has no title bar.
- There is no Quit button, since there is no program to close: the pause and win pop-ups offer Levels instead.
- The How To Play pop-up is on the web page instead.
- The screen redraws 60 times a second instead of as fast as possible, and star images load once.
- Stars from the last level no longer carry over when you pick a level from the list.
- Skipping the credits stops their timer, which used to make the clock run about 20 times too fast afterwards.
