/* O'quvchi faoliyatini o'qituvchiga yuborish (Vercel'dagi /api/report orqali).
   Server: Telegram'ga har bir o'quvchiga kuniga bitta xabar yuboradi va natijani admin panel uchun bazaga saqlaydi.
   Saytning o'z ma'lumotlariga (localStorage 'eviu-p') tegmaydi: faqat o'qiydi.
   O'zining kalitlari: eviu-student (ism), eviu-day (bugungi hisobot). */
(function () {
  const API = String(window.EVIU_API || '').trim();
  const noop = { attach() {}, changed() {}, event() {} };
  if (!/^(https:\/\/|\/)/.test(API)) { window.EVIU_TRACK = noop; return; }

  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const rid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const hm = ts => { const d = new Date(ts); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

  let me = LS.get('eviu-student', null);
  if (me && (!me.id || !me.name)) me = null;
  let A = null, D = null;
  let lastAct = Date.now(), visitCounted = false, dirty = false, bump = false, sending = false, waitUntil = 0, progressSent = false;
  const dirtyUnits = new Set();
  let doneSet = new Set();

  /* ---- bugungi hisobot holati ---- */
  function newDay() {
    const base = {};
    if (A) { const P = A.P(); for (const n in P) base[n] = (P[n].l || []).length; }
    return { date: today(), msg: 0, active: 0, visits: 0, first: 0, last: 0, units: {}, res: {}, base };
  }
  function day() {
    if (!D) { D = LS.get('eviu-day', null); if (!D || D.date !== today()) D = null; }
    if (!D || D.date !== today()) { D = newDay(); visitCounted = false; }
    return D;
  }
  const save = () => LS.set('eviu-day', D);
  const res = n => (day().res[n] = day().res[n] || { test: [], write: [], cards: [], rec: [], done: false });

  /* ---- faol vaqt: sahifa ko'rinib turgan va oxirgi 90 soniyada harakat bo'lgan bo'lsa ---- */
  ['pointerdown', 'keydown', 'input', 'scroll', 'touchstart', 'wheel'].forEach(t =>
    addEventListener(t, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
  setInterval(() => {
    if (!me || !A || document.visibilityState !== 'visible' || Date.now() - lastAct > 90000) return;
    const d = day();
    if (!visitCounted) { visitCounted = true; d.visits++; }
    d.active += 5; d.last = Date.now(); if (!d.first) d.first = d.last;
    const c = A.cur(); d.units[c] = (d.units[c] || 0) + 5;
    dirty = true; save();
  }, 5000);

  /* ---- xabar matni ---- */
  const words = t => (String(t || '').match(/[A-Za-z']+/g) || []).length;
  const mins = s => Math.max(1, Math.round(s / 60)) + ' daq';
  function text() {
    const d = day(), P = A.P();
    const [y, m, dd] = d.date.split('-');
    const L = [];
    L.push('📊 ' + me.name + (me.group ? ' · ' + me.group : ''));
    L.push('📅 ' + dd + '.' + m + '.' + y + (d.first ? ' · ' + hm(d.first) + '–' + hm(d.last) : ''));
    L.push('⏱ ' + (d.active >= 60 ? Math.round(d.active / 60) + ' daqiqa' : 'Bir daqiqadan kam') + ' faol ishladi' + (d.visits > 1 ? ' (' + d.visits + ' marta kirdi)' : ''));
    const ns = new Set();
    for (const k in d.units) if (+k && d.units[k] >= 30) ns.add(+k);
    for (const k in d.res) ns.add(+k);
    for (const k in P) if ((P[k].l || []).length !== (d.base[k] || 0)) ns.add(+k);
    [...ns].sort((a, b) => a - b).forEach(n => {
      const u = A.U[n - 1]; if (!u) return;
      const p = P[n] || { l: [] }, r = d.res[n], learned = (p.l || []).length, plus = learned - (d.base[n] || 0);
      L.push('');
      L.push('📚 Unit ' + n + ' «' + u.t + '»' + (d.units[n] ? ' — ' + mins(d.units[n]) : ''));
      L.push("   So'zlar: " + learned + '/' + u.w.length + (plus > 0 ? ' (bugun +' + plus + ')' : ''));
      if (r) {
        const parts = [];
        if (r.test.length) parts.push('Test: ' + r.test.join(', '));
        if (r.write.length) parts.push('Yozish: ' + r.write.join(', '));
        if (r.cards.length) parts.push('Kartochka: ' + r.cards.join(', '));
        if (parts.length) L.push('   ' + parts.join(' · '));
        r.rec.forEach(x => L.push('   🎤 ' + x));
        if (r.done) L.push('   ✅ Speaking bajarildi');
      }
      if (p.text && ns.has(n) && (r || plus > 0 || d.units[n] >= 30)) L.push('   ✍️ Matni: ' + words(p.text) + " so'z, " + A.usedIn(u, p.text).size + " ta yangi so'z");
    });
    let w = 0, t = 0, ts = 0, sp = 0;
    for (const n in P) { w += (P[n].l || []).length; if (P[n].t) { t++; ts += P[n].t; } if (A.spDone(+n)) sp++; }
    L.push('');
    L.push("📈 Umumiy: " + w + " so'z o'rganilgan · " + t + ' ta unitda test' + (t ? ' (o\'rtacha ' + Math.round(ts / t) + '%)' : '') + ' · ' + sp + ' ta speaking');
    let s = L.join('\n');
    if (s.length > 4000) s = s.slice(0, 3990) + '\n…';
    return s;
  }

  /* ---- serverga yuborish ---- */
  function progress(all) {
    const P = A.P(), ns = all ? Object.keys(P).map(Number) : [...dirtyUnits];
    return ns.map(n => {
      const p = P[n], u = A.U[n - 1];
      if (!p || !u) return null;
      const t = p.text || '', sp = p.spoke || '';
      return { n, title: u.t, learned: (p.l || []).length, of: u.w.length, test: p.t || 0, write: p.w || 0,
        used: A.usedIn(u, t).size, wc: words(t), spokeUsed: A.usedIn(u, sp).size, checks: (p.cl || []).length,
        done: !!A.spDone(n), text: t.slice(0, 1500), spoke: sp.slice(0, 1500), ts: p.ts || 0 };
    }).filter(Boolean);
  }
  function totals() {
    const P = A.P(); let w = 0, t = 0, ts = 0, sp = 0;
    for (const n in P) { w += (P[n].l || []).length; if (P[n].t) { t++; ts += P[n].t; } if (A.spDone(+n)) sp++; }
    return { words: w, tests: t, avgTest: t ? Math.round(ts / t) : 0, speaks: sp };
  }
  function device() {
    const ua = navigator.userAgent;
    const os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Mac/i.test(ua) ? 'Mac' : /Linux/i.test(ua) ? 'Linux' : 'Boshqa';
    const br = /Telegram/i.test(ua) ? 'Telegram' : /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /YaBrowser/.test(ua) ? 'Yandex' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Boshqa';
    return os + ' · ' + br;
  }
  function payload(withProgress, quiet) {
    const d = day();
    const pr = withProgress ? progress(!progressSent) : [];
    return { pr, body: JSON.stringify({
      v: 2, student: me, date: d.date, msg: d.msg || 0, bump: quiet ? false : bump, text: text(), device: device(),
      day: { active: d.active, visits: d.visits, first: d.first, last: d.last, units: d.units, res: d.res },
      totals: totals(), progress: pr
    }) };
  }
  function sentOk(pr) { pr.forEach(u => dirtyUnits.delete(u.n)); progressSent = true; dirty = false; bump = false; }
  const worth = () => me && A && dirty;
  async function push() {
    if (sending || !worth() || Date.now() < waitUntil) return;
    sending = true;
    const p = payload(true);
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: p.body });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) {
        if (j.msg) { day().msg = j.msg; save(); }
        sentOk(p.pr);
        if (j.retry) waitUntil = Date.now() + j.retry * 1000;
      } else waitUntil = Date.now() + 120000;
    } catch (e) { /* internet yo'q: keyingi safar qayta urinadi */ }
    sending = false;
  }
  function beacon() {
    if (!worth() || !navigator.sendBeacon) return;
    // Sahifa yopilyapti: javobni ololmaymiz, shuning uchun xabarni faqat joyida yangilaymiz (o'chirmaymiz).
    let p = payload(true, true);
    if (p.body.length > 60000) p = payload(false, true);
    const b = bump;
    try { if (navigator.sendBeacon(API, new Blob([p.body], { type: 'text/plain;charset=utf-8' }))) { sentOk(p.pr); bump = b; } } catch (e) {}
  }
  setInterval(push, 30000);
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') beacon(); });
  addEventListener('pagehide', beacon);
  let soon;
  const pushSoon = () => { clearTimeout(soon); soon = setTimeout(push, 3000); };

  /* ---- sahifa chaqiradigan funksiyalar ---- */
  window.EVIU_TRACK = {
    attach(api) {
      A = api;
      for (const n in A.P()) if (A.spDone(+n)) doneSet.add(+n);
      day(); save();
    },
    changed(n) {
      if (!A || !me) return;
      dirty = true; bump = true; dirtyUnits.add(+n); pushSoon();
      if (A.spDone(+n) && !doneSet.has(+n)) { doneSet.add(+n); res(+n).done = true; save(); pushSoon(); }
    },
    event(type, unit, result) {
      if (!A || !me || !unit) return;
      const r = res(+unit), v = String(result || '').slice(0, 80);
      const list = { test: r.test, write: r.write, cards: r.cards, rec: r.rec }[type];
      if (!list) return;
      list.push(v); if (list.length > 6) list.shift();
      dirty = true; bump = true; save(); pushSoon();
    }
  };

  /* ---- ism so'rash oynasi ---- */
  const css = `
#eviuWho{position:fixed;inset:0;z-index:100;background:#0b0e1fcc;display:grid;place-items:center;padding:20px}
#eviuWho form{background:var(--card,#fff);color:var(--ink,#14172b);border-radius:18px;padding:26px;max-width:420px;width:100%;display:grid;gap:12px;box-shadow:0 20px 60px #0007}
#eviuWho h2{font-size:24px}
#eviuWho label{display:grid;gap:4px;font-weight:600}
#eviuWho input{height:48px;border-radius:10px;border:2px solid var(--line,#dfe2ee);background:transparent;padding:0 12px;font-size:16px}
#eviuWho p{margin:0;font-size:14px;color:var(--mute,#5b6078)}
#eviuWho .err{color:#d33}
.eviu-me{margin-top:10px!important;font-size:14px}
.eviu-adm{align-self:center;background:#ffffff26;border-radius:10px;padding:8px 12px;font-weight:700;font-size:14px}
.eviu-me button{min-height:30px;padding:0 10px;background:#ffffff26;color:#fff;font-size:13px;margin-left:6px}`;
  function ask() {
    if (document.getElementById('eviuWho')) return;
    const box = document.createElement('div'); box.id = 'eviuWho';
    box.innerHTML = `<form role="dialog" aria-modal="true" aria-labelledby="eviuWhoT">
      <h2 id="eviuWhoT">Xush kelibsiz!</h2>
      <p>Ism va familiyangizni yozing. Saytda qancha vaqt ishlaganingiz va natijalaringiz o'qituvchingizga yuboriladi.</p>
      <label>Ism va familiya<input id="eviuN" autocomplete="name" required maxlength="60"></label>
      <label>Guruh yoki sinf (ixtiyoriy)<input id="eviuG" maxlength="30"></label>
      <p class="err" id="eviuE" hidden>Ism va familiyani to'liq yozing.</p>
      <button class="pri" type="submit">Boshlash</button></form>`;
    document.body.appendChild(box);
    const n = box.querySelector('#eviuN'), g = box.querySelector('#eviuG');
    if (me) { n.value = me.name; g.value = me.group || ''; }
    n.focus();
    box.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const name = n.value.replace(/\s+/g, ' ').trim(), group = g.value.replace(/\s+/g, ' ').trim();
      if (name.length < 3) { box.querySelector('#eviuE').hidden = false; n.focus(); return; }
      me = { id: me ? me.id : rid('st-'), name, group };
      LS.set('eviu-student', me);
      box.remove(); badge();
      lastAct = Date.now(); dirty = true; bump = true; pushSoon();
    };
  }
  function badge() {
    const host = document.querySelector('header .wrap > div');
    if (!host) return;
    let p = host.querySelector('.eviu-me');
    if (!p) { p = document.createElement('p'); p.className = 'eviu-me'; host.appendChild(p); }
    p.textContent = "O'quvchi: " + me.name + (me.group ? ' · ' + me.group : '') + ' ';
    const b = document.createElement('button'); b.type = 'button'; b.textContent = "o'zgartirish"; b.onclick = ask;
    p.appendChild(b);
  }
  function adminLink() {
    let k = ''; try { k = localStorage.getItem('eviu-admin') || ''; localStorage.removeItem('eviu-admin-key'); } catch (e) {}
    if (!k) return;
    const host = document.querySelector('header .stats');
    if (!host || host.querySelector('.eviu-adm')) return;
    const a = document.createElement('a'); a.className = 'eviu-adm'; a.href = 'admin.html'; a.textContent = 'Admin panel →';
    host.appendChild(a);
  }
  function init() {
    const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    adminLink();
    if (me) badge(); else ask();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
