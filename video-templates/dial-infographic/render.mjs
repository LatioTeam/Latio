// Xuất template.html thành MP4 + GIF.
// Dùng: node render.mjs [config.json] [tên-file-ra]
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { muxAudio } from './add-audio.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(import.meta.url)('playwright');
const cfgPath = process.argv[2] ? resolve(process.argv[2]) : null;
const name = process.argv[3] || 'latio-dial';
const FPS = Number(process.env.FPS || 30);
const config = cfgPath && existsSync(cfgPath) ? JSON.parse(readFileSync(cfgPath, 'utf8')) : {};

const outDir = join(here, 'out');
const frames = join(outDir, `${name}-frames`);
rmSync(frames, { recursive: true, force: true });
mkdirSync(frames, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
await page.addInitScript(c => { window.CONFIG = c; }, config);
await page.goto(pathToFileURL(join(here, 'template.html')).href);
await page.evaluate(() => document.fonts.ready);
const dur = await page.evaluate(() => window.TEMPLATE_DURATION);
const total = Math.round(dur * FPS);
for (let i = 0; i < total; i++) {
  await page.evaluate(t => window.renderAt(t), i / FPS);
  await page.screenshot({ path: join(frames, `f${String(i).padStart(4, '0')}.png`) });
  if (i % 60 === 0) process.stdout.write(`frame ${i}/${total}\n`);
}
await browser.close();

const mp4 = join(outDir, `${name}.mp4`);
const gif = join(outDir, `${name}.gif`);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(frames, 'f%04d.png'),
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', mp4]);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-vf',
  'fps=20,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4', gif]);
if (process.env.NO_AUDIO !== '1') muxAudio(mp4, config);
rmSync(frames, { recursive: true, force: true });
console.log('Xong:', mp4, gif);
