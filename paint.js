// A small watercolour painter on canvas, and everything it knows how to paint.
const C = {
  ink: '#3d2b33', skin: '#b87a52', skin2: '#a4683f', hair: '#231a24', gold: '#dca02e', red: '#b23327', lime: '#f6efe0',
  green: '#4c7d48', leaf: '#6f9a45', deep: '#2f5a45', pink: '#d9688c', blue: '#3f6fa3', teal: '#3c8d8c', violet: '#76579b',
  wood: '#7a4a2c', tile: '#b9593a', thatch: '#b89552', earth: '#c79a68', water: '#5d9fae', milk: '#fbf6ea', orange: '#e07a2f', dark: '#28345e', brass: '#c9922c'
};
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { a = hex(a); b = hex(b); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const rgba = (h, a) => `rgba(${hex(h).join(',')},${a})`;
let GRAIN;
function grain(c, x, y, w, h, a = .5) { // pigment settling into rough paper
  if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 320; const g = GRAIN.getContext('2d'), m = g.createImageData(320, 320); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647, lo = Array.from({ length: 1600 }, R); for (let i = 0; i < 320 * 320; i++) { const X = i % 320, Y = i / 320 | 0, u = X / 8, v = Y / 8, x0 = u | 0, y0 = v | 0, f = u - x0, k = v - y0, L = (X, Y) => lo[(X % 40) + (Y % 40) * 40]; const z = (L(x0, y0) * (1 - f) + L(x0 + 1, y0) * f) * (1 - k) + (L(x0, y0 + 1) * (1 - f) + L(x0 + 1, y0 + 1) * f) * k, q = z * .4 + R() * .6, hi = q > .5; m.data.set(hi ? [255, 246, 226, (q - .5) * 330] : [40, 30, 70, (.5 - q) * 230], i * 4); } g.putImageData(m, 0, 0); }
  c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = a; c.fillStyle = c.createPattern(GRAIN, 'repeat'); c.translate(x, y); c.fillRect(0, 0, w, h); c.restore();
}
const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
const cache = new Map();
function sample(d) {
  if (cache.has(d)) return cache.get(d);
  const subs = d.match(/M[^M]*/g).map(s => {
    probe.setAttribute('d', s);
    const L = probe.getTotalLength(), n = Math.max(28, Math.min(130, Math.round(L / 6))), a = [];
    for (let i = 0; i <= n; i++) { const q = probe.getPointAtLength(L * i / n); a.push([q.x, q.y]); }
    return a;
  });
  cache.set(d, subs); return subs;
}
class Painter {
  constructor(ctx, seed = 1) { this.c = ctx; this.seed = seed * 7919 + 13; ctx.lineJoin = ctx.lineCap = 'round'; }
  r() { let t = this.seed += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  rr(a, b) { return a + (b - a) * this.r(); }
  trace(subs, j) {
    const c = this.c; c.beginPath();
    for (const a of subs) {
      let px = 0, py = 0;
      a.forEach(([x, y], i) => { px = px * .6 + this.rr(-j, j) * .7; py = py * .6 + this.rr(-j, j) * .7; i ? c.lineTo(x + px, y + py) : c.moveTo(x + px, y + py); });
    }
  }
  // wet shape: pale underwash, blooms of pigment, a darker dried edge, a broken ink line
  s(d, col, { j = .9, ink = .5, a = 1, w = 1, wet = 1 } = {}) {
    const c = this.c, subs = sample(d); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const s of subs) for (const [x, y] of s) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const R = Math.max(x1 - x0, y1 - y0); if (R > 110 && j < 2) j *= 1.7;
    c.save(); c.globalAlpha *= a;
    this.trace(subs, j); c.fillStyle = mix(col, '#fff6e6', .3 * wet); c.fill();
    c.save(); c.clip();
    for (let i = 0; i < 9 * wet; i++) {
      const x = this.rr(x0, x1), y = this.rr(y0, y1), r = R * this.rr(.18, .6), k = i % 3;
      const g = c.createRadialGradient(x, y, r * .1, x, y, r), t = k == 0 ? mix(col, '#2b2550', .34) : k == 1 ? col : mix(col, '#fff3d8', .55);
      g.addColorStop(0, rgba(t, .42)); g.addColorStop(.75, rgba(t, .25)); g.addColorStop(1, rgba(t, 0));
      c.fillStyle = g; c.fillRect(x0 - 5, y0 - 5, x1 - x0 + 10, y1 - y0 + 10);
    }
    const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(.35, rgba(mix(col, '#241c44', .4), 0)); g.addColorStop(1, rgba(mix(col, '#241c44', .4), .32));
    c.fillStyle = g; c.fillRect(x0 - 5, y0 - 5, x1 - x0 + 10, y1 - y0 + 10);
    this.trace(subs, j * .6); c.strokeStyle = rgba(mix(col, '#2a1f3f', .45), .5); c.lineWidth = 3 * w; c.stroke();
    c.restore();
    if (ink) { this.trace(subs, j * .55); c.strokeStyle = rgba(C.ink, ink); c.lineWidth = w; c.setLineDash([this.rr(20, 60), this.rr(1, 4), this.rr(8, 30), 2]); c.stroke(); }
    c.restore();
  }
  l(d, col, w = 1.4, a = .85) { const c = this.c; this.trace(sample(d), w * .22); c.strokeStyle = rgba(col, a); c.lineWidth = w; c.stroke(); }
  o(x, y, rx, col, ry = rx, o = {}) { this.at(x, y, 1, () => this.s(`M${rx},0A${rx},${ry} 0 1 1 ${-rx},0A${rx},${ry} 0 1 1 ${rx},0Z`, col, { ink: rx < 5 ? .25 : .45, wet: rx < 5 ? .4 : 1, j: Math.min(.9, rx * .08), ...o })); }
  dot(x, y, r, col, a = .95) { const c = this.c; c.fillStyle = rgba(col, a); c.beginPath(); c.arc(x + this.rr(-.3, .3), y, r * this.rr(.85, 1.15), 0, 7); c.fill(); }
  b(x, y, w, h, col, o) { this.s(`M${x},${y}H${x + w}V${y + h}H${x}Z`, col, o); }
  glow(x, y, r, col = '#ffd27a', a = .8) { const c = this.c, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(.4, rgba(col, a * .35)); g.addColorStop(1, rgba(col, 0)); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
  at(x, y, s, fn, { flip, rot } = {}) { const c = this.c; c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(flip ? -s : s, s); fn(); c.restore(); }
  leaf(x, y, len, ang, col) { this.at(x, y, 1, () => this.s(`M0,0Q${len * .5},${-len * .2} ${len},0Q${len * .5},${len * .2} 0,0Z`, col, { ink: .25, wet: .5, j: .5 }), { rot: ang }); }
}

// ---------- people ----------
function girl(p, { sari = C.pink, top = C.green, border = C.gold, andal, carry = 'lamp', size = 1 } = {}) {
  p.at(0, 0, size, () => {
    const sk = andal ? '#b9784c' : C.skin;
    if (!andal) { p.l('M-9,-116C-20,-104 -17,-78 -20,-58', C.hair, 6, 1); for (let i = 0; i < 8; i++) p.dot(-12 - i * 1.1, -112 + i * 6, 2, C.milk); p.dot(-20, -56, 3.4, C.red); }
    p.s('M-12,0L-3,0L-3,-5L-10,-6ZM5,1L15,1L13,-5L5,-6Z', sk, { ink: .3, wet: .3 });
    p.s('M-11,-72C-19,-48 -27,-22 -27,-3Q0,5 28,-3C27,-24 19,-48 11,-72Z', sari);
    for (const x of [-16, -8, 1, 10, 18]) p.l(`M${x * .5},-66Q${x * .8},-36 ${x * 1.08},-9`, mix(sari, '#241c44', .4), 1, .5);
    p.s('M-27,-13Q0,-5 28,-13L28,-3Q0,5 -27,-3Z', border, { ink: .3 });
    for (let i = -22; i < 26; i += 6) p.dot(i, -5 + 2 * Math.cos(i / 18), 1.2, C.red);
    p.l('M10,-93Q20,-84 21,-76', sk, 5.4, 1);
    p.s('M-12,-70L-12,-94Q0,-101 12,-94L12,-70Z', top);
    p.s('M-12,-95L-3,-98L14,-70L13,-58L-1,-66Z', andal ? C.green : border, { ink: .3 });
    p.s('M-4,-104H4V-95Q0,-92 -4,-95Z', sk, { ink: 0 });
    p.l('M-6,-96Q0,-89 6,-96', C.gold, 1.8);
    p.s('M-12,-116C-13,-133 13,-134 13,-116C13,-106 7,-101 1,-101C-6,-101 -12,-106 -12,-116Z', sk);
    p.s('M-13,-110C-19,-138 16,-141 15,-115C10,-125 4,-128 1,-128C-5,-127 -9,-120 -10,-110Z', C.hair, { wet: .4 });
    p.l('M-1,-117Q2,-119 5,-117M8,-117Q10,-119 12,-117', C.hair, 1.2);                    // brows
    p.l('M0,-113.5Q2.5,-115.5 5,-113.5M8,-113.5Q10,-115 12,-113.5', C.hair, 1.5, 1); p.dot(2.8, -113.3, 1.3, C.hair); p.dot(10, -113.3, 1.2, C.hair);
    p.l('M4,-106Q7,-104 9.5,-106', C.red, 1.5); p.l('M7,-112L8,-109', C.skin2, .8, .6);
    p.dot(6.8, -119.5, 1.3, C.red); p.dot(-11, -108, 2.3, C.gold); p.dot(-11, -104, 1.7, C.gold);
    p.l('M1,-128Q5,-124 6.5,-121', C.gold, 1);
    if (andal) {
      p.s('M-2,-128C0,-142 -13,-151 -22,-146C-32,-139 -30,-124 -20,-120Q-14,-118 -9,-120Z', C.hair, { wet: .4 });   // Andal's side knot
      p.l('M-26,-134C-24,-143 -14,-144 -9,-136M-24,-128C-20,-136 -14,-136 -10,-130', '#6a5560', 1.3, .8);
      for (let i = 0; i < 9; i++) { const t = i / 8; p.dot(-3 - 12 * t - 3 * Math.sin(t * 3), -139 + 21 * t, 2.7, i % 3 ? C.milk : C.orange); }
      p.s('M-6,-131Q2,-142 10,-130Q3,-133 -6,-131Z', C.gold); p.dot(2.5, -136, 1.6, C.red);
      p.l('M6.8,-124V-119', C.lime, 1.2);
      for (let i = 0; i <= 22; i++) { const t = i / 22 * Math.PI, x = -10.5 * Math.cos(t), y = -94 + 52 * Math.sin(t) ** .8; p.dot(x, y, 3.1, [C.milk, C.pink, C.leaf, C.orange][i % 4]); }
      p.dot(0, -40, 5, C.red);
    }
    p.l('M-11,-91Q-14,-78 4,-76L20,-79', sk, 5.4, 1); p.l('M12,-80L13,-74M15,-81L16,-75', C.gold, 1.6);
    if (andal) p.at(24, -80, .5, () => parrot(p));
    else if (carry == 'lamp') { p.s('M17,-78Q25,-70 33,-78Z', C.brass); p.s('M25,-79Q21,-84 25,-91Q29,-84 25,-79Z', C.orange, { ink: 0 }); p.glow(25, -84, 22); }
    else if (carry == 'pot') { p.s('M15,-80C11,-94 37,-94 33,-80Q24,-72 15,-80ZM19,-91H29V-95H19Z', C.brass); }
    else { p.s('M14,-79H36Q32,-71 25,-71Q18,-71 14,-79Z', C.thatch); for (let i = 0; i < 7; i++) p.dot(17 + i * 2.8, -81 - (i % 2) * 2, 2.6, [C.pink, C.milk, C.orange][i % 3]); }
  });
}
const FRIENDS = [
  { sari: '#e08a3c', top: '#7b3f86', size: .8, carry: 'flowers' }, { sari: '#4a8a5a', top: '#b23327' }, { sari: '#d86f94', top: '#3f6fa3', carry: 'pot', size: .94 },
  { sari: '#7a5aa6', top: '#dca02e', carry: 'flowers' }, { sari: '#3c8d8c', top: '#c2477a', size: .97 }, { sari: '#e1b23b', top: '#4c7d48', carry: 'pot' },
  { sari: '#3f6fa3', top: '#e07a2f', carry: 'flowers', size: .95 }, { sari: '#c2477a', top: '#4c7d48' }, { sari: '#8d9f3a', top: '#76579b', carry: 'flowers', size: .97 }, { sari: '#5fae72', top: '#b23327', carry: 'pot', size: .9 }
].map(f => ({ size: 1, carry: 'lamp', ...f }));

// ---------- creatures ----------
function parrot(p) { p.s('M0,0C-10,-6 -10,-26 2,-30C12,-30 12,-18 9,-10C6,2 0,14 -10,26Q-6,10 0,0Z', '#5fa845'); p.s('M9,-26Q17,-24 11,-17Z', C.red); p.dot(5, -25, 1.6, C.hair); p.l('M-3,-20Q2,-15 10,-18', C.red, 2); p.l('M1,-14Q-4,-6 -5,6', C.deep, 1.5); }
function bird(p, col = C.hair) { p.s('M0,0C6,-10 16,-10 20,-5L26,-3L20,-1C16,8 6,8 0,2L-16,8L-10,0Z', col, { ink: .2 }); p.dot(18, -4, 1, C.lime); }
function cow(p, col = '#efe4d0', buff) {
  p.s('M-48,-8V-46H-38V-8ZM-28,-6V-44H-19V-6ZM22,-6V-46H31V-6ZM36,-8V-46H45V-8Z', mix(col, '#6b5147', .2));
  p.l('M-52,-66C-66,-58 -60,-36 -64,-24', mix(col, '#6b5147', .4), 3); p.dot(-64, -22, 4, C.hair);
  p.s('M-54,-64C-50,-78 -10,-72 8,-74C14,-88 30,-86 34,-74C46,-70 50,-50 44,-38C20,-30 -24,-30 -46,-38Q-56,-46 -54,-64Z', col);
  if (!buff) p.s('M-24,-33Q-16,-20 -8,-33Z', '#e2a7a0', { ink: .3 });
  p.s('M36,-70C46,-90 62,-92 70,-84L84,-62Q82,-52 72,-54L56,-62Q46,-58 40,-56Z', col);
  buff ? p.l('M58,-90C44,-104 30,-98 26,-90M62,-90C58,-104 46,-108 36,-104', C.ink, 4) : p.l('M58,-90C54,-104 58,-112 64,-114M66,-88C68,-102 74,-108 80,-108', C.wood, 4);
  p.s('M56,-84Q42,-88 38,-78Q48,-74 56,-78Z', mix(col, '#a06a5a', .3)); p.dot(68, -74, 2.2, C.hair); p.dot(80, -58, 1.4, C.hair);
  if (!buff) { p.l('M40,-74Q46,-56 58,-60', C.red, 3); p.dot(49, -58, 3.4, C.gold); p.dot(65, -84, 2, C.red); }
}
function peacock(p) {
  for (let i = 0; i < 13; i++) { const a = -Math.PI * .98 + i * Math.PI * .075; const x = 78 * Math.cos(a) - 6, y = 78 * Math.sin(a) - 24; p.l(`M-6,-24L${x},${y}`, C.green, 2.5, .7); p.o(x, y, 9, '#4f9a62', 11); p.dot(x, y, 5, C.gold); p.dot(x, y, 3, C.blue); }
  p.s('M-20,-20C-10,-40 10,-36 12,-54C12,-66 26,-66 24,-54C22,-30 16,-8 -4,-8Q-18,-10 -20,-20Z', '#2f6fae'); p.l('M18,-63L14,-74M19,-63L20,-75M21,-63L26,-73', C.blue, 1.5); p.dot(20, -57, 1.5, C.lime); p.s('M25,-58L33,-54L25,-53Z', C.gold, { ink: .2 }); p.l('M-3,-8V2M4,-9V2', C.wood, 2);
}
function lion(p) {
  p.s('M-60,0V-34H-46V0ZM16,0V-34H30V0ZM-36,0V-30H-26V0Z', '#c58a3c'); p.l('M-64,-52C-88,-60 -84,-84 -70,-84', '#b2742e', 5); p.o(-69, -86, 7, C.wood);
  p.s('M-66,-56C-60,-74 -10,-66 14,-72C40,-66 40,-36 28,-28C0,-22 -40,-22 -60,-30Q-68,-40 -66,-56Z', '#d79a45');
  p.s('M4,-60C-4,-100 30,-122 58,-108C86,-100 84,-60 66,-46C50,-24 14,-26 4,-60Z', '#a4541f', { j: 3.5 });
  p.s('M26,-74C26,-96 62,-98 64,-76C66,-58 56,-48 46,-48C34,-50 26,-60 26,-74Z', '#e0a850'); p.l('M36,-80L42,-77M52,-77L58,-80', C.hair, 2.4); p.dot(39, -74, 2.4, C.red); p.dot(54, -74, 2.4, C.red); p.s('M42,-66H52L47,-60Z', C.hair, { ink: 0 }); p.l('M47,-60Q42,-54 37,-57M47,-60Q52,-54 57,-57', C.hair, 1.6);
}
function fish(p, col = C.orange) { p.s('M0,0C8,-9 22,-8 28,0C22,8 8,8 0,0L-9,-7L-8,7Z', col); p.dot(22, -1, 1.2, C.hair); }

// ---------- plants ----------
function palm(p, h = 230, coco = true) {
  p.l(`M0,0C6,${-h * .4} -8,${-h * .7} 6,${-h}`, C.wood, 11, .9); for (let i = 1; i < 14; i++) p.l(`M${-6 + 3 * Math.sin(i)},${-h * i / 14}h11`, C.ink, 1, .35);
  for (let i = 0; i < 11; i++) { const a = -Math.PI * (1.12 - i * .124), L = p.rr(74, 98), x = 6 + L * Math.cos(a), y = -h + L * .55 * Math.sin(a) + 22; p.s(`M6,${-h}Q${6 + (x - 6) * .5},${-h - 34 + 14 * Math.abs(Math.cos(a))} ${x},${y + 14}Q${6 + (x - 6) * .5},${-h - 12 + 14 * Math.abs(Math.cos(a))} 6,${-h}Z`, i % 2 ? C.green : C.leaf, { ink: .3, j: 2 }); }
  if (coco) for (const [x, y] of [[-4, 6], [8, 10], [16, 4]]) p.o(x, -h + y, 6.5, C.leaf);
}
function banana(p) { p.s('M-7,0L-5,-80H6L8,0Z', '#9fae5a'); for (const [a, L] of [[-2.7, 80], [-2.2, 92], [-1.7, 86], [-1.25, 92], [-.8, 88], [-.35, 72]]) { p.leaf(0, -78, L, a, a % 2 ? C.leaf : '#5d9446'); p.at(0, -78, 1, () => p.l(`M4,0H${L - 6}`, C.lime, 1, .5), { rot: a }); } }
function tree(p, col = C.green, fl) { p.s('M-10,0C-4,-40 -14,-70 -26,-100L-12,-96L0,-72L14,-104L24,-98C10,-66 6,-40 12,0Z', C.wood); for (const [x, y, r] of [[-44, -112, 38], [44, -116, 38], [0, -150, 46], [-26, -140, 36], [30, -146, 36], [0, -112, 36]]) p.s(blob(p, x, y, r), p.r() > .5 ? col : mix(col, C.leaf, .5), { ink: .2, j: 3 }); if (fl) for (let i = 0; i < 42; i++) p.dot(p.rr(-72, 72), p.rr(-186, -92), p.rr(2, 3.6), fl); }
function blob(p, x, y, r) { let d = ''; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, q = r * p.rr(.82, 1.12); const X = x + q * Math.cos(a), Y = y + q * .86 * Math.sin(a), am = a - .349, k = r * 1.16; d += i ? `Q${x + k * Math.cos(am)},${y + k * .86 * Math.sin(am)} ${X},${Y}` : `M${X},${Y}`; } return d + 'Z'; }
function stain(p, x, y, r) { let d = ''; const n = 14, R = []; for (let i = 0; i < n; i++) R.push(r * p.rr(.62, 1.15)); for (let i = 0; i <= n; i++) { const a = i / n * 6.283, q = R[i % n]; d += (i ? 'L' : 'M') + (x + 1.7 * q * Math.cos(a)).toFixed(1) + ',' + (y + .62 * q * Math.sin(a)).toFixed(1); } return d + 'Z'; }
function lotus(p, col = C.pink, open = 1) { for (const a of [-1.15, 1.15, -.72, .72, -.32, .32, 0]) p.at(0, 0, 1, () => p.s('M0,2C-9,-8 -7,-22 0,-29C7,-22 9,-8 0,2Z', mix(col, '#ffffff', Math.abs(a) * .18), { ink: .35, wet: .6 }), { rot: a * open }); }
function pad(p, r = 20) { p.s(`M0,0L${r},${-r * .12}A${r},${r * .36} 0 1 1 ${r * .8},${r * .22}Z`, C.green, { ink: .3 }); }
function tulasi(p) { p.s('M-26,0V-10H26V0ZM-18,-10V-46H18V-10ZM-24,-46V-56H24V-46Z', C.lime); p.b(-18, -32, 36, 7, C.red, { ink: .2 }); p.l('M0,-56V-88M0,-66L-13,-82M0,-70L13,-86', C.wood, 2.4); for (let i = 0; i < 26; i++) p.leaf(p.rr(-18, 14), p.rr(-104, -64), p.rr(8, 13), p.rr(0, 6.2), i % 3 ? C.green : C.leaf); p.dot(0, -20, 3, C.orange); p.glow(0, -20, 26); }
function reeds(p, n = 9, col = C.leaf) { for (let i = 0; i < n; i++) { const x = p.rr(-24, 24), h = p.rr(18, 46), k = p.rr(-14, 14); p.l(`M${x},0Q${x},${-h * .6} ${x + k},${-h}`, i % 2 ? col : C.green, p.rr(1.6, 3), .8); } }

// ---------- things ----------
function lamp(p, h = 90, lit = 5) { p.s(`M-24,0Q0,-14 24,0ZM-4,-8L-3,${-h + 10}H3L4,-8ZM-9,${-h * .5}Q0,${-h * .5 - 9} 9,${-h * .5}Q0,${-h * .5 + 9} -9,${-h * .5}ZM-24,${-h + 4}Q0,${-h + 20} 24,${-h + 4}Q0,${-h + 9} -24,${-h + 4}ZM-3,${-h + 6}L0,${-h - 18}L3,${-h + 6}Z`, C.brass); for (let i = 0; i < 5; i++) if (i < lit) flame(p, -20 + i * 10, -h + 5 - (i % 4 ? 0 : 1)); if (lit) p.glow(0, -h, 34 + lit * 12); }
function flame(p, x, y, s = 1) { p.at(x, y, s, () => { p.s('M0,0Q-5,-6 0,-16Q5,-6 0,0Z', '#f29a2e', { ink: 0, j: .4 }); p.dot(0, -5, 2, '#fff2b8'); }); }
function agal(p) { p.s('M-10,-4Q0,8 10,-4L13,-6Z', C.tile); flame(p, 9, -5, .8); p.glow(8, -10, 34); }
function pot(p, col = C.brass) { p.s('M-20,-8C-28,-34 -12,-44 -10,-46H10C12,-44 28,-34 20,-8Q0,4 -20,-8ZM-15,-46H15V-52H-15Z', col); p.l('M-22,-24Q0,-18 22,-24', mix(col, C.ink, .4), 1.4); }
function conch(p) { p.s('M-34,2C-22,-22 10,-30 26,-16C38,-4 26,14 8,14C-6,15 -18,10 -34,2Z', C.milk); p.l('M22,-18C12,-10 12,4 20,12M10,-22C2,-12 2,4 8,14M-4,-20C-10,-10 -10,2 -4,12', '#b99c8b', 1.6); p.s('M-6,8Q10,-2 28,2Q16,14 -2,13Z', '#e9a9a0', { ink: .3 }); p.s('M-34,2L-42,3L-34,6Z', C.gold); }
function drum(p) { p.s('M-34,-52H34V-10H-34Z', C.red); p.o(0, -52, 34, '#e9d6b0', 11); p.l('M-34,-46L-22,-12L-10,-42L2,-10L14,-42L26,-12L34,-44', C.lime, 1.8); p.s('M-34,-14Q0,2 34,-14V-6Q0,10 -34,-6Z', C.gold); p.l('M22,-78L4,-56M-26,-80L-6,-56', C.wood, 3.6); }
function churn(p, a = 0) { p.l('M-40,-140V0', C.wood, 7); p.at(8, 0, 1.15, () => { pot(p, C.tile); p.s('M-13,-51H13L10,-46H-10Z', C.milk, { ink: .2 }); }); p.l('M8,-50V-138', C.wood, 5); p.l(`M-40,-104Q-16,${-98 + a} 8,-104M-40,-112Q-16,${-118 - a} 8,-112L${70 + a},-104M8,-104L${70 - a},-92`, C.thatch, 2.6); p.dot(-4, -54, 3, C.milk); }
function thoranam(p, x, y, w) { p.l(`M${x},${y}Q${x + w / 2},${y + 10} ${x + w},${y}`, C.wood, 1.6); const n = Math.round(w / 9); for (let i = 0; i <= n; i++) { const t = i / n, yy = y + 20 * t * (1 - t); p.leaf(x + w * t, yy, 15, 1.57 + p.rr(-.15, .15), i % 2 ? C.leaf : C.green); if (i % 3 == 1) p.dot(x + w * t, yy + 2, 3, C.orange); } }
function kolam(p, r = 46, col = C.milk) { p.c.save(); p.c.scale(1, .36); for (let i = 0; i < 8; i++) p.at(0, 0, 1, () => { p.l(`M0,0C${r * .5},${-r * .5} ${r},${-r * .3} ${r},0C${r},${r * .3} ${r * .5},${r * .5} 0,0`, col, 2.6, .95); p.dot(r * .62, 0, 3, col); p.dot(r * 1.12, 0, 3.4, i % 2 ? C.red : col); }, { rot: i * Math.PI / 4 }); p.c.restore(); }
function flag(p, col = C.red, h = 170) { p.l(`M0,0V${-h}`, C.wood, 4); p.s(`M2,${-h}Q26,${-h - 9} 60,${-h + 14}Q28,${-h + 14} 2,${-h + 34}Z`, col); p.at(20, -h + 12, .32, () => bird(p, C.gold)); p.dot(0, -h - 4, 4, C.gold); }
function basket(p) { p.s('M-26,-14H26Q20,6 0,6Q-20,6 -26,-14Z', C.thatch); for (let i = 0; i < 22; i++) p.dot(p.rr(-22, 22), p.rr(-24, -13), p.rr(3, 5), [C.pink, C.orange, C.milk, C.red][i % 4]); }
function coracle(p, s = 1) { p.at(0, 0, s, () => { p.s('M-150,-34C-140,24 140,24 150,-34Q0,-2 -150,-34Z', C.thatch); p.l('M-140,-14Q0,22 140,-14M-120,0Q0,30 120,0', C.wood, 1.8, .6); for (let i = -120; i <= 120; i += 24) p.l(`M${i},${-26 + 10 * (1 - (i / 140) ** 2)}L${i * .8},${12 - 12 * (i / 140) ** 2}`, C.wood, 1.4, .5); p.l('M-150,-34Q0,-2 150,-34', C.wood, 5); }); }
function cradle(p) { p.l('M-54,0L-40,-120H40L54,0M-40,-120L-54,0', C.wood, 6); p.l('M-26,-118L-34,-60M26,-118L34,-60', C.gold, 2.4); p.s('M-46,-62Q0,-46 46,-62Q40,-22 0,-20Q-40,-22 -46,-62Z', C.red); p.s('M-34,-58C-26,-72 20,-72 34,-58Q0,-46 -34,-58Z', '#e6bf4a'); p.o(-16, -68, 10, '#4c72a8'); p.l('M-20,-68Q-18,-66 -16,-68M-13,-68Q-11,-66 -9,-68', C.hair, 1.3); p.leaf(-20, -77, 20, -1.9, C.teal); p.dot(-24, -90, 3, C.blue); thoranam(p, -40, -120, 80); }
function mirror(p) { p.s('M-5,0L-3,-50H3L5,0Z', C.brass); p.o(0, -78, 30, C.brass, 32); p.o(0, -78, 23, '#cfe3e2', 25); p.l('M-12,-88L2,-98M-10,-78L10,-94', '#ffffff', 2); }
function fan(p) { p.l('M0,0L4,-60', C.wood, 5); p.s('M4,-56C-40,-64 -44,-118 0,-128C46,-124 50,-70 4,-56Z', C.teal); for (let i = -3; i < 4; i++) p.l(`M4,-58Q${i * 8},-90 ${i * 11},-116`, C.gold, 1.8, .8); }
function throne(p) { p.s('M-60,-20H60V0H-60ZM-52,-20V-54H-40V-20ZM40,-20V-54H52V-20ZM-44,-26C-54,-120 -20,-146 0,-160C20,-146 54,-120 44,-26Z', C.gold); p.s('M-32,-32C-38,-104 -14,-122 0,-132C14,-122 38,-104 32,-32Z', C.red); p.b(-46, -36, 92, 14, C.violet); p.dot(0, -146, 4, C.red); for (let i = -28; i < 30; i += 8) p.dot(i, -10, 2, C.red); }

// ---------- buildings ----------
function stripes(p, x, y, w, h) { const n = Math.round(w / 14); for (let i = 0; i < n; i++) p.b(x + i * w / n, y, w / n, h, i % 2 ? C.lime : C.red, { ink: .12, wet: .4, j: .5 }); }
function door(p, x, y, w, h, col = C.wood, open) { p.b(x - 8, y - h - 8, w + 16, h + 8, mix(col, C.gold, .35)); p.b(x, y - h, w, h, open ? '#f0b758' : col); if (open) { p.s(`M${x},${y - h}L${x - 12},${y - h + 8}V${y + 5}L${x},${y}Z M${x + w},${y - h}L${x + w + 12},${y - h + 8}V${y + 5}L${x + w},${y}Z`, col); p.glow(x + w / 2, y - h / 2, 70, '#ffc45e', .7); } else { p.l(`M${x + w / 2},${y - h}V${y}`, C.ink, 1.6); for (let i = 0; i < 4; i++) for (const k of [.25, .75]) { const X = x + w * k, Y = y - h + h * (i + .5) / 4; p.dot(X - 5, Y, 2, C.gold); p.dot(X + 5, Y, 2, C.gold); p.l(`M${X - 8},${Y - 9}h16v18h-16Z`, C.gold, .9, .6); } p.o(x + w / 2 - 6, y - h * .45, 3.4, C.gold); p.o(x + w / 2 + 6, y - h * .45, 3.4, C.gold); } }
function pillar(p, x, y, h, col = C.wood) { p.s(`M${x - 6},${y}L${x - 5},${y - h}H${x + 5}L${x + 6},${y}ZM${x - 11},${y - h + 8}V${y - h - 3}H${x + 11}V${y - h + 8}ZM${x - 10},${y}V${y - 9}H${x + 10}V${y}Z`, col); p.b(x - 6, y - h * .62, 12, 6, C.gold, { ink: .2, wet: .4 }); }
function house(p, { wall = '#e8c37b', roof = 'tile', dcol = C.wood, W = 330, open } = {}) {
  const h = W / 2;
  p.b(-h + 22, -178, W - 44, 150, wall);
  p.b(-h + 22, -72, W - 44, 14, mix(wall, C.red, .5), { ink: .1 });
  p.b(-h + 60, -140, 42, 46, C.wood); p.l(`M${-h + 70},-139v44M${-h + 81},-139v44M${-h + 92},-139v44`, C.gold, 2, .7);
  p.b(h - 102, -140, 42, 46, C.wood); p.l(`M${h - 92},-139v44M${h - 81},-139v44M${h - 70},-139v44`, C.gold, 2, .7);
  door(p, -29, -28, 58, 108, dcol, open); thoranam(p, -46, -146, 92);
  p.s('M-62,-88Q-55,-104 -48,-88V-78H-62Z', C.ink, { ink: .2 }); p.at(-56, -77, .55, () => agal(p));
  p.b(-h, -28, W, 28, C.lime); stripes(p, -h, -22, W, 22); p.b(-40, -14, 80, 14, C.earth); p.b(-50, -4, 100, 9, C.earth);
  for (const x of [-h + 14, -h + 118, h - 118, h - 14]) pillar(p, x, -28, 138);
  const c = roof == 'tile' ? C.tile : C.thatch;
  p.s(`M${-h - 26},-158L${-h + 48},-252H${h - 48}L${h + 26},-158Q0,-146 ${-h - 26},-158Z`, c, { j: 1.6 });
  if (roof == 'tile') for (let r = 0; r < 6; r++) { const y = -246 + r * 16, e = 48 - r * 13; for (let x = -h + e; x < h - e; x += 13) p.l(`M${x},${y}q6,9 13,0`, r % 2 ? '#6e2a20' : '#8e3a28', 1.3, .55); }
  else for (let i = 0; i < 90; i++) { const x = p.rr(-h, h), t = p.rr(0, .8); p.l(`M${x * (.75 + t * .25)},${-248 + t * 90}l${x * .05},26`, i % 2 ? C.wood : '#e2c786', 1.4, .5); }
  p.s(`M${-h + 42},-250Q0,-262 ${h - 42},-250L${h - 46},-240H${-h + 46}Z`, mix(c, C.ink, .25));
  p.at(0, 34, 1, () => kolam(p, 52));
}
function palace(p, { wall = '#f1dfb8', open, gate } = {}) {
  p.b(-210, -205, 420, 180, wall); stripes(p, -224, -26, 448, 26); p.b(-224, -36, 448, 11, C.gold);
  for (let i = 0; i < 2; i++) { const s = i ? 1 : -1; for (const x of [88, 150]) { p.s(`M${s * x - 20},-60V-128Q${s * x},-162 ${s * x + 20},-128V-60Z`, C.dark); p.glow(s * x, -88, 46, '#ffbf5f', .75); p.at(s * x, -62, .5, () => lamp(p, 70)); } }
  for (const x of [-196, -120, -56, 56, 120, 196]) pillar(p, x, -36, 158, x % 120 ? C.teal : C.red);
  p.s('M-228,-196H228L214,-222H-214Z', C.red); for (let x = -214; x < 214; x += 18) p.s(`M${x},-222Q${x + 9},-240 ${x + 18},-222Z`, x % 36 ? C.gold : C.teal, { ink: .3, wet: .5 });
  for (const [y, w, c] of [[-232, 150, C.gold], [-262, 118, '#d98a8a'], [-290, 86, C.teal]]) { p.s(`M${-w},${y}H${w}L${w - 12},${y - 26}H${-w + 12}Z`, c); for (let x = -w + 22; x < w - 14; x += 22) p.s(`M${x},${y - 2}V${y - 14}Q${x + 6},${y - 22} ${x + 12},${y - 14}V${y - 2}Z`, C.lime, { ink: .3, wet: .4 }); }
  p.s('M-72,-316C-66,-346 66,-346 72,-316Z', C.gold); for (const x of [-44, -15, 15, 44]) p.s(`M${x - 5},-336Q${x},-346 ${x},-356Q${x},-346 ${x + 5},-336Z`, C.brass);
  door(p, -34, -36, 68, 126, C.wood, open); thoranam(p, -56, -172, 112); p.at(0, 30, 1, () => kolam(p, 70));
  if (gate) { p.at(-250, 0, 1, () => flag(p, C.red, 260)); p.at(238, 0, 1, () => flag(p, C.gold, 260)); }
}
function gopuram(p, tiers = 7, rich = 1) {
  p.b(-120, -96, 240, 96, '#d9c29a'); stripes(p, -124, -10, 248, 14); p.s('M-26,0V-66Q0,-92 26,-66V0Z', C.ink); p.glow(0, -30, 44, '#ffc45e', .8);
  for (const x of [-104, -78, -52, 52, 78, 104]) p.b(x - 5, -92, 10, 82, C.earth, { ink: .3, wet: .5 });
  let y = -96, w = 112; const cols = ['#d98f6b', '#5fa39b', '#e2b552', '#c9748c', '#7d9fc4', '#d98f6b', '#8fae62', '#e2b552', '#c9748c'];
  for (let t = 0; t < tiers; t++) {
    const h = 40 - t * 1.6, w2 = w - 8.6; p.s(`M${-w},${y}H${w}L${w2},${y - h}H${-w2}Z`, cols[t]); p.b(-w - 3, y - 4, 2 * w + 6, 6, C.gold, { ink: .3, wet: .5 });
    if (rich) { p.s(`M-9,${y - 4}V${y - h * .62}Q0,${y - h * .9} 9,${y - h * .62}V${y - 4}Z`, C.ink, { ink: .3 }); for (let x = 20; x < w2 - 4; x += 15) for (const s of [-1, 1]) { p.s(`M${s * x - 4},${y - 4}V${y - h * .5}Q${s * x},${y - h * .8} ${s * x + 4},${y - h * .5}V${y - 4}Z`, [C.lime, C.pink, C.gold][(x + t) % 3], { ink: .35, wet: .3 }); p.dot(s * x, y - h * .74, 2, C.skin); } }
    y -= h; w = w2;
  }
  p.s(`M${-w},${y}C${-w - 6},${y - 40} ${w + 6},${y - 40} ${w},${y}Z`, C.gold); for (let i = -3; i <= 3; i++) p.s(`M${i * w / 3.8 - 4},${y - 26 + Math.abs(i) * 3}q4,-8 4,-20q0,12 4,20Z`, C.brass, { ink: .4 });
}
function vimana(p) { p.b(-52, -58, 104, 58, C.lime); stripes(p, -56, -9, 112, 10); for (const x of [-42, -16, 16, 42]) pillar(p, x, -8, 46, C.red); p.s('M-60,-58H60L50,-74H-50Z', C.red); p.s('M-46,-74C-66,-116 -26,-134 0,-150C26,-134 66,-116 46,-74Z', '#e8b02c'); for (let i = -2; i < 3; i++) p.l(`M${i * 18},-76Q${i * 22},-112 0,-146`, '#a86f12', 1.6, .6); p.s('M-5,-148Q0,-160 0,-174Q0,-160 5,-148Z', C.gold); p.glow(0, -104, 90, '#ffe08a', .5); }
function reclining(p) { // Ranganatha on the serpent Adisesha
  for (let i = 0; i < 3; i++) p.s(`M-150,${6 - i * 13}Q0,${22 - i * 13} 150,${6 - i * 13}Q162,${-2 - i * 13} 150,${-9 - i * 13}Q0,${7 - i * 13} -150,${-9 - i * 13}Q-162,${-2 - i * 13} -150,${6 - i * 13}Z`, i % 2 ? '#6d9d74' : '#4f8767');
  for (const a of [-1, -.55, -.1, .35, .8]) p.at(-112, -34, 1, () => { p.s('M-9,0C-10,-40 -24,-62 -14,-80Q0,-92 14,-80C24,-62 10,-40 9,0Z', '#5c9470'); p.dot(-5, -72, 2, C.red); p.dot(5, -72, 2, C.red); p.l('M-7,-60Q0,-56 7,-60', C.gold, 2); }, { rot: a * .75 });
  const b = '#38588f';
  p.s('M-66,-34C-30,-60 6,-58 40,-48C80,-46 118,-40 128,-28Q80,-20 -64,-22Z', C.gold); for (let i = 0; i < 7; i++) p.l(`M${i * 17},-52Q${i * 17 + 8},-38 ${i * 17 + 2},-24`, C.orange, 1.6, .7);
  p.s('M-86,-44C-80,-62 -44,-64 -14,-54L-10,-28Q-54,-22 -84,-30Z', b); p.s('M122,-34Q144,-46 146,-30Q138,-22 120,-24Z', b);
  p.l('M-68,-36Q-40,-14 -6,-18', b, 8, 1); p.l('M-78,-50Q-100,-34 -104,-50', b, 8, 1);
  p.at(-94, -56, 1, () => { p.s('M-15,-9L-17,-20H17L15,-9Q0,-18 -15,-9ZM-14,-20C-15,-34 -9,-48 0,-56C9,-48 15,-34 14,-20Z', C.gold); p.l('M-14,-27H14M-11,-37H11', '#a86f12', 1.6); p.dot(0, -31, 3, C.red); p.o(0, 0, 14.5, b, 16); p.dot(-14, 3, 3, C.gold); p.dot(14, 3, 3, C.gold); p.l('M-3,-11V-4Q0,-1 3,-4V-11', C.lime, 1.8); p.l('M0,-10V-4', C.red, 1.4); p.l('M-9,-1Q-6,2 -3,-1M3,-1Q6,2 9,-1', C.lime, 1.6); p.l('M-5,8Q0,12 5,8', C.lime, 1.6); }, { rot: -1.05 });
  for (let i = 0; i < 14; i++) p.dot(-76 + i * 5.4, -48 + 17 * Math.sin(i / 13 * 3.14), 3, [C.milk, C.leaf, C.pink][i % 3]);
}

// ---------- sky, river, the far bank ----------
const SKY = [['#28305f', '#5d6aa0', '#c3a3bd'], ['#4a62a0', '#b79bbd', '#f0b796'], ['#86b9d6', '#f6d9b2', '#fbe3a6']];
function skyAt(t) { const k = Math.min(1.999, t * 2), i = k | 0; return SKY[i].map((c, j) => mix(c, SKY[i + 1][j], k - i)); }
const HORIZON = 336, RIVER = 492;
function backdrop(p, n, W) {
  const c = p.c, t = Math.min(1, (n - 1) / 26), [a, b, d] = skyAt(t), g = c.createLinearGradient(0, 0, 0, HORIZON + 10);
  g.addColorStop(0, a); g.addColorStop(.6, b); g.addColorStop(1, d); c.fillStyle = g; c.fillRect(0, 0, W, 720);
  for (let i = 0; i < 20; i++) { const x = p.rr(0, W), y = p.rr(-10, HORIZON - 20), r = p.rr(50, 150), k = [ '#fff1da', a, b, '#fff1da', d ][i % 5]; for (const q of [1, .82, .6]) p.s(stain(p, x, y, r * q), k, { ink: 0, a: .13, wet: .5, j: 2.5 }); }
  if (t < .62) for (let i = 0; i < 70 * (1 - t * 1.5); i++) p.dot(p.rr(0, W), p.rr(0, 220), p.rr(.6, 1.7), '#fff6dc', .8 * (1 - t * 1.5));
  const M = W / 2;
  if (n < 13) { const x = M + 250 - n * 6, y = 88 + n * 9; p.glow(x, y, 150, '#fff0c8', .5); p.o(x, y, 33, '#fbf0cf', 33, { ink: .12 }); p.s(blob(p, x - 8, y + 6, 9), '#e4d5b2', { ink: 0, a: .5 }); }
  if (n >= 12 && n <= 15) { p.glow(M + 190, 110, 60, '#ffffff', 1); p.s(`M${M + 190},96L${M + 193},107L${M + 204},110L${M + 193},113L${M + 190},124L${M + 187},113L${M + 176},110L${M + 187},107Z`, '#fffbe6', { ink: 0 }); }
  if (n >= 20) { const y = HORIZON + 24 - (n - 20) * 15; p.glow(M + 210, y, 300, '#ffd58a', .75); p.o(M + 210, y, 40, '#f6a84a', 40, { ink: .1 }); }
  if (n == 4) for (let i = 0; i < 12; i++) p.s(blob(p, M + p.rr(-440, 440), p.rr(20, 120), p.rr(60, 110)), i % 2 ? '#3a4270' : '#58618f', { ink: 0, a: .72, j: 5 });
  else for (let i = 0; i < 4; i++) { const x = p.rr(0, W), y = p.rr(60, 230); p.s(`M${x - 90},${y}Q${x - 40},${y - 24} ${x},${y - 12}Q${x + 60},${y - 28} ${x + 110},${y}Q${x},${y + 14} ${x - 90},${y}Z`, mix(b, '#fff4e0', .5), { ink: 0, a: .4, j: 3 }); }
  // far bank, with Srirangam growing nearer
  const far = mix(mix(b, C.deep, .45), a, .2);
  let D = `M0,${HORIZON + 12}V${HORIZON - 14}`; for (let x = 0; x <= W; x += 40) D += `Q${x + 20},${HORIZON - p.rr(18, 44)} ${x + 40},${HORIZON - p.rr(10, 20)}`; p.s(D + `V${HORIZON + 12}Z`, far, { ink: 0, j: 2 });
  if (n < 30) { const s = .24 + n * .0125; c.save(); c.globalAlpha = .55 + n * .013; p.at(M - 40, HORIZON + 2, s, () => gopuram(p, 7, n > 12)); p.at(M + 40 + 60 * s, HORIZON + 2, s * .7, () => vimana(p)); p.at(M - 120 - 60 * s, HORIZON + 2, s * .52, () => gopuram(p, 5, 0)); c.restore(); const m = c.createRadialGradient(M, HORIZON - 40, 10, M, HORIZON - 40, 300); m.addColorStop(0, rgba(b, .42 * (1 - n / 34))); m.addColorStop(1, rgba(b, 0)); c.fillStyle = m; c.fillRect(M - 300, HORIZON - 340, 600, 344); }
  for (let i = 0; i < 16; i++) { const x = (i * 131 + p.rr(0, 60)) % W; if (Math.abs(x - M) > 150 || n == 30) p.at(x, HORIZON + 4, p.rr(.24, .38), () => palm(p, 230, false)); }
  // the Kaveri
  const w0 = mix(d, C.water, .45), w1 = mix(a, C.water, .5), h = c.createLinearGradient(0, HORIZON + 6, 0, 720); h.addColorStop(0, w0); h.addColorStop(.5, w1); h.addColorStop(1, mix(w1, C.dark, .25)); c.fillStyle = h; c.fillRect(0, HORIZON + 6, W, 720);
  for (let i = 0; i < 90; i++) { const y = HORIZON + 12 + 360 * p.r() ** 1.5, x = p.rr(0, W), L = p.rr(20, 90) * (.5 + (y - HORIZON) / 160); p.l(`M${x},${y}q${L / 2},${p.rr(-3, 3)} ${L},0`, i % 3 ? mix(d, '#ffffff', .4) : mix(a, C.deep, .3), p.rr(1, 3), .38); }
  p.l(`M0,${HORIZON + 8}H${W}`, mix(far, C.ink, .3), 2, .5); grain(c, 0, 0, W, 720, .26);
}
function ground(p, n) {
  const c = p.c, t = Math.min(1, (n - 1) / 26), e = mix('#8f7f7e', '#c9a874', t), gr = mix('#4c6a62', '#8aa24d', t);
  if (n == 30) { // Srirangam is an island
    p.s(`M-440,730Q-452,680 -430,620C-400,560 -380,${RIVER} -250,${RIVER}Q0,${RIVER - 8} 250,${RIVER}C380,${RIVER} 410,560 434,620Q452,680 440,730Z`, gr, { ink: .2, j: .8 });
    p.s('M-392,578Q-200,562 0,560Q200,562 392,578Q420,620 400,652Q200,664 0,652Q-200,664 -404,652Q-420,620 -392,578Z', e, { ink: 0, j: .5 }); return;
  }
  if (n > 28) { const f = n == 29 ? 1 : -1; p.s(`M${-500 * f},730V${RIVER}H${250 * f}C${380 * f},${RIVER} ${400 * f},560 ${430 * f},620Q${450 * f},680 ${440 * f},730Z`, gr, { ink: .2, j: .8 }); p.s(`M${-500 * f},566Q${-200 * f},552 0,560Q${220 * f},562 ${392 * f},578Q${420 * f},620 ${404 * f},652Q${200 * f},664 0,652Q${-220 * f},644 ${-500 * f},654Z`, e, { ink: 0, j: .5 }); return; }
  c.save(); c.beginPath(); c.rect(-500, 0, 1000, 760); c.clip();
  let D = `M-500,730V${RIVER}H-450`; for (let x = -450; x < 450; x += 50) D += `Q${x + 25},${RIVER + (x > -430 && x < 400 ? p.rr(-9, 9) : 0)} ${x + 50},${RIVER}`;
  p.s(D + 'H500V730H-500Z', gr, { ink: 0, j: .4 });
  p.s('M-500,566H-450Q-200,552 0,560Q220,568 450,566H500V654H450Q220,664 0,652Q-220,644 -450,654H-500Z', e, { ink: 0, j: .5 });
  for (let i = 0; i < 40; i++) p.l(`M${p.rr(-440, 440)},${p.rr(575, 645)}q8,-2 16,0`, mix(e, C.ink, .4), 1.2, .3);
  for (let i = 0; i < 60; i++) { const x = p.rr(-445, 440), y = p.r() < .45 ? p.rr(500, 550) : p.rr(668, 716); p.l(`M${x},${y}l${p.rr(-4, 0)},${-p.rr(6, 13)}M${x + 3},${y}l${p.rr(0, 5)},${-p.rr(6, 14)}`, i % 3 ? mix(gr, C.deep, .5) : mix(gr, '#f0e08a', .4), 1.6, .7); }
  c.restore();
}
const foreground = p => { for (let i = 0; i < 9; i++) p.at(p.rr(-430, 430), 724, p.rr(.7, 1.2), () => reeds(p, 9)); for (let i = 0; i < 3; i++) p.at(p.rr(-400, 400), 712, .7, () => { p.leaf(0, 0, 30, -2.4, C.green); p.leaf(0, 0, 30, -.8, C.leaf); p.at(0, -8, .6, () => lotus(p, [C.pink, C.orange, C.milk][i], .8)); }); };

const HB = 548; // where buildings stand
const H = (p, o, x = 0) => p.at(x, HB, 1, () => house(p, o));
const open = d => d;
const TILES = {
  1(p) { p.at(-330, 540, 1.05, () => palm(p)); p.at(340, 545, .9, () => tree(p, C.deep)); for (let i = 0; i < 6; i++) p.b(-190 + i * 12, 470 + i * 15, 380 - i * 24, 18, i % 2 ? C.earth : '#d8bd90'); p.at(-204, 548, 1, () => { pillar(p, 0, 0, 96, C.red); p.at(0, -100, 1, () => agal(p)); }); p.at(204, 548, 1, () => { pillar(p, 0, 0, 96, C.red); p.at(0, -100, 1, () => agal(p)); }); p.at(0, 604, 1, () => kolam(p, 78)); for (const [x, y] of [[-100, 478], [60, 470], [150, 484]]) p.at(x, y, .7, () => agal(p)); },
  2(p) { p.at(-240, 536, .74, () => house(p, { wall: '#dcb0a0', roof: 'thatch' })); p.at(235, 536, .74, () => house(p, { wall: '#9cb8b8' })); p.at(0, 545, 1, () => tree(p, C.green, C.gold)); p.at(-90, 604, 1, () => kolam(p, 56)); p.at(100, 604, 1, () => kolam(p, 56)); p.at(60, 552, .8, () => pot(p)); p.at(-56, 552, .8, () => basket(p)); },
  3(p) { for (let r = 0; r < 5; r++) { p.s(`M-440,${500 + r * 13}Q0,${488 + r * 14} 440,${500 + r * 13}V${514 + r * 13}H-440Z`, r % 2 ? '#8fb04a' : '#6fa3a4', { ink: 0 }); } for (let i = 0; i < 46; i++) { const x = -430 + i * 19, y = 520 + (i % 3) * 14; p.at(x, y, 1.1, () => { reeds(p, 5, '#b9bd4c'); p.l('M0,0Q2,-40 12,-50', C.gold, 3, .8); }); } p.at(-120, 470, 1.3, () => fish(p), { rot: -.7 }); p.at(130, 476, 1.1, () => fish(p, '#8aa7b8'), { rot: .5 }); p.at(300, 556, .95, () => cow(p), { flip: true }); p.at(212, 556, .75, () => pot(p)); p.at(-350, 530, .9, () => palm(p)); for (const x of [-250, -30, 60]) p.at(x, 560, .7, () => lotus(p, '#7b7fc0')); },
  4(p) { p.at(-320, 545, 1.05, () => palm(p)); p.at(310, 545, 1, () => banana(p)); p.at(375, 548, .8, () => banana(p)); p.at(-60, 548, .9, () => peacock(p)); for (let i = 0; i < 150; i++) { const x = p.rr(-440, 440), y = p.rr(130, 560); p.l(`M${x},${y}l-6,26`, '#e2ecf4', 1.4, .5); } p.l('M170,120L150,170L172,176L140,250', '#fff3c0', 4, .9); p.glow(155, 180, 120, '#fff3c0', .6); },
  5(p) { for (let i = 0; i < 5; i++) p.b(-250 + i * 10, 478 + i * 15, 500 - i * 20, 18, i % 2 ? C.earth : '#d8bd90'); p.at(-330, 545, 1.05, () => tree(p, C.deep, C.orange)); p.at(330, 545, 1, () => tree(p, C.green, C.pink)); p.at(0, 552, 1.15, () => lamp(p, 110)); for (const x of [-140, 140, -190]) p.at(x, 556, 1, () => basket(p)); for (let i = 0; i < 34; i++) p.dot(p.rr(-380, 380), p.rr(430, 482), p.rr(2.4, 4.4), [C.pink, C.orange, C.milk][i % 3]); },
  6(p, d) { p.at(300, 540, .56, () => gopuram(p, 5)); H(p, { wall: '#e6bf6a', open: d }, -60); p.at(-330, 545, .95, () => palm(p)); for (const [x, y, f] of [[170, 210, 0], [225, 250, 1], [-190, 228, 0], [100, 190, 1]]) p.at(x, y, .9, () => bird(p, f ? C.wood : C.hair), { flip: f }); p.at(196, 560, .8, () => conch(p)); },
  7(p, d) { H(p, { wall: '#d99a86', roof: 'thatch', open: d }); p.at(258, 562, .95, () => churn(p)); p.at(-250, 560, .9, () => pot(p, C.tile)); p.at(-212, 562, .7, () => pot(p, C.tile)); p.at(-330, 545, 1, () => banana(p)); for (const [x, y] of [[-60, 288], [40, 284], [110, 292]]) p.at(x, y, .9, () => { bird(p); p.l('M-14,6Q-30,10 -34,26M-14,6Q-24,16 -24,30', C.hair, 1.6); }); },
  8(p, d) { H(p, { wall: '#a9c2a8', open: d }, 40); p.at(-280, 560, 1, () => cow(p, '#5b5264', 1)); p.at(-340, 536, .7, () => cow(p, '#6d6070', 1), { flip: true }); p.at(320, 552, .8, () => cow(p, '#5b5264', 1), { flip: true }); p.at(390, 545, .9, () => palm(p)); },
  9(p, d) { H(p, { wall: '#c4b0d6', dcol: '#8a4a6a', open: d, W: 370 }); for (let i = 0; i < 9; i++) p.at(-168 + i * 42, 398 - 14 * Math.sin(i / 8 * 3.14), .6, () => agal(p)); for (let i = 0; i < 26; i++) p.dot(p.rr(-150, 150), p.rr(380, 470), 3, [C.red, C.teal, C.gold, C.blue][i % 4], .9); p.at(-250, 556, 1, () => lamp(p, 92)); p.at(250, 556, 1, () => lamp(p, 92)); p.l('M210,540C190,500 236,470 206,430C190,400 224,380 210,350', '#ffffff', 9, .3); p.at(-350, 545, .9, () => tree(p, C.deep, C.milk)); },
  10(p, d) { H(p, { wall: '#efe0bf', roof: 'thatch', open: d }, 30); p.at(-230, 562, 1.25, () => tulasi(p)); p.at(-300, 556, .9, () => tulasi(p)); p.at(290, 545, 1, () => tree(p, C.green)); },
  11(p, d) { H(p, { wall: '#e8b25a', open: d }, -40); p.at(240, 560, 1.15, () => peacock(p), { flip: true }); p.at(-300, 558, .95, () => cow(p, '#d9b68a')); p.at(360, 545, .95, () => banana(p)); },
  12(p, d) { H(p, { wall: '#c9d2da', roof: 'thatch', open: d }, 20); p.s('M-420,568Q-260,548 -120,566Q-40,578 60,570Q0,596 -160,594Q-340,598 -420,568Z', C.milk, { ink: .2 }); p.at(-260, 566, 1.05, () => cow(p, '#5b5264', 1)); p.l('M-280,538V566M-272,538V566', C.milk, 2.6); p.at(-160, 562, .5, () => cow(p, '#7a6b72', 1), { flip: true }); p.at(290, 545, 1, () => palm(p)); for (let i = 0; i < 26; i++) p.dot(p.rr(-160, 200), p.rr(300, 400), 1.8, '#f4fbff', .8); },
  13(p, d) { H(p, { wall: '#8fb4c4', dcol: '#7a3a30', open: d }); p.at(-270, 545, 1, () => tree(p, C.deep, C.milk)); p.at(270, 562, 1, () => { p.s('M-90,-22H90L104,4H-104Z', C.earth); p.s('M-78,-18H78L88,-1H-88Z', C.water); for (const x of [-46, 0, 40]) p.at(x, -8, .55, () => { pad(p); lotus(p); }); }); for (const [x, y] of [[-200, 250], [180, 276], [210, 290]]) p.at(x, y, .9, () => bird(p, C.wood)); },
  14(p, d) { H(p, { wall: '#e5a9a0', open: d }, -90); p.at(250, 548, 1, () => { p.s('M-160,-34C-120,-66 130,-62 166,-28C160,16 -130,22 -160,-34Z', C.earth); p.s('M-146,-34C-110,-58 122,-54 150,-28C140,6 -120,12 -146,-34Z', C.water); for (const [x, y, s, o] of [[-92, -28, .9, 1], [-30, -14, 1.05, 1], [40, -30, .85, 1], [94, -18, .95, 1], [0, -42, .55, 0], [70, -44, .5, 0], [-60, -46, .5, 0]]) p.at(x, y, s, () => { p.at(8, 4, 1, () => pad(p, 24)); lotus(p, o ? '#d1405a' : '#f4efe6', o ? 1 : .22); }); }); p.at(395, 540, .95, () => banana(p)); p.at(-370, 545, .95, () => palm(p)); p.at(330, 500, .85, () => banana(p)); },
  15(p, d) { H(p, { wall: '#b9cf8b', dcol: '#6a4630', open: d }); p.at(-250, 545, 1.05, () => tree(p, C.green, C.orange)); p.l('M118,392V440', C.gold, 2); p.s('M96,440Q118,420 140,440V482H96Z', C.gold, { a: .35 }); for (let x = 98; x < 141; x += 7) p.l(`M${x},438V482`, C.brass, 1.6); p.at(116, 474, .9, () => parrot(p)); p.at(-205, 392, 1, () => parrot(p)); p.at(60, 296, .9, () => parrot(p)); p.at(320, 545, 1, () => palm(p)); },
  16(p, d) { p.at(0, HB, 1, () => palace(p, { gate: 1, open: d })); p.at(-350, 545, .95, () => palm(p)); p.at(360, 545, .95, () => palm(p)); },
  17(p) { p.at(0, HB, 1, () => palace(p, { wall: '#e9c9a0', open: 1 })); p.at(-270, 560, 1, () => pot(p)); p.at(-316, 562, .85, () => pot(p)); p.at(276, 560, 1.2, () => basket(p)); for (let i = 0; i < 3; i++) p.b(306, 550 - i * 12, 62, 12, [C.red, C.teal, C.gold][i]); p.at(-390, 545, .9, () => banana(p)); },
  18(p) { p.at(60, HB, 1, () => palace(p, { wall: '#e8b9b9' })); p.l('M-370,552V360M-230,552V360M-380,362H-220', C.wood, 7); for (let i = 0; i < 90; i++) p.leaf(p.rr(-392, -210), p.rr(326, 396), p.rr(14, 24), p.rr(0, 6.2), i % 3 ? C.green : C.leaf); for (let i = 0; i < 60; i++) p.dot(p.rr(-385, -205), p.rr(330, 410), p.rr(2.4, 4), i % 3 ? C.milk : C.pink); p.at(-320, 330, 1, () => bird(p)); p.at(-250, 322, 1, () => bird(p), { flip: true }); p.at(340, 560, 1, () => { p.l('M-3,0V-10M5,0V-10', C.gold, 2.4); p.s('M-22,-26C-40,-48 -26,-60 -20,-44C-8,-36 8,-34 14,-52C16,-62 28,-60 26,-48C24,-20 12,-8 0,-8Q-16,-10 -22,-26Z', C.orange); p.s('M14,-58Q18,-70 21,-60Q26,-68 26,-54Z', C.red); p.s('M27,-52L35,-49L27,-46Z', C.gold); p.dot(21, -52, 1.4, C.hair); }); },
  19(p) { p.at(0, HB, 1, () => palace(p, { wall: '#a9b6d6' })); p.at(-250, 560, 1.4, () => lamp(p, 100)); p.at(250, 560, 1.4, () => lamp(p, 100)); p.at(350, 545, .9, () => tree(p, C.deep, C.milk)); },
  20(p) { p.at(0, HB, 1, () => palace(p, { wall: '#bcd3bd' })); p.at(-272, 562, 1.15, () => mirror(p)); p.at(276, 562, 1.1, () => fan(p)); p.at(-370, 545, .95, () => banana(p)); },
  21(p) { p.at(110, HB, .92, () => palace(p, { wall: '#f0d79a' })); p.at(-270, 556, 1.1, () => cow(p)); p.at(-350, 530, .75, () => cow(p, '#d9b68a')); p.at(-190, 562, .95, () => { pot(p); p.s('M-14,-52Q0,-60 14,-52L15,-36L11,-26L9,-44L2,-46L-2,-14L-6,-45L-15,-42Z', C.milk, { ink: .2 }); p.o(0, 4, 32, C.milk, 6, { ink: .2 }); }); p.at(-124, 564, .8, () => { pot(p); p.s('M-14,-52Q0,-60 14,-52L15,-40L8,-44L4,-20L0,-46L-15,-44Z', C.milk, { ink: .2 }); p.o(0, 4, 28, C.milk, 5, { ink: .2 }); }); },
  22(p) { p.at(0, 530, .8, () => palace(p, { wall: '#ecd2c0', open: 1 })); p.s('M-420,570C-300,536 300,536 420,570C300,604 -300,604 -420,570Z', C.earth); p.s('M-400,570C-290,542 290,542 400,570C290,596 -290,596 -400,570Z', C.water); for (let i = 0; i < 11; i++) p.at(-340 + i * 68, 572 + (i % 2) * 10, .95, () => { p.at(6, 4, 1, () => pad(p, 26)); lotus(p, C.pink, .3 + i * .075); }); },
  23(p) { p.s('M-430,560C-420,420 -340,300 -200,268C-90,210 80,220 170,290C290,320 380,440 420,560Z', '#8d7a86', { j: 3 }); p.s('M-250,556C-250,430 -190,370 -100,370C10,372 60,450 60,556Z', '#332a45', { j: 3 }); p.at(-86, 562, 1.35, () => lion(p)); for (let i = 0; i < 12; i++) p.at(p.rr(-380, 360), p.rr(330, 540), .8, () => reeds(p, 7)); p.at(230, 562, 1.05, () => throne(p)); p.at(-370, 548, .9, () => tree(p)); },
  24(p) { p.at(0, 250, 1, () => p.s('M-270,130C-250,40 -160,-10 -60,-30C30,-66 150,-20 200,30C260,60 280,110 270,140C140,170 -150,168 -270,130Z', '#7f8f63', { j: 3 })); for (let i = 0; i < 16; i++) p.at(p.rr(-220, 230), p.rr(250, 350), .5, () => tree(p)); p.at(0, 556, 1.1, () => { p.l('M10,-90L16,-142', '#38588f', 9, 1); girlKrishna(p); }); p.at(-160, 558, .8, () => cow(p)); p.at(180, 558, .8, () => cow(p, '#d9b68a'), { flip: true }); p.at(-370, 545, .95, () => palm(p)); p.at(360, 545, 1, () => { p.l('M0,0V-190', C.wood, 6); p.s('M0,-230Q18,-206 4,-186H-4Q-18,-206 0,-230Z', C.brass); }); },
  25(p) { p.at(110, HB, .9, () => palace(p, { wall: '#8f9dc4', open: 1 })); p.at(-240, 560, 1.35, () => cradle(p)); p.at(-350, 558, 1, () => lamp(p, 92)); p.glow(-250, 480, 160, '#ffe6a8', .5); },
  26(p) { p.l('M-250,552V300M250,552V300', C.wood, 8); p.s('M-280,306C-180,250 180,250 280,306Q240,330 200,308Q160,332 120,308Q80,332 40,308Q0,332 -40,308Q-80,332 -120,308Q-160,332 -200,308Q-240,330 -280,306Z', C.red); p.l('M-272,300C-180,254 180,254 272,300', C.gold, 5); thoranam(p, -246, 330, 492); p.at(-160, 562, 1.25, () => drum(p)); p.at(0, 562, 1.5, () => lamp(p, 100)); p.at(150, 540, 1.3, () => conch(p)); p.b(96, 556, 110, 14, C.wood); p.at(-330, 556, 1, () => flag(p, C.gold, 230)); p.at(320, 556, 1, () => flag(p, C.red, 230)); },
  27(p) { H(p, { wall: '#f0c25a', open: 1, W: 350 }, -40); p.at(250, 562, 1, () => { p.b(-46, -26, 28, 26, C.tile); p.b(18, -26, 28, 26, C.tile); for (const x of [-10, 0, 10]) flame(p, x, 0, 1.5); p.glow(0, -14, 80, '#ffae4a', .8); p.at(0, -18, 1.7, () => { pot(p); p.s('M-13,-53Q-8,-64 0,-58Q8,-66 13,-53L16,-42H-15Z', C.milk, { ink: .3 }); }); }); p.at(340, 548, 1, () => { p.l('M-20,0L-6,-190M2,0L-2,-196M24,0L6,-186', '#7d4a63', 4.5); for (let i = 1; i < 9; i++) p.l(`M${-21 + i * 1.6},${-i * 21}h6M-1,${-i * 21}h6M${20 - i * 2},${-i * 21}h6`, C.lime, 1.2, .6); for (let i = 0; i < 9; i++) p.leaf(0, -186, p.rr(50, 80), -2.8 + i * .3, C.leaf); }); p.at(-300, 545, 1, () => banana(p)); p.at(170, 566, .8, () => basket(p)); },
  28(p) { for (const [x, y, s] of [[-340, 520, 1], [-190, 506, .8], [180, 508, .85], [340, 524, 1.05], [0, 500, .7]]) p.at(x, y, s, () => tree(p, x % 3 ? C.green : C.deep, x % 4 ? null : C.gold)); p.at(-150, 558, 1, () => cow(p)); p.at(60, 548, .85, () => cow(p, '#d9b68a')); p.at(270, 560, 1, () => cow(p, '#cbb7a5'), { flip: true }); p.at(-40, 560, .55, () => cow(p, '#f3e8d4')); },
  29(p) { p.at(-330, 545, 1.05, () => palm(p)); p.at(-250, 545, .85, () => palm(p)); for (let i = 0; i < 5; i++) p.b(20 + i * 8, 488 + i * 15, 400 - i * 10, 18, i % 2 ? C.earth : '#d8bd90'); p.at(210, 494, .72, () => coracle(p)); p.at(-110, 556, 1, () => lamp(p, 100)); p.at(-20, 604, 1, () => kolam(p, 60)); },
  30(p) { p.at(-20, 548, 1.06, () => gopuram(p, 9)); p.at(260, 545, 1.05, () => vimana(p)); p.at(-290, 545, .5, () => gopuram(p, 5)); p.at(-395, 545, .95, () => palm(p)); p.at(390, 545, .95, () => palm(p)); p.at(0, 604, 1, () => kolam(p, 84)); for (const x of [-170, 150]) p.at(x, 556, 1, () => lamp(p, 92)); }
};
function girlKrishna(p) { const b = '#38588f'; p.s('M-11,-62C-18,-40 -20,-14 -18,-4L-4,-4L0,-40L6,-4L18,-4C20,-20 16,-44 11,-62Z', C.gold); p.s('M-12,-60L-12,-94Q0,-101 12,-94L12,-60Z', b); p.l('M-11,-91L-20,-74L-12,-62', b, 6, 1); p.o(0, -112, 13, b, 14); p.s('M-14,-112C-16,-134 16,-134 14,-112Q0,-124 -14,-112Z', C.hair); p.s('M-13,-122Q0,-138 13,-122Q0,-128 -13,-122Z', C.gold); p.leaf(4, -130, 24, -1.2, C.teal); p.dot(10, -146, 3.4, C.blue); p.l('M-7,-111Q-4,-113 -2,-111M3,-111Q6,-113 8,-111', C.lime, 1.6); p.l('M-3,-104Q1,-101 5,-104', C.lime, 1.4); p.l('M0,-120V-114', C.gold, 1.6); for (let i = 0; i < 12; i++) p.dot(-9 * Math.cos(i / 11 * 3.14), -92 + 34 * Math.sin(i / 11 * 3.14), 2.6, [C.milk, C.pink, C.leaf][i % 3]); p.s('M-16,2L-2,2L-4,-5H-14ZM4,2L19,2L17,-5H6Z', b, { ink: .3, wet: .3 }); }
function paintTile(p, n, done) { ground(p, n); if (n > 1 && n < 30) { const c = p.c, g = c.createLinearGradient(-500, 0, -400, 0); g.addColorStop(0, '#000f'); g.addColorStop(1, '#0000'); c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = g; c.fillRect(-560, 0, 160, 760); c.restore(); } // melt into the stop before
  TILES[n](p, done); foreground(p); const t = Math.min(1, (n - 1) / 20); if (t < 1) { const c = p.c; c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(38,44,96,${.3 * (1 - t)})`; c.fillRect(-600, 0, 1200, 760); c.restore(); } grain(p.c, -560, 0, 1120, 760, .24); }
