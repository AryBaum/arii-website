# Slider, web version

The Java game by Arielle Tetelbaum (January 2023), packaged to run in the browser with [CheerpJ](https://cheerpj.com).
The original lives at https://github.com/AryBaum/Slider.

- `src/` and `assets/`: the game. Run `sh games/slider/build.sh` to rebuild `static/games/slider/slider.jar`.
- `static/games/slider/index.html`: starts the game and turns swipes into mouse input.
- `src/routes/slider/+page.svelte`: the page around it, built on `GamePage.svelte` like Rush Hour.

## Same as the original

The three maps, start and end squares, colours, sliding rules and messages.

## Added

- Logo, level list, move counter, restart and a win screen, with the fewest possible moves for each level.
- Swipe and drag controls, next to the arrow keys and WASD.
- Level 7 now has an ending. It was in the original, but reaching the end did nothing.
- Sliding off the edge restarts the level with a short message instead of a pop-up.
- A plain Java window replaces the `hsa2` library, so it starts faster and only redraws when something moves.
