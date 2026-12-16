'use strict';
// Bộ tổng hợp âm thanh chạy trên máy: nhạc nền theo tâm trạng + hiệu ứng khớp chữ.
// Toàn bộ âm thanh được tạo bằng toán học (không dùng mẫu âm thanh, không bản quyền).
const fs = require('fs');

const SR = 44100;
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Tâm trạng → nhịp độ và nhạc cụ
const PRESETS = {
  'soi-dong':   { bpm: 120, kick: 'moi-phach', hat: 'nghich-phach', clap: true, bass: 'moc-den', pad: 0.10, arp: 0 },
  'cong-nghe':  { bpm: 110, kick: 'phach-1-3', hat: 'mot-phan-tu', clap: false, bass: 'phach', pad: 0.08, arp: 0.16 },
  'nhe-nhang':  { bpm: 88,  kick: null, hat: null, clap: false, bass: null, pad: 0.16, arp: 0.10 },
  'le-hoi':     { bpm: 100, kick: 'phach-1', hat: 'lac', clap: false, bass: 'phach', pad: 0.10, arp: 0, bell: 0.22 },
  'khong':      { bpm: 110, kick: null, hat: null, clap: false, bass: null, pad: 0, arp: 0 },
};
// Vòng hợp âm I–V–vi–IV (Đô trưởng), mỗi hợp âm 1 ô nhịp (4 phách)
const CHORDS = [[60, 64, 67], [59, 62, 67], [57, 60, 64], [57, 60, 65]];
const ROOTS = [36, 43, 45, 41];
const PENTA = [72, 74, 76, 79, 81, 84, 86, 88];

function makeTrack(T) {
  const n = Math.ceil(T * SR) + SR;
  return { L: new Float32Array(n), R: new Float32Array(n), n };
}
function add(tr, t0, dur, fn, gain = 1, pan = 0) {
  const s0 = Math.max(0, Math.floor(t0 * SR)), len = Math.floor(dur * SR);
  const gl = gain * Math.min(1, 1 - pan), gr = gain * Math.min(1, 1 + pan);
  for (let i = 0; i < len && s0 + i < tr.n; i++) {
    const v = fn(i / SR, i);
    tr.L[s0 + i] += v * gl; tr.R[s0 + i] += v * gr;
  }
}
let seed = 12345;
const noise = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x3fffffff - 1; };

// —— Nhạc cụ ——
const kick = (tr, t, g = 0.9) => add(tr, t, 0.4, (x) => Math.sin(2 * Math.PI * (45 * x + 75 * (1 - Math.exp(-x * 30)) / 30)) * Math.exp(-x * 9), g);
const hat = (tr, t, g = 0.12, d = 35) => { let p = 0; add(tr, t, 0.08, (x) => { const w = noise(); const h = w - p; p = w; return h * Math.exp(-x * d); }, g, 0.3); };
const clap = (tr, t, g = 0.25) => add(tr, t, 0.2, (x) => noise() * Math.exp(-x * 22) * (x < 0.01 ? 0.6 : 1), g, -0.1);
const bass = (tr, t, m, d, g = 0.22) => add(tr, t, d, (x) => { const ph = (x * mtof(m)) % 1; return (Math.abs(ph * 4 - 2) - 1) * Math.min(1, x * 200) * Math.exp(-x * 3); }, g);
function pad(tr, t, notes, d, g) {
  notes.forEach((m, k) => {
    let y = 0;
    add(tr, t, d, (x) => {
      const f = mtof(m);
      const s = ((x * f) % 1) * 2 - 1 + ((x * f * 1.006) % 1) * 2 - 1;
      y += 0.06 * (s - y); // lọc thấp cho ấm
      const env = Math.min(1, x / 0.35) * Math.min(1, (d - x) / 0.3);
      return y * env;
    }, g / notes.length, (k - 1) * 0.4);
  });
}
const pluck = (tr, t, m, g = 0.15, pan = 0) => add(tr, t, 0.45, (x) => { const f = mtof(m); return (Math.sin(2 * Math.PI * f * x) + 0.35 * Math.sin(4 * Math.PI * f * x)) * Math.exp(-x * 9); }, g, pan);
const bell = (tr, t, m, g = 0.2) => add(tr, t, 1.4, (x) => { const f = mtof(m); return Math.sin(2 * Math.PI * f * x + 1.8 * Math.sin(2 * Math.PI * f * 3.5 * x) * Math.exp(-x * 4)) * Math.exp(-x * 3.2); }, g);

// —— Hiệu ứng ——
const pop = (tr, t, m, g = 0.13) => add(tr, t, 0.12, (x) => Math.sin(2 * Math.PI * mtof(m) * x * (1 + 0.5 * Math.exp(-x * 60))) * Math.exp(-x * 38), g, (Math.random() - 0.5) * 0.4);
function whoosh(tr, tEnd, g = 0.28) {
  const d = 0.45; let y = 0;
  add(tr, tEnd - d, d + 0.1, (x) => { const a = 0.01 + 0.25 * Math.min(1, x / d); y += a * (noise() - y); const env = Math.sin(Math.PI * Math.min(1, x / (d + 0.1))); return y * env * 2.2; }, g);
}
const ding = (tr, t, g = 0.22) => { bell(tr, t, 88, g); bell(tr, t + 0.004, 95, g * 0.5); };
const impact = (tr, t, g = 0.5) => { kick(tr, t, g); add(tr, t, 0.6, (x) => noise() * Math.exp(-x * 9), g * 0.18); };

/**
 * Tạo file WAV.
 * @param {object} o { T, bpm, preset, sceneStarts[], words:[{t,hl}], pops:[t], ctaT, file, fx:true }
 */
function render(o) {
  const P = PRESETS[o.preset] || PRESETS['cong-nghe'];
  const beat = 60 / o.bpm, bar = beat * 4, T = o.T;
  const tr = makeTrack(T + 1.5);
  const music = o.preset !== 'khong';
  const mg = o.musicGain ?? 1;
  if (music) {
    for (let b = 0; b * bar < T; b++) {
      const t0 = b * bar, ch = CHORDS[b % 4], rt = ROOTS[b % 4];
      if (P.pad) pad(tr, t0, ch, Math.min(bar + 0.2, T - t0 + 0.2), P.pad * mg);
      for (let q = 0; q < 16; q++) {
        const t = t0 + q * beat / 4; if (t >= T) break;
        const onBeat = q % 4 === 0, beatIdx = q / 4;
        if (P.kick && onBeat && (P.kick === 'moi-phach' || (P.kick === 'phach-1-3' && beatIdx % 2 === 0) || (P.kick === 'phach-1' && beatIdx === 0))) kick(tr, t, 0.85 * mg);
        if (P.clap && onBeat && (beatIdx === 1 || beatIdx === 3)) clap(tr, t, 0.22 * mg);
        if (P.hat === 'nghich-phach' && q % 4 === 2) hat(tr, t, 0.14 * mg);
        if (P.hat === 'mot-phan-tu' && q % 2 === 1) hat(tr, t, 0.07 * mg, 50);
        if (P.hat === 'lac') hat(tr, t, (onBeat ? 0.09 : 0.05) * mg, 28);
        if (P.bass === 'moc-den' && q % 2 === 0) bass(tr, t, rt + (q % 8 === 6 ? 12 : 0), beat / 2, 0.2 * mg);
        if (P.bass === 'phach' && onBeat) bass(tr, t, rt, beat * 0.9, 0.2 * mg);
        if (P.arp && q % (o.bpm < 100 ? 4 : 2) === 0) pluck(tr, t, ch[(q / 2) % 3 | 0] + 12, P.arp * mg, ((q % 4) - 1.5) * 0.3);
        if (P.bell && onBeat) bell(tr, t, ch[beatIdx % 3] + 12, P.bell * mg * (beatIdx === 0 ? 1 : 0.6));
      }
    }
  }
  if (o.fx !== false) {
    o.sceneStarts.slice(1).forEach((t) => whoosh(tr, t));
    let k = 0;
    o.words.forEach((w) => { pop(tr, w.t, PENTA[k++ % PENTA.length] - (w.hl ? 0 : 12), w.hl ? 0.17 : 0.1); });
    o.pops.forEach((t) => ding(tr, t));
    if (o.ctaT != null) impact(tr, o.ctaT, 0.45);
  }
  // Hoàn thiện: mờ dần cuối, giới hạn mềm, xuất WAV 16-bit
  const N = Math.ceil(T * SR), fadeOut = Math.floor(0.8 * SR);
  const buf = Buffer.alloc(44 + N * 4);
  let peak = 0;
  for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(tr.L[i]), Math.abs(tr.R[i]));
  const norm = peak > 0 ? 0.9 / Math.max(0.9, Math.tanh(peak)) : 1;
  for (let i = 0; i < N; i++) {
    const f = Math.min(1, i / 400) * Math.min(1, (N - i) / fadeOut);
    buf.writeInt16LE(Math.round(Math.tanh(tr.L[i]) * norm * f * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(Math.tanh(tr.R[i]) * norm * f * 32767), 46 + i * 4);
  }
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  fs.writeFileSync(o.file, buf);
}

module.exports = { render, PRESETS };
