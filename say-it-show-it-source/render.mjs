// Rebuilt renderer: draws each frame in headless Chromium, reads the canvas, pipes JPEGs to ffmpeg.
import { spawn } from 'child_process'; import fs from 'fs'; import { once } from 'events';
import { openDemo, closeServer } from './core/render/page.mjs';
const FPS = 24; fs.mkdirSync('out', { recursive: true });
const { browser, page } = await openDemo('film', { w: 1920, h: 1080 });
const dur = await page.evaluate(() => window.DUR);
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '11', '-pix_fmt', 'yuv420p', 'out/silent.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
const done = once(ff, 'close');
for (let f = 0; f < Math.round(dur * FPS); f++) {
  const url = await page.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }, f / FPS);
  if (!ff.stdin.write(Buffer.from(url.split(',')[1], 'base64'))) await once(ff.stdin, 'drain');
}
ff.stdin.end(); const [code] = await done; await browser.close(); closeServer();
if (code) process.exit(code); console.log('out/silent.mp4 written');
