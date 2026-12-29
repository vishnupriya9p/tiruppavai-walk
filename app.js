{
const $ = id => document.getElementById(id), KEY = 'margazhi-walk', still = matchMedia('(prefers-reduced-motion: reduce)');
let st = { at: 0, done: {}, met: 0 };
try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

// ---- the calendar: one stop opens each morning, in the visitor's own time zone ----
const dayDate = n => new Date(START[0], START[1] - 1, START[2] + n - 1);
const calendarDay = () => { const d = new Date(); return Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - dayDate(1)) / 864e5) + 1; };
const showAll = () => location.hash === '#preview';
let today = 0;
const count = () => { today = showAll() ? 30 : Math.max(1, Math.min(30, calendarDay())); };
count();
const fmt = (n, o = { month: 'long', day: 'numeric' }) => dayDate(n).toLocaleDateString('en', o);
let cur = today;

// ---- the painted world ----
const view = $('view'), vx = view.getContext('2d'), TW = 900, posOf = n => (n - 1) * TW + (n === 30 ? TW : 0), LEAD = 120;
let cam = posOf(cur), W = 0, Hh = 0, S = 1, trip = null, joinAt = 0, face = 1, veil = 0;
const make = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const tiles = new Map(), backs = new Map(), people = [];
const res = () => Math.min(2, Math.max(1, S));
const isOpen = n => !!st.done[n] || (n < cur && n > 5 && n < 16);
function keep(map, k, fn) { let v = map.get(k); if (!v) { v = fn(); map.set(k, v); while (map.size > 5) map.delete(map.keys().next().value); } return v; }
const tile = n => keep(tiles, n + (isOpen(n) ? 'o' : ''), () => { const r = res(), c = make(1100 * r, 720 * r), x = c.getContext('2d'); x.scale(r, r); x.translate(550, 0); paintTile(new Painter(x, n + 50), n, isOpen(n)); return c; });
const BW = 1700;
const back = n => keep(backs, n, () => { const r = Math.min(1.4, res()), c = make(BW * r, 720 * r), x = c.getContext('2d'); x.scale(r, r); backdrop(new Painter(x, n), n, BW); return c; });
function paintPeople() {
  people.length = 0; const r = Math.min(3, S * 1.3);
  for (const o of [{ andal: 1, sari: C.red, top: C.red, size: 1.18 }, ...FRIENDS]) { const c = make(110 * r, 200 * r), x = c.getContext('2d'); x.scale(r, r); x.translate(50, 188); girl(new Painter(x, people.length + 3), o); people.push(c); }
}
const boat = make(720, 200); { const x = boat.getContext('2d'); x.scale(2, 2); x.translate(180, 60); coracle(new Painter(x, 5), 1.15); }
const friendsAt = n => Math.max(0, Math.min(10, n - 6 + (n >= 6 && st.done[n] ? 1 : 0) + (n > 15 ? 1 : 0)));

function person(i, x, y, bob, a = 1) { const c = people[i]; vx.save(); vx.globalAlpha = a; vx.translate(x, y); vx.scale(face, 1); vx.rotate(bob * .025); vx.drawImage(c, -50, -188 - Math.abs(bob) * 4, 110, 200); vx.restore(); }
function frame(now) {
  const from = trip ? trip.a : cur, to = trip ? trip.b : cur, f = trip ? Math.min(1, (now - trip.t) / trip.d) : 0, e = f < .5 ? 2 * f * f : 1 - (-2 * f + 2) ** 2 / 2;
  if (trip) cam = posOf(from) + (posOf(to) - posOf(from)) * e;
  const vw = W / S, half = vw / 2; vx.setTransform(view.width / W * S, 0, 0, view.height / Hh * S, 0, 0);
  const bdrop = (n, a) => { vx.globalAlpha = a; const w = Math.max(BW, vw); vx.drawImage(back(n), half - w / 2, 0, w, 720); };
  bdrop(from, 1); if (trip) bdrop(to, e); vx.globalAlpha = 1;
  if (!still.matches) for (let i = 0; i < 16; i++) { const q = now / 2600 + i * 1.7, x = ((i * 157 + now * .006 * (1 + i % 3)) % (vw + 80)) - 40, y = 362 + (i * 37) % 120; vx.globalAlpha = .34 * Math.max(0, Math.sin(q)); vx.strokeStyle = '#fff8e2'; vx.lineWidth = 2; vx.beginPath(); vx.moveTo(x, y); vx.quadraticCurveTo(x + 14, y - 4, x + 30, y); vx.stroke(); }
  vx.globalAlpha = 1;
  for (let n = 1; n <= 30; n++) { const x = posOf(n) - cam + half; if (x < -550 || x > vw + 550) continue; if (n > today && !(trip && n === to)) continue; if (Math.abs(x - half) < 560 + half) vx.drawImage(tile(n), x - 550, 0, 1100, 720); }
  if (posOf(today) - cam + 450 < half && today < 30) { const x = posOf(today) - cam + half + 330, g = vx.createLinearGradient(x, 0, x + 150, 0); g.addColorStop(0, '#f6ecd400'); g.addColorStop(1, '#f6ecd4f2'); vx.fillStyle = g; vx.fillRect(x, 0, vw - x + 10, 720); }
  if (cur === 1 && cam < 200) { const x = half - 330 - cam, g = vx.createLinearGradient(x, 0, x - 150, 0); g.addColorStop(0, '#f6ecd400'); g.addColorStop(1, '#f6ecd4f2'); vx.fillStyle = g; vx.fillRect(-10, 0, Math.max(0, x + 10), 720); }
  const n = trip && f > .5 ? to : from, k = friendsAt(n), ax = half + Math.min(LEAD + 40, half - 70) * face, sea = cam > posOf(29) + 330 && cam < posOf(30) - 330, walk = trip && !still.matches;
  const gap = sea ? 24 : Math.min(41, (half * 2 - 120) / 11), b = i => sea ? Math.sin(now / 900) * .5 : walk ? Math.sin(now / 130 + i * 1.3) : Math.sin(now / 1100 + i) * .12, lift = sea ? 604 + Math.sin(now / 900) * 3 : 0, bx = ax - 128 * face;
  const spots = []; for (let i = k; i >= 0; i--) spots.push([i, ax - face * (i ? 26 + i * gap : 0), sea ? lift - 6 + (i % 2) * 6 : 640 + (i % 2) * 24]);
  spots.sort((p, q) => p[2] - q[2]);
  for (const [i, x, y] of spots) { let X = x, Y = y, a = 1; if (joinAt && i === k) { const g = Math.min(1, (now - joinAt) / 1500), h = g * g * (3 - 2 * g); X = half + (x - half) * h; Y = 556 + (y - 556) * h; a = Math.min(1, g * 4); if (g >= 1) joinAt = 0; } vx.fillStyle = 'rgba(40,28,60,.18)'; if (!sea) { vx.beginPath(); vx.ellipse(X, Y, 27, 5, 0, 0, 7); vx.fill(); } person(i, X, Y, b(i), a); }
  if (sea) vx.drawImage(boat, bx - 180, lift - 46, 360, 100);
  if (veil > 0) { vx.globalAlpha = veil; vx.fillStyle = '#f3e6c8'; vx.fillRect(0, 0, vw, 720); vx.globalAlpha = 1; veil = Math.max(0, veil - .06); }
  if (trip && f >= 1) { trip = null; face = 1; arrive(to); }
}
let raf = 0, last = 0;
const loop = now => { raf = requestAnimationFrame(loop); const calm = !trip && !joinAt && !veil; if (document.hidden || (calm && now - last < (still.matches ? 400 : 48))) return; last = now; frame(now); };
function size() { const r = view.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), s = r.height / 720; if (!r.width) return; const ch = Math.abs(s - S) > .02; W = r.width; Hh = r.height; S = s; view.width = W * d; view.height = Hh * d; if (ch || !people.length) { S = s * d; paintPeople(); tiles.clear(); backs.clear(); S = s; } last = 0; }
const ro = new ResizeObserver(size); ro.observe(view);

// ---- moving between stops ----
function travel(n) {
  if (trip || n === cur) return; if (n > today) return say(`${PASURAMS[n - 1].place} opens on ${fmt(n)}`);
  if (Math.abs(n - cur) === 1 && !still.matches) { back(n); tile(n); face = n > cur ? 1 : -1; trip = { a: cur, b: n, t: performance.now(), d: Math.abs(posOf(n) - posOf(cur)) * 4.2 }; mark(n); buttons(true); }
  else { veil = 1; cam = posOf(n); arrive(n); }
}
function arrive(n) { cur = n; st.at = n; save(); cam = posOf(n); show(); setTimeout(() => { if (!trip && n < today) { back(n + 1); tile(n + 1); } }, 700); }
let sayT; function say(t) { $('said').textContent = t; $('said').classList.add('on'); clearTimeout(sayT); sayT = setTimeout(() => $('said').classList.remove('on'), 3600); }

// ---- the palm-leaf page ----
const linkOnly = () => { const p = PASURAMS[cur - 1]; $('play').innerHTML = `<a href="https://www.youtube.com/watch?v=${p.yt}" target="_blank" rel="noopener">Listen on YouTube<br>Devotional TV</a>`; };
let blocked = location.protocol === 'file:' || /claude/.test(location.hostname); // no embedded players in these places, so offer a link
document.addEventListener('securitypolicyviolation', e => { if (/frame|child|default/.test(e.effectiveDirective || e.violatedDirective)) { blocked = true; linkOnly(); } });
// Each recording starts by itself. Browsers hold back sound until the visitor's first tap or key press,
// so if the player could not start on its own, that first tap anywhere on the page starts it.
const YT = 'https://www.youtube-nocookie.com'; let frameEl = null, ready = false, started = false, wanted = false;
const tellPlayer = m => { try { frameEl.contentWindow.postMessage(JSON.stringify(m), YT); } catch (e) {} };
const startPlayer = () => { if (!frameEl || started) return; wanted = true; if (ready) tellPlayer({ event: 'command', func: 'playVideo', args: [] }); };
addEventListener('message', e => {
  if (e.origin !== YT || !frameEl || e.source !== frameEl.contentWindow) return; let d; try { d = JSON.parse(e.data); } catch (x) { return; }
  if (d.event === 'onReady' || d.event === 'initialDelivery') { ready = true; if (wanted) startPlayer(); }
  if (d.info && d.info.playerState === 1) started = true; // from here on, pausing is the visitor's choice
});
for (const t of ['click', 'keydown']) addEventListener(t, startPlayer);
function player() {
  if (!st.met) return; // wait until the introduction is closed
  if (blocked) return linkOnly(); const p = PASURAMS[cur - 1], f = document.createElement('iframe'); ready = started = wanted = false;
  f.title = `${p.en}, sung on Devotional TV`; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.src = `${YT}/embed/${p.yt}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
  f.onload = () => tellPlayer({ event: 'listening', id: 'play' }); frameEl = f; $('play').replaceChildren(f);
}
function doButton() {
  const p = PASURAMS[cur - 1], a = ACT[cur], w = WAKE[cur], d = st.done[cur], b = $('do'); b.hidden = !(a || (w && !d));
  b.textContent = a ? (d ? `${a.title} once more` : a.title) : w ? w[0] : '';
  $('friend').textContent = p.friend ? (d ? `${p.friend} is walking with you.` : `Still asleep: ${p.friend[0].toLowerCase() + p.friend.slice(1)}.`) : '';
}
function buttons(busy) {
  $('back').disabled = busy || cur === 1; const n = $('next'), t = cur + 1; n.hidden = cur === 30; n.disabled = busy || t > today;
  n.textContent = busy ? (trip && Math.max(trip.a, trip.b) === 30 ? 'Crossing the Kaveri…' : 'Walking…') : t > today ? (t === calendarDay() + 1 ? 'The next stop opens tomorrow' : `The next stop opens ${fmt(t)}`) : cur === 29 ? 'Cross the Kaveri' : 'Walk on';
}
function mark(n) { for (const b of $('path').querySelectorAll('button')) b.toggleAttribute('aria-current', +b.dataset.n === n); const nav = document.querySelector('nav'); nav.scrollTo({ left: 22 + n * 44 - 22 - nav.clientWidth / 2, behavior: still.matches ? 'auto' : 'smooth' }); }
function show() {
  const p = PASURAMS[cur - 1]; $('ta').textContent = p.ta; $('en').textContent = `${p.en}: ${p.place[0].toLowerCase() === 's' && cur === 30 ? p.place : p.place[0].toLowerCase() + p.place.slice(1)}`;
  if (/^(Nandagopa|Nappinnai|Under)/.test(p.place)) $('en').textContent = `${p.en}: ${p.place}`;
  $('when').textContent = `Pasuram ${cur} of 30, ${fmt(cur, { weekday: 'long', month: 'long', day: 'numeric' })}`;
  $('verse').replaceChildren(...p.verse.flatMap((l, i) => [['ta', l], ['ta-Latn', p.iast[i]]].map(([lang, textContent]) => Object.assign(document.createElement('span'), { lang, textContent })))); $('mean').replaceChildren(...p.mean.split('\n\n').map(t => Object.assign(document.createElement('p'), { textContent: t })));
  view.setAttribute('aria-label', `Watercolour of Andal and ${friendsAt(cur) || 'no'} friends at stop ${cur}: ${p.place}`);
  player(); doButton(); buttons(false); mark(cur);
}

// ---- the kolam line of days ----
function path() {
  const y0 = 26;
  // strands cross between the dots, so each dot sits inside its own loop
  const strand = (s, to) => { let d = `M22,${y0}`; for (let i = 0; i < to; i++) { const x = 22 + i * 44, k = (i % 2 ? -1 : 1) * s; d += `C${x + 8},${y0 + k * 24} ${x + 36},${y0 + k * 24} ${x + 44},${y0}`; } return d; };
  $('path').innerHTML = `<svg width="1364" height="78" fill="none" stroke-linecap="round" aria-hidden="true"><path d="${strand(1, 30)}${strand(-1, 30)}" stroke="#d88a74" stroke-width="1.6" stroke-dasharray="1 6"/><path d="${strand(1, today)}${strand(-1, today)}" stroke="#fbf4e2" stroke-width="3"/></svg>` +
    PASURAMS.map(p => `<button data-n="${p.n}" class="${ACT[p.n] ? 'act' : ''}" style="left:${p.n * 44 - 22}px" aria-disabled="${p.n > today}" aria-label="Pasuram ${p.n}, ${p.en}${p.n > today ? ', opens ' + fmt(p.n) : ''}">${p.n}</button>`).join('');
}
$('path').addEventListener('click', e => { const b = e.target.closest('button'); if (b) travel(+b.dataset.n); });
$('next').onclick = () => travel(cur + 1); $('back').onclick = () => travel(cur - 1);
addEventListener('keydown', e => { if ($('act').open || $('intro').open || /INPUT/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowRight' && cur < 30) travel(cur + 1); if (e.key === 'ArrowLeft' && cur > 1) travel(cur - 1); });

// ---- waking friends, and the special stops ----
function finish(n) { const first = !st.done[n]; st.done[n] = 1; save(); if (n > 5 && n < 16 && first) { joinAt = performance.now(); say(`${PASURAMS[n - 1].friend} joins the walk`); } doButton(); }
let k = 0;
function stage(reset) {
  const a = ACT[cur], c = make(1440, 880), x = c.getContext('2d'), end = k >= a.steps.length; x.scale(2, 2); a.draw(new Painter(x, cur * 10 + 1), k); grain(x, 0, 0, 1440, 880, .2);
  if (reset) $('stage').replaceChildren(c); else { $('stage').append(c); while ($('stage').children.length > 2) $('stage').firstChild.remove(); }
  $('step').textContent = end ? 'Do it again' : a.steps[k]; $('tell').textContent = end ? a.end : `Step ${k + 1} of ${a.steps.length}`; $('stage').style.cursor = end ? 'default' : 'pointer';
}
function step() { const a = ACT[cur]; if (k >= a.steps.length) { k = 0; return stage(1); } play(a.snd[k]); k++; stage(); if (k === a.steps.length) st.pending = cur; }
$('step').onclick = step; $('stage').onclick = () => { if (k < ACT[cur].steps.length) step(); };
$('shut').onclick = () => $('act').close();
$('act').addEventListener('close', () => { if (st.pending) { const n = st.pending; delete st.pending; finish(n); } });
$('do').onclick = () => { if (trip) return; const a = ACT[cur]; if (a) { k = 0; $('atitle').textContent = a.title; stage(1); $('act').showModal(); } else { play(WAKE[cur][1]); finish(cur); $('next').focus({ preventScroll: true }); } };

function refresh() { const was = today; count(); if (was !== today) { path(); if (cur > today) { cur = today; cam = posOf(cur); } show(); } }
addEventListener('hashchange', refresh); document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); }); setInterval(refresh, 60000);
// ---- the introduction: opens by itself on a first visit, and from "About" after that ----
function introduce() {
  const c = make(1240, 420), x = c.getContext('2d'); x.scale(2, 2); const p = new Painter(x, 4), g = x.createLinearGradient(0, 0, 0, 210);
  g.addColorStop(0, '#4a62a0'); g.addColorStop(1, '#f0b796'); x.fillStyle = g; x.fillRect(0, 0, 620, 210);
  for (let i = 0; i < 9; i++) p.s(stain(p, p.rr(0, 620), p.rr(0, 130), p.rr(50, 110)), i % 2 ? '#fff1da' : '#b79bbd', { ink: 0, a: .2, wet: .5, j: 2.5 });
  p.s('M0,150Q310,138 620,150V210H0Z', C.green, { ink: 0 }); p.at(486, 172, .3, () => gopuram(p, 7)); p.at(90, 178, .62, () => tree(p, C.green, C.orange)); p.at(560, 184, .5, () => palm(p));
  for (const [X, Y, s] of [[176, 192, .8], [232, 200, .95], [392, 200, .95], [440, 190, .75]]) p.at(X, Y, s, () => tulasi(p));
  p.at(312, 206, 1.12, () => girl(p, { andal: 1, sari: C.red, top: C.red })); grain(x, 0, 0, 1240, 420, .22);
  $('portrait').replaceChildren(c); $('intro').showModal(); $('begin').focus({ preventScroll: true }); $('intro').scrollTop = 0;
}
$('about').onclick = introduce; $('begin').onclick = () => $('intro').close();
$('intro').addEventListener('close', () => { if (!st.met) { st.met = 1; save(); player(); greet(); } });
size(); path(); show(); loop(performance.now());
const day = calendarDay(), greet = () => setTimeout(() => say(day < 1 ? `Margazhi begins on ${fmt(1)}` : day > 30 ? 'Margazhi is complete. Every stop is open.' : `Today is Margazhi ${day}`), 600);
st.met ? greet() : introduce();
}
