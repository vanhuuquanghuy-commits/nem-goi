// Máy chơi thử: nhắm zombie gần nhất, có run tay. node thu.js [gối] [độ run] [số lượt]
const C = require('./loi-choi.js');
const [pid = 'cuibap', noise = '.05', N = '6'] = process.argv.slice(2);
function aim(van, id, r, k) { // chọn góc và lực có đường bay qua zombie
  const z = van.zs[Math.floor(r() * van.zs.length)]; let best = null;
  for (let tryn = 0; tryn < 260; tryn++) { const ang = -.35 + r() * 1.55, pw = 90 + r() * 80, dx = -Math.cos(ang) * pw, dy = Math.sin(ang) * pw; const pts = C.path(id, dx, dy, 130); let blocked = 0;
    for (const [x, y] of pts) { if (van.blocks.some(b => Math.abs(b.position.x - x) < b.bw / 2 + 15 && Math.abs(b.position.y - y) < b.bh / 2 + 15)) blocked++; const d = Math.hypot(x - z.position.x, y - z.position.y); const s = d + blocked * 14; if (!best || s < best.s) best = { s, dx, dy }; if (blocked > 12) break; } }
  const a = Math.atan2(best.dy, best.dx) + (r() - .5) * 2 * k, m = Math.hypot(best.dx, best.dy) * (1 + (r() - .5) * 2 * k); return [Math.cos(a) * m, Math.sin(a) * m];
}
let tot = { w: 0, n: 0, s: [0, 0, 0, 0] }, bad = [];
for (let lv = 1; lv <= C.LEVELS; lv++) {
  let w = 0, st = [0, 0, 0, 0], sumU = 0, drift = 0, kill0 = 0;
  for (let i = 0; i < +N; i++) {
    const v = new C.Van(lv, lv * 1000 + i), r = C.rng(lv * 77 + i * 13); const p0 = v.blocks.map(b => [b, b.position.x, b.position.y]), z0 = v.zs.length;
    if (z0 < v.L.kinds.length) kill0 = 'THIEU ZOMBIE';
    if (i === 0) { for (let s = 0; s < 1800; s++) v.step(); if (v.zs.length < z0) kill0 = 'TU CHET'; for (const [b, x, y] of p0) drift = Math.max(drift, b.gone ? 999 : Math.hypot(b.position.x - x, b.position.y - y)); }
    let g = 0; while (v.state !== 'thang' && v.state !== 'thua' && g++ < 9e3) { if (v.state === 'san') { const id = v.usesLeft(pid) > 0 ? pid : 'cuibap'; v.throwIt(id, ...aim(v, id, r, +noise)); } v.step(); }
    if (g >= 9e3) kill0 = 'KET'; const s = v.state === 'thang' ? v.stars : 0; st[s]++; if (s) w++; sumU += v.used;
  }
  tot.w += w; tot.n += +N; st.forEach((x, i) => tot.s[i] += x);
  const L = C.design(lv); if (process.env.V) console.log(lv, 'zom', L.kinds.join(','), 'gối', L.pillows, 'sao', L.star.join('/'), 'thắng', w + '/' + N, '0-1-2-3 sao', st.join(' '), 'dùng tb', (sumU / N).toFixed(1), 'trôi', drift.toFixed(1), kill0 || '');
  if (drift > 12 || kill0 || w === 0) bad.push([lv, drift.toFixed(0), kill0, w]);
}
console.log(pid, 'thắng', (100 * tot.w / tot.n).toFixed(0) + '%', 'sao 0-3:', tot.s.map(x => (100 * x / tot.n).toFixed(0) + '%').join(' '), 'cần xem:', JSON.stringify(bad));
