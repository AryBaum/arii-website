// Renders the About Mii channel clip to AboutMii.mp4 and its poster AboutMii.jpg.
//   node design/about-mii/render.mjs <path to ffmpeg> [path to Chrome]
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const [ffmpeg, chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'] = process.argv.slice(2);
if (!ffmpeg) throw new Error('Usage: node design/about-mii/render.mjs <path to ffmpeg> [path to Chrome]');

const FPS = 60;
const PAGES = 4; // how many browsers draw at the same time
const root = fileURLToPath(new URL('../../', import.meta.url));
const channels = path.join(root, 'src/lib/assets/channels');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'about-mii-'));
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

const server = await createServer({
    configFile: false,
    root,
    appType: 'spa',
    logLevel: 'error',
    cacheDir: path.join(work, 'vite'),
    server: { port: 5299, hmr: false, watch: null },
    optimizeDeps: { include: ['three', 'three/examples/jsm/loaders/GLTFLoader.js'] }
});
await server.listen();
const url = `http://localhost:${server.config.server.port}/design/about-mii/index.html`;

async function openPage(i) {
    const port = 9500 + i;
    const browser = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${path.join(work, `chrome${i}`)}`, '--force-color-profile=srgb', '--no-first-run', url], { stdio: 'ignore' });
    let page;
    while (!page) {
        await pause(200);
        page = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((p) => p.type === 'page')).catch(() => null);
    }
    const socket = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((done) => (socket.onopen = done));
    const waiting = new Map();
    socket.onmessage = (e) => {
        const m = JSON.parse(e.data);
        waiting.get(m.id)?.(m.result);
        waiting.delete(m.id);
    };
    let id = 0;
    const run = async (expression) => {
        const r = await new Promise((done) => {
            waiting.set(++id, done);
            socket.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
        });
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
        return r.result.value;
    };
    while (!(await run('!!window.clip'))) await pause(100);
    return { run, close: () => browser.kill() };
}

const pages = await Promise.all(Array.from({ length: PAGES }, (_, i) => openPage(i)));
const total = Math.round((await pages[0].run('clip.LENGTH')) * FPS);
let next = 0;
await Promise.all(
    pages.map(async (page) => {
        while (next < total) {
            const n = next++;
            const data = await page.run(`clip.draw(${n / FPS}).toDataURL('image/png')`);
            fs.writeFileSync(path.join(work, `${String(n).padStart(4, '0')}.png`), Buffer.from(data.split(',')[1], 'base64'));
        }
    })
);
pages.forEach((p) => p.close());
await server.close();

const frames = path.join(work, '%04d.png');
const scale = 'scale=960:530:flags=lanczos:out_color_matrix=bt709:out_range=tv';
execFileSync(ffmpeg, ['-v', 'error', '-y', '-framerate', String(FPS), '-i', frames, '-vf', `${scale},format=yuv420p`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', path.join(channels, 'AboutMii.mp4')]);
execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', path.join(work, '0000.png'), '-vf', 'scale=960:530:flags=lanczos', '-q:v', '3', path.join(channels, 'AboutMii.jpg')]);
await pause(500);
fs.rmSync(work, { recursive: true, force: true, maxRetries: 5 });
console.log(`${total} frames, ${(fs.statSync(path.join(channels, 'AboutMii.mp4')).size / 1024).toFixed(0)} KB`);
process.exit();
