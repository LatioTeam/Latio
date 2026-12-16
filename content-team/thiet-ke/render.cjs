#!/usr/bin/env node
// Dựng ấn phẩm (JPG/PNG) từ file đặc tả JSON — chạy hoàn toàn trên máy, không gọi dịch vụ ngoài.
// Cách dùng (tại thư mục gốc repo):  node content-team/thiet-ke/render.cjs <dac-ta.json>
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const GOC = path.resolve(__dirname);
const MAU = path.join(GOC, 'mau');

function loi(msg) { console.error('LỖI: ' + msg); process.exit(1); }

const specPath = process.argv[2];
if (!specPath) loi('Thiếu đường dẫn file đặc tả. Ví dụ: node content-team/thiet-ke/render.cjs content-team/thiet-ke/vi-du/dac-ta.json');
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));

const brandRef = spec.thuong_hieu || 'latio';
const brandFile = brandRef.endsWith('.json') ? brandRef : path.join(GOC, 'thuong-hieu', brandRef + '.json');
if (!fs.existsSync(brandFile)) loi('Không thấy hồ sơ thương hiệu: ' + brandFile);
const b = JSON.parse(fs.readFileSync(brandFile, 'utf8'));

let logoUri = '';
if (b.logo && fs.existsSync(b.logo)) {
  const ext = path.extname(b.logo).slice(1).replace('svg', 'svg+xml').replace('jpg', 'jpeg');
  logoUri = `data:image/${ext};base64,` + fs.readFileSync(b.logo).toString('base64');
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// **chữ** → tô màu nhấn; xuống dòng → <br>
const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>').replace(/\n/g, '<br>');
const fmtList = (arr) => arr.map((x) => {
  const [so, nhan = ''] = String(x).split('|');
  return `<div class="it"><b>${fmt(so.trim())}</b><span>${fmt(nhan.trim())}</span></div>`;
}).join('');

const css = fs.readFileSync(path.join(MAU, '_base.css'), 'utf8');
const outDir = spec.thu_muc_ra || 'content-team/thiet-ke/xuat';
// jpg (mặc định, nhẹ ~8-10 lần) hoặc png (khi cần nền trong/chữ siêu nét)
const dinhDang = spec.dinh_dang === 'png' ? 'png' : 'jpg';
fs.mkdirSync(outDir, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  let ok = 0, canhBao = 0;
  for (const item of spec.an_pham || []) {
    const tplFile = path.join(MAU, item.mau + '.html');
    if (!fs.existsSync(tplFile)) { console.error(`✗ ${item.ten}: không có mẫu "${item.mau}"`); canhBao++; continue; }
    let tpl = fs.readFileSync(tplFile, 'utf8');
    const head = tpl.match(/size:\s*(\d+)x(\d+)\s*\|\s*truong:\s*([^\n]*?)\s*-->/);
    const [w, h] = (item.kich_thuoc || `${head[1]}x${head[2]}`).split('x').map(Number);
    const required = [...head[3].matchAll(/(\w+)\*/g)].map((m) => m[1]);
    const f = Object.assign({ chu_ky: b.chu_ky || '', ten: b.ten || '' }, item.truong || {});
    const thieu = required.filter((k) => f[k] == null || f[k] === '' || (Array.isArray(f[k]) && !f[k].length));
    if (thieu.length) { console.error(`✗ ${item.ten}: thiếu trường bắt buộc ${thieu.join(', ')}`); canhBao++; continue; }

    if (!logoUri) tpl = tpl.replace(/<img class="logo" src="\{\{logo\}\}">/g, `<span class="brand">${esc(b.ten || '')}</span>`);
    const body = tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => {
      if (k === 'logo') return logoUri;
      const v = f[k];
      if (v == null || v === '') return '__TRONG__';
      return Array.isArray(v) ? fmtList(v) : fmt(v);
    });
    const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>
:root{--w:${w}px;--h:${h}px;--nen:${b.mau_nen};--nen-2:${b.mau_nen_2 || b.mau_nen};--chu:${b.mau_chu};--chu-phu:${b.mau_chu_phu || b.mau_chu};--nhan:${b.mau_nhan};--nhan-2:${b.mau_nhan_2 || b.mau_nhan};--font:"${b.font || 'Inter'}";}
${css}</style></head><body>${body}</body></html>`;

    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'load' });
    const tran = await page.evaluate(() => {
      document.querySelectorAll('[data-optional]').forEach((el) => { if (el.textContent.includes('__TRONG__')) el.remove(); });
      document.body.innerHTML = document.body.innerHTML.replace(/__TRONG__/g, '');
      const m = document.querySelector('.main');
      if (document.body.scrollHeight > window.innerHeight + 2 || (m && m.scrollHeight > m.clientHeight + 2)) return true;
      // tràn ngang: phần tử nào vượt khỏi khung ảnh
      return [...document.body.querySelectorAll('*')].some((el) => { const r = el.getBoundingClientRect(); return r.width && (r.right > window.innerWidth + 1 || r.left < -1); });
    });
    const file = path.join(outDir, `${item.ten}.${dinhDang}`);
    await page.screenshot(dinhDang === 'png' ? { path: file } : { path: file, type: 'jpeg', quality: 90 });
    await page.close();
    if (tran) { console.log(`⚠ ${file} — TRÀN CHỮ, cần rút gọn nội dung`); canhBao++; }
    else { console.log(`✓ ${file}`); ok++; }
  }
  await browser.close();
  console.log(`Xong: ${ok} ảnh đạt, ${canhBao} cảnh báo/lỗi.`);
  process.exit(canhBao ? 2 : 0);
})();
