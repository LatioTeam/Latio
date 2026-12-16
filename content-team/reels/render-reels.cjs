#!/usr/bin/env node
// Dựng video Reels/TikTok/Shorts: chữ chuyển động + ảnh/icon minh họa + nhạc nền tự tổng hợp
// và hiệu ứng âm thanh khớp từng chữ. Chạy hoàn toàn trên máy (Chromium + ffmpeg), không gọi dịch vụ ngoài.
// Cách dùng (tại gốc repo): node content-team/reels/render-reels.cjs <dac-ta.json>
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { chromium } = require('playwright');
const amThanh = require('./am-thanh.cjs');

const loi = (m) => { console.error('LỖI: ' + m); process.exit(1); };
const specPath = process.argv[2];
if (!specPath) loi('Thiếu file đặc tả. Ví dụ: node content-team/reels/render-reels.cjs content-team/reels/vi-du/dac-ta.json');
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));

const BRAND_DIR = path.join(__dirname, '..', 'thiet-ke', 'thuong-hieu');
const bRef = spec.thuong_hieu || 'latio';
const bFile = bRef.endsWith('.json') ? bRef : path.join(BRAND_DIR, bRef + '.json');
if (!fs.existsSync(bFile)) loi('Không thấy hồ sơ thương hiệu: ' + bFile);
const b = JSON.parse(fs.readFileSync(bFile, 'utf8'));
const ICONS = JSON.parse(fs.readFileSync(path.join(__dirname, 'icons.json'), 'utf8'));
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'reels-'));

const dataUri = (file, mime) => `data:${mime};base64,` + fs.readFileSync(file).toString('base64');
let logo = '';
if (b.logo && fs.existsSync(b.logo)) logo = dataUri(b.logo, 'image/' + path.extname(b.logo).slice(1).replace('jpg', 'jpeg').replace('svg', 'svg+xml'));
// Ảnh minh họa: thu nhỏ về ≤ 1080px bằng ffmpeg cho nhẹ rồi nhúng vào trang.
const imgCache = {};
function imgUri(p) {
  if (imgCache[p]) return imgCache[p];
  if (!fs.existsSync(p)) return null;
  const out = path.join(TMP, Object.keys(imgCache).length + '.jpg');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', p, '-vf', "scale='min(1080,iw)':-2", '-q:v', '3', out]);
  return (imgCache[p] = dataUri(out, 'image/jpeg'));
}
const outDir = spec.thu_muc_ra || 'content-team/reels/xuat';
fs.mkdirSync(outDir, { recursive: true });

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Tách chữ thành từng từ; **cụm** tô màu nhấn; dấu câu dính chữ trước.
function tokens(s) {
  const toks = []; let hl = false;
  String(s ?? '').split(/(\*\*)/).forEach((part) => {
    if (part === '**') { hl = !hl; return; }
    part.split(/(\n)/).forEach((seg) => {
      if (seg === '\n') { toks.push({ br: true }); return; }
      const lead = /^\S/.test(seg) && toks.length && !toks[toks.length - 1].br;
      seg.split(/\s+/).filter(Boolean).forEach((w, k) => toks.push({ w, hl, glue: k === 0 && lead && /^[?!.,:;…)%]/.test(w) }));
    });
  });
  return toks;
}
const wordsHtml = (toks) => toks.map((t, i) => t.br ? '<br>' : `${i && !t.glue && !toks[i - 1].br ? ' ' : ''}<span class="w${t.hl ? ' hl' : ''}">${esc(t.w)}</span>`).join('');
const plain = (s) => String(s ?? '').replace(/\*\*/g, '').replace(/\n/g, ' ');
const srtTime = (t) => { const ms = Math.round(t * 1000); const p = (n, l = 2) => String(n).padStart(l, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };

function sceneHtml(c, i, warnings) {
  let media = '';
  if (c.icon) {
    if (ICONS[c.icon]) media = `<div class="ico pop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[c.icon]}</svg></div>`;
    else warnings.push(`cảnh ${i + 1}: không có icon "${c.icon}"`);
  }
  const kieu = c.anh_kieu === 'nen' ? 'nen' : 'khung';
  if (c.anh && kieu === 'khung') {
    const u = imgUri(c.anh);
    if (u) media = `<div class="media"><img src="${u}"></div>`; else warnings.push(`cảnh ${i + 1}: không thấy ảnh ${c.anh}`);
  }
  const top = c.so != null && c.loai === 'y' ? `<div class="num pop">${esc(c.so)}</div>` : '';
  const big = c.loai === 'so' ? `<div class="big pop">${esc(c.so)}</div>` : '';
  const nut = c.loai === 'cta' && c.nut ? `<div class="btn pop pulse">${esc(c.nut)}</div>` : '';
  const phu = c.phu ? `<p class="sub up">${esc(c.phu)}</p>` : '';
  const cls = [c.loai || 'y', media ? 'm' : '', c.anh && kieu === 'nen' ? 'nen' : ''].join(' ');
  return `<section class="sc ${cls}" data-i="${i}">${media}${top}${big}<h1 class="${c.loai === 'hook' ? 'hook' : ''}">${wordsHtml(tokens(c.chu))}</h1>${phu}${nut}</section>`;
}
function bgHtml(c, i, warnings) {
  if (!(c.anh && c.anh_kieu === 'nen')) return '';
  const u = imgUri(c.anh);
  if (!u) { warnings.push(`cảnh ${i + 1}: không thấy ảnh ${c.anh}`); return ''; }
  return `<div class="bgl" data-i="${i}"><img src="${u}"><div class="shade"></div></div>`;
}

const CSS = `*{margin:0;padding:0;box-sizing:border-box}
html,body{width:var(--w);height:var(--h);overflow:hidden}
body{font-family:"${b.font || 'Inter'}","Inter","DejaVu Sans",sans-serif;color:${b.mau_chu};background:linear-gradient(165deg,${b.mau_nen} 0%,${b.mau_nen_2 || b.mau_nen} 100%);position:relative}
#glow{position:absolute;inset:-20%;pointer-events:none}
.bgl{position:absolute;inset:0;opacity:0;overflow:hidden}.bgl img{width:100%;height:100%;object-fit:cover}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,${b.mau_nen}cc 0%,${b.mau_nen}33 30%,${b.mau_nen}aa 58%,${b.mau_nen} 82%)}
#bars{position:absolute;top:70px;left:60px;right:60px;display:flex;gap:10px;z-index:2}
#bars i{flex:1;height:7px;border-radius:7px;background:rgba(255,255,255,.18);overflow:hidden}#bars i b{display:block;height:100%;width:0;background:${b.mau_chu}}
#logo{position:absolute;top:110px;left:60px;height:84px;z-index:2}#brand{position:absolute;top:120px;left:60px;font-weight:800;font-size:40px;z-index:2}
#sign{position:absolute;bottom:300px;left:0;right:0;text-align:center;color:${b.mau_chu_phu || b.mau_chu};font-size:34px;font-weight:600;z-index:2}
.sc{position:absolute;left:80px;right:80px;top:330px;bottom:420px;display:flex;flex-direction:column;justify-content:center;gap:40px;opacity:0;z-index:1}
.sc.nen{justify-content:flex-end}
h1{font-size:96px;font-weight:800;line-height:1.1;letter-spacing:-.02em}h1.hook{font-size:118px}.sc.m h1{font-size:84px}.sc.m h1.hook{font-size:96px}
.w{display:inline-block;opacity:0}.hl{color:${b.mau_nhan}}
.sub{font-size:50px;line-height:1.4;color:${b.mau_chu_phu || b.mau_chu};opacity:0}.sc.m .sub{font-size:44px}
.num{width:150px;height:150px;border-radius:40px;display:grid;place-items:center;font-size:84px;font-weight:800;background:${b.mau_nhan};color:${b.mau_nen};opacity:0}
.big{font-size:240px;font-weight:800;letter-spacing:-.04em;line-height:1;color:${b.mau_nhan};opacity:0}
.ico{width:220px;height:220px;border-radius:56px;display:grid;place-items:center;color:${b.mau_nhan};background:${b.mau_nhan}1f;border:2px solid ${b.mau_nhan}55;opacity:0}.ico svg{width:130px;height:130px}
.media{height:600px;border-radius:44px;overflow:hidden;flex:none;box-shadow:0 30px 80px #0008;border:2px solid #ffffff1a}.media img{width:100%;height:100%;object-fit:cover}
.cta{align-items:center;text-align:center}.cta .ico{align-self:center}
.btn{align-self:center;background:${b.mau_nhan};color:${b.mau_nen};font-weight:800;font-size:56px;border-radius:999px;padding:30px 64px;opacity:0}`;

// Hàm vẽ theo thời gian t – dùng đúng lịch thời gian mà phần âm thanh dùng, nên chữ và tiếng khớp nhau.
const DRAW = `(()=>{const S=[...document.querySelectorAll('.sc')],D=__D,ST=__ST,STEP=__STEP,W0=__W0,E=x=>1-Math.pow(1-Math.min(Math.max(x,0),1),3);
const bars=[...document.querySelectorAll('#bars b')],g=document.getElementById('glow'),BG={};document.querySelectorAll('.bgl').forEach(e=>BG[e.dataset.i]=e);
window.draw=t=>{g.style.background='radial-gradient(circle at '+(70+12*Math.sin(t*.6))+'% '+(18+8*Math.cos(t*.5))+'%,${b.mau_nhan}38 0,transparent 42%),radial-gradient(circle at '+(15+10*Math.cos(t*.4))+'% '+(85+6*Math.sin(t*.7))+'%,${b.mau_nhan_2 || b.mau_nhan}22 0,transparent 40%)';
S.forEach((s,i)=>{const lt=t-ST[i],d=D[i],last=i===S.length-1,bg=BG[i];bars[i].style.width=(Math.min(Math.max(lt/d,0),1)*100)+'%';
 if(lt<0||lt>=d&&!last){s.style.opacity=0;if(bg)bg.style.opacity=0;return}
 const fin=last?1:E((d-lt)/.2),op=Math.min(E(lt/.2),fin);s.style.opacity=op;s.style.transform='translateY('+(-30*(1-fin))+'px)';
 const kb='scale('+(1.04+.1*Math.min(lt/d,1))+') translateY('+(-1.5*lt)+'%)';
 if(bg){bg.style.opacity=op;bg.querySelector('img').style.transform=kb}
 const mi=s.querySelector('.media');if(mi){const p=E(lt/.4);mi.style.transform='translateY('+(60*(1-p))+'px)';mi.querySelector('img').style.transform=kb}
 s.querySelectorAll('.pop').forEach(e=>{const p=E((lt-.02)/.32);e.style.opacity=p;e.style.transform='scale('+(.6+.4*p+(e.classList.contains('pulse')&&p>=1?.035*Math.sin((lt-.4)*6):0))+')'+(e.classList.contains('ico')&&p>=1?' translateY('+(8*Math.sin(lt*3))+'px)':'')});
 const ws=s.querySelectorAll('.w'),w0=W0[i];ws.forEach((w,j)=>{const p=E((lt-w0-j*STEP)/.2);w.style.opacity=p;w.style.transform='translateY('+(36*(1-p))+'px) scale('+(.92+.08*p)+')'});
 const wEnd=w0+ws.length*STEP+STEP;s.querySelectorAll('.up').forEach(e=>{const p=E((lt-wEnd)/.35);e.style.opacity=p;e.style.transform='translateY('+(28*(1-p))+'px)'});});};
window.overflow=i=>{const s=S[i],bad=[];if(s.scrollHeight>s.clientHeight+12)bad.push('cao '+s.scrollHeight+'>'+s.clientHeight);s.querySelectorAll('*').forEach(e=>{if(e.closest('.media,svg'))return;const r=e.getBoundingClientRect();if(r.width&&(r.right>innerWidth-40||r.left<40))bad.push(e.className||e.tagName)});return bad.length?bad.join(','):''};})()`;

function ffmpegRun(args, feed) {
  return new Promise((res, rej) => {
    const p = spawn('ffmpeg', args, { stdio: [feed ? 'pipe' : 'ignore', 'ignore', 'pipe'] });
    let err = ''; p.stderr.on('data', (d) => { err = (err + d).slice(-4000); });
    p.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg lỗi:\n' + err))));
    if (feed) feed(p.stdin);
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
    const at = r.am_thanh || {};
    const preset = at.nhac || 'cong-nghe';
    if (!amThanh.PRESETS[preset]) { console.error(`✗ ${r.ten}: nhạc "${preset}" không có. Chọn: ${Object.keys(amThanh.PRESETS).join(', ')}`); warn++; continue; }
    const bpm = at.bpm || amThanh.PRESETS[preset].bpm;
    const beat = 60 / bpm, STEP = beat / 4;
    // Làm tròn thời lượng cảnh theo phách → chuyển cảnh rơi đúng nhịp nhạc.
    const D = canh.map((c) => Math.max(4, Math.round((Number(c.giay) || 3) / beat)) * beat);
    const ST = []; let acc = 0; D.forEach((d) => { ST.push(acc); acc += d; });
    const T = acc;
    if (T > 90) { console.error(`✗ ${r.ten}: dài ${T.toFixed(1)}s, tối đa 90s`); warn++; continue; }

    // Lịch thời gian của từng chữ (dùng chung cho hình và tiếng).
    const words = [], pops = [], W0 = [];
    canh.forEach((c, i) => {
      const hasPop = (c.loai === 'y' && c.so != null) || c.loai === 'so' || (c.loai === 'cta' && c.nut) || (c.icon && ICONS[c.icon]);
      const w0 = hasPop ? STEP * 2 : STEP; W0.push(w0);
      if (hasPop) pops.push(ST[i] + 0.02);
      tokens(c.chu).filter((t) => !t.br).forEach((t, j) => words.push({ t: ST[i] + w0 + j * STEP, hl: t.hl }));
    });
    const ctaI = canh.findIndex((c) => c.loai === 'cta');

    const warnings = [];
    const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>:root{--w:${w}px;--h:${h}px}${CSS}</style></head><body>
<div id="glow"></div>${canh.map((c, i) => bgHtml(c, i, warnings)).join('')}<div id="bars">${canh.map(() => '<i><b></b></i>').join('')}</div>
${logo ? `<img id="logo" src="${logo}">` : `<div id="brand">${esc(b.ten || '')}</div>`}
${canh.map((c, i) => sceneHtml(c, i, warnings)).join('')}<div id="sign">${esc(r.chu_ky ?? b.chu_ky ?? '')}</div>
<script>const __D=${JSON.stringify(D)},__ST=${JSON.stringify(ST)},__STEP=${STEP},__W0=${JSON.stringify(W0)};${DRAW}</script></body></html>`;
    if (warnings.length) { console.log(`⚠ ${r.ten}: ${warnings.join('; ')}`); warn++; continue; }
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'load' });

    const tran = [];
    for (let i = 0; i < canh.length; i++) {
      await page.evaluate((t) => draw(t), ST[i] + D[i] - 0.25);
      { const why = await page.evaluate((i) => overflow(i), i); if (why) tran.push(`${i + 1} (${why})`); }
    }
    if (tran.length) { console.log(`⚠ ${r.ten}: TRÀN CHỮ ở cảnh ${tran.join(', ')} – cần rút gọn`); warn++; await page.close(); continue; }

    await page.evaluate((t) => draw(t), D[0] - 0.25);
    await page.screenshot({ path: path.join(outDir, `${r.ten}-bia.jpg`), type: 'jpeg', quality: 90 });

    // Âm thanh: nhạc nền + hiệu ứng khớp chữ; nếu có giọng đọc thì nhạc nhỏ lại.
    const voice = at.giong_doc && fs.existsSync(at.giong_doc) ? at.giong_doc : null;
    if (at.giong_doc && !voice) console.log(`⚠ ${r.ten}: không thấy file giọng đọc ${at.giong_doc} – bỏ qua giọng`);
    const fx = at.hieu_ung !== false;
    const wav = path.join(TMP, r.ten + '.wav');
    amThanh.render({ T, bpm, preset, sceneStarts: ST, words: fx ? words : [], pops: fx ? pops : [],
      ctaT: ctaI >= 0 && fx ? ST[ctaI] : null, fx, musicGain: (at.am_luong_nhac ?? 1) * (voice ? 0.4 : 1), file: wav });

    const mp4 = path.join(outDir, `${r.ten}.mp4`);
    const frames = Math.round(T * fps);
    const args = ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-i', wav];
    if (voice) args.push('-i', voice, '-filter_complex', '[2:a]adelay=300|300,volume=1.4[v];[1:a][v]amix=inputs=2:duration=first:normalize=0[a]', '-map', '0:v', '-map', '[a]');
    else args.push('-map', '0:v', '-map', '1:a');
    args.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-r', String(fps), '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', mp4);
    await ffmpegRun(args, async (stdin) => {
      for (let f = 0; f < frames; f++) {
        await page.evaluate((t) => draw(t), f / fps);
        const buf = await page.screenshot({ type: 'jpeg', quality: 88 });
        if (!stdin.write(buf)) await new Promise((r) => stdin.once('drain', r));
      }
      stdin.end();
    });
    await page.close();

    const srt = canh.map((c, i) => `${i + 1}\n${srtTime(ST[i])} --> ${srtTime(ST[i] + D[i])}\n${plain(c.chu)}${c.phu ? '\n' + plain(c.phu) : ''}\n`).join('\n');
    fs.writeFileSync(path.join(outDir, `${r.ten}.srt`), srt);
    const kb = Math.round(fs.statSync(mp4).size / 1024);
    console.log(`✓ ${mp4} (${T.toFixed(1)}s, ${bpm} BPM "${preset}"${voice ? ' + giọng đọc' : ''}, ${kb} KB) + bìa + .srt`);
    ok++;
  }
  await browser.close();
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(`Xong: ${ok} video đạt, ${warn} cảnh báo/lỗi.`);
  process.exit(warn ? 2 : 0);
})().catch((e) => loi(e.message));
