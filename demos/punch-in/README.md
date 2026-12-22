# Punch-In demo

`static/demos/punch-in` is a build of https://github.com/AryBaum/md-punch-in with `demo.patch` applied.
The patch adds a note with the demo password, made-up staff and today's date, points the app at this folder, and shows the clock as plain 24-hour time.

To rebuild: clone that repo, run `git apply` with the patch, `npm ci`, then
`npx vite build --outDir <this project>/static/demos/punch-in --emptyOutDir`.
