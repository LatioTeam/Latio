// Tổng hợp âm thanh từ danh sách "cue" mà template xuất ra (window.getCues()).
// Cue: { t: giây, type: 'whoosh'|'pluck'|'tick'|'chime'|'pop'|'click'|'ding', pan: -1..1, pitch: 0..1 }
import { writeFileSync } from 'node:fs';

export function makeAudio(path, cues, duration, { bpm = 120 } = {}) {
  const SR = 44100, len = Math.round(duration * SR);
  const L = new Float32Array(len), R = new Float32Array(len);
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const add = (t0, dur, fn, pan = 0) => {
    const s0 = Math.round(t0 * SR), n = Math.round(dur * SR);
    for (let i = 0; i < n; i++) {
      const k = s0 + i; if (k < 0 || k >= len) continue;
      const v = fn(i / SR); L[k] += v * (1 - pan * 0.6); R[k] += v * (1 + pan * 0.6);
    }
  };
  const S = (f, t) => Math.sin(2 * Math.PI * f * t);
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1568, 1760];

  // nền: pad hợp âm + kick nhẹ
  const pad = [110, 164.81, 196, 246.94, 329.63];
  add(0, duration, t => pad.reduce((v, f, i) => v + Math.sin(2 * Math.PI * f * t + i) * (1 + 0.3 * Math.sin(t * 0.7 + i)), 0) * 0.018 * Math.min(1, t / 1.2));
  const beat = 60 / bpm;
  for (let b = 0; b * beat < duration; b++)
    add(b * beat, 0.25, t => Math.sin(2 * Math.PI * (55 + 90 * Math.exp(-t * 30)) * t) * Math.exp(-t * 14) * 0.16);

  for (const c of cues) {
    const p = c.pan || 0, pitch = c.pitch ?? 0.5;
    switch (c.type) {
      case 'whoosh': add(c.t - 0.12, 0.35, t => rnd() * Math.sin(Math.PI * t / 0.35) ** 2 * 0.05, p); break;
      case 'pluck': { const f = scale[Math.min(scale.length - 1, Math.floor(pitch * scale.length))];
        add(c.t, 0.5, t => (S(f, t) + 0.4 * S(f * 2, t)) * Math.exp(-t * 9) * 0.12, p); break; }
      case 'tick': { const f = 1800 + 900 * pitch; add(c.t, 0.03, t => S(f, t) * Math.exp(-t * 180) * 0.07, p); break; }
      case 'pop': add(c.t, 0.12, t => S(300 + 500 * Math.exp(-t * 40), t) * Math.exp(-t * 35) * 0.14, p); break;
      case 'chime': [523.25, 659.25, 783.99, 1046.5].forEach((f, k) =>
        add(c.t + k * 0.04, 2, t => (S(f, t) + 0.3 * S(f * 2.76, t)) * Math.exp(-t * 2.2) * 0.07, p)); break;
      case 'click': add(c.t - 0.02, 0.02, t => rnd() * Math.exp(-t * 400) * 0.35, p); break;
      case 'ding': [1318.5, 1975.5].forEach((f, k) => add(c.t + k * 0.09, 1.2, t => S(f, t) * Math.exp(-t * 4) * 0.12, p)); break;
    }
  }
  let peak = 0;
  for (let k = 0; k < len; k++) {
    const t = k / SR, g = Math.min(1, t / 0.15, (duration - t) / 0.6);
    L[k] *= g; R[k] *= g; peak = Math.max(peak, Math.abs(L[k]), Math.abs(R[k]));
  }
  const norm = peak > 0 ? 0.89 / peak : 1;
  const buf = Buffer.alloc(44 + len * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + len * 4, 4); buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(len * 4, 40);
  for (let k = 0; k < len; k++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[k] * norm)) * 32767), 44 + k * 4);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[k] * norm)) * 32767), 46 + k * 4);
  }
  writeFileSync(path, buf);
}
