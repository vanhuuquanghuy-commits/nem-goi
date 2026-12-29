{
  const L = LoiChoi, $ = id => document.getElementById(id), cv = $('san'), c = cv.getContext('2d');
  const CANH = [{ n: 'Nhà', m: '#e0503f', mt: '#a83328' }, { n: 'Vườn', m: '#3fa650', mt: '#27743a' }, { n: 'Biển', m: '#168fb0', mt: '#0d6580' }], TUI = 6;
  const I = { lui: '<path d="M15 5l-7 7 7 7"/>', lai: '<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5"/>'.replace('2.500-5.800', '2.5-5.8'), to: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>', tat: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M17 10l4 4m0-4l-4 4"/>' };
  const ic = k => `<svg class="i" viewBox="0 0 24 24">${I[k]}</svg>`;
  const SAO = (co, k = 0) => `<svg class="sao${co ? ' co' : ''}" style="--k:${k}" viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.200 6.5L12 17.3 6.1 20.500l1.200-6.5L2.500 9.4l6.6-.9z"/></svg>`;
  const ba = n => [0, 1, 2].map(i => SAO(i < n, i)).join('');
  const img = id => `<img src="${Ve.iconURL(id)}" alt="">`;

  // ---------- Tiến độ: lưu ngay trên máy ----------
  const KEY = 'nem-goi-1'; const moi = () => ({ s: {}, own: ['cuibap'], bag: ['cuibap'], sel: 'cuibap', snd: true });
  let D = moi(), thu = null; // thu: bản tạm khi ba mẹ chơi thử, không lưu
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.s && Array.isArray(o.own)) { D = { ...moi(), ...o }; D.own = D.own.filter(i => L.byId[i]); if (!D.own.includes('cuibap')) D.own.unshift('cuibap'); D.bag = (D.bag || []).filter(i => D.own.includes(i)).slice(0, TUI); if (!D.bag.length) D.bag = ['cuibap']; } } catch {}
  const S = () => thu || D, save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch {} };
  const mo = lv => thu || lv === 1 || !!D.s[lv - 1] || !!D.s[lv], tong = () => Object.values(S().s).reduce((a, b) => a + b, 0);
  const next = () => { for (let i = 1; i <= L.LEVELS; i++) if (!S().s[i]) return i; return L.LEVELS; };

  // ---------- Khung nhìn ----------
  let VW = 0, VH = 0, K = 1, view = null, nen = null, nenK = '';
  function size() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); VW = r.width || innerWidth; VH = r.height || innerHeight; cv.width = VW * dpr; cv.height = VH * dpr;
    K = Math.min(VW / 1600, VH / 900); const w = VW / K, h = VH / K, dw = w - 1600, dh = h - 900; view = { x0: -dw / 2, x1: 1600 + dw / 2, y0: -dh * .68, y1: 900 + dh * .32 }; nenK = '';
  }
  const setT = (g, k = cv.width / VW * K) => g.setTransform(k, 0, 0, k, -view.x0 * k, -view.y0 * k);
  function veNen(sc) {
    const k = sc + '|' + cv.width + '|' + cv.height; if (k !== nenK) { nen ||= document.createElement('canvas'); nen.width = cv.width; nen.height = cv.height; const g = nen.getContext('2d'); setT(g); Ve.nen(g, sc, view); nenK = k; }
    c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(nen, 0, 0);
  }

  // ---------- Hiệu ứng ----------
  let FX = [], rung = 0; const R = (a, b) => a + Math.random() * (b - a);
  const fx = (k, x, y, o) => { if (FX.length < 260) FX.push({ k, x, y, vx: 0, vy: 0, g: 0, a: 0, va: 0, t: 0, life: .8, s: 10, ...o }); };
  const long = (x, y, n, m = '#fff') => { for (let i = 0; i < n; i++) fx('long', x, y, { vx: R(-330, 330), vy: R(-420, 60), g: 330, a: R(0, 6), va: R(-4, 4), life: R(.9, 1.8), s: R(9, 17), m }); };
  const no = (x, y, r, m) => fx('vong', x, y, { life: .4, s: r, m });
  function drawFX(dt) {
    FX = FX.filter(p => (p.t += dt) < p.life);
    for (const p of FX) {
      const q = p.t / p.life; p.vy += p.g * dt; if (p.k === 'long') { p.vx *= 1 - 1.6 * dt; p.vy = Math.min(p.vy, 110); } p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; c.save(); c.globalAlpha = Math.min(1, (1 - q) * 2); c.translate(p.x, p.y);
      if (p.k === 'long') { c.rotate(p.a); Ve.el(c, 0, 0, p.s, p.s * .36); Ve.fill(c, p.m); Ve.path(c, `M${-p.s} 0 H${p.s}`, '', 'rgba(60,40,60,.3)', 1.5); }
      else if (p.k === 'manh') { c.rotate(p.a); c.fillStyle = p.m; c.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); }
      else if (p.k === 'vong') { Ve.el(c, 0, 0, p.s * (.25 + .75 * Math.sqrt(q))); c.globalAlpha = (1 - q) * .75; Ve.fill(c, p.m || '#fff6cf'); }
      else if (p.k === 'khoi') { Ve.el(c, 0, 0, p.s * (.6 + q)); c.globalAlpha = (1 - q) * .8; Ve.fill(c, p.m || '#fff'); }
      else if (p.k === 'sao') { c.rotate(p.a); Ve.star(c, 0, 0, p.s); Ve.fill(c, p.m || '#ffc928'); }
      else if (p.k === 'z') { c.font = `800 ${p.s}px "Baloo 2",sans-serif`; c.fillStyle = '#fff'; c.strokeStyle = '#7a2030'; c.lineWidth = 7; c.lineJoin = 'round'; c.strokeText('Z', 0, 0); c.fillText('Z', 0, 0); }
      else if (p.k === 'set') { c.globalAlpha = 1 - q; Ve.path(c, p.d, '', '#fff6a0', 16); Ve.path(c, p.d, '', '#fff', 7); }
      c.restore();
    }
  }

  // ---------- Ván chơi ----------
  let man = 'nha', van = null, lv = 1, keo = null, sel = 'cuibap', lost = {}, tg = 0, acc = 0, lastT = 0, het = 0, thuKeo = false;
  const day = () => L.scene(van ? van.lv : Math.min(next(), 60));
  function vao(n) {
    lv = n; FX = []; van = new L.Van(n, Math.random() * 2 ** 31 | 0, Math.min(3, lost[n] || 0)); keo = null; het = 0; van.on = ev; const b = S().bag; sel = b.includes(S().sel) ? S().sel : b[0]; di('van'); hud();
  }
  function ev(k, o) {
    if (k === 'cham') { Am.play('cham', o.v); if (o.v > 5) long(o.x, o.y, Math.min(9, o.v / 2 | 0)); }
    else if (k === 'nem') { Am.play('nem'); hud(); }
    else if (k === 'vo') { Am.play('vo'); const m = { mem: '#d9a066', go: '#a5552f', cung: '#d2603f' }[o.mat]; for (let i = 0; i < 9; i++) fx('manh', o.position.x + R(-o.bw, o.bw) / 3, o.position.y + R(-o.bh, o.bh) / 3, { vx: R(-260, 260), vy: R(-330, 60), g: 1100, a: R(0, 6), va: R(-9, 9), s: R(9, 22), m: o.ice ? '#a6e6ff' : m, life: R(.5, 1) }); }
    else if (k === 'dau') { Am.play('dau'); for (let i = 0; i < 4; i++) fx('sao', o.position.x, o.position.y - o.bh / 2, { vx: R(-200, 200), vy: R(-260, -80), g: 500, va: 6, s: 12, life: .7 }); }
    else if (k === 'ngu') { Am.play('ngu'); const { x, y } = o.position; for (let i = 0; i < 7; i++) fx('khoi', x + R(-30, 30), y + R(-35, 35), { vx: R(-60, 60), vy: R(-90, 10), s: R(18, 36), life: R(.4, .8) }); long(x, y, 9, '#cfeeb8'); for (let i = 0; i < 3; i++) fx('z', x + i * 18, y - 20 - i * 12, { vy: -70, vx: 16, s: 34 + i * 13, life: 1.5 + i * .3 }); for (let i = 0; i < 5; i++) fx('sao', x, y, { vx: R(-260, 260), vy: R(-340, -60), g: 500, va: 5, s: 15, life: .9 }); }
    else if (k === 'no') { Am.play('no'); no(o.x, o.y, o.r); no(o.x, o.y, o.r * .6, '#ffb02e'); long(o.x, o.y, 34); rung = 14; }
    else if (k === 'bang') { Am.play('bang'); no(o.x, o.y, o.r, '#a6e6ff'); }
    else if (k === 'set') { Am.play('set'); let d = `M${o.x + 60} ${view.y0}`, n = 7; for (let i = 1; i <= n; i++) d += ` L${o.x + (i < n ? R(-45, 45) : 0)} ${view.y0 + (o.y - view.y0) * i / n}`; fx('set', 0, 0, { d, life: .4 }); no(o.x, o.y, 90, '#fff6a0'); rung = 8; }
    else if (k === 'phep') { Am.play('phep'); no(o.position.x, o.position.y, 60, '#ffe04a'); }
    else if (k === 'roi') { Am.play('roi'); }
    else if (k === 'tan') { for (let i = 0; i < 3; i++) fx('khoi', o.position.x + R(-15, 15), o.position.y + R(-10, 10), { s: R(12, 20), life: .5 }); }
    else if (k === 'san') { if (van.usesLeft(sel) <= 0) sel = S().bag.find(i => van.usesLeft(i) > 0) || 'cuibap'; hud(); }
    else if (k === 'thang') { het = van.t + 1100; $('khay').innerHTML = ''; }
    else if (k === 'thua') { het = van.t + 300; }
  }
  function hud() {
    $('tenman').textContent = 'Màn ' + lv; $('saohy').innerHTML = [0, 1, 2].map(i => SAO(i < van.hope)).join(''); $('con').innerHTML = img('cuibap') + '<span></span>'; $('con').lastChild.textContent = van.left;
    const bag = S().bag.some(i => van.usesLeft(i) > 0) ? S().bag : [...S().bag, 'cuibap'].slice(-TUI);
    $('khay').innerHTML = bag.map(i => { const p = L.byId[i], T = L.TIERS[p.t], n = van.usesLeft(i); return `<button data-g="${i}" aria-label="${p.name}" aria-pressed="${i === sel}" ${n <= 0 ? 'disabled' : ''} style="--n:${T.bg};--c:${T.c}">${img(i)}${n < 99 ? `<em>${n}</em>` : ''}</button>`; }).join('');
  }
  $('khay').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; sel = S().sel = b.dataset.g; if (!thu) save(); Am.play('bam'); hud(); };

  // Kéo ở đâu trên màn hình cũng được, tính theo quãng kéo
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / K, (e.clientY - r.top) / K]; };
  cv.addEventListener('pointerdown', e => {
    if (man !== 'van' || !van || !$('ketqua').hidden) return; e.preventDefault();
    if (van.state === 'bay') { van.cast(); return; } if (van.state !== 'san' || keo) return;
    const [x, y] = pt(e); keo = { id: e.pointerId, x, y, dx: 0, dy: 0, n: 0 }; try { cv.setPointerCapture(e.pointerId); } catch {}
  });
  cv.addEventListener('pointermove', e => { if (!keo || e.pointerId !== keo.id) return; const [x, y] = pt(e); let dx = x - keo.x, dy = y - keo.y; const d = Math.hypot(dx, dy); if (d > L.PULL) { dx *= L.PULL / d; dy *= L.PULL / d; } keo.dx = dx; keo.dy = dy; const b = Math.min(d, L.PULL) / 28 | 0; if (b !== keo.n) { keo.n = b; Am.play('keo'); } });
  const tha = e => { if (!keo || e.pointerId !== keo.id) return; const { dx, dy } = keo; keo = null; if (e.type === 'pointercancel' || Math.hypot(dx, dy) < 34 || !van || man !== 'van') return; thuKeo = true; van.throwIt(sel, dx, dy); };
  cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
  addEventListener('pointerdown', () => { if (Am.on) Am.start(); }, true); addEventListener('pointerup', () => { if (Am.on) Am.start(); }, true); // Safari chỉ cho phát tiếng khi chạm
  for (const n of ['gesturestart', 'contextmenu', 'dblclick']) document.addEventListener(n, e => e.preventDefault());

  function xong() {
    het = 0; const win = van.state === 'thang', st = van.stars, box = $('ketqua'), tt = thu; box.hidden = false;
    const cuoi = lv >= L.LEVELS;
    const nuts = (a) => `<div class="hang"><button class="nut" data-a="map">Bản đồ</button><button class="nut${a ? '' : ' chinh'}" data-a="lai">${a ? 'Chơi lại' : 'Thử lại nào'}</button>${a && !cuoi ? '<button class="nut chinh" data-a="tiep">Màn tiếp</button>' : ''}</div>`;
    if (!win) { lost[lv] = (lost[lv] || 0) + 1; Am.play('thua'); const them = lost[lv] <= 3; box.innerHTML = `<div class="hop"><h2>Hết gối rồi</h2><p>Zombie còn ${van.zs.length} con. ${them ? 'Lần tới bé được thêm một gối.' : 'Bé thử nhắm chỗ khác xem.'}</p>${nuts(false)}</div>`; return; }
    lost[lv] = 0; Am.play('thang'); for (let i = 0; i < st; i++) setTimeout(() => Am.play('sao'), 350 + i * 320);
    S().s[lv] = Math.max(S().s[lv] || 0, st); let g = null; if (st === 3) { g = L.roll(S().own); if (g) { S().own.push(g); if (S().bag.length < TUI) S().bag.push(g); } } if (!thu) save();
    box.innerHTML = `<div class="hop"><h2>${cuoi ? 'Bé thắng màn cuối rồi!' : ['', 'Qua màn rồi!', 'Giỏi quá!', 'Xuất sắc!'][st]}</h2><div class="bs">${ba(st)}</div><div id="oqua"></div>${nuts(true)}</div>`;
    const o = $('oqua'); if (st < 3) { o.innerHTML = `<p>Dùng ${van.L.star[0]} gối trở xuống thì được 3 sao và mở hộp quà.</p>`; return; }
    o.innerHTML = '<svg class="hopqua" viewBox="0 0 100 100"><path d="M14 44h72v46H14z" fill="#e0503f"/><path d="M66 44h20v46H66z" fill="#a83328"/><path d="M8 28h84v18H8z" fill="#ff7a5e"/><path d="M42 28h16v62H42z" fill="#ffc928"/><path d="M50 28C30 28 20 8 36 8c10 0 14 12 14 20 0-8 4-20 14-20 16 0 6 20-14 20z" fill="none" stroke="#ffc928" stroke-width="7"/></svg>';
    for (let i = 0; i < 6; i++) setTimeout(() => { if (!box.hidden) Am.play('lac'); }, 1150 + i * 130);
    setTimeout(() => { if (box.hidden || !o.isConnected || tt !== thu) return; if (g) { const p = L.byId[g], T = L.TIERS[p.t]; Am.play('qua', p.t); o.innerHTML = `<div class="qua moi" style="--n:${T.bg};--c:${T.c}">${img(g)}<div><small>${T.name}</small><b>${p.name}</b><span>${p.d}</span></div></div>`; } else o.innerHTML = '<p>Hộp quà lần này trống. Thắng 3 sao nữa để mở hộp khác nhé.</p>'; }, 2000);
  }
  $('ketqua').onclick = e => { const a = e.target.closest('button')?.dataset.a; if (!a) return; Am.play('bam'); $('ketqua').hidden = true; if (a === 'map') di('bando'); else vao(a === 'tiep' ? lv + 1 : lv); };

  // ---------- Các trang ----------
  let tab = 0;
  function di(m) {
    man = m; for (const i of ['nha', 'bando', 'kho', 'bame', 'van']) $(i).hidden = i !== m; $('ketqua').hidden = true; if (m !== 'van') { keo = null; }
    if (m === 'nha') { van = null; demo = null; $('mokho').innerHTML = img(S().own[S().own.length - 1]) + '<span>Kho gối</span>'; }
    if (m === 'bando') { tab = van ? L.scene(lv) : L.scene(next()); bando(); van = null; } if (m === 'kho') kho(); if (m === 'bame') bame();
  }
  function bando() {
    $('tongsao').innerHTML = SAO(1) + `<span>${tong()} / ${L.LEVELS * 3}</span>`; $('canh').innerHTML = CANH.map((k, i) => `<button role="tab" aria-selected="${i === tab}" data-t="${i}">${k.n}</button>`).join('');
    const nx = next(); $('luoi').innerHTML = Array.from({ length: 20 }, (_, i) => { const n = tab * 20 + i + 1, o = mo(n); return `<button class="lv${n === nx && o ? ' moi' : ''}" ${o ? '' : 'disabled'} data-lv="${n}" aria-label="Màn ${n}, ${S().s[n] || 0} sao" style="--m:${CANH[tab].m};--mt:${CANH[tab].mt}">${L.boss(n) ? '<svg class="vm" viewBox="0 0 40 28"><path d="M4 26L2 6l10 8 8-12 8 12 10-8-2 20z" fill="#ffc928" stroke="#a86a00" stroke-width="2" stroke-linejoin="round"/></svg>' : ''}<span>${n}</span>${o ? `<i>${ba(S().s[n] || 0)}</i>` : '<svg class="i" style="width:20px" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'}</button>`; }).join('');
  }
  $('canh').onclick = e => { const b = e.target.closest('button'); if (b) { tab = +b.dataset.t; Am.play('bam'); bando(); } };
  $('luoi').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) { Am.play('bam'); vao(+b.dataset.lv); } };
  function kho() {
    const s = S(); $('sogoi').textContent = `${s.own.length} / 20 gối`;
    $('dsgoi').innerHTML = `<div class="tui"><b>Túi mang đi</b>${Array.from({ length: TUI }, (_, i) => { const g = s.bag[i]; return g ? `<button class="o co" data-g="${g}" aria-label="Bỏ ${L.byId[g].name} ra khỏi túi" style="--c:${L.TIERS[L.byId[g].t].c}">${img(g)}</button>` : '<div class="o"></div>'; }).join('')}</div>` +
      L.TIERS.map((T, t) => `<div class="cap" style="--c:${T.c}"><h3>${T.name}</h3><span>${T.rate}% cơ hội nhận khi thắng 3 sao. ${T.use ? `Dùng ${T.use} lần mỗi màn.` : 'Dùng thoải mái.'}</span></div><div class="goi4" style="--n:${T.bg};--c:${T.c}">${L.P.filter(p => p.t === t).map(p => { const o = s.own.includes(p.id), b = s.bag.includes(p.id); return `<button class="the${o ? '' : ' khoa'}${b ? ' trong' : ''}" data-g="${p.id}" ${o ? '' : 'disabled'}>${img(p.id)}<b>${o ? p.name : 'Chưa có'}</b>${o ? `<span>${p.d}</span><small>${b ? 'Đang trong túi' : 'Chạm để mang theo'}</small>` : ''}</button>`; }).join('')}</div>`).join('');
  }
  $('dsgoi').onclick = e => { const b = e.target.closest('[data-g]'); if (!b || b.disabled) return; const s = S(), g = b.dataset.g, i = s.bag.indexOf(g); if (i >= 0) { if (s.bag.length > 1) s.bag.splice(i, 1); } else { if (s.bag.length >= TUI) s.bag.shift(); s.bag.push(g); s.sel = g; } if (!thu) save(); Am.play('bam'); const y = $('dsgoi').scrollTop; kho(); $('dsgoi').scrollTop = y; };
  let chac = 0;
  function bame() { $('thu').textContent = thu ? 'Tắt chơi thử' : 'Bật chơi thử'; chac = 0; $('xoa').textContent = 'Xoá để chơi lại từ đầu'; }
  $('thu').onclick = () => { thu = thu ? null : { s: {}, own: L.P.map(p => p.id), bag: ['cuibap', 'dua', 'sinhba', 'bom', 'rong', 'thienha'], sel: 'cuibap' }; Am.play('bam'); bame(); if (thu) di('bando'); };
  $('xoa').onclick = () => { if (!chac) { chac = 1; $('xoa').textContent = 'Bấm lần nữa để xoá hẳn'; return; } const snd = D.snd; D = { ...moi(), snd }; thu = null; lost = {}; save(); bame(); $('xoa').textContent = 'Đã xoá xong'; };
  const loa = () => { for (const i of ['tieng1', 'tieng2']) $(i).innerHTML = ic(D.snd ? 'to' : 'tat'); }; const bat = () => { D.snd = !D.snd; Am.set(D.snd); save(); loa(); }; $('tieng1').onclick = $('tieng2').onclick = bat;
  document.querySelectorAll('[data-ve]').forEach(b => { b.innerHTML = ic('lui'); b.onclick = () => { Am.play('bam'); di(b.dataset.ve); }; });
  $('thoat').innerHTML = ic('lui'); $('lai').innerHTML = ic('lai'); $('thoat').onclick = () => { Am.play('bam'); di('bando'); }; $('lai').onclick = () => { Am.play('bam'); vao(lv); };
  $('choi').onclick = () => { Am.play('bam'); if (!Object.keys(S().s).length && !thu) vao(1); else di('bando'); }; $('mokho').onclick = () => { Am.play('bam'); di('kho'); }; $('mobame').onclick = () => { Am.play('bam'); di('bame'); };

  // ---------- Vòng vẽ ----------
  let demo = null; const zd = (x, zk, look) => ({ position: { x, y: L.GROUND - L.SIZE[zk][1] * 1.45 / 2 }, angle: 0, bw: L.SIZE[zk][0] * 1.45, bh: L.SIZE[zk][1] * 1.45, zk, look, hp: 1, max: 1 });
  function frame(now) {
    requestAnimationFrame(frame); if (document.hidden) { lastT = now; return; } if (Math.abs(cv.clientWidth - VW) > 1 || Math.abs(cv.clientHeight - VH) > 1) size();
    const dt = Math.min(.05, (now - lastT) / 1000 || 0); lastT = now; tg += dt;
    if (van && man === 'van') { acc = Math.min(acc + dt, .06); while (acc >= 1 / 60) { van.step(); acc -= 1 / 60; if (het && van.t >= het) { xong(); } } }
    const sc = man === 'bando' ? tab : day(); veNen(sc); setT(c); if (rung > .3) { c.translate(R(-rung, rung), R(-rung, rung)); rung *= .88; }
    if (van && man === 'van') {
      for (const h of van.holes) { const s = Math.min(1, (van.t - h.born) / 200); for (let i = 5; i > 0; i--) { Ve.el(c, h.x, h.y, i * 26 * s, i * 23 * s, tg * 5 + i); Ve.fill(c, ['#17124a', '#3a2390', '#6a3fc0', '#c25fd0', '#ffb0e8'][i - 1]); } }
      for (const b of van.blocks) Ve.khoi(c, b, sc);
      for (const z of van.zs) { c.fillStyle = 'rgba(0,0,0,.14)'; if (z.position.y > L.GROUND - z.bh) { Ve.el(c, z.position.x, L.GROUND + 3, z.bw * .6, 7); c.fill(); } Ve.zombie(c, z, sc, tg, z.ouch && van.t - z.ouch < 450); }
      const ready = van.state === 'san'; let pull = keo ? { x: keo.dx, y: keo.dy } : { x: 0, y: 0 };
      if (keo && Math.hypot(keo.dx, keo.dy) >= 34) { const p = L.path(sel, keo.dx, keo.dy, Math.round(74 - lv * .5)); for (let i = 2; i < p.length; i += 3) { Ve.el(c, p[i][0], p[i][1], Math.max(4, 9.5 - i * .07)); Ve.fill(c, '#fff'); Ve.line(c, 'rgba(122,32,48,.55)', 2.5); } }
      const tay = !thuKeo && lv === 1 && ready && !keo; let q = 0; if (tay) { q = Math.min(1, (tg % 2.4) / 1.3); q = q * q * (3 - 2 * q); pull = { x: -125 * q, y: 42 * q }; const p = L.path(sel, pull.x || -1, pull.y, 60); if (q > .3) for (let i = 2; i < p.length; i += 3) { Ve.el(c, p[i][0], p[i][1], 7); Ve.fill(c, 'rgba(255,255,255,.8)'); } }
      Ve.na(c, L.SLING, pull, ready ? sel : null, tg, ready && (keo || tay));
      if (tay) { c.save(); c.translate(L.SLING.x + pull.x, L.SLING.y + pull.y + 14); Ve.path(c, 'M-8 0 V46 L-22 36 C-34 30 -40 42 -30 52 L-4 86 H34 C46 74 46 60 46 34 C46 24 32 24 32 34 C32 22 18 20 18 30 C18 18 4 18 6 28 V0 C6 -12 -8 -12 -8 0Z', '#fff', '#2b1b2e', 4); c.restore(); }
      for (const o of van.ps) { if (!o.touched && !o.sub && (o.p.t > 1)) fx('sao', o.position.x, o.position.y, { s: R(5, 11), life: .5, va: 5, m: ['', '', '#8fd6ff', '#ff9bcb', '#ffd45c'][o.p.t] }); Ve.goi(c, o.id, o.bw, o.bh, o.position.x, o.position.y, o.angle); }
    } else {
      demo ||= [zd(1130, 'thuong', 1), zd(1255, 'noi', 6), zd(1400, 'map', 3)]; if (man === 'nha') { demo.forEach((z, i) => { z.hp = i === 1 ? 2 : 1; Ve.zombie(c, z, sc, tg, false); }); Ve.na(c, L.SLING, { x: 0, y: 0 }, S().own[Math.floor(tg / 2) % S().own.length], tg, false); }
      else { c.fillStyle = 'rgba(43,27,46,.28)'; c.fillRect(view.x0, view.y0, view.x1 - view.x0, view.y1 - view.y0); }
    }
    drawFX(dt);
  }
  navigator.storage?.persist?.().catch(() => {}); Am.set(D.snd); size(); addEventListener('resize', size); loa(); di('nha'); document.fonts?.ready.then(() => { nenK = ''; }); requestAnimationFrame(frame);
  if ('serviceWorker' in navigator && /github\.io$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.__game = { get van() { return van; }, vao, di, get D() { return D; }, set sel(x) { sel = x; hud(); } }; // cho máy chơi thử
}
