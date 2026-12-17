// Ghép âm thanh vào một MP4 đã xuất: node add-audio.mjs out/ten.mp4 [config.json]
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, renameSync, rmSync } from 'node:fs';
import { makeAudio } from './audio.mjs';

export function muxAudio(mp4, config = {}) {
  const wav = mp4.replace(/\.mp4$/, '.wav'), tmp = mp4.replace(/\.mp4$/, '.tmp.mp4');
  makeAudio(wav, {
    items: (config.items || []).length || 10,
    dots: config.dotsPerItem || 15,
    duration: config.duration || 12,
    outputs: (config.outputs || []).length || 3,
  });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-i', wav, '-map', '0:v', '-map', '1:a',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', tmp]);
  renameSync(tmp, mp4); rmSync(wav);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [mp4, cfg] = process.argv.slice(2);
  muxAudio(mp4, cfg && existsSync(cfg) ? JSON.parse(readFileSync(cfg, 'utf8')) : {});
  console.log('Đã thêm âm thanh:', mp4);
}
