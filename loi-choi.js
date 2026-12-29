// Lối chơi: danh sách gối, tạo màn, vật lý. Không vẽ gì ở đây, nên chạy được cả trong Node để chơi thử tự động.
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./matter.min.js'));
  else root.LoiChoi = make(root.Matter);
})(typeof self !== 'undefined' ? self : this, function (M) {
  const { Engine, Bodies, Body, Composite, Events } = M;

  // ---------- Kho gối ----------
  // rate: phần trăm rớt gối của cả cấp độ sau khi thắng 3 sao. use: số lần dùng trong một màn (0 là không giới hạn).
  const TIERS = [
    { name: 'Cùi bắp', rate: 15, use: 0, c: '#8a6a3b', bg: '#f3dfae' },
    { name: 'Thường', rate: 11, use: 0, c: '#2f7d4a', bg: '#c9ecc4' },
    { name: 'Hiếm', rate: 8, use: 3, c: '#1f6fc4', bg: '#bfe0ff' },
    { name: 'Sử thi', rate: 5, use: 2, c: '#c2357e', bg: '#ffc9e0' },
    { name: 'Huyền thoại', rate: 2, use: 1, c: '#c25a00', bg: '#ffd45c' },
  ];
  // w,h: cỡ gối. m: độ nặng. v: độ nhanh. b: độ nảy. p: sức đánh. ab: phép.
  const P = [
    ['cuibap', 'Gối Cùi Bắp', 0, { w: 58, h: 40, m: 1, v: 1, b: .25, p: 1 }, '', 'Gối đầu tiên của bé, ném là trúng.'],
    ['xep', 'Gối Xẹp', 0, { w: 62, h: 32, m: .8, v: 1.08, b: .15, p: 1 }, '', 'Mỏng dẹp nên bay nhanh hơn một chút.'],
    ['rom', 'Gối Rơm', 0, { w: 56, h: 46, m: 1.1, v: 1, b: .1, p: 1 }, '', 'Không nảy, rơi đâu nằm đó.'],
    ['va', 'Gối Vá', 0, { w: 60, h: 50, m: 1.25, v: .98, b: .3, p: 1 }, '', 'Vá nhiều lớp nên nặng tay hơn.'],
    ['om', 'Gối Ôm', 1, { w: 96, h: 38, m: 1.3, v: 1, b: .3, p: 1 }, '', 'Dài thượt, quét được cả hàng.'],
    ['cuu', 'Gối Cừu Bông', 1, { w: 58, h: 50, m: 1.1, v: 1.02, b: .8, p: 1 }, '', 'Nảy tưng tưng nhiều lần.'],
    ['dua', 'Gối Dưa Hấu', 1, { w: 66, h: 58, m: 1.9, v: .97, b: .15, p: 2 }, '', 'Nặng trịch, đánh mạnh gấp đôi.'],
    ['camap', 'Gối Cá Mập', 1, { w: 74, h: 42, m: 1.3, v: 1.15, b: .2, p: 2 }, '', 'Lao nhanh, cắn mạnh gấp đôi.'],
    ['loxo', 'Gối Lò Xo', 2, { w: 56, h: 52, m: 1.4, v: 1.05, b: 1.02, p: 2 }, '', 'Nảy liên tục không chịu dừng.'],
    ['sinhba', 'Gối Sinh Ba', 2, { w: 58, h: 46, m: 1.3, v: 1.05, b: .3, p: 1 }, 'split', 'Đang bay thì tách thành ba gối.'],
    ['tenlua', 'Gối Tên Lửa', 2, { w: 70, h: 42, m: 1.5, v: 1, b: .2, p: 2 }, 'boost', 'Đang bay thì phụt lửa lao thẳng tới zombie.'],
    ['voi', 'Gối Voi', 2, { w: 66, h: 58, m: 1.8, v: 1, b: .1, p: 3 }, 'slam', 'Tới trên đầu zombie thì dậm thẳng xuống.'],
    ['bom', 'Gối Bom Lông', 3, { w: 58, h: 56, m: 1.4, v: 1, b: .2, p: 2 }, 'bomb', 'Chạm là nổ tung lông vũ.'],
    ['bang', 'Gối Băng', 3, { w: 58, h: 50, m: 1.4, v: 1.03, b: .2, p: 2 }, 'ice', 'Đóng băng mọi thứ xung quanh, chạm nhẹ là vỡ.'],
    ['namcham', 'Gối Nam Châm', 3, { w: 58, h: 52, m: 1.5, v: 1.03, b: .3, p: 3 }, 'home', 'Tự bẻ lái bay tới zombie.'],
    ['sam', 'Gối Sấm Sét', 3, { w: 60, h: 48, m: 1.4, v: 1.08, b: .2, p: 2 }, 'bolt', 'Gọi sét đánh ba zombie gần nhất.'],
    ['rong', 'Gối Rồng Lửa', 4, { w: 78, h: 54, m: 1.8, v: 1.15, b: .1, p: 4 }, 'pierce', 'Bay xuyên qua mọi bức tường.'],
    ['cauvong', 'Gối Cầu Vồng', 4, { w: 62, h: 52, m: 1.5, v: 1.05, b: .3, p: 3 }, 'rainbow', 'Tách thành năm gối, gối nào cũng tự tìm zombie.'],
    ['thienha', 'Gối Thiên Hà', 4, { w: 62, h: 58, m: 1.6, v: 1.03, b: .2, p: 3 }, 'hole', 'Hút tất cả lại một chỗ rồi nổ tung.'],
    ['vua', 'Gối Vua Ngủ', 4, { w: 68, h: 56, m: 1.7, v: 1.03, b: .2, p: 3 }, 'rain', 'Gọi một cơn mưa gối từ trên trời.'],
  ].map(a => ({ id: a[0], name: a[1], t: a[2], ...a[3], ab: a[4], d: a[5] }));
  const byId = Object.fromEntries(P.map(p => [p.id, p]));

  // Quay gối sau khi thắng 3 sao. Trúng cấp nào thì nhận một gối chưa có trong cấp đó; đủ cấp đó rồi thì không nhận gì.
  function roll(owned, rnd = Math.random) {
    let r = rnd() * 100;
    for (let t = 0; t < 5; t++) {
      if (r < TIERS[t].rate) { const a = P.filter(p => p.t === t && !owned.includes(p.id)); return a.length ? a[Math.floor(rnd() * a.length)].id : null; }
      r -= TIERS[t].rate;
    }
    return null;
  }

  // ---------- Tạo màn ----------
  const GROUND = 760, SLING = { x: 250, y: 575 }, PULL = 170, VMAX = 27, G = .2778, LEVELS = 60;
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const scene = lv => Math.floor((lv - 1) / 20); // 0 nhà, 1 vườn, 2 biển
  const boss = lv => lv % 20 === 0;

  // Khối ghép: trả về rộng w, các khối b [x, đáy cao, rộng, cao, chất], chỗ đứng s [x, cao, hợp zombie to].
  const MODS = {
    trong: () => ({ w: 110, b: [], s: [[0, 0, 1]] }),
    thung: (r, m) => { const n = 1 + (r() * 3 | 0); return { w: 120, b: Array.from({ length: n }, (_, i) => [0, i * 76, 84, 76, m()]), s: [[0, n * 76, 0]] }; },
    ban: (r, m) => ({ w: 210, b: [[-76, 0, 26, 108, m()], [76, 0, 26, 108, m()], [0, 108, 200, 26, 'go']], s: [[0, 0, 1], [-44, 134, 0], [44, 134, 0]] }),
    nha2: (r, m) => ({ w: 230, b: [[-86, 0, 28, 108, m()], [86, 0, 28, 108, m()], [0, 108, 216, 26, 'go'], [-72, 134, 26, 104, m()], [72, 134, 26, 104, m()], [0, 238, 190, 26, 'go']], s: [[0, 0, 1], [0, 134, 0], [0, 264, 0]] }),
    tuong: (r, m) => { const n = 2 + (r() * 2 | 0); return { w: 210, b: Array.from({ length: n }, (_, i) => [-62, i * 72, 72, 72, m()]), s: [[34, 0, 1], [-62, n * 72, 0]] }; },
    thap: (r, m) => ({ w: 250, b: [[-76, 0, 70, 66, m()], [0, 0, 70, 66, m()], [76, 0, 70, 66, m()], [-38, 66, 70, 66, m()], [38, 66, 70, 66, m()]], s: [[-38, 132, 0], [38, 132, 0]] }),
    ke: r => { const y = 190 + (r() * 3 | 0) * 60; return { w: 220, b: [[0, y, 210, 24, 'ke']], s: [[-55, y + 24, 0], [55, y + 24, 0], [0, 0, 1]] }; },
    cau: (r, m) => ({ w: 330, b: [[-120, 0, 76, 74, m()], [120, 0, 76, 74, m()], [-120, 74, 76, 74, m()], [120, 74, 76, 74, m()], [0, 148, 320, 26, 'go']], s: [[0, 0, 1], [-80, 174, 0], [0, 174, 1], [80, 174, 0]] }),
    phao: (r, m) => ({ w: 260, b: [[-92, 0, 60, 80, m()], [-92, 80, 60, 80, m()], [92, 0, 60, 80, m()], [92, 80, 60, 80, m()]], s: [[0, 0, 1], [-92, 160, 0], [92, 160, 0]] }),
  };
  const NZ = [1, 1, 2, 2, 2, 2, 3, 2, 3, 3, 2, 3, 3, 4, 3, 4, 3, 4, 4, 2];

  function design(lv) {
    const i = (lv - 1) % 20, sc = scene(lv), d = i / 19;
    let nz = NZ[i] + (sc && i > 1 && i < 19 && i % 3 === 0 ? 1 : 0) + (sc === 2 && i > 5 && i < 19 && i % 4 === 0 ? 1 : 0);
    if (sc && i < 2) nz = 2; nz = Math.min(5, nz);
    // Loại zombie: thường 1 mạng, đội nồi 2 mạng, mập 3 mạng, trùm 6 mạng.
    const hard = (sc * 14 + i) / 47, kinds = [];
    const pots = Math.round(nz * Math.min(.7, Math.max(0, hard * .75 - .06))), fats = hard > .45 && i % 3 === 1 ? 1 : 0;
    for (let k = 0; k < nz; k++) kinds.push(boss(lv) && !k ? 'trum' : k < fats ? 'map' : k < fats + pots ? 'noi' : 'thuong');
    for (let tr = 0; ; tr++) {
      const r = rng(lv * 7919 + tr * 104729);
      const mat = () => { const x = r(); return x < .62 - hard * .45 ? 'mem' : x < .97 - hard * .32 ? 'go' : 'cung'; };
      const names = lv === 1 ? ['trong'] : lv === 2 ? ['thung', 'trong'] : null;
      const pool = i < 5 ? ['thung', 'ban', 'trong', 'tuong', 'phao'] : ['thung', 'ban', 'nha2', 'tuong', 'thap', 'ke', 'cau', 'phao'];
      const mods = []; let W = 0; const lim = 330 + 410 * Math.min(1, .35 + d);
      if (names) names.forEach(n => { const m = MODS[n](r, mat); mods.push(m); W += m.w; });
      else { let used = ''; for (let g = 0; g < 12; g++) { const n = pool[r() * pool.length | 0]; if (used === n) continue; const m = MODS[n](r, mat); if (W + m.w > lim) continue; mods.push(m); W += m.w + 14; used = n; } }
      if (boss(lv)) { const m = { w: 190, b: [], s: [], boss: 1 }; mods.splice(mods.length > 1 ? 1 : mods.length, 0, m); W += m.w; }
      const blocks = [], slots = []; let bossAt = null;
      let x = 1545 - W - (i < 4 ? 170 : 40) * r(); if (lv === 1) x = 930; if (x < 660) x = 660;
      for (const m of mods) {
        const cx = x + m.w / 2; x += m.w + 14;
        m.b.forEach(b => blocks.push({ x: cx + b[0], y: GROUND - b[1] - b[3] / 2, w: b[2], h: b[3], mat: b[4] }));
        m.s.forEach(s => slots.push({ x: cx + s[0], y: GROUND - s[1], big: !!s[2] })); if (m.boss) bossAt = { x: cx, y: GROUND };
      }
      const bigs = kinds.filter(k => k === 'map').length, small = kinds.filter(k => k !== 'trum').length;
      if (lv === 1) slots.push({ x: cxl(slots) + 150, y: GROUND, big: true }, { x: cxl(slots) + 300, y: GROUND, big: true });
      if (lv === 2) slots.push({ x: slots[1].x + 130, y: GROUND, big: true });
      if (x > 1580 || slots.length < small + 2 || slots.filter(s => s.big).length < bigs) { if (tr < 400) continue; }
      return { lv, sc, blocks, slots, kinds, bossAt, pillows: throwsFor(lv, kinds), star: starsFor(lv, kinds) };
    }
  }
  const cxl = s => s[0].x;
  const HP = { thuong: 1, noi: 2, map: 3, trum: 6 }, SIZE = { thuong: [52, 78], noi: [52, 78], map: [82, 88], trum: [124, 136] };
  const load = kinds => kinds.reduce((a, k) => a + 1 + (HP[k] - 1) * .55, 0);
  const starsFor = (lv, kinds) => { const a = Math.max(1, Math.round(load(kinds) * 1.25 + .7)); return [a, a + 2]; }; // dùng tối đa bao nhiêu gối để được 3 sao, 2 sao
  const throwsFor = (lv, kinds) => starsFor(lv, kinds)[1] + 2;

  const MAT = { mem: { d: .0005, hp: 8, f: .8 }, go: { d: .0008, hp: 20, f: .7 }, cung: { d: .0013, hp: 44, f: .7 } };

  // ---------- Một ván ----------
  class Van {
    // seed: mỗi lần vào màn là một số mới nên zombie đứng chỗ khác. extra: gối tặng thêm khi thua nhiều lần.
    constructor(lv, seed, extra = 0) {
      this.L = design(lv); this.lv = lv; this.on = () => {}; this.t = 0; this.used = 0; this.total = this.L.pillows + extra; this.uses = {};
      this.eng = Engine.create({ positionIterations: 10, velocityIterations: 8 }); this.eng.gravity.y = 1;
      this.w = this.eng.world; this.rnd = rng(seed); this.blocks = []; this.zs = []; this.ps = []; this.jobs = []; this.holes = []; this.state = 'san'; this.cur = null; this.quiet = 0;
      const st = (x, y, w, h) => Bodies.rectangle(x, y, w, h, { isStatic: true, friction: .9, label: 'dat' });
      Composite.add(this.w, [st(900, GROUND + 60, 5200, 120)]);
      for (const b of this.L.blocks) {
        const ke = b.mat === 'ke', m = MAT[b.mat];
        const o = Bodies.rectangle(b.x, b.y, b.w, b.h, ke ? { isStatic: true, friction: .9 } : { density: m.d, friction: m.f, frictionStatic: 1.2, restitution: .02, chamfer: { radius: 3 } });
        Object.assign(o, { kind: 'khoi', mat: b.mat, bw: b.w, bh: b.h, hp: ke ? 1e9 : m.hp, max: ke ? 1e9 : m.hp }); this.blocks.push(o); Composite.add(this.w, o);
      }
      // Bốc ngẫu nhiên chỗ đứng cho từng zombie, zombie to được chọn chỗ trước. Hai zombie không đứng chồng lên nhau.
      const sl = this.L.slots.slice(); for (let i = sl.length - 1; i > 0; i--) { const j = this.rnd() * (i + 1) | 0; [sl[i], sl[j]] = [sl[j], sl[i]]; }
      const order = this.L.kinds.slice().sort((a, b) => HP[b] - HP[a]), put = [];
      for (const k of order) {
        const [w, h] = SIZE[k]; let s = this.L.bossAt;
        if (k !== 'trum') { let i = sl.findIndex(q => (k !== 'map' || q.big) && put.every(p => Math.abs(p.x - q.x) > (p.w + w) / 2 + 4 || Math.abs(p.y - q.y) > 100)); if (i < 0) continue; s = sl.splice(i, 1)[0]; }
        put.push({ x: s.x, y: s.y, w });
        const o = Bodies.rectangle(s.x, s.y - h / 2, w, h, { density: .001, friction: .8, frictionStatic: 1.5, restitution: .05, chamfer: { radius: 14 } });
        Object.assign(o, { kind: 'zom', zk: k, bw: w, bh: h, hp: HP[k], max: HP[k], cool: 0, look: this.rnd() * 1e6 | 0 }); this.zs.push(o); Composite.add(this.w, o);
      }
      Events.on(this.eng, 'collisionStart', e => this.hit(e));
      for (let i = 0; i < 40; i++) Engine.update(this.eng, 1000 / 120);
      this.live = true;
    }
    get left() { return this.total - this.used; }
    get stars() { const [a, b] = this.L.star; return this.used <= a ? 3 : this.used <= b ? 2 : 1; }
    // Số sao nếu thắng bằng gối kế tiếp
    get hope() { const [a, b] = this.L.star, u = this.used + (this.state === 'san' ? 1 : 0); return u <= a ? 3 : u <= b ? 2 : 1; }
    usesLeft(id) { const n = TIERS[byId[id].t].use; return n ? n - (this.uses[id] || 0) : Infinity; }

    // dx, dy: kéo ná bao nhiêu (đơn vị thế giới)
    throwIt(id, dx, dy) {
      if (this.state !== 'san' || this.left <= 0 || this.usesLeft(id) <= 0) return null;
      const v = launch(id, dx, dy); this.used++; this.uses[id] = (this.uses[id] || 0) + 1;
      this.cur = this.pillow(id, SLING.x, SLING.y, v.x, v.y); this.cur.main = true; this.state = 'bay'; this.since = this.t; this.touch = 0; this.on('nem', this.cur);
      return this.cur;
    }
    pillow(id, x, y, vx, vy, k = 1, sub = false) {
      const p = byId[id], o = Bodies.rectangle(x, y, p.w * k, p.h * k, { density: .00105 * p.m / Math.max(k, .7), friction: .5, frictionAir: 0, restitution: p.b, chamfer: { radius: Math.min(p.w, p.h) * k * .42 } });
      Object.assign(o, { kind: 'goi', id, p, k, sub, born: this.t, bw: p.w * k, bh: p.h * k, done: sub, touched: 0 });
      Body.setVelocity(o, { x: vx, y: vy }); Body.setAngularVelocity(o, .06 + p.v * .02); this.ps.push(o); Composite.add(this.w, o); return o;
    }
    drop(o, list) { Composite.remove(this.w, o); const i = list.indexOf(o); if (i >= 0) list.splice(i, 1); o.gone = true; }
    hurtZ(z, n, src) {
      if (z.gone || z.cool > this.t || !this.live) return; z.cool = this.t + 260; z.hp -= n; z.ouch = this.t;
      if (z.hp <= 0) { this.drop(z, this.zs); this.on('ngu', z); } else this.on('dau', z);
    }
    hurtB(b, n) { if (b.gone || b.isStatic || n <= 0 || !this.live) return; b.hp -= n; if (b.hp <= 0) { this.drop(b, this.blocks); this.on('vo', b); } }
    blast(x, y, r, push, dmg) {
      this.on('no', { x, y, r });
      for (const o of [...this.blocks, ...this.zs, ...this.ps]) {
        if (o.isStatic) continue; const dx = o.position.x - x, dy = o.position.y - y, d = Math.hypot(dx, dy) || 1, e = o.kind === 'zom' ? o.bw / 3 : 0; if (d - e > r) continue;
        const k = 1 - Math.max(0, d - e) / r * .7;
        if (o.kind === 'zom') this.hurtZ(o, dmg); else if (o.kind === 'khoi') this.hurtB(o, 46 * k);
        if (!o.gone) Body.setVelocity(o, { x: o.velocity.x + dx / d * push * k, y: o.velocity.y + dy / d * push * k - push * .35 * k });
      }
    }
    near(x, y, n = 1) { return this.zs.map(z => [Math.hypot(z.position.x - x, z.position.y - y), z]).sort((a, b) => a[0] - b[0]).slice(0, n).map(a => a[1]); }

    // Bé chạm màn hình khi gối đang bay, hoặc máy tự làm khi tới lúc
    cast(o = this.cur) {
      if (!o || o.gone || o.done) return false; const a = o.p.ab, { x, y } = o.position, v = o.velocity;
      if (a === 'split' || a === 'rainbow') {
        o.done = true; const n = a === 'split' ? 1 : 2;
        for (let i = -n; i <= n; i++) { if (!i) continue; const c = this.pillow(o.id, x, y + i * 26, v.x * (1 + i * .05), v.y + i * 2.6, .74, true); if (a === 'rainbow') c.home = true; }
        if (a === 'rainbow') o.home = true;
      } else if (a === 'boost') { o.done = true; const z = this.near(x, y)[0]; let dx = 1, dy = .12; if (z) { dx = z.position.x - x; dy = z.position.y - y; } const d = Math.hypot(dx, dy) || 1; if (dx < 0) return false; Body.setVelocity(o, { x: dx / d * 34, y: dy / d * 34 }); o.nog = true; }
      else if (a === 'slam') { o.done = true; Body.setVelocity(o, { x: 0, y: 32 }); Body.setDensity(o, o.density * 1.8); }
      else if (a === 'home') { o.done = true; o.home = true; }
      else if (a === 'pierce') return false;
      else if (['bomb', 'ice', 'bolt', 'hole', 'rain'].includes(a)) return this.burst(o);
      else return false;
      this.on('phep', o); return true;
    }
    // Phép nổ ra khi chạm
    burst(o) {
      if (o.done) return false; o.done = true; const a = o.p.ab, { x, y } = o.position; this.on('phep', o);
      if (a === 'bomb') { this.jobs.push(() => { this.blast(x, y, 215, 13, 3); this.drop(o, this.ps); }); }
      else if (a === 'ice') this.jobs.push(() => { this.on('bang', { x, y, r: 235 }); for (const b of this.blocks) if (!b.isStatic && Math.hypot(b.position.x - x, b.position.y - y) < 260) { b.ice = true; b.hp = Math.min(b.hp, 1); } for (const z of [...this.zs]) if (Math.hypot(z.position.x - x, z.position.y - y) < 235 + z.bw / 3) this.hurtZ(z, 2); });
      else if (a === 'bolt') this.jobs.push(() => { for (const z of this.near(x, y, 3)) { this.on('set', { x: z.position.x, y: z.position.y }); z.cool = 0; this.hurtZ(z, 2); } });
      else if (a === 'hole') this.jobs.push(() => { this.holes.push({ x, y: Math.min(y, GROUND - 90), end: this.t + 1300, born: this.t }); this.drop(o, this.ps); });
      else if (a === 'rain') { const cx = this.near(x, y)[0]?.position.x ?? x; for (let i = 0; i < 9; i++) this.later(120 + i * 130, () => { const k = i % 3 === 0 && this.zs.length ? this.zs[this.rnd() * this.zs.length | 0].position.x : cx + (this.rnd() - .5) * 420; this.pillow('vua', k, -60, 0, 14, .7, true); }); this.busy = this.t + 1700; }
      return true;
    }
    later(ms, f) { (this.q ||= []).push([this.t + ms, f]); }

    hit(e) {
      if (!this.live) return;
      for (const pr of e.pairs) {
        const a = pr.bodyA.parent, b = pr.bodyB.parent, n = pr.collision.normal, va = a.velocity, vb = b.velocity;
        const v = Math.abs((va.x - vb.x) * n.x + (va.y - vb.y) * n.y), m = a.isStatic ? b.mass : b.isStatic ? a.mass : a.mass * b.mass / (a.mass + b.mass) * 1.35, imp = v * m;
        const g = a.kind === 'goi' ? a : b.kind === 'goi' ? b : null, o = g === a ? b : a;
        if (g) {
          if (g.p.ab === 'pierce' && !g.sub && o.kind && o.kind !== 'goi' && (g.cut = (g.cut || 0)) < 14) { pr.isActive = false; g.cut++; if (o.kind === 'zom') this.jobs.push(() => this.hurtZ(o, g.p.p)); else if (o.isStatic) continue; else this.jobs.push(() => this.hurtB(o, 999)); this.on('cham', { x: g.position.x, y: g.position.y, v: 10 }); continue; }
          if (o.kind === 'goi') continue;
          if (!g.touched) { g.touched = this.t; if (g.main) this.touch = this.t; if (['bomb', 'ice', 'bolt', 'hole', 'rain'].includes(g.p.ab)) this.burst(g); else g.done = true; } g.nog = false; if (o.kind !== 'zom') g.home = false;
          if (v > 2) this.on('cham', { x: g.position.x, y: g.position.y, v });
          if (o.kind === 'zom') { if (v > 2.2) { const p = g.p.p * (g.sub && g.p.p > 1 ? .67 : 1); this.jobs.push(() => this.hurtZ(o, v > 5 ? Math.max(1, Math.round(p)) : 1)); g.home = false; } }
          else if (o.kind === 'khoi') this.jobs.push(() => this.hurtB(o, (imp - 5) * (.75 + g.p.p * .25)));
          continue;
        }
        for (const [q, r] of [[a, b], [b, a]]) {
          if (q.kind === 'khoi') { if (imp > 26) this.jobs.push(() => this.hurtB(q, (imp - 22) * .55)); }
          else if (q.kind === 'zom') { const lim = q.zk === 'trum' ? 70 : q.zk === 'map' ? 40 : 21; if (imp > lim) this.jobs.push(() => this.hurtZ(q, imp > lim * 2.6 ? 2 : 1)); }
        }
        if (imp > 18) this.on('roi', { x: (a.isStatic ? b : a).position.x, imp });
      }
    }

    // Một nhịp 1/60 giây
    step() {
      for (let s = 0; s < 2; s++) {
        for (const o of this.ps) {
          if (o.nog) Body.applyForce(o, o.position, { x: 0, y: -o.mass * .001 });
          if (o.home) { const z = this.near(o.position.x, o.position.y)[0]; if (z) { const dx = z.position.x - o.position.x, dy = z.position.y - o.position.y, d = Math.hypot(dx, dy) || 1, sp = Math.max(17, Math.hypot(o.velocity.x, o.velocity.y)), k = .05; Body.setVelocity(o, { x: o.velocity.x * (1 - k) + dx / d * sp * k, y: o.velocity.y * (1 - k) + dy / d * sp * k - .1 }); } }
        }
        for (const h of this.holes) for (const o of [...this.blocks, ...this.zs]) { if (o.isStatic) continue; const dx = h.x - o.position.x, dy = h.y - o.position.y, d = Math.hypot(dx, dy); if (d < 380 && d > 12) Body.applyForce(o, o.position, { x: dx / d * o.mass * .0021, y: dy / d * o.mass * .0021 - o.mass * .0006 }); }
        Engine.update(this.eng, 1000 / 120);
        const j = this.jobs; this.jobs = []; for (const f of j) f();
      }
      this.t += 1000 / 60;
      if (this.q) { const go = this.q.filter(q => q[0] <= this.t); this.q = this.q.filter(q => q[0] > this.t); go.forEach(q => q[1]()); }
      for (const h of [...this.holes]) if (h.end <= this.t) { this.holes.splice(this.holes.indexOf(h), 1); this.blast(h.x, h.y, 330, 15, 3); }
      const c = this.cur;
      if (c && !c.gone && !c.done && !c.touched) { // tự ra phép đúng lúc cho bé nhỏ
        const a = c.p.ab, z = this.near(c.position.x, c.position.y)[0], dx = z ? z.position.x - c.position.x : 1e9;
        if ((a === 'split' && (dx < 330 || c.velocity.y > 5)) || (a === 'boost' && (dx < 480 || c.velocity.y > 3)) || (a === 'slam' && this.zs.some(z => Math.abs(z.position.x - c.position.x) < 20 && z.position.y > c.position.y)) || (a === 'home' && (dx < 620 || c.velocity.y > 2)) || (a === 'rainbow' && (dx < 520 || c.velocity.y > 2))) this.cast(c);
      }
      for (const o of [...this.ps]) { const { x, y } = o.position; if (x > 2300 || x < -500 || y > 1300 || (o.touched && this.t - o.touched > (o.p.b > .6 ? 4200 : 2600)) || this.t - o.born > 9000) { this.drop(o, this.ps); if (y < 1200 && x < 2000) this.on('tan', o); } }
      for (const z of [...this.zs]) if (z.position.x > 1900 || z.position.x < -200 || z.position.y > 1200) { z.cool = 0; this.hurtZ(z, 99); }
      for (const b of [...this.blocks]) if (b.position.x > 2200 || b.position.x < -400 || b.position.y > 1200) this.drop(b, this.blocks);
      this.judge();
    }
    judge() {
      if (this.state === 'thang' || this.state === 'thua') return;
      if (!this.zs.length) { this.state = 'thang'; this.on('thang'); return; }
      if (this.state !== 'bay') return;
      const dt = this.t - this.since, busy = this.holes.length || this.q?.length || this.busy > this.t, moving = [...this.blocks, ...this.zs].some(o => !o.isStatic && Math.hypot(o.velocity.x, o.velocity.y) > .9);
      if (busy) return;
      const next = this.touch ? this.t - this.touch > 1100 : !this.ps.includes(this.cur) || dt > 6000;
      if (!next) return;
      if (this.left > 0) { this.state = 'san'; this.on('san'); return; }
      this.quiet = moving || this.ps.length ? 0 : this.quiet + 1;
      if (this.quiet > 30 || dt > 11000) { this.state = 'thua'; this.on('thua'); }
    }
  }
  function launch(id, dx, dy) { const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / PULL), v = VMAX * (.25 + .75 * k) * byId[id].v; return { x: -dx / d * v, y: -dy / d * v, k }; }
  // Các điểm đường bay để vẽ chấm ngắm
  function path(id, dx, dy, n = 90) { const v = launch(id, dx, dy), a = []; let x = SLING.x, y = SLING.y; for (let i = 0; i < n && y < GROUND - 15; i++) { v.y += G; x += v.x; y += v.y; a.push([x, y]); } return a; }
  return { TIERS, P, byId, roll, design, Van, launch, path, scene, boss, SLING, GROUND, PULL, VMAX, G, LEVELS, HP, SIZE, rng };
});
