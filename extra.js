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

  // PWA offline cache is intentionally skipped; manifest allows add-to-home-screen.
})();
