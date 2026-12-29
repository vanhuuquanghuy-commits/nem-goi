// Phần vẽ: cảnh nền, khối, zombie, gối, ná. Mọi toạ độ là đơn vị thế giới (rộng 1600, mặt đất y = 760).
const Ve = (() => {
  const T = Math.PI * 2, GR = 760, INK = '#2b1b2e';
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const el = (c, x, y, a, b = a, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, T); };
  const fill = (c, s) => { c.fillStyle = s; c.fill(); };
  const line = (c, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
  const grad = (c, y0, y1, ...s) => { const g = c.createLinearGradient(0, y0, 0, y1); s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); return g; };
  const poly = (c, ...p) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); };
  const path = (c, d, s, st, w) => { const p = new Path2D(d); if (s) { c.fillStyle = s; c.fill(p); } if (st) { c.strokeStyle = st; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(p); } };
  const star = (c, x, y, r, a = -Math.PI / 2) => { c.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .48 : r; c.lineTo(x + Math.cos(a + i * T / 10) * q, y + Math.sin(a + i * T / 10) * q); } c.closePath(); };

  // ---------- Cảnh nền. v = {x0, x1, y0, y1} là phần thế giới đang thấy ----------
  const NEN = [
    (c, v) => { // Phòng ngủ buổi tối
      const W = v.x1 - v.x0; c.fillStyle = grad(c, v.y0, 640, '#f2785c', '#ffa978'); c.fillRect(v.x0, v.y0, W, 640 - v.y0);
      c.fillStyle = 'rgba(255,255,255,.13)'; for (let x = Math.floor(v.x0 / 90) * 90; x < v.x1; x += 90) c.fillRect(x, v.y0, 42, 640 - v.y0);
      // cửa sổ trăng
      rr(c, 548, 92, 344, 330, 20); fill(c, '#fff3dd'); rr(c, 566, 110, 308, 294, 10); c.save(); c.clip(); c.fillStyle = grad(c, 110, 404, '#123a63', '#2f7f95'); c.fillRect(566, 110, 308, 294);
      el(c, 780, 200, 50); fill(c, '#fff0b8'); el(c, 760, 188, 9); fill(c, '#f1da90'); el(c, 795, 218, 12); fill(c, '#f1da90'); el(c, 800, 184, 6); fill(c, '#f1da90');
      [[610, 150, 6], [660, 220, 5], [700, 140, 7], [625, 270, 5], [845, 290, 6], [720, 290, 4], [840, 140, 5]].forEach(s => { star(c, ...s); fill(c, '#fff6cf'); });
      path(c, 'M560 404 C600 330 660 340 700 372 C750 310 840 330 890 404Z', '#0d2c4c'); c.restore();
      c.fillStyle = '#fff3dd'; c.fillRect(713, 110, 14, 294); c.fillRect(566, 250, 308, 14); rr(c, 530, 414, 380, 24, 8); fill(c, '#ffe2b5');
      path(c, 'M520 78 C560 180 560 300 526 430 L596 430 C616 300 616 170 640 78Z', '#1c8f8a'); path(c, 'M556 78 C580 190 580 310 560 430 L596 430 C616 300 616 170 640 78Z', '#177772');
      path(c, 'M920 78 C880 180 880 300 914 430 L844 430 C824 300 824 170 800 78Z', '#1c8f8a'); path(c, 'M886 78 C862 190 862 310 880 430 L844 430 C824 300 824 170 800 78Z', '#177772');
      rr(c, 496, 62, 448, 20, 10); fill(c, '#8c3b2c');
      // tranh treo, kệ sách
      rr(c, 1010, 120, 150, 120, 10); fill(c, '#fff3dd'); rr(c, 1024, 134, 122, 92, 4); fill(c, '#ffd45c'); path(c, 'M1024 226 L1064 170 L1092 200 L1112 180 L1146 226Z', '#e0503f'); el(c, 1118, 158, 10); fill(c, '#fff');
      rr(c, 1230, 80, 330, 560, 14); fill(c, '#a8482f'); rr(c, 1246, 96, 298, 544, 8); fill(c, '#7d3022');
      const bk = ['#ffd45c', '#1c8f8a', '#fff3dd', '#f2785c', '#4d9de0', '#e84a6f', '#8fd16a'];
      for (let s = 0; s < 4; s++) { const y = 210 + s * 128; let x = 1256; for (let i = 0; x < 1500 - (s === 1 ? 90 : 0); i++) { const w = 18 + (i * 7 + s * 5) % 16, h = 70 + (i * 13 + s * 9) % 30; c.fillStyle = bk[(i + s * 3) % 7]; c.fillRect(x, y - h, w, h); c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x + w - 5, y - h, 5, h); x += w + 2; } c.fillStyle = '#a8482f'; c.fillRect(1246, y, 298, 14); }
      el(c, 1476, 306, 30); fill(c, '#d99a5b'); el(c, 1453, 281, 11); fill(c, '#d99a5b'); el(c, 1499, 281, 11); fill(c, '#d99a5b'); el(c, 1476, 314, 13, 10); fill(c, '#fff3dd'); el(c, 1466, 300, 3); fill(c, INK); el(c, 1486, 300, 3); fill(c, INK); el(c, 1476, 310, 4, 3); fill(c, INK);
      // giường và đèn bên trái
      path(c, 'M90 330 L190 330 L214 420 L66 420Z', '#ffe9a8'); path(c, 'M66 420 L214 420 L330 640 L-50 640Z', 'rgba(255,240,170,.28)'); c.fillStyle = '#8c3b2c'; c.fillRect(134, 420, 12, 90);
      rr(c, 60, 505, 160, 150, 10); fill(c, '#a8482f'); rr(c, 74, 520, 132, 52, 6); fill(c, '#8c3b2c'); el(c, 140, 546, 7); fill(c, '#ffd45c');
      rr(c, -320, 440, 66, 260, 26); fill(c, '#8c3b2c'); rr(c, -290, 560, 330, 110, 26); fill(c, '#1c8f8a'); rr(c, -290, 612, 330, 80, 12); fill(c, '#177772'); rr(c, -262, 510, 130, 66, 28); fill(c, '#fff3dd');
      // len chân tường, sàn gỗ
      c.fillStyle = '#fff3dd'; c.fillRect(v.x0, 628, W, 30); c.fillStyle = '#e8c79a'; c.fillRect(v.x0, 652, W, 6);
      c.fillStyle = grad(c, 658, 900, '#c4703f', '#8c4327'); c.fillRect(v.x0, 658, W, v.y1 - 658);
      for (let r = 0, y = 658; y < v.y1; r++) { const h = 26 + r * 12; c.fillStyle = 'rgba(70,20,10,.22)'; c.fillRect(v.x0, y, W, 3); for (let x = Math.floor(v.x0 / 300) * 300 + (r % 2) * 150; x < v.x1; x += 300) c.fillRect(x, y, 3, h); y += h; }
      el(c, 1120, 772, 560, 46); fill(c, '#1c8f8a'); el(c, 1120, 770, 510, 38); fill(c, '#ffe2b5'); el(c, 1120, 769, 460, 31); fill(c, '#e0503f');
    },
    (c, v) => { // Khu vườn buổi sáng
      const W = v.x1 - v.x0; c.fillStyle = grad(c, v.y0, 620, '#3fb2e8', '#c9f1f5'); c.fillRect(v.x0, v.y0, W, 760 - v.y0);
      const g = c.createRadialGradient(1290, 150, 30, 1290, 150, 260); g.addColorStop(0, 'rgba(255,247,190,.95)'); g.addColorStop(.25, 'rgba(255,240,160,.5)'); g.addColorStop(1, 'rgba(255,240,160,0)'); c.fillStyle = g; c.fillRect(v.x0, v.y0, W, 760 - v.y0); el(c, 1290, 150, 60); fill(c, '#ffe45e');
      [[300, 140, 1.2], [760, 90, .9], [1050, 230, .7], [-120, 220, 1], [1700, 260, 1.1]].forEach(([x, y, s]) => { c.fillStyle = '#fff'; [[0, 0, 60, 34], [-52, 12, 40, 24], [54, 12, 46, 26], [14, -20, 38, 28]].forEach(e => { el(c, x + e[0] * s, y + e[1] * s, e[2] * s, e[3] * s); c.fill(); }); });
      const doi = (y, a, col, f) => { c.beginPath(); c.moveTo(v.x0, v.y1); for (let x = v.x0; x <= v.x1 + 20; x += 20) c.lineTo(x, y - Math.sin(x / f + a) * 60 - Math.sin(x / f * 2.3 + a) * 18); c.lineTo(v.x1, v.y1); fill(c, col); };
      doi(520, 1, '#9fdca0', 260); doi(580, 3.2, '#6cc673', 210);
      // nhà nhỏ
      c.fillStyle = '#fff3dd'; c.fillRect(560, 430, 190, 150); poly(c, 536, 440, 655, 340, 774, 440); fill(c, '#e0503f'); poly(c, 655, 340, 774, 440, 730, 440); fill(c, '#bd3a30'); rr(c, 630, 498, 50, 84, [24, 24, 0, 0]); fill(c, '#1c7f8a'); rr(c, 580, 470, 36, 36, 4); fill(c, '#8fd6ee'); rr(c, 696, 470, 36, 36, 4); fill(c, '#8fd6ee');
      // cây
      const cay = (x, y, s, a = '#2f9a51', b = '#53b861') => { c.fillStyle = '#80502f'; c.fillRect(x - 12 * s, y - 130 * s, 24 * s, 134 * s); [[0, -190, 84], [-60, -150, 60], [62, -150, 62]].forEach(e => { el(c, x + e[0] * s, y + e[1] * s, e[2] * s); fill(c, a); }); [[-14, -206, 58], [-66, -160, 38], [48, -166, 42]].forEach(e => { el(c, x + e[0] * s, y + e[1] * s, e[2] * s); fill(c, b); }); [[-40, -170], [30, -210], [60, -140], [-6, -150]].forEach(e => { el(c, x + e[0] * s, y + e[1] * s, 10 * s); fill(c, '#ff5a4a'); }); };
      cay(60, 660, 1.35); cay(1460, 650, 1.15); cay(-260, 660, 1.1); cay(1800, 650, 1.3); cay(960, 610, .6, '#3aa65b', '#64c471');
      // hàng rào
      for (let x = Math.floor(v.x0 / 46) * 46; x < v.x1; x += 46) { rr(c, x, 560, 32, 120, [16, 16, 0, 0]); fill(c, '#fff8ea'); c.fillStyle = '#e3d8c0'; c.fillRect(x + 24, 576, 8, 104); } c.fillStyle = '#fff8ea'; c.fillRect(v.x0, 594, W, 16); c.fillRect(v.x0, 644, W, 16); c.fillStyle = '#e3d8c0'; c.fillRect(v.x0, 607, W, 4); c.fillRect(v.x0, 657, W, 4);
      c.fillStyle = grad(c, 668, 900, '#5cc04f', '#2c8a3d'); c.fillRect(v.x0, 672, W, v.y1 - 672);
      const hoa = (x, y, s, m) => { path(c, `M${x} ${y} Q${x + 6 * s} ${y - 40 * s} ${x} ${y - 80 * s}`, '', '#257a35', 7 * s); el(c, x + 16 * s, y - 34 * s, 16 * s, 7 * s, -.5); fill(c, '#257a35'); for (let i = 0; i < 9; i++) { el(c, x + Math.cos(i * T / 9) * 20 * s, y - 86 * s + Math.sin(i * T / 9) * 20 * s, 12 * s, 8 * s, i * T / 9); fill(c, m); } el(c, x, y - 86 * s, 14 * s); fill(c, '#7a4524'); };
      [[430, 700, .9, '#ffc928'], [500, 706, 1.1, '#ffc928'], [566, 698, .8, '#ffc928'], [1560, 700, 1, '#ff7fa8'], [-60, 706, 1, '#ff7fa8'], [-160, 700, .9, '#ffc928'], [1690, 704, 1.1, '#ffc928']].forEach(h => hoa(...h));
      c.fillStyle = '#e7bf86'; c.fillRect(v.x0, 748, W, v.y1 - 748); c.fillStyle = '#d3a266'; c.fillRect(v.x0, 800, W, v.y1 - 800); c.fillStyle = '#6fd05c'; c.beginPath(); c.moveTo(v.x0, 744); for (let x = Math.floor(v.x0 / 24) * 24; x < v.x1 + 24; x += 24) { c.lineTo(x + 12, 770); c.lineTo(x + 24, 758); } c.lineTo(v.x1, 744); c.fill();
      for (let x = Math.floor(v.x0 / 130) * 130; x < v.x1; x += 130) { el(c, x + 40, 830 + (x * 7 % 40), 14, 8); fill(c, '#b98a50'); }
    },
    (c, v) => { // Bãi biển
      const W = v.x1 - v.x0; c.fillStyle = grad(c, v.y0, 470, '#ff8f5e', '#ffd07a', '#fff0bd'); c.fillRect(v.x0, v.y0, W, 480 - v.y0);
      const g = c.createRadialGradient(1010, 420, 40, 1010, 420, 420); g.addColorStop(0, 'rgba(255,252,220,.95)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(v.x0, v.y0, W, 480 - v.y0); el(c, 1010, 430, 92); fill(c, '#fff9d6');
      [[340, 160, 1.2], [720, 110, .8], [1380, 180, 1.1], [-160, 120, 1]].forEach(([x, y, s]) => { [[0, 0, 80, 20], [-40, 14, 70, 14], [50, 12, 80, 15]].forEach(e => { el(c, x + e[0] * s, y + e[1] * s, e[2] * s, e[3] * s); fill(c, 'rgba(255,255,255,.7)'); }); });
      path(c, 'M1220 470 C1270 400 1310 400 1350 430 C1400 360 1480 380 1560 470Z', '#e08a63');
      c.fillStyle = grad(c, 466, 660, '#17a3b8', '#59d9d0'); c.fillRect(v.x0, 466, W, 210);
      c.fillStyle = 'rgba(255,250,210,.75)'; for (let i = 0; i < 12; i++) { const w = 150 - i * 6 + (i * 37 % 40); rr(c, 1010 - w / 2 + (i % 2 ? 14 : -14), 476 + i * 13, w, 5, 3); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 40; i++) { rr(c, v.x0 + (i * 173 % W), 486 + (i * 47 % 140), 46, 4, 2); c.fill(); }
      // thuyền
      path(c, 'M560 500 L720 500 L694 532 L588 532Z', '#c9352f'); path(c, 'M640 360 L640 492 L560 492Z', '#fff'); path(c, 'M650 384 L650 492 L714 492Z', '#ffe2b5'); c.fillStyle = '#6b3a22'; c.fillRect(642, 352, 6, 150);
      const s = grad(c, 640, 900, '#ffe0a0', '#e9b566'); c.beginPath(); c.moveTo(v.x0, 660); for (let x = v.x0; x <= v.x1 + 30; x += 30) c.lineTo(x, 652 + Math.sin(x / 120) * 9); c.lineTo(v.x1, v.y1); c.lineTo(v.x0, v.y1); c.save(); c.translate(0, -10); fill(c, '#fff'); c.restore(); c.fillStyle = s; c.fill();
      // dừa
      const dua = (x, y, k, f) => { c.save(); c.translate(x, y); c.scale(k * f, k); path(c, 'M-16 0 C-20 -130 20 -240 70 -330 L92 -320 C50 -220 20 -120 22 0Z', '#9c6238'); path(c, 'M6 0 C10 -120 44 -230 86 -324 L92 -320 C50 -220 20 -120 22 0Z', '#7a4826'); for (let i = 0; i < 6; i++) { const yy = -40 - i * 46, xx = i * i * 2.1; path(c, `M${xx - 14} ${yy} q18 8 34 0`, '', '#7a4826', 4); }
        ['M80 -330 C20 -400 -70 -390 -110 -320 C-60 -345 0 -345 80 -320Z', 'M80 -330 C60 -430 -20 -460 -80 -430 C-20 -420 40 -390 84 -322Z', 'M80 -330 C110 -430 190 -450 240 -410 C180 -410 130 -380 88 -322Z', 'M80 -330 C150 -390 230 -360 260 -290 C210 -330 150 -340 84 -318Z', 'M80 -330 C130 -330 180 -280 180 -220 C150 -270 120 -300 80 -316Z', 'M80 -330 C30 -330 -20 -280 -20 -220 C10 -270 40 -300 84 -316Z'].forEach((d, i) => path(c, d, i % 2 ? '#2e9c5a' : '#1c7f4b')); [[72, -312], [94, -308], [82, -296]].forEach(e => { el(c, ...e, 14); fill(c, '#6b3a22'); }); c.restore(); };
      dua(90, 720, 1.45, 1); dua(1530, 690, 1.05, -1); dua(-330, 720, 1.2, 1);
      // dù
      c.save(); c.translate(470, 700); c.rotate(.12); c.fillStyle = '#fff'; c.fillRect(-5, -180, 10, 190); path(c, 'M-120 -170 A120 100 0 0 1 120 -170Z', '#e84a4a'); path(c, 'M-70 -170 A74 100 0 0 1 0 -262 A74 100 0 0 1 70 -170 L30 -170 A30 96 0 0 0 -30 -170Z', '#fff'); c.restore();
      el(c, 560, 712, 30); fill(c, '#fff'); path(c, 'M560 682 A30 30 0 0 1 586 698 L560 712Z', '#e84a4a'); path(c, 'M534 727 A30 30 0 0 1 534 697 L560 712Z', '#1f8fd0'); path(c, 'M586 727 A30 30 0 0 1 560 742 L560 712Z', '#ffc928');
      c.fillStyle = 'rgba(190,130,60,.35)'; for (let i = 0; i < 60; i++) { el(c, v.x0 + (i * 211 % W), 690 + (i * 83 % Math.max(60, v.y1 - 690)), 5, 3); c.fill(); }
      c.fillStyle = 'rgba(200,140,70,.35)'; c.fillRect(v.x0, 760, W, 5);
      star(c, 740, 830, 24, .3); fill(c, '#ff7f5e'); path(c, 'M1180 840 a26 24 0 0 1 52 0 l-26 12z', '#ffd9e2', '#e98aa4', 3);
    },
  ];
  function nen(c, sc, v) { NEN[sc](c, v); }

  // ---------- Khối ----------
  const MAU = [
    { mem: ['#d9a066', '#b67c43'], go: ['#a5552f', '#7d3b1e'], cung: ['#4d9de0', '#2f77b5'] },
    { mem: ['#f0c64a', '#cc9a26'], go: ['#b87a45', '#8f5a2e'], cung: ['#d2603f', '#a94429'] },
    { mem: ['#f7d694', '#dcae5c'], go: ['#c39a63', '#977040'], cung: ['#f08a80', '#c9605a'] },
  ];
  function khoi(c, b, sc) {
    const w = b.bw, h = b.bh, x = -w / 2, y = -h / 2; c.save(); c.translate(b.position.x, b.position.y); c.rotate(b.angle);
    if (b.mat === 'ke') { c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + 6, y + h, w - 12, 6); rr(c, x, y, w, h, 6); fill(c, ['#fff3dd', '#8f5a2e', '#fff8ea'][sc]); c.fillStyle = ['#e0b98a', '#6d411e', '#59b9c9'][sc]; c.fillRect(x, y + h * .6, w, h * .4); path(c, `M${x + 20} ${y} L${x + 20} -900 M${x + w - 20} ${y} L${x + w - 20} -900`, '', ['#8c3b2c', '#d9b27a', '#e0503f'][sc], 5); c.restore(); return; }
    const [a, d] = MAU[sc][b.mat]; rr(c, x, y, w, h, 4); fill(c, a); c.save(); c.clip();
    if (b.mat === 'go') { c.fillStyle = d; const doc = h > w; if (doc) { c.fillRect(x + w * .7, y, w * .3, h); } else c.fillRect(x, y + h * .7, w, h * .3); c.strokeStyle = 'rgba(50,20,5,.28)'; c.lineWidth = 2.5; for (let i = 1; i < 3; i++) { c.beginPath(); if (doc) { c.moveTo(x + w * i / 3, y); c.quadraticCurveTo(x + w * i / 3 + 6, 0, x + w * i / 3, -y); } else { c.moveTo(x, y + h * i / 3); c.quadraticCurveTo(0, y + h * i / 3 + 5, -x, y + h * i / 3); } c.stroke(); } if (w > 50 && h > 50) { rr(c, x + 5, y + 5, w - 10, h - 10, 3); line(c, d, 9); path(c, `M${x + 12} ${y + 12} L${-x - 12} ${-y - 12}`, '', d, 9); } }
    else if (b.mat === 'mem') { c.fillStyle = d; c.fillRect(x + w * .8, y, w * .2, h);
      if (sc === 0) { c.fillStyle = '#f6dcae'; c.fillRect(-7, y, 14, h); path(c, `M${x + 10} ${-y - 14} l0 -12 m-5 5 l5 -6 5 6`, '', '#7d4f22', 3); }
      else if (sc === 1) { c.strokeStyle = '#b98518'; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(x + (i * 29 % w), y + (i * 17 % h)); c.lineTo(x + (i * 29 % w) + 13, y + (i * 17 % h) + (i % 2 ? 7 : -7)); c.stroke(); } c.fillStyle = '#c9402f'; c.fillRect(x, y + h * .24, w, 5); c.fillRect(x, y + h * .7, w, 5); }
      else { c.fillStyle = '#c99847'; for (let i = 0; i < 12; i++) c.fillRect(x + (i * 31 % w), y + (i * 23 % h), 4, 4); path(c, `M${x} ${y + h * .5} H${-x}`, '', '#d9ab5b', 3); } }
    else { c.fillStyle = d; c.fillRect(x, y + h * .8, w, h * .2); if (sc === 0) { rr(c, x + 7, y + 7, w - 14, h - 14, 5); fill(c, '#fff3dd'); c.fillStyle = d; c.font = `800 ${Math.min(w, h) * .6}px "Baloo 2",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ABCEHKMN'[b.id % 8], 0, 3); } else if (sc === 1) { c.strokeStyle = '#f1c9a8'; c.lineWidth = 3; for (let yy = y + 20, k = 0; yy < -y; yy += 20, k++) { c.beginPath(); c.moveTo(x, yy); c.lineTo(-x, yy); c.stroke(); for (let xx = x + (k % 2 ? 18 : 36); xx < -x; xx += 36) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy - 20); c.stroke(); } } } else { c.fillStyle = '#ffc2b8'; for (let i = 0; i < 7; i++) { el(c, x + (i * 37 + 9) % w, y + (i * 23 + 9) % h, 6); c.fill(); } } }
    c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x, y, w, 4);
    if (b.ice) { c.fillStyle = 'rgba(170,235,255,.72)'; c.fillRect(x, y, w, h); path(c, `M${x + 6} ${y + h * .5} L${x + w * .5} ${y + 6}`, '', '#fff', 5); }
    if (b.hp < b.max * .6 || b.ice) path(c, `M${x + w * .3} ${y} L${x + w * .45} ${y + h * .35} L${x + w * .3} ${y + h * .55} L${x + w * .55} ${y + h} M${x + w * .45} ${y + h * .35} L${x + w * .8} ${y + h * .5}`, '', b.ice ? '#3aa7d8' : 'rgba(40,15,5,.6)', 3);
    c.restore(); rr(c, x, y, w, h, 4); line(c, 'rgba(43,27,46,.55)', 2.5); c.restore();
  }

  // ---------- Zombie. t: giây. ouch: vừa bị đau ----------
  const DO = [['#7ec8e3', '#4f9fc0'], ['#ffb347', '#d98722'], ['#ff8fa3', '#d8637a'], ['#b8e07a', '#8bb84c']];
  function zombie(c, z, sc, t, ouch) {
    const w = z.bw, h = z.bh, k = z.look || 0, [a, d] = z.zk === 'trum' ? ['#e0503f', '#a83328'] : DO[k % 4], da = '#8fce6b', dam = '#64a548', ph = t * 2.4 + k, sway = ouch ? 0 : Math.sin(ph) * .05;
    c.save(); c.translate(z.position.x, z.position.y); c.rotate(z.angle); c.translate(0, h / 2); c.scale(1 + Math.sin(ph * 1.3) * .02, 1 - Math.sin(ph * 1.3) * .025); c.rotate(sway);
    const s = h / 78, H = 78, B = Math.max(21, w / s * .47), dl = B - 21; c.scale(s, s); // vẽ theo chiều cao 78, gốc ở chân; B là nửa bề ngang bụng
    const top = -H; // chân
    rr(c, -18, -14, 15, 14, 5); fill(c, d); rr(c, 3, -14, 15, 14, 5); fill(c, d); rr(c, -20, -5, 18, 6, 3); fill(c, dam); rr(c, 3, -5, 18, 6, 3); fill(c, dam);
    path(c, `M8 ${top + 48} L${-26 - dl} ${top + 46 + Math.sin(ph * 1.7) * 3}`, '', d, 11); el(c, -30 - dl, top + 46 + Math.sin(ph * 1.7) * 3, 6.5); fill(c, da);
    rr(c, -B, top + 34, B * 2, H - 44, 12 + dl * .3); fill(c, a); c.save(); c.clip(); c.fillStyle = d; c.fillRect(11 + dl, top + 30, 12, H); c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = -18 - Math.ceil(dl / 11) * 11; i < B; i += 11) c.fillRect(i, top + 30, 3, H); c.restore();
    path(c, `M${-6 - dl} ${top + 52} L${-31 - dl} ${top + 56 + Math.cos(ph * 1.7) * 3}`, '', a, 11); el(c, -35 - dl, top + 56 + Math.cos(ph * 1.7) * 3, 6.5); fill(c, da);
    // đầu
    el(c, 24, top + 24, 5, 7); fill(c, dam); rr(c, -26, top, 52, 44, 19); fill(c, da); c.save(); c.clip(); el(c, 28, top + 26, 16, 32); fill(c, dam); c.restore(); rr(c, -26, top, 52, 44, 19); line(c, INK, 2);
    if (ouch) { path(c, `M-19 ${top + 13} l10 9 m0 -9 l-10 9 M4 ${top + 13} l10 9 m0 -9 l-10 9`, '', INK, 3.5); el(c, -4, top + 34, 6, 5); fill(c, '#5b1f33'); }
    else { const bl = (t * .7 + k * .13) % 3 < .1; el(c, -13, top + 18, 9, bl ? 1.5 : 9); fill(c, '#fff'); line(c, INK, 1.5); el(c, 8, top + 17, 7, bl ? 1.5 : 7); fill(c, '#fff'); line(c, INK, 1.5); if (!bl) { el(c, -16, top + 19, 3.4); fill(c, INK); el(c, 5, top + 18, 2.8); fill(c, INK); } path(c, `M-17 ${top + 33} Q-4 ${top + 41} 10 ${top + 32}`, '', INK, 3); rr(c, -10, top + 35, 6, 6, 1.5); fill(c, '#fff'); rr(c, 1, top + 35, 5, 4, 1.5); fill(c, '#fff'); }
    path(c, `M14 ${top + 8} l8 6 m-8 0 l5 -7`, '', '#4c8437', 2.5);
    // mũ
    if (z.zk === 'trum') { path(c, `M-20 ${top + 4} L-24 ${top - 20} L-10 ${top - 8} L0 ${top - 26} L10 ${top - 8} L24 ${top - 20} L20 ${top + 4}Z`, '#ffc928', '#a86a00', 2); el(c, 0, top - 6, 4); fill(c, '#e0503f'); }
    else if (z.zk === 'noi') { if (z.hp > 1) { if (sc === 0) { rr(c, -27, top - 14, 54, 23, [10, 10, 4, 4]); fill(c, '#9fb4c4'); c.fillStyle = '#6f8799'; c.fillRect(12, top - 12, 13, 20); rr(c, -34, top + 4, 68, 6, 3); fill(c, '#6f8799'); el(c, 0, top - 15, 5); fill(c, INK); } else if (sc === 1) { path(c, `M-26 ${top + 8} L-19 ${top - 20} L19 ${top - 20} L26 ${top + 8}Z`, '#d2603f', '#8f3a22', 2); rr(c, -30, top + 1, 60, 10, 3); fill(c, '#e57a57'); path(c, `M0 ${top - 20} q-14 -12 -20 -4 q10 8 20 4 q12 -14 20 -6 q-8 10 -20 6`, '#3fa650'); } else { path(c, `M-25 ${top + 8} L-18 ${top - 18} L18 ${top - 18} L25 ${top + 8}Z`, '#ff5a7a', '#b32c4a', 2); c.fillStyle = '#ffd45c'; c.fillRect(-24, top - 2, 48, 7); } } }
    else if (sc === 0) { path(c, `M-24 ${top + 6} C-16 ${top - 22} 16 ${top - 22} 34 ${top - 4} L22 ${top + 6}Z`, d); rr(c, -27, top + 1, 53, 8, 4); fill(c, '#fff'); el(c, 36, top - 2, 6); fill(c, '#fff'); }
    else if (sc === 1) { el(c, 0, top + 3, 36, 7); fill(c, '#e3b54a'); path(c, `M-18 ${top + 3} C-16 ${top - 20} 16 ${top - 20} 18 ${top + 3}Z`, '#f0c95f'); c.fillStyle = '#c9402f'; c.fillRect(-18, top - 4, 36, 5); }
    else { path(c, `M20 ${top + 34} L30 ${top + 30} L30 ${top - 14}`, '', '#ff8a2a', 5); rr(c, -25, top + 7, 46, 22, 9); line(c, '#1f8fd0', 4); }
    c.restore();
    if (z.max > 1 && z.hp > 0) { const n = z.max, x0 = z.position.x - (n - 1) * 9, y0 = z.position.y - h / 2 - (z.zk === 'trum' ? 80 : z.zk === 'noi' && z.hp > 1 ? 44 : 32); for (let i = 0; i < n; i++) { path(c, `M${x0 + i * 18} ${y0 + 6} c-12 -8 -6 -16 0 -9 c6 -7 12 1 0 9z`, i < z.hp ? '#ff3f5e' : 'rgba(255,255,255,.6)', '#fff', 2); } }
  }

  // ---------- Gối. Vẽ quanh gốc toạ độ, cỡ w x h ----------
  const THAN = (c, w, h, p = .16) => { const x = w / 2, y = h / 2, q = Math.min(w, h) * p; c.beginPath(); c.moveTo(-x, -y); c.quadraticCurveTo(0, -y + q * .2 - q, x, -y); c.quadraticCurveTo(x - q, 0, x, y); c.quadraticCurveTo(0, y + q * .8, -x, y); c.quadraticCurveTo(-x + q, 0, -x, -y); c.closePath(); };
  const mat = (c, x, y, s = 1, kieu = 0) => { if (kieu === 1) path(c, `M${x - 11 * s} ${y} q4 ${5 * s} ${8 * s} 0 M${x + 3 * s} ${y} q4 ${5 * s} ${8 * s} 0`, '', INK, 2.4 * s); else { el(c, x - 7 * s, y, 3 * s, 3.8 * s); fill(c, INK); el(c, x + 7 * s, y, 3 * s, 3.8 * s); fill(c, INK); el(c, x - 6 * s, y - 1.4 * s, 1.1 * s); fill(c, '#fff'); el(c, x + 8 * s, y - 1.4 * s, 1.1 * s); fill(c, '#fff'); } path(c, `M${x - 4 * s} ${y + 7 * s} q${4 * s} ${4 * s} ${8 * s} 0`, '', INK, 2.2 * s); el(c, x - 13 * s, y + 6 * s, 3 * s, 2 * s); fill(c, 'rgba(255,90,110,.5)'); el(c, x + 13 * s, y + 6 * s, 3 * s, 2 * s); fill(c, 'rgba(255,90,110,.5)'); };
  const G = {
    cuibap(c, w, h) { path(c, `M${-w * .5} 0 C${-w * .4} ${-h * .55} ${w * .2} ${-h * .6} ${w * .5} 0 C${w * .2} ${h * .6} ${-w * .4} ${h * .55} ${-w * .5} 0Z`, '#ffd23c', '#a86a00', 2.5); c.fillStyle = '#eba915'; for (let i = -3; i < 5; i++) for (let j = -1; j < 2; j++) { el(c, i * 6.5 + (j % 2 ? 3 : 0), j * 10, 2.6, 3.4); c.fill(); } path(c, `M${-w * .5} 0 C${-w * .35} ${-h * .75} ${-w * .05} ${-h * .6} ${w * .02} ${-h * .3} C${-w * .1} ${-h * .1} ${-w * .3} 0 ${-w * .5} 0Z M${-w * .5} 0 C${-w * .35} ${h * .75} ${-w * .05} ${h * .6} ${w * .02} ${h * .3} C${-w * .1} ${h * .1} ${-w * .3} 0 ${-w * .5} 0Z`, '#59b34a', '#2f7a2c', 2); mat(c, w * .14, -2, .85); },
    xep(c, w, h) { THAN(c, w, h, .5); fill(c, '#cfd6cf'); line(c, '#6f7a70', 2.5); path(c, `M${-w * .3} ${-h * .2} q8 6 4 14 M${w * .28} ${-h * .25} q-8 6 -3 12`, '', '#98a398', 2.5); mat(c, 0, -1, .85, 1); },
    rom(c, w, h) { THAN(c, w, h); fill(c, '#e8bf58'); line(c, '#8f6a1c', 2.5); path(c, `M${-w * .5} -8 l-9 -5 M${-w * .5} 4 l-10 3 M${w * .5} -6 l9 -6 M${w * .5} 8 l8 5 M-18 -15 l8 6 M14 -16 l-7 7 M-20 14 l9 -4 M20 12 l-8 -2`, '', '#b0811f', 3); mat(c, 0, -1); },
    va(c, w, h) { THAN(c, w, h); fill(c, '#e8825e'); line(c, '#8c3b22', 2.5); c.save(); c.rotate(-.12); c.fillStyle = '#5aa9c9'; c.fillRect(-w * .42, -h * .4, 22, 19); c.strokeStyle = '#fff'; c.setLineDash([4, 3]); c.lineWidth = 1.8; c.strokeRect(-w * .42, -h * .4, 22, 19); c.fillStyle = '#ffd45c'; c.fillRect(w * .13, h * .08, 19, 17); c.strokeRect(w * .13, h * .08, 19, 17); c.restore(); mat(c, 0, 0); },
    om(c, w, h) { rr(c, -w / 2, -h / 2, w, h, h / 2); fill(c, '#7fb8f0'); c.save(); c.clip(); c.fillStyle = '#fff'; for (let i = -3; i < 4; i++) c.fillRect(i * 16 - 3, -h, 6, h * 2); c.restore(); rr(c, -w / 2, -h / 2, w, h, h / 2); line(c, '#2f5f96', 2.5); el(c, 0, 0, 20, 14); fill(c, '#d9ecff'); mat(c, 0, -2, .9); },
    cuu(c, w, h) { c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * T / 10, x = Math.cos(a) * w * .36, y = Math.sin(a) * h * .34; c.moveTo(x + 13, y); c.arc(x, y, 13, 0, T); } line(c, '#8a8399', 5); c.fill(); el(c, 0, 0, w * .36, h * .34); c.fill(); el(c, 0, 2, 16, 14); fill(c, '#57506b'); el(c, -17, -3, 7, 4, .4); fill(c, '#57506b'); el(c, 17, -3, 7, 4, -.4); fill(c, '#57506b'); el(c, -6, 0, 4); fill(c, '#fff'); el(c, 6, 0, 4); fill(c, '#fff'); el(c, -5, 1, 2); fill(c, INK); el(c, 7, 1, 2); fill(c, INK); },
    dua(c, w, h) { el(c, 0, 0, w / 2, h / 2); fill(c, '#3aa64b'); c.save(); c.clip(); for (let i = -2; i < 3; i++) path(c, `M${i * 14} ${-h} q-8 ${h * .5} 0 ${h} q8 ${h * .5} 0 ${h}`, '', '#1d6b33', 6); c.restore(); el(c, 0, 0, w / 2, h / 2); line(c, '#12472a', 2.5); el(c, 0, 2, 20, 16); fill(c, '#ff5a5f'); mat(c, 0, 0, 1); },
    camap(c, w, h) { path(c, `M${-w * .5} ${-h * .5} L${-w * .3} 0 L${-w * .5} ${h * .5} L${-w * .2} ${h * .28} C${w * .2} ${h * .62} ${w * .5} ${h * .3} ${w * .52} 0 C${w * .5} ${-h * .4} ${w * .2} ${-h * .6} ${-w * .2} ${-h * .28}Z`, '#6d9fc0', '#2d556f', 2.5); path(c, `M-6 ${-h * .42} L2 ${-h * .85} L16 ${-h * .42}Z`, '#6d9fc0', '#2d556f', 2.5); path(c, `M${-w * .15} ${h * .22} C${w * .2} ${h * .5} ${w * .45} ${h * .25} ${w * .48} ${h * .08} Q${w * .1} ${h * .12} ${-w * .15} ${h * .22}Z`, '#eaf6fb'); path(c, `M6 5 l4 6 4 -6 4 6 4 -6 4 6 3 -7`, '#fff', '#2d556f', 1.8); el(c, 14, -5, 3.6); fill(c, INK); el(c, 15, -6, 1.2); fill(c, '#fff'); },
    loxo(c, w, h) { THAN(c, w, h * .55); c.save(); c.translate(0, -h * .24); THAN(c, w, h * .5); fill(c, '#ff9a3c'); line(c, '#a34a00', 2.5); mat(c, 0, -2, .8); c.restore(); path(c, `M-16 4 l32 5 l-32 5 l32 5 l-32 5`, '', '#7b8fa3', 4.5); rr(c, -w * .42, h * .36, w * .84, 8, 4); fill(c, '#ff9a3c'); line(c, '#a34a00', 2); },
    sinhba(c, w, h) { [[-15, 7, '#ff7f9f'], [15, 7, '#5cc3ef'], [0, -7, '#ffd23c']].forEach(([x, y, m]) => { c.save(); c.translate(x, y); THAN(c, w * .56, h * .66); fill(c, m); line(c, INK, 2.2); mat(c, 0, -1, .58); c.restore(); }); },
    tenlua(c, w, h) { path(c, `M${-w * .42} ${-h * .3} L${-w * .55} ${-h * .55} L${-w * .15} ${-h * .4} M${-w * .42} ${h * .3} L${-w * .55} ${h * .55} L${-w * .15} ${h * .4}`, '#e0383e', '#7a1520', 2); path(c, `M${-w * .44} ${-h * .36} C0 ${-h * .6} ${w * .35} ${-h * .4} ${w * .54} 0 C${w * .35} ${h * .4} 0 ${h * .6} ${-w * .44} ${h * .36}Z`, '#f4f6fa', '#50607a', 2.5); path(c, `M${w * .26} ${-h * .37} Q${w * .44} ${-h * .22} ${w * .54} 0 Q${w * .44} ${h * .22} ${w * .26} ${h * .37} Q${w * .18} 0 ${w * .26} ${-h * .37}Z`, '#e0383e'); el(c, -2, 0, 12); fill(c, '#5cc3ef'); line(c, '#50607a', 2.5); mat(c, -2, -1, .65); rr(c, -w * .52, -h * .26, 7, h * .52, 3); fill(c, '#50607a'); },
    voi(c, w, h) { el(c, -w * .36, -4, 15, 19); fill(c, '#7d92b8'); line(c, '#42557c', 2.2); el(c, w * .36, -4, 15, 19); fill(c, '#7d92b8'); line(c, '#42557c', 2.2); el(c, 0, 0, w * .36, h * .46); fill(c, '#9fb3d6'); line(c, '#42557c', 2.5); path(c, `M0 4 q-2 12 2 18 q6 5 9 -2`, '', '#42557c', 11); path(c, `M0 4 q-2 12 2 18 q6 5 9 -2`, '', '#9fb3d6', 7.5); el(c, -9, -5, 3, 3.8); fill(c, INK); el(c, 9, -5, 3, 3.8); fill(c, INK); el(c, -15, 4, 3.5, 2.4); fill(c, '#ff9fb0'); el(c, 15, 4, 3.5, 2.4); fill(c, '#ff9fb0'); },
    bom(c, w, h) { el(c, 0, 3, w * .43, h * .43); fill(c, '#3a3550'); line(c, '#15121f', 2.5); el(c, -9, -8, 8, 5, -.6); fill(c, 'rgba(255,255,255,.35)'); rr(c, -7, -h * .5, 14, 9, 3); fill(c, '#8a83a8'); path(c, `M0 ${-h * .5} q6 -10 14 -7`, '', '#d9b27a', 3.5); star(c, 15, -h * .5 - 8, 8); fill(c, '#ffc928'); el(c, -7, 2, 5); fill(c, '#fff'); el(c, 7, 2, 5); fill(c, '#fff'); el(c, -6, 3, 2.4); fill(c, INK); el(c, 6, 3, 2.4); fill(c, INK); path(c, 'M-12 -6 l8 3 M12 -6 l-8 3', '', '#fff', 2.4); path(c, 'M-5 13 q5 -4 10 0', '', '#fff', 2.4); },
    bang(c, w, h) { THAN(c, w, h); fill(c, '#a6e6ff'); line(c, '#2a86b8', 2.5); poly(c, -w * .5, -h * .5, 0, -h * .56, -w * .3, h * .1); fill(c, 'rgba(255,255,255,.6)'); for (let i = 0; i < 3; i++) { c.save(); c.translate(0, -h * .38); c.rotate(i * T / 6); path(c, 'M-8 0 H8', '', '#fff', 3); c.restore(); } mat(c, 0, 1, 1); path(c, `M${-w * .3} ${h * .5} l4 10 4 -9 M${w * .1} ${h * .55} l4 11 5 -11`, '#d9f5ff'); },
    namcham(c, w, h) { path(c, `M${-w * .46} ${-h * .5} L${-w * .16} ${-h * .5} L${-w * .16} 2 A${w * .16} ${w * .16} 0 0 0 ${w * .16} 2 L${w * .16} ${-h * .5} L${w * .46} ${-h * .5} L${w * .46} 2 A${w * .46} ${h * .48} 0 0 1 ${-w * .46} 2Z`, '#e8384a', '#7d1020', 2.5); c.fillStyle = '#eef2f7'; c.fillRect(-w * .45, -h * .49, w * .28, 11); c.fillRect(w * .17, -h * .49, w * .28, 11); mat(c, 0, 14, .75); },
    sam(c, w, h) { c.beginPath(); [[-16, 4, 15], [0, -6, 19], [17, 3, 15], [0, 8, 16]].forEach(e => { c.moveTo(e[0] + e[2], e[1]); c.arc(e[0], e[1], e[2], 0, T); }); line(c, '#2c2352', 5); fill(c, '#6d63b5'); path(c, 'M4 8 L-8 26 L1 26 L-4 40 L14 20 L5 20 L10 8Z', '#ffe04a', '#a86a00', 2); mat(c, 0, -5, .95); },
    rong(c, w, h) { path(c, `M${-w * .2} ${-h * .3} L${-w * .5} ${-h * .8} L${-w * .42} ${-h * .1}Z M${-w * .5} 6 L${-w * .72} -6 L${-w * .62} 14Z`, '#ffb02e', '#8f1d10', 2); THAN(c, w * .92, h * .86); fill(c, '#f0432c'); line(c, '#8f1d10', 2.5); el(c, w * .12, h * .16, w * .24, h * .22); fill(c, '#ffcf5a'); path(c, `M-4 ${-h * .42} l5 -13 6 12 6 -13 6 12 6 -10 2 11`, '#ffb02e', '#8f1d10', 2); mat(c, w * .12, -4, 1.1); path(c, `M${w * .46} 6 q12 -8 20 2 q-8 0 -8 6 q-8 -2 -12 -2z`, '#ffb02e'); },
    cauvong(c, w, h) { THAN(c, w, h); fill(c, '#fff'); c.save(); c.clip(); ['#ff4d5e', '#ff9a3c', '#ffe04a', '#54c45e', '#38a5ee', '#8a5fe0'].forEach((m, i) => { el(c, 0, h * .55, w * .62 - i * 6, h * 1.0 - i * 6); fill(c, m); }); el(c, 0, h * .55, w * .62 - 36, h - 36); fill(c, '#fff'); c.restore(); THAN(c, w, h); line(c, '#5b4a8a', 2.5); mat(c, 0, 10, .9); },
    thienha(c, w, h) { el(c, 0, 0, w * .44, h * .46); const g = c.createRadialGradient(0, 0, 3, 0, 0, w * .46); g.addColorStop(0, '#ff9be0'); g.addColorStop(.4, '#6a3fc0'); g.addColorStop(1, '#17124a'); fill(c, g); line(c, '#0b0826', 2.5); path(c, `M0 0 q14 -14 20 4 M0 0 q-14 14 -20 -4`, '', 'rgba(255,255,255,.55)', 3); [[-14, -14, 3], [12, -17, 2.4], [18, 12, 3], [-17, 13, 2.2]].forEach(s => { star(c, ...s); fill(c, '#fff6cf'); }); c.save(); c.rotate(-.35); el(c, 0, 0, w * .62, h * .16); line(c, '#ffd45c', 4); c.restore(); el(c, -7, -1, 4.6); fill(c, '#fff'); el(c, 7, -1, 4.6); fill(c, '#fff'); el(c, -7, 0, 2.4); fill(c, INK); el(c, 7, 0, 2.4); fill(c, INK); },
    vua(c, w, h) { THAN(c, w, h); fill(c, '#8f1f4f'); line(c, '#470a25', 2.5); THAN(c, w * .8, h * .74); line(c, '#ffc928', 3); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { el(c, a * w * .5, b * h * .5, 5.5); fill(c, '#ffc928'); }); path(c, `M-19 ${-h * .42} L-23 ${-h * .86} L-9 ${-h * .62} L0 ${-h * .98} L9 ${-h * .62} L23 ${-h * .86} L19 ${-h * .42}Z`, '#ffc928', '#8f5a00', 2.2); el(c, 0, -h * .56, 4); fill(c, '#38c5e0'); mat(c, 0, 1, 1, 1); },
  };
  function goi(c, id, w, h, x = 0, y = 0, a = 0) { const p = LoiChoi.byId[id], k = w / p.w; c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k); G[id](c, p.w, p.h); c.restore(); }
  const cache = {};
  function icon(id, px = 96) { // canvas tĩnh cho giao diện
    const n = document.createElement('canvas'), p = LoiChoi.byId[id]; n.width = n.height = px * 2; const c = n.getContext('2d'), k = px * 2 / (Math.max(p.w, p.h) * 1.5); c.translate(px, px + px * .1); c.scale(k, k); goi(c, id, p.w, p.h); return n;
  }
  const iconURL = id => cache[id] ||= icon(id).toDataURL();

  // ---------- Ná và em bé ----------
  function na(c, S, pull, id, t, ready) {
    const px = S.x + pull.x, py = S.y + pull.y;
    // em bé mặc đồ ngủ đứng cạnh ná
    c.save(); c.translate(128, GR); const nh = Math.sin(t * 2.2) * 2, tay = ready ? Math.max(-46, Math.min(20, pull.x * .3)) : 0;
    el(c, 4, 3, 56, 9); fill(c, 'rgba(0,0,0,.18)'); rr(c, -24, -30, 21, 30, 8); fill(c, '#2a6fb8'); rr(c, 5, -30, 21, 30, 8); fill(c, '#245f9e'); rr(c, -29, -9, 28, 11, 6); fill(c, '#ff8a2a'); rr(c, 4, -9, 28, 11, 6); fill(c, '#ff8a2a');
    path(c, `M-22 ${-92 + nh} L${-46 + tay * .3} ${-62 + nh}`, '', '#245f9e', 15);
    rr(c, -31, -108 + nh, 62, 84, 22); fill(c, '#3c8ada'); c.save(); c.clip(); c.fillStyle = '#2a6fb8'; c.fillRect(17, -120, 20, 110); [[-16, -88], [4, -74], [-12, -54], [10, -44]].forEach(e => { star(c, e[0], e[1] + nh, 7); fill(c, '#ffe04a'); }); c.restore();
    path(c, `M20 ${-90 + nh} L${62 + tay} ${-100 + nh - pull.y * .08}`, '', '#3c8ada', 15); el(c, 66 + tay, -101 + nh - pull.y * .08, 9); fill(c, '#ffd0a6');
    c.translate(0, nh * 1.4); rr(c, -36, -178, 72, 70, 32); fill(c, '#ffd0a6'); el(c, -36, -140, 7, 9); fill(c, '#f2b684'); path(c, 'M-38 -146 C-44 -196 -10 -206 14 -196 C42 -190 42 -160 36 -148 C30 -168 14 -172 4 -166 C-10 -158 -30 -166 -38 -146Z', '#4a2a1c'); path(c, 'M2 -198 q4 -14 16 -12 q-10 4 -6 14z', '#4a2a1c');
    el(c, 6, -140, 4, 5.4); fill(c, INK); el(c, 26, -140, 4, 5.4); fill(c, INK); el(c, 7.5, -142, 1.5); fill(c, '#fff'); el(c, 27.5, -142, 1.5); fill(c, '#fff'); path(c, ready && Math.hypot(pull.x, pull.y) > 30 ? 'M11 -126 q6 9 12 0z' : 'M10 -126 q7 7 14 0', '#8f2f3a', '#8f2f3a', 3); el(c, -3, -129, 6, 4); fill(c, 'rgba(255,100,110,.4)'); el(c, 33, -129, 5, 4); fill(c, 'rgba(255,100,110,.4)'); c.restore();
    // ná
    el(c, S.x, GR + 3, 46, 8); fill(c, 'rgba(0,0,0,.18)');
    const day = (x, y) => { c.beginPath(); c.moveTo(x, y); c.lineTo(px - (ready ? 16 : 0), py + 6); line(c, '#6b1f2c', 11); c.beginPath(); c.moveTo(x, y); c.lineTo(px - (ready ? 16 : 0), py + 6); line(c, '#c9384c', 7); };
    path(c, `M${S.x + 2} ${GR - 90} Q${S.x + 34} ${GR - 120} ${S.x + 36} ${S.y - 6}`, '', '#6d3b1c', 21); day(S.x + 36, S.y - 2);
    if (id) { const p = LoiChoi.byId[id]; goi(c, id, p.w, p.h, px, py, ready ? Math.atan2(-pull.y, -pull.x || .01) * .6 : 0); }
    path(c, `M${S.x} ${GR} L${S.x} ${GR - 84} Q${S.x - 34} ${GR - 120} ${S.x - 36} ${S.y - 6}`, '', '#6d3b1c', 26); path(c, `M${S.x - 1} ${GR - 3} L${S.x - 1} ${GR - 84} Q${S.x - 35} ${GR - 120} ${S.x - 37} ${S.y - 6}`, '', '#a8643a', 18); path(c, `M${S.x - 12} ${GR - 62} l24 6 m-24 6 l24 6`, '', '#ffd45c', 6); day(S.x - 36, S.y - 2);
  }
  return { nen, khoi, zombie, goi, iconURL, na, star, el, rr, fill, line, path, T };
})();
