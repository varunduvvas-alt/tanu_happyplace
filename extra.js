/* v2 features. Reads everything from content.js. Falls back safely if storage is blocked. */
(() => {
  'use strict';
  const T = window.TANNU, $ = s => document.querySelector(s);
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const last = {};
  const pick = (key, arr) => { // random, never the same twice in a row
    let i; do { i = (Math.random() * arr.length) | 0; } while (arr.length > 1 && i === last[key]);
    last[key] = i; return arr[i];
  };
  const show = (el, t) => { el.textContent = t; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };

  // time-of-day greeting
  const hr = new Date().getHours();
  const slot = hr < 5 ? 'night' : hr < 12 ? 'morning' : hr < 17 ? 'afternoon' : hr < 21 ? 'evening' : 'night';
  $('#greeting').textContent = pick('g', T.greetings[slot]);

  // moods + favourites
  let favs = store.get('tannu.favs', []), mood = null, cur = '';
  const grid = $('#mood-grid');
  Object.entries(T.moods).forEach(([k, m]) => {
    const b = document.createElement('button');
    b.className = 'btn btn-ghost mood'; b.textContent = `${m.icon} ${m.label}`;
    b.addEventListener('click', () => { mood = k; next(); });
    grid.appendChild(b);
  });
  const saveBtn = $('#mood-save');
  function next() {
    $('#mood-card').hidden = false;
    cur = pick('m' + mood, T.moods[mood].msgs);
    show($('#mood-msg'), cur);
    saveBtn.textContent = favs.includes(cur) ? '♥ Saved' : '♡ Save';
    saveBtn.setAttribute('aria-pressed', favs.includes(cur));
  }
  function renderFavs() {
    $('#fav-n').textContent = favs.length;
    const ul = $('#fav-list'); ul.textContent = '';
    favs.forEach(f => { const li = document.createElement('li'); li.textContent = f; ul.appendChild(li); });
  }
  $('#mood-again').addEventListener('click', next);
  saveBtn.addEventListener('click', () => {
    favs = favs.includes(cur) ? favs.filter(f => f !== cur) : favs.concat(cur);
    store.set('tannu.favs', favs); renderFavs();
    saveBtn.textContent = favs.includes(cur) ? '♥ Saved' : '♡ Save';
    saveBtn.setAttribute('aria-pressed', favs.includes(cur));
  });
  renderFavs();

  // hug machine
  $('#hug-btn').addEventListener('click', () => { show($('#hug-msg'), pick('h', T.hugs)); $('#hug-bear').click(); });

  // open-when letters
  const lw = $('#letters');
  T.letters.forEach((l, i) => {
    const d = document.createElement('details'); d.className = 'card letter';
    const s = document.createElement('summary'); s.textContent = '💌 ' + l.title;
    const p = document.createElement('p'); p.textContent = l.body;
    d.append(s, p); lw.appendChild(d);
  });

  // coupons
  const done = store.get('tannu.coupons', {});
  const cw = $('#coupons');
  T.coupons.forEach((c, i) => {
    const d = document.createElement('div'); d.className = 'card coupon';
    d.innerHTML = '<b></b><span></span><button class="btn btn-primary"></button><p class="msg" aria-live="polite"></p>';
    d.children[0].textContent = c.title; d.children[1].textContent = c.note;
    const btn = d.children[2], msg = d.children[3];
    const paint = () => { btn.textContent = done[i] ? 'Redeemed ✓' : 'Redeem'; btn.disabled = !!done[i]; msg.textContent = done[i] ? T.couponRedeemed : ''; };
    btn.addEventListener('click', () => { done[i] = 1; store.set('tannu.coupons', done); paint(); });
    paint(); cw.appendChild(d);
  });

  // WhatsApp (user taps and sends it themselves)
  const wa = $('#wa');
  if (T.whatsappNumber) wa.href = `https://wa.me/${T.whatsappNumber}?text=${encodeURIComponent(T.whatsappText)}`;
  else { wa.removeAttribute('href'); wa.setAttribute('aria-disabled', 'true'); $('#wa-note').hidden = false; }


  // ---- v3 features ----
  const H = window.HP, bag = H.bag;
  const nPick = bag([].concat(T.pickup, ['Are you a magician? Because whenever I see your pic, everyone else disappears. ✨'])), nCome = bag(T.comebacks), nDate = bag(T.dates), nReact = bag(T.wyrReact);
  $('#pick-btn').addEventListener('click', e => { show($('#pick-msg'), nPick()); $('#copy-btn').hidden = true; H.burst(e.currentTarget, 5); H.buzz(); });
  $('#comeback-btn').addEventListener('click', e => { show($('#pick-msg'), nCome()); $('#copy-btn').hidden = false; H.burst(e.currentTarget, 4); });
  $('#copy-btn').addEventListener('click', e => { const t = $('#pick-msg').textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => e.target.textContent = 'Copied ✓', () => e.target.textContent = 'Select & copy'); setTimeout(() => e.target.textContent = 'Copy 📋', 1800); });
  $('#date-btn').addEventListener('click', e => { show($('#date-msg'), nDate()); H.burst(e.currentTarget, 5); H.buzz(); });
  // would you rather
  const wq = bag(T.wyr), wA = $('#wyr-a'), wB = $('#wyr-b');
  const wNext = () => { const q = wq(); $('#wyr-q').textContent = 'Would you rather…'; wA.textContent = q[0]; wB.textContent = q[1]; wA.classList.remove('picked'); wB.classList.remove('picked'); $('#wyr-msg').textContent = ''; };
  [wA, wB].forEach(b => b.addEventListener('click', () => { wA.classList.remove('picked'); wB.classList.remove('picked'); b.classList.add('picked'); show($('#wyr-msg'), nReact()); H.burst(b, 4); }));
  $('#wyr-next').addEventListener('click', wNext); wNext();
  // things I notice
  const nw = $('#notice');
  T.notice.forEach(n => {
    const b = document.createElement('button'); b.className = 'notice' + (n.ph ? ' ph' : ''); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<b></b><p></p>'; b.firstChild.textContent = n.t; b.lastChild.textContent = n.x;
    b.firstChild.insertAdjacentHTML('beforeend', '<span aria-hidden="true">♡</span>');
    b.addEventListener('click', () => { const o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', !o); b.querySelector('span').textContent = o ? '♡' : '♥'; if (!o) H.burst(b, 4); });
    nw.appendChild(b);
  });
  // breathing (starts only on tap, stops when leaving)
  let bt = null; const bb = $('#breath-btn'), bEl = $('#breath'), bTxt = $('#breath-txt');
  const bStop = () => { clearInterval(bt); bt = null; bEl.classList.remove('go'); bb.textContent = 'Start breathing 🌬️'; bTxt.textContent = 'Tap start, then breathe with the glow.'; };
  bb.addEventListener('click', () => {
    if (bt) return bStop();
    bEl.classList.add('go'); bb.textContent = 'Stop'; let ph = 0;
    const tick = () => { bTxt.textContent = ph === 0 ? 'Breathe in… 4' : 'Breathe out slowly… 6'; ph = 1 - ph; };
    tick(); bt = setInterval(tick, 5000);
  });
  document.addEventListener('hp:panel', e => { if (e.detail !== 'midnight') bStop(); });
  // optional real voice notes (only rendered if recordings are supplied; never autoplays)
  if (T.voiceNotes && T.voiceNotes.length) {
    const v = $('#voice'); v.hidden = false; v.innerHTML = '<b>Voice notes 🎧</b>';
    T.voiceNotes.forEach(n => { const a = document.createElement('audio'); a.controls = true; a.preload = 'none'; a.src = n.src; a.setAttribute('aria-label', n.title); v.append(document.createElement('br'), n.title, a); });
  }
  // offline support
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
