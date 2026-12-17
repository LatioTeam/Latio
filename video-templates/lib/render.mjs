// Xuất một template HTML thành MP4 (có âm thanh) + GIF.
// Dùng: node lib/render.mjs <thư-mục-template> [config.json] [tên-file-ra]
// Template phải có: window.renderAt(t), window.TEMPLATE_DURATION, window.getCues().
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, readFileSync, existsSync, renameSync } from 'node:fs';
import { resolve, join, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { makeAudio } from './audio.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const [dirArg, cfgArg, nameArg] = process.argv.slice(2);
if (!dirArg) { console.error('Dùng: node lib/render.mjs <thư-mục-template> [config.json] [tên]'); process.exit(1); }
const dir = resolve(dirArg);
const config = cfgArg && existsSync(cfgArg) ? JSON.parse(readFileSync(cfgArg, 'utf8')) : {};
const name = nameArg || basename(dir);
const FPS = Number(process.env.FPS || 30);
const outDir = join(dir, 'out'), frames = join(outDir, `${name}-frames`);
rmSync(frames, { recursive: true, force: true }); mkdirSync(frames, { recursive: true });

const browser = await chromium.launch();
const html = readFileSync(join(dir, 'template.html'), 'utf8');
const sz = (html.match(/data-size="(\d+)x(\d+)"/) || [0, 1080, 1350]).slice(1).map(Number);
const page = await browser.newPage({ viewport: { width: sz[0], height: sz[1] }, deviceScaleFactor: 1 });
await page.addInitScript(c => { window.CONFIG = c; }, config);
await page.goto(pathToFileURL(join(dir, 'template.html')).href);
await page.evaluate(() => document.fonts.ready);
const dur = await page.evaluate(() => window.TEMPLATE_DURATION);
const cues = await page.evaluate(() => (window.getCues ? window.getCues() : []));
const total = Math.round(dur * FPS);
for (let i = 0; i < total; i++) {
  await page.evaluate(t => window.renderAt(t), i / FPS);
  await page.screenshot({ path: join(frames, `f${String(i).padStart(4, '0')}.png`) });
  if (i % 90 === 0) process.stdout.write(`frame ${i}/${total}\n`);
}
await browser.close();

const mp4 = join(outDir, `${name}.mp4`), gif = join(outDir, `${name}.gif`);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(frames, 'f%04d.png'),
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', mp4]);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-vf',
  `fps=20,scale=${sz[0] > sz[1] ? 960 : 720}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4`, gif]);
if (process.env.NO_AUDIO !== '1') {
  const wav = join(outDir, `${name}.wav`), tmp = join(outDir, `${name}.tmp.mp4`);
  makeAudio(wav, cues, dur);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-i', wav, '-map', '0:v', '-map', '1:a',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', tmp]);
  renameSync(tmp, mp4); rmSync(wav);
}
rmSync(frames, { recursive: true, force: true });
console.log('Xong:', mp4, gif);
