# About Mii channel clip

The looping clip on the About Mii tile, rendered from the same 3D Mii as the About page (`src/lib/mii/`).

- `clip.js`: the whole story. The times at the top say when each moment happens, in seconds.
- `render.mjs`: draws every frame in headless Chrome and writes `AboutMii.mp4` and its poster `AboutMii.jpg` to `src/lib/assets/channels/`.

```
node design/about-mii/render.mjs <path to ffmpeg>
```

Her shape (`src/lib/mii/arii.glb`) is exported from the "Arielle's 3D character" 3D Build. Her expressions are drawn in `src/lib/mii/face.js`, and her movements are in `src/lib/mii/motions.js`.
