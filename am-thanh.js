// Âm thanh tự tạo. Nhạc nền phát bằng thẻ audio vì iPad để chế độ im lặng sẽ chặn Web Audio nếu không có thẻ audio đang phát.
const Am = (() => {
  let ac, out, on = true, nhac, noiseBuf; const RATE = 22050;
  const f = n => 440 * 2 ** ((n - 69) / 12);
  function loop() { // 8 ô nhịp vui, 132 nhịp một phút
    const b = 60 / 132, N = Math.round(32 * b * RATE), d = new Float32Array(N);
    const note = (m, at, len, v, h) => { const a = at * b * RATE | 0, n = len * b * RATE * 1.5 | 0, w = 2 * Math.PI * f(m) / RATE; for (let i = 0; i < n; i++) { const e = Math.min(1, i / 90) * Math.exp(-i / (n * .3)); let y = Math.sin(w * i); if (h) y += .4 * Math.sin(w * 2 * i) + .18 * Math.sin(w * 4 * i); d[(a + i) % N] += y * e * v; } };
    const ch = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74], [60, 64, 67]];
    ch.forEach((c, i) => { [0, 2].forEach(k => note(c[k ? 2 : 0] - 24 + (k ? 0 : 0), i * 4 + k, .9, .3)); [1, 3].forEach(k => c.forEach(m => note(m, i * 4 + k, .3, .06, 1))); });
    [[76, 0], [79, 1], [76, 1.5], [72, 2], [74, 3], [77, 4], [81, 5], [77, 5.5], [72, 6], [74, 8], [79, 9], [74, 9.5], [71, 10], [74, 11], [72, 12], [76, 13], [79, 14], [76, 16], [72, 17], [76, 17.5], [69, 18], [71, 19], [72, 20], [77, 21], [81, 21.5], [79, 22], [77, 23], [74, 24], [71, 25], [74, 25.5], [79, 26], [77, 27], [76, 28], [72, 29], [72, 30]].forEach(n => note(n[0], n[1], .7, .13, 1));
    for (let i = 0; i < 64; i++) { const a = i * .5 * b * RATE | 0; for (let k = 0; k < 500; k++) d[(a + k) % N] += (Math.random() - .5) * Math.exp(-k / 90) * (i % 2 ? .1 : .04); }
    let m = 0; for (const x of d) m = Math.max(m, Math.abs(x));
    const v = new DataView(new ArrayBuffer(44 + N * 2)), s = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    s(0, 'RIFF'); v.setUint32(4, 36 + N * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, N * 2, true);
    for (let i = 0; i < N; i++) v.setInt16(44 + i * 2, d[i] / m * .32 * 32767, true); // iPad không cho chỉnh volume thẻ audio nên giảm sẵn trong tệp
    return URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' }));
  }
  function start() { // gọi trong lúc bé chạm màn hình
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .9; const q = ac.createDynamicsCompressor(); out.connect(q).connect(ac.destination); noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } if (ac.state !== 'running') ac.resume(); } catch {}
    if (on) try { if (!nhac) { nhac = new Audio(loop()); nhac.loop = true; } if (nhac.paused) nhac.play().catch(() => {}); } catch {}
  }
  const tone = (a, b, t, v, type = 'triangle', at = 0) => { const n = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(a, n); o.frequency.exponentialRampToValueAtTime(Math.max(20, b), n + t); g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(.0001, n + t); o.connect(g).connect(out); o.start(n); o.stop(n + t + .03); };
  const noise = (a, b, t, v, q = 1, type = 'bandpass', at = 0) => { const n = ac.currentTime + at, s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true; k.type = type; k.Q.value = q; k.frequency.setValueAtTime(a, n); k.frequency.exponentialRampToValueAtTime(b, n + t); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + t); s.connect(k).connect(g).connect(out); s.start(n, Math.random() * .5); s.stop(n + t + .03); };
  const last = {};
  const S = {
    bam: () => tone(520, 760, .09, .25), keo: () => tone(140, 190, .07, .12, 'sawtooth'),
    nem: () => { noise(500, 2200, .32, .5, 1.5); tone(260, 620, .22, .2); },
    cham: v => { noise(420, 120, .16, Math.min(.8, .2 + v * .03), .8, 'lowpass'); tone(170, 70, .14, .4, 'sine'); },
    roi: () => tone(110, 55, .13, .35, 'sine'),
    vo: () => { for (let i = 0; i < 3; i++) noise(1600 - i * 300, 500, .07, .5, 2, 'bandpass', i * .035); tone(210, 80, .12, .3, 'square'); },
    dau: () => { tone(230, 150, .22, .28, 'sawtooth'); tone(238, 140, .22, .2, 'square'); },
    ngu: () => { tone(300, 110, .5, .25, 'sawtooth'); [0, .09, .18].forEach((a, i) => tone(660 + i * 220, 700 + i * 220, .16, .22, 'triangle', .1 + a)); },
    no: () => { noise(900, 60, .6, 1, .6, 'lowpass'); tone(130, 35, .5, .7, 'sine'); },
    set: () => { noise(5000, 700, .28, .7, .7); tone(1400, 90, .22, .3, 'sawtooth'); },
    bang: () => [0, .05, .1, .15].forEach((a, i) => tone(1500 + i * 320, 1500 + i * 320, .25, .14, 'sine', a)),
    phep: () => [0, .06, .12].forEach((a, i) => tone(500 + i * 260, 900 + i * 260, .16, .2, 'triangle', a)),
    sao: () => tone(880, 1320, .25, .3), thang: () => [72, 76, 79, 84, 79, 84].forEach((m, i) => { tone(f(m), f(m), .3, .3, 'triangle', i * .13); tone(f(m - 12), f(m - 12), .3, .16, 'square', i * .13); }),
    thua: () => [67, 64, 60, 55].forEach((m, i) => tone(f(m), f(m) * .97, .32, .28, 'triangle', i * .2)),
    lac: () => noise(900, 1400, .08, .3, 3), qua: k => [60, 64, 67, 72, 76, 79, 84].slice(0, 3 + k).forEach((m, i) => tone(f(m + 12), f(m + 12), .4, .25, 'triangle', i * .09)),
  };
  const play = (n, a) => { if (!on || !ac || ac.state !== 'running') return; const t = performance.now(); if (t - (last[n] || 0) < 55) return; last[n] = t; try { S[n](a); } catch {} };
  document.addEventListener('visibilitychange', () => { if (document.hidden) nhac?.pause(); else if (on && nhac) nhac.play().catch(() => {}); });
  return { start, play, set(v) { on = v; if (!v) nhac?.pause(); else start(); }, get on() { return on; } };
})();
