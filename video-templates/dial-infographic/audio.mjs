// Tạo âm thanh khớp với timeline của template.html (không cần thư viện ngoài).
// Các mốc thời gian phải giống phần "Timeline" trong template.html.
import { writeFileSync } from 'node:fs';

export function makeAudio(path, { items = 10, dots = 15, duration = 12, outputs = 3 } = {}) {
  const SR = 44100, len = Math.round(duration * SR);
  const L = new Float32Array(len), R = new Float32Array(len);
  const START = 0.6, STEP = 7.2 / items, OUT0 = START + items * STEP + 0.2, CLICK = OUT0 + 1.5;
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const add = (t0, n, fn, pan = 0) => {
    const s0 = Math.round(t0 * SR);
    for (let i = 0; i < n; i++) {
      const k = s0 + i; if (k < 0 || k >= len) continue;
      const v = fn(i / SR); L[k] += v * (1 - pan) ; R[k] += v * (1 + pan);
    }
  };
  const sine = f => t => Math.sin(2 * Math.PI * f * t);

  // 1) Nhạc nền: hợp âm pad (Am9) nhẹ, có nhịp thở
  const pad = [110, 164.81, 196, 246.94, 329.63];
  add(0, len, t => {
    let v = 0; pad.forEach((f, i) => { v += Math.sin(2 * Math.PI * f * t + i) * (1 + 0.3 * Math.sin(t * 0.7 + i)); });
    const env = Math.min(1, t / 1.2);
    return v * 0.018 * env;
  });
  // nhịp kick nhẹ 120 BPM
  for (let b = 0; b < duration * 2; b++) {
    add(b * 0.5, SR * 0.25, t => Math.sin(2 * Math.PI * (55 + 90 * Math.exp(-t * 30)) * t) * Math.exp(-t * 14) * 0.16);
  }

  // 2) Mỗi thẻ bật: whoosh + nốt pluck đi lên (ngũ cung)
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1568, 1760];
  for (let i = 0; i < items; i++) {
    const t0 = START + i * STEP, pan = i < Math.ceil(items / 2) ? -0.35 : 0.35;
    add(t0 - 0.12, SR * 0.35, t => rnd() * Math.sin(Math.PI * t / 0.35) ** 2 * 0.05, pan);
    const f = scale[i % scale.length];
    add(t0, SR * 0.5, t => (sine(f)(t) + 0.4 * sine(f * 2)(t)) * Math.exp(-t * 9) * 0.12, pan);
    // 3) tick mỗi chấm sáng
    for (let j = 0; j < dots; j++) {
      const tj = t0 + (j + 0.5) / dots * STEP, ft = 1800 + 900 * ((i * dots + j) / (items * dots));
      add(tj, SR * 0.03, t => sine(ft)(t) * Math.exp(-t * 180) * 0.07, pan);
    }
  }
  // 4) Đủ số: chuông hợp âm
  const full = START + items * STEP;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, k) =>
    add(full + k * 0.04, SR * 2, t => (sine(f)(t) + 0.3 * sine(f * 2.76)(t)) * Math.exp(-t * 2.2) * 0.07));
  // 5) Thẻ đầu ra hiện lên: pop
  for (let i = 0; i < outputs; i++)
    add(OUT0 + i * 0.25, SR * 0.12, t => sine(300 + 500 * Math.exp(-t * 40))(t) * Math.exp(-t * 35) * 0.14);
  // 6) Click chuột + "ting" duyệt thành công
  add(CLICK - 0.02, SR * 0.02, t => rnd() * Math.exp(-t * 400) * 0.35);
  [1318.5, 1975.5].forEach((f, k) => add(CLICK + 0.06 + k * 0.09, SR * 1.2, t => sine(f)(t) * Math.exp(-t * 4) * 0.12));

  // fade in/out để lặp mượt, rồi chuẩn hóa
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
