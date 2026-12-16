#!/usr/bin/env node
// Dựng video Reels/TikTok/Shorts dạng chữ chuyển động (kinetic typography) từ file JSON.
// Chạy hoàn toàn trên máy (Chromium + ffmpeg), không gọi dịch vụ ngoài.
// Cách dùng (tại gốc repo): node content-team/reels/render-reels.cjs <dac-ta.json>
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');

const loi = (m) => { console.error('LỖI: ' + m); process.exit(1); };
const specPath = process.argv[2];
if (!specPath) loi('Thiếu file đặc tả. Ví dụ: node content-team/reels/render-reels.cjs content-team/reels/vi-du/dac-ta.json');
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));

const BRAND_DIR = path.join(__dirname, '..', 'thiet-ke', 'thuong-hieu');
const bRef = spec.thuong_hieu || 'latio';
const bFile = bRef.endsWith('.json') ? bRef : path.join(BRAND_DIR, bRef + '.json');
if (!fs.existsSync(bFile)) loi('Không thấy hồ sơ thương hiệu: ' + bFile);
const b = JSON.parse(fs.readFileSync(bFile, 'utf8'));
let logo = '';
if (b.logo && fs.existsSync(b.logo)) {
  const ext = path.extname(b.logo).slice(1).replace('svg', 'svg+xml').replace('jpg', 'jpeg');
  logo = `data:image/${ext};base64,` + fs.readFileSync(b.logo).toString('base64');
}
const outDir = spec.thu_muc_ra || 'content-team/reels/xuat';
fs.mkdirSync(outDir, { recursive: true });

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Tách chữ thành từng từ để hiện lần lượt; **cụm** được tô màu nhấn.
function words(s) {
  const toks = []; let hl = false;
  String(s ?? '').split(/(\*\*)/).forEach((part) => {
    if (part === '**') { hl = !hl; return; }
    part.split(/(\n)/).forEach((seg) => {
      if (seg === '\n') { toks.push({ br: true }); return; }
      // dấu câu dính liền chữ trước (không có khoảng trắng phía trước)
      const lead = /^\S/.test(seg) && toks.length && !toks[toks.length - 1].br;
      seg.split(/\s+/).filter(Boolean).forEach((w, k) => toks.push({ w, hl, glue: k === 0 && lead && /^[?!.,:;…)%]/.test(w) }));
    });
  });
  return toks.map((t, i) => t.br ? '<br>' : `${i && !t.glue && !toks[i - 1].br ? ' ' : ''}<span class="w${t.hl ? ' hl' : ''}">${esc(t.w)}</span>`).join('');
}
const plain = (s) => String(s ?? '').replace(/\*\*/g, '').replace(/\n/g, ' ');
const srtTime = (t) => { const ms = Math.round(t * 1000); const p = (n, l = 2) => String(n).padStart(l, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };

function sceneHtml(c, i, n) {
  const top = c.so != null && c.loai === 'y' ? `<div class="num pop">${esc(c.so)}</div>` : '';
  const big = c.loai === 'so' ? `<div class="big pop">${esc(c.so)}</div>` : '';
  const nut = c.loai === 'cta' && c.nut ? `<div class="btn pop pulse">${esc(c.nut)}</div>` : '';
  const phu = c.phu ? `<p class="sub up">${esc(c.phu)}</p>` : '';
  return `<section class="sc ${esc(c.loai || 'y')}" data-i="${i}">${top}${big}<h1 class="${c.loai === 'hook' ? 'hook' : ''}">${words(c.chu)}</h1>${phu}${nut}</section>`;
}

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:"${b.font || 'Inter'}","Inter","DejaVu Sans",sans-serif;color:${b.mau_chu};background:linear-gradient(165deg,${b.mau_nen} 0%,${b.mau_nen_2 || b.mau_nen} 100%);position:relative}
#glow{position:absolute;inset:-20%;pointer-events:none}
#bars{position:absolute;top:70px;left:60px;right:60px;display:flex;gap:10px}
#bars i{flex:1;height:7px;border-radius:7px;background:rgba(255,255,255,.18);overflow:hidden}#bars i b{display:block;height:100%;width:0;background:${b.mau_chu}}
#logo{position:absolute;top:110px;left:60px;height:84px}#brand{position:absolute;top:120px;left:60px;font-weight:800;font-size:40px}
#sign{position:absolute;bottom:300px;left:0;right:0;text-align:center;color:${b.mau_chu_phu || b.mau_chu};font-size:34px;font-weight:600}
.sc{position:absolute;left:80px;right:80px;top:330px;bottom:420px;display:flex;flex-direction:column;justify-content:center;gap:40px;opacity:0}
h1{font-size:96px;font-weight:800;line-height:1.1;letter-spacing:-.02em}h1.hook{font-size:118px}
.w{display:inline-block;opacity:0}.hl{color:${b.mau_nhan}}
.sub{font-size:50px;line-height:1.4;color:${b.mau_chu_phu || b.mau_chu};opacity:0}
.num{width:150px;height:150px;border-radius:40px;display:grid;place-items:center;font-size:84px;font-weight:800;background:${b.mau_nhan};color:${b.mau_nen};opacity:0}
.big{font-size:240px;font-weight:800;letter-spacing:-.04em;line-height:1;color:${b.mau_nhan};opacity:0}
.cta{align-items:center;text-align:center}
.btn{align-self:center;background:${b.mau_nhan};color:${b.mau_nen};font-weight:800;font-size:56px;border-radius:999px;padding:30px 64px;opacity:0}`;

// Hàm vẽ theo thời gian t (giây) – chạy trong trang, xác định từng khung hình.
const DRAW = `(()=>{const S=[...document.querySelectorAll('.sc')],D=window.__D,E=x=>1-Math.pow(1-Math.min(Math.max(x,0),1),3);
const st=[];let a=0;D.forEach(d=>{st.push(a);a+=d});const T=a,bars=[...document.querySelectorAll('#bars b')],g=document.getElementById('glow');
window.draw=t=>{g.style.background='radial-gradient(circle at '+(70+12*Math.sin(t*.6))+'% '+(18+8*Math.cos(t*.5))+'%,${b.mau_nhan}38 0,transparent 42%),radial-gradient(circle at '+(15+10*Math.cos(t*.4))+'% '+(85+6*Math.sin(t*.7))+'%,${b.mau_nhan_2 || b.mau_nhan}22 0,transparent 40%)';
S.forEach((s,i)=>{const lt=t-st[i],d=D[i],last=i===S.length-1;bars[i].style.width=(Math.min(Math.max(lt/d,0),1)*100)+'%';
 if(lt<0||lt>=d&&!last){s.style.opacity=0;return}
 const fin=last?1:E((d-lt)/.2);s.style.opacity=Math.min(E(lt/.2),fin);s.style.transform='translateY('+(-30*(1-fin))+'px)';
 let k=0;s.querySelectorAll('.pop').forEach(e=>{const p=E((lt-.05)/.35);e.style.opacity=p;e.style.transform='scale('+(.6+.4*p+(e.classList.contains('pulse')&&p>=1?.035*Math.sin((lt-.4)*6):0))+')'});
 const ws=s.querySelectorAll('.w'),w0=s.querySelector('.pop')?.25:.1;ws.forEach((w,j)=>{const p=E((lt-w0-j*.07)/.28);w.style.opacity=p;w.style.transform='translateY('+(36*(1-p))+'px)'});
 const wEnd=w0+ws.length*.07+.15;s.querySelectorAll('.up').forEach(e=>{const p=E((lt-wEnd)/.35);e.style.opacity=p;e.style.transform='translateY('+(28*(1-p))+'px)'});});};
window.__T=T;window.__st=st;
window.overflow=i=>{const s=S[i];return s.scrollHeight>s.clientHeight+2||[...s.querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth-40||r.left<40)})};})()`;

function ffmpegRun(args, input) {
  return new Promise((res, rej) => {
    const p = spawn('ffmpeg', args, { stdio: [input ? 'pipe' : 'ignore', 'ignore', 'pipe'] });
    let err = ''; p.stderr.on('data', (d) => { err += d; if (err.length > 4000) err = err.slice(-4000); });
    p.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg lỗi:\n' + err))));
    if (input) input(p.stdin);
  });
}

(async () => {
  const browser = await chromium.launch();
  let ok = 0, warn = 0;
  for (const r of spec.reels || []) {
    const canh = r.canh || [];
    if (!canh.length || !canh.every((c) => c.chu)) { console.error(`✗ ${r.ten}: mỗi cảnh cần trường "chu"`); warn++; continue; }
    const [w, h] = (r.kich_thuoc || '1080x1920').split('x').map(Number);
    const fps = r.fps || 30;
    const D = canh.map((c) => Number(c.giay) || 3);
    const T = D.reduce((x, y) => x + y, 0);
    if (T > 90) { console.error(`✗ ${r.ten}: dài ${T}s, tối đa 90s`); warn++; continue; }
    const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>:root{--w:${w}px;--h:${h}px}${CSS}</style></head><body>
<div id="glow"></div><div id="bars">${canh.map(() => '<i><b></b></i>').join('')}</div>
${logo ? `<img id="logo" src="${logo}">` : `<div id="brand">${esc(b.ten || '')}</div>`}
${canh.map((c, i) => sceneHtml(c, i, canh.length)).join('')}<div id="sign">${esc(r.chu_ky ?? b.chu_ky ?? '')}</div>
<script>window.__D=${JSON.stringify(D)};${DRAW}</script></body></html>`;
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'load' });

    // Kiểm tra tràn chữ ở thời điểm mỗi cảnh hiện đủ.
    const tran = [];
    let acc = 0;
    for (let i = 0; i < canh.length; i++) {
      await page.evaluate((t) => draw(t), acc + D[i] - 0.25);
      if (await page.evaluate((i) => overflow(i), i)) tran.push(i + 1);
      acc += D[i];
    }
    if (tran.length) { console.log(`⚠ ${r.ten}: TRÀN CHỮ ở cảnh ${tran.join(', ')} – cần rút gọn`); warn++; await page.close(); continue; }

    // Ảnh bìa: cảnh 1 khi chữ đã hiện đủ.
    await page.evaluate((t) => draw(t), D[0] - 0.25);
    await page.screenshot({ path: path.join(outDir, `${r.ten}-bia.jpg`), type: 'jpeg', quality: 90 });

    // Dựng từng khung hình → ffmpeg → MP4 H.264 + kênh âm thanh câm (để thêm nhạc xu hướng khi đăng).
    const mp4 = path.join(outDir, `${r.ten}.mp4`);
    const frames = Math.round(T * fps);
    await ffmpegRun(['-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-r', String(fps),
      '-c:a', 'aac', '-shortest', '-movflags', '+faststart', mp4], async (stdin) => {
      for (let f = 0; f < frames; f++) {
        await page.evaluate((t) => draw(t), f / fps);
        const buf = await page.screenshot({ type: 'jpeg', quality: 88 });
        if (!stdin.write(buf)) await new Promise((r) => stdin.once('drain', r));
      }
      stdin.end();
    });
    await page.close();

    // Phụ đề .srt theo từng cảnh (dùng cho bản quay thật hoặc tải kèm).
    let t0 = 0;
    const srt = canh.map((c, i) => { const s = `${i + 1}\n${srtTime(t0)} --> ${srtTime(t0 + D[i])}\n${plain(c.chu)}${c.phu ? '\n' + plain(c.phu) : ''}\n`; t0 += D[i]; return s; }).join('\n');
    fs.writeFileSync(path.join(outDir, `${r.ten}.srt`), srt);
    const kb = Math.round(fs.statSync(mp4).size / 1024);
    console.log(`✓ ${mp4} (${T}s, ${w}x${h}, ${kb} KB) + bìa + phụ đề .srt`);
    ok++;
  }
  await browser.close();
  console.log(`Xong: ${ok} video đạt, ${warn} cảnh báo/lỗi.`);
  process.exit(warn ? 2 : 0);
})().catch((e) => loi(e.message));
