/* Tannu's Happy Place
   Light on purpose: no per-frame DOM work, effects use transform/opacity only. */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmall = matchMedia('(max-width: 700px)').matches;

  /* ============ CONTENT ============ */
  const smileMessages = [
    "You're smiling already, aren't you? Caught you. 😏",
    "Fun fact: my phone battery drains faster when your name pops up. Suspicious. 📱",
    "If smiles were hot chocolate, yours would come with extra marshmallows. ☕",
    "Somewhere right now, someone is thinking about your laugh. Okay, it's me. Hi. 🙈",
    "Warning: this website may cause blushing. Management is not responsible. Management is slightly responsible. 😌",
    "You exist, and my whole mood just upgraded. Software update complete. ✅",
    "Plot twist: the main character was smiling the whole time. Hi, Tannu. 🎌",
    "That smile of yours? Illegal in at least three countries. I'm not a lawyer, but still. 😏",
    "Quick reminder: you're ridiculously easy to like. Not fair to the rest of us. 💗",
    "Breaking news: local girl accidentally makes someone's entire day better. Again. 📰",
    "You make 'ordinary Tuesday' sound like a great plan. How. 🌸",
    "Your vibe: warm blanket + hot chocolate + a hint of chaos. 10/10 would recommend. 🍫",
    "I was going to say something smooth here, but then I thought of your smile and lost the script. 🙈",
    "Gentle reminder: you're allowed to take a break. You're also allowed to take a selfie. I won't complain. 📸",
    "Drink some water, smile a little, and remember someone is very pleased you exist. 💧",
  ];
  const surpriseMessages = [
    "Surprise! One virtual hot chocolate, extra marshmallows. ☕",
    "Surprise! Today's anime pick: whatever makes you laugh the most. Bring snacks. 🍿",
    "Surprise! Tell Khushi she's amazing. She'll act cool. She'll love it. 🌸",
    "Surprise! Look out of the nearest window. The sky is showing off. Not as much as you, though. 🌤️",
    "Surprise! Official update: you've been a very good main character today. 👑",
    "Surprise! Send a random meme to someone you like. (Varun accepts memes too.) 😏",
    "Surprise! Your laugh is the best sound effect in the world. 🔊",
  ];
  const moodMessages = [
    "Mood boosted! 🌈 Stand up, stretch, shoulders back. You look unstoppable.",
    "Deep breath in… out. Now smile like you just won an argument. That's the look. 😎",
    "Play your favourite anime opening and dance like nobody's watching. (I'm not watching. Much.) 🎶",
    "Mood booster: you've survived 100% of your bad days. Stats don't lie. 📊",
    "Go get yourself a hot chocolate. Doctor's orders. ☕",
    "You're doing great. Also, drink water. Both facts are equally important. 💧",
    "Say it with me: \"I'm that girl.\" Louder. There you go. 💅",
  ];
  const compliments = [
    "You have the kind of smile that makes a bad day forget its own name.",
    "Your laugh should come with a warning label: may cause staring.",
    "You're the plot twist I didn't see coming and definitely don't want to skip.",
    "You're like hot chocolate on a rainy day: warm, sweet and impossible to say no to.",
    "Talking to you is my favourite notification.",
    "You make 'normal' look boring.",
    "Your eyes could win an argument without you saying a word.",
    "You're proof that good things come in dangerously cute packages.",
    "You've got main-character energy, and the soundtrack to go with it.",
    "You're kind, funny and gorgeous. Honestly not fair to everyone else.",
    "Somehow you look good even when you're being chaotic. Especially then.",
    "You're the reason I check my phone with a smile.",
    "You're the only person who can make a regular Tuesday feel like a special episode.",
    "Your voice is calming. Dangerous combo with that smile.",
    "If charm were a currency, you'd own the bank.",
    "You have excellent taste in anime, in hot chocolate and, hopefully, in people.",
    "You glow differently. I'm not sure how, but I'm not complaining.",
    "You're not just pretty. You're the kind of pretty that comes with a good heart. That's rare.",
    "Whoever sees you smile today is having a good day, whether they know it or not.",
    "You're a limited edition, and I'm really glad I got to meet you.",
    "You make being yourself look like an art form.",
    "You're the cutest person who can also be fierce. I respect it deeply.",
    "I'd pick your company over any Friday plan. Any.",
    "You're a green flag wrapped in a gorgeous smile.",
  ];
  const jokes = {
    joke: [
      "I told my heart to stay calm around you. It said 'lol no.' 💓",
      "I'm not a photographer, but I can picture us together. 📷",
      "Are you Wi-Fi? Because I'm feeling a strong connection. 📶 (Classic. Sorry.)",
      "Do you have a map? I keep getting lost in your replies. 🗺️",
      "Are you Google? Because you've got everything I've been searching for. 🔍",
    ],
    choc: [
      "Emergency hot chocolate dispatched! ETA: as soon as you tell Varun where. ☕🚚",
      "Hot chocolate fact: it's basically a hug in a mug. You're the same, but with better jokes. 🤗",
      "Why was the hot chocolate so confident? It knew it was a total sweetheart. 🍫",
      "Rule: no hot chocolate without marshmallows. No exceptions. Varun has been briefed. 🧁",
      "Cold day? Hot chocolate. Sad day? Hot chocolate. Great day? Also hot chocolate. 😌",
      "Better than a hot chocolate: sharing one with someone who laughs at your jokes. 😏",
    ],
    anime: [
      "Plot twist: you were the protagonist all along. The opening song is already playing. 🎶",
      "I'd cross three dimensions and two filler arcs just to say hi to you. 🎌",
      "Power level check: Tannu's smile. Over 9000. 💥",
      "In every anime, the girl with the best smile has hidden powers. Yours is making people blush. ✨",
      "Plot armor? Please. You have charm armor. Nothing gets through. 🛡️",
    ],
    flirt: [
      "Are you a magician? Because whenever I see your pic, everyone else disappears. ✨",
      "Is it hot in here, or did you just open your camera? 🔥",
      "I was going to be productive today, but then you existed. 😅",
      "Do you believe in destiny? Asking for a friend. The friend is me. 🙈",
      "Don't worry, I'm not trying to impress you. It just keeps happening naturally. 😌",
    ],
    chaos: [
      "Breaking: local man rewrites entire website four times so one girl smiles. 📰",
      "Emergency chaos: stare at the ceiling and say 'bruh' once. Feel better? You're welcome. 🙃",
      "Reminder: your brain is allowed to be loud and your heart is allowed to be soft. Both can coexist. 🎭",
      "Pineapple on pizza: yes or no? Answer carefully. Varun is taking notes. 🍕",
      "Random fact: it should be illegal to be this chaotic AND this cute. Please stay on the wrong side of the law. 🚨",
    ],
  };
  const dailyQuotes = [
    "Life is short. Drink the hot chocolate. Text the person. ☕",
    "Be the reason someone checks their phone with a smile.",
    "Some people are weather. Tannu is the sunshine part.",
    "Main characters never apologise for glowing.",
    "A good day starts with something warm and someone who makes you laugh.",
    "Not everything has to make sense. Some things just feel right.",
    "Soft heart, strong mind, great hair day. That's the formula.",
    "Be brave enough to say hi. Be sweet enough to mean it.",
    "The best plans are the unplanned ones with the right person.",
    "Stay soft, stay sparkly, stay a little dangerous.",
    "Hot chocolate fixes 60% of problems. Good company fixes the rest.",
    "Look up. The universe is showing off today, probably because of you.",
  ];
  const happyNotes = [
    "You're doing better than you think. 🌸",
    "Someone out there is smiling because of you right now. (Hi.) 😌",
    "Drink some water. Then drink some hot chocolate. In that order. ☕",
    "You're allowed to rest. The world will survive. 💗",
    "Remember the last time you laughed so hard you couldn't breathe? Go make another one. 😂",
    "You're someone's favourite notification. Not naming names. 📱",
    "Text Khushi something silly. She'll love it. 🌸",
    "Today's quest: do one thing that makes you smile. Side quest: tell Varun about it. 🎮",
    "Whatever you're worried about, it works out. The universe has good taste, and it picked you. 🌌",
    "You're a lot. And that's exactly why I like you. 😏",
    "Plot twist: tomorrow is better. 🎌",
    "Deep breath. Shoulders down. You're safe, you're loved, you're adorable. 💗",
    "Go outside for five minutes. The sky wants to see you. ☁️",
    "Your next hot chocolate is on Varun. Terms and conditions apply. (There are none.) ☕",
  ];
  const secretLines = [
    "⚠️ Warning ignored. Of course you pressed it.",
    "🔍 Scanning for hot chocolate… found. ☕",
    "🔍 Scanning for Tannu's smile… dangerous levels of cute detected.",
    "💾 Loading Varun's actual thoughts…",
    "💭 \"I like talking to you way more than I pretend to.\"",
    "🚨 System update: Varun has been advised to stop blushing. He refuses. 😌",
    "💗 Secret unlocked: you're special. That's it. That's the secret.",
  ];

  /* ============ HELPERS ============ */
  // shuffled "bag": every item shows once before any repeats
  const bag = (arr) => {
    let pool = [];
    return () => {
      if (!pool.length) {
        pool = arr.map((_, i) => i);
        for (let i = pool.length - 1; i > 0; i--) {
          const j = (Math.random() * (i + 1)) | 0;
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
      }
      return arr[pool.pop()];
    };
  };
  const nextSmile = bag(smileMessages), nextSurprise = bag(surpriseMessages), nextMood = bag(moodMessages);
  const nextCompliment = bag(compliments), nextNote = bag(happyNotes);
  const nextJoke = {}; Object.keys(jokes).forEach(k => nextJoke[k] = bag(jokes[k]));

  const say = (el, text) => {
    el.hidden = false;
    el.textContent = text;
    el.classList.remove('pop');
    void el.offsetWidth; // restart animation
    el.classList.add('pop');
  };
  const buzz = (ms = 12) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

  /* ============ HEART BURSTS (pooled, WAAPI) ============ */
  const fx = $('#fx');
  const heartPool = [];
  for (let i = 0; i < 24; i++) {
    const h = document.createElement('span');
    h.className = 'heart';
    h.textContent = ['💗', '💖', '🌸', '✨'][i % 4];
    fx.appendChild(h);
    heartPool.push(h);
  }
  let heartIdx = 0;
  function burst(fromEl, n = 6) {
    const r = fromEl.getBoundingClientRect();
    burstAt(r.left + r.width / 2, r.top + r.height / 2, n);
  }
  function burstAt(x, y, n = 6) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      const h = heartPool[heartIdx++ % heartPool.length];
      const a = Math.random() * Math.PI - Math.PI;       // upward fan
      const d = 50 + Math.random() * 90;
      h.style.left = x - 10 + 'px';
      h.style.top = y - 10 + 'px';
      h.animate([
        { transform: 'translate3d(0,0,0) scale(.4)', opacity: 1 },
        { transform: `translate3d(${Math.cos(a) * d}px,${Math.sin(a) * d - 30}px,0) scale(1.1) rotate(${(Math.random() * 60 - 30) | 0}deg)`, opacity: 0 },
      ], { duration: 800 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
    }
  }

  /* ============ CONFETTI (short, capped) ============ */
  const canvas = $('#confetti'), ctx = canvas.getContext('2d');
  let confettiRunning = false;
  function confetti() {
    if (confettiRunning || reduceMotion) return;
    confettiRunning = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const W = canvas.width = innerWidth * dpr, H = canvas.height = innerHeight * dpr;
    const colors = ['#ff9ebb', '#ff6f9d', '#f2a55f', '#ffd58a', '#b9a3ff', '#fff1e6'];
    const n = isSmall ? 60 : 110;
    const ps = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: -Math.random() * H * .4,
      s: (6 + Math.random() * 6) * dpr, vx: (Math.random() - .5) * 3 * dpr, vy: (2 + Math.random() * 3) * dpr,
      r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: colors[(Math.random() * colors.length) | 0],
    }));
    let last = performance.now(), t = 0;
    (function frame(now) {
      const dt = Math.min((now - last) / 16.7, 2); last = now; t += dt;
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
      }
      if (t < 170 && !document.hidden) requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, W, H); confettiRunning = false; }
    })(last);
  }

  /* ============ THEMED BACKGROUNDS (CSS-animated, small counts) ============ */
  const svg = (b) => `url("data:image/svg+xml,${encodeURIComponent(b)}")`;
  const IMG = {
    heart: svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 21C5 15 2 11 2 7.5A5 5 0 0 1 12 6a5 5 0 0 1 10 1.5C22 11 19 15 12 21z" fill="#ff8fb4"/></svg>'),
    heartL: svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 21C5 15 2 11 2 7.5A5 5 0 0 1 12 6a5 5 0 0 1 10 1.5C22 11 19 15 12 21z" fill="#c8afeb"/></svg>'),
    heartR: svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 21C5 15 2 11 2 7.5A5 5 0 0 1 12 6a5 5 0 0 1 10 1.5C22 11 19 15 12 21z" fill="#ff5c8a"/></svg>'),
    petal: svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 1C20 7 21 15 12 23 3 15 4 7 12 1z" fill="#ffb3c8"/></svg>'),
    spark: svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="#e9c97a"/></svg>'),
    star: svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#fff"/><circle cx="12" cy="12" r="10" fill="#d9c4ff" opacity=".4"/></svg>'),
    dot: svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#fff" opacity=".9"/></svg>'),
  };
  // [className, image, count, minSize, maxSize]
  const THEMES = {
    home:      [['orb', null, 3, 180, 260], ['fl', 'heart', 16, 14, 30], ['fl', 'heartR', 8, 10, 20], ['fl', 'heartL', 4, 12, 22], ['tw', 'spark', 8, 10, 18]],
    feel:      [['orb lav', null, 3, 200, 280], ['fl', 'heart', 10, 12, 24], ['fl', 'heartR', 5, 10, 18], ['fl fall', 'petal', 8, 12, 20], ['fl', 'dot', 6, 5, 9]],
    notes:     [['orb', null, 2, 180, 240], ['fl', 'heart', 18, 10, 24], ['fl', 'heartR', 8, 10, 18], ['tw', 'spark', 8, 10, 16]],
    fun:       [['orb lav', null, 2, 180, 240], ['fl', 'heart', 16, 14, 28], ['fl', 'heartL', 5, 12, 22], ['fl', 'heartR', 8, 10, 20], ['tw', 'spark', 8, 10, 18]],
    universe:  [['orb', null, 2, 180, 240], ['fl', 'heart', 10, 12, 24], ['fl', 'heartR', 5, 10, 18], ['fl', 'dot', 6, 5, 10], ['fl fall', 'petal', 3, 12, 18], ['tw', 'spark', 5, 10, 16]],
    surprises: [['orb lav', null, 3, 200, 280], ['fl', 'heartL', 8, 12, 24], ['fl', 'heart', 10, 12, 24], ['fl', 'heartR', 4, 10, 18], ['tw', 'star', 14, 8, 14], ['tw', 'spark', 5, 12, 18]],
  };

  const bgEl = $('#bg');
  const rnd = (a, b) => a + Math.random() * (b - a);
  function setTheme(name) {
    document.body.dataset.theme = name;
    bgEl.querySelectorAll('.orb,.fl,.tw').forEach(n => n.remove());
    const cut = isSmall ? 0.75 : 1;
    (THEMES[name] || THEMES.home).forEach(([cls, img, n, lo, hi]) => {
      for (let i = 0; i < Math.round(n * cut); i++) {
        const e = document.createElement('span'), st = e.style;
        e.className = cls; const sz = rnd(lo, hi);
        if (cls.startsWith('orb')) { st.cssText = `width:${sz}px;height:${sz}px;left:${rnd(-5, 85)}%;top:${rnd(0, 80)}%;animation-duration:${rnd(14, 24)}s;animation-delay:-${rnd(0, 12)}s;opacity:${rnd(.45, .75)}`; }
        else {
          st.setProperty('--img', IMG[img]); st.setProperty('--s', sz + 'px'); st.setProperty('--d', rnd(cls.startsWith('tw') ? 3 : 16, cls.startsWith('tw') ? 7 : 30) + 's');
          st.setProperty('--dl', '-' + rnd(0, 20) + 's'); st.setProperty('--x', rnd(-60, 60) + 'px'); st.setProperty('--r', rnd(-120, 120) + 'deg'); st.setProperty('--o', rnd(.35, .65));
          st.left = rnd(2, 96) + '%'; if (cls.startsWith('tw')) st.top = rnd(4, 92) + '%';
        }
        bgEl.appendChild(e);
      }
    });
  }
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  /* ============ NAVIGATION: six pages, features live in tabs ============ */
  const PAGES = [
    ['home', '❤️', 'Home', [['welcome', 'Welcome']]],
    ['feel', '🌷', 'Feel Better', [['needs', 'Moods 💗'], ['smile', 'Smile Station 🚨'], ['hug', 'Hug 🧸'], ['confidence', 'Confidence ✨']]],
    ['notes', '💌', 'Love Notes', [['compliments', 'Compliments ✨'], ['letters', 'Open When 💌'], ['note', 'From Varun 🌸'], ['notice', 'Things I Notice 👀'], ['final', 'Dear Tannu 💗']]],
    ['fun', '✨', 'Fun & Flirty', [['laugh', 'Laugh Lab 😂'], ['flirty', 'Flirty Corner 😏'], ['wyr', 'Would You Rather 🤔'], ['dates', 'Imaginary Dates 🌙'], ['priorities', 'Priority List 🏆'], ['secret', 'Secret ⚠️']]],
    ['universe', '📸', 'Our Universe', [['gallery', 'Polaroids 📸'], ['beauty', 'Moonlight 🌙'], ['certificate', 'Queen Tannu 👑']]],
    ['surprises', '🎁', 'Surprises', [['jar', 'Happy Jar 🍯'], ['pals', 'Plush Pals 🐾'], ['coupons', 'Love Coupons 🎟️'], ['midnight', 'Midnight 🌙']]],
  ];
  const nav = $('#nav');
  PAGES.forEach(([id, ico, label, tabs]) => {
    const b = document.createElement('button');
    b.dataset.nav = id; b.innerHTML = `<i aria-hidden="true">${ico}</i><span>${label}</span>`;
    b.addEventListener('click', () => go(id));
    nav.appendChild(b);
    if (tabs.length > 1) {
      const bar = $(`#pg-${id} .tabs`);
      bar.setAttribute('aria-label', label);
      tabs.forEach(([pid, tl]) => {
        const t = document.createElement('button');
        t.className = 'tab'; t.setAttribute('role', 'tab'); t.dataset.tab = pid; t.textContent = tl;
        t.addEventListener('click', () => go(pid));
        bar.appendChild(t);
      });
    }
  });
  const parentOf = pid => PAGES.find(p => p[0] === pid || p[3].some(t => t[0] === pid));
  let current = 'welcome', curPage = null;
  const lastTab = {};
  function go(target, quiet) {
    const pg = parentOf(target); if (!pg) return;
    const pid = pg[3].some(t => t[0] === target) ? target : (lastTab[pg[0]] || pg[3][0][0]);
    if (pid !== 'secret') resetSecret();
    if (pg[0] !== curPage) {
      if (curPage) $('#pg-' + curPage).classList.remove('active'); $('#pg-' + pg[0]).classList.add('active');
      curPage = pg[0]; setTheme(curPage);
    }
    $$('.panel.active').forEach(p => p.classList.remove('active'));
    $('#page-' + pid).classList.add('active');
    current = pid; lastTab[pg[0]] = pid;
    $$('.tab').forEach(t => { const on = t.dataset.tab === pid; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    $$('#nav button').forEach(b => b.dataset.nav === curPage ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    window.scrollTo(0, 0);
    document.title = `${pg[2]} · Tannu's Happy Place 💗`;
    if (!quiet) { try { history.replaceState(null, '', '#' + pid); } catch (e) {} }
    document.dispatchEvent(new CustomEvent('hp:panel', { detail: pid }));
  }
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); });
  document.addEventListener('keydown', e => {
    const t = e.target.closest && e.target.closest('.tab'); if (!t || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const all = $$('.tab', t.parentNode), i = all.indexOf(t), n = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length]; n.click(); n.focus();
  });
  document.addEventListener('visibilitychange', () => {});

  /* ============ PAGE FEATURES ============ */
  // daily bits (change once per day)
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const allJokes = [].concat(jokes.joke, jokes.flirt, jokes.choc);
  $('#daily-compliment').textContent = compliments[day % compliments.length];
  $('#daily-joke').textContent = allJokes[day % allJokes.length];
  $('#daily-quote').textContent = dailyQuotes[day % dailyQuotes.length];

  // smile
  $('#smile-btn').addEventListener('click', e => { say($('#smile-msg'), nextSmile()); burst(e.currentTarget, 7); buzz(); });
  $('#surprise-btn').addEventListener('click', () => say($('#surprise-msg'), nextSurprise()));
  $('#mood-btn').addEventListener('click', () => say($('#surprise-msg'), nextMood()));

  // compliments
  $('#compliment-btn').addEventListener('click', e => { say($('#compliment-msg'), nextCompliment()); burst(e.currentTarget, 5); buzz(); });

  // laugh lab
  $$('[data-joke]').forEach(b => b.addEventListener('click', () => say($('#joke-msg'), nextJoke[b.dataset.joke]())));

  // certificate
  $('#confetti-btn').addEventListener('click', () => { confetti(); buzz(25); });

  // jar
  const jar = $('#jar');
  jar.addEventListener('click', () => {
    jar.classList.remove('shake'); void jar.offsetWidth; jar.classList.add('shake');
    say($('#jar-msg'), nextNote()); burst(jar, 6); buzz();
  });

  // secret
  const secretBtn = $('#secret-btn'), secretLog = $('#secret-log');
  let secretTimers = [];
  function resetSecret() {
    secretTimers.forEach(clearTimeout); secretTimers = [];
    secretLog.innerHTML = '';
    secretBtn.disabled = false;
    secretBtn.textContent = '⚠️ DO NOT PRESS ⚠️';
  }
  secretBtn.addEventListener('click', () => {
    if (secretBtn.disabled) return;
    secretBtn.disabled = true; buzz(30);
    secretLog.innerHTML = '';
    secretLines.forEach((line, i) => {
      secretTimers.push(setTimeout(() => {
        const li = document.createElement('li'); li.textContent = line; secretLog.appendChild(li);
        if (i === secretLines.length - 1) { burst(secretBtn, 12); secretBtn.disabled = false; secretBtn.textContent = 'Press again (it\'s addictive) 😏'; }
      }, 900 * (i + 1)));
    });
  });

  // final
  $('#yes-btn').addEventListener('click', e => {
    say($('#yes-msg'), 'Screenshot this and send it to Varun. He\'ll pretend to be calm. He won\'t be. 😌☕');
    confetti(); burst(e.currentTarget, 10); buzz(30);
  });

  /* ============ PRIORITIES + VARUN'S CLIMB ============ */
  const list = $('#prio-list'), varun = $('#prio-varun');
  const defaultOrder = ['khushi', 'hot', 'anime', 'varun'];
  const medals = { 1: '🥇 #1', 2: '🥈 #2', 3: '🥉 #3', 4: '#4' };
  const tips = [
    'Currently stuck at the bottom. Plotting. 🕵️', 'Warming up. Stretching. Rehearsing a smooth line.',
    'Learning anime names. Pronouncing them wrong, but trying.', 'Anime is looking nervous. Varun is closing in.',
    'Watching one more episode "for research". 🎌', 'Hot chocolate order memorised. Extra marshmallows. 🍫',
    'Even Hot Chocolate is sweating a little. ☕', 'Brought snacks for Khushi. She is watching closely.',
    "Khushi's eyebrow just went up. That's progress.", 'One more push. The crown is within reach. 👑',
    "#1. Varun has been informed. He is not calm. 😳",
  ];
  const rankMsg = {
    3: 'Overtook Anime! Even the opening song paused. 🎌',
    2: 'Overtook Hot Chocolate! It spilled a little. ☕',
    1: "Overtook Khushi?! She has been notified and is… tolerating it. Varun is #1 for now. She has requested a rematch. 🌸👑",
  };
  const varunDesc = {
    4: 'Working his way up. Slowly. Against Khushi, hot chocolate and anime.',
    3: 'Passed anime. The opening song paused out of respect.',
    2: 'Ahead of hot chocolate now. Legend says this has never happened.',
    1: 'Number one (this week). Khushi has asked for a rematch.',
  };
  let progress = 4;
  const rankOf = p => (p >= 100 ? 1 : p >= 67 ? 2 : p >= 34 ? 3 : 4);
  const climbBtn = $('#climb-btn'), barFill = $('#bar-fill'), barPct = $('#bar-pct'), tipEl = $('#climb-tip');

  function paintRanks() {
    $$('.prio', list).forEach((el, i) => { $('.rank', el).textContent = medals[i + 1]; });
    const r = rankOf(progress);
    $('#varun-tag').textContent = `(currently #${r})`;
    $('#varun-desc').textContent = varunDesc[r];
    varun.classList.toggle('top', r === 1);
  }

  // FLIP: swap Varun with the card above him and animate the move
  function moveUp() {
    const above = varun.previousElementSibling;
    if (!above) return;
    const a = above.getBoundingClientRect().top, v = varun.getBoundingClientRect().top;
    list.insertBefore(varun, above);
    const a2 = above.getBoundingClientRect().top, v2 = varun.getBoundingClientRect().top;
    if (reduceMotion) return;
    const dv = v - v2, da = a - a2;
    varun.style.zIndex = 2;
    varun.animate([
      { transform: `translateY(${dv}px) scale(1)` },
      { transform: `translateY(${dv * .45}px) scale(1.06)`, offset: .5 },
      { transform: 'translateY(0) scale(1)' },
    ], { duration: 750, easing: 'cubic-bezier(.3,1.2,.5,1)' }).onfinish = () => { varun.style.zIndex = ''; };
    above.animate([{ transform: `translateY(${da}px)` }, { transform: 'translateY(0)' }], { duration: 750, easing: 'cubic-bezier(.3,1.2,.5,1)' });
  }

  function resetClimb() {
    progress = 4;
    defaultOrder.forEach(k => list.appendChild($('#prio-' + k)));
    barFill.style.transform = 'scaleX(.04)'; barPct.textContent = '4%';
    tipEl.textContent = tips[0];
    climbBtn.textContent = '⬆️ Help Varun climb';
    paintRanks();
  }

  climbBtn.addEventListener('click', () => {
    if (progress >= 100) { resetClimb(); return; }
    const before = rankOf(progress);
    progress = Math.min(progress + 3 + ((Math.random() * 7) | 0), 100);
    const after = rankOf(progress);
    barFill.style.transform = `scaleX(${progress / 100})`;
    barPct.textContent = progress + '%';
    tipEl.textContent = tips[Math.min((progress / 10) | 0, tips.length - 1)];
    buzz();

    if (after < before) {
      for (let r = before; r > after; r--) moveUp();
      paintRanks();
      tipEl.textContent = rankMsg[after];
      burst(varun, 12);
      if (after === 1) { setTimeout(confetti, 350); climbBtn.textContent = '↺ Watch him climb again'; }
    } else if (!reduceMotion) {
      // small hop on every press so each tap feels like a step up
      varun.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-9px) scale(1.03)' }, { transform: 'translateY(0)' }], { duration: 320, easing: 'ease-out' });
      burst(climbBtn, 5);
    }
  });
  resetClimb();


  /* ============ DOLLS (inline SVG: bear, bunny, cat, puppy, panda, penguin, fox, owl) ============ */
  // preset = [fur, belly, inner ear / pads, bow, detail colour]
  const PRESETS = {
    brown:    ['#d9a06b', '#f7dcc0', '#f1b3a0', '#ff6f9d', '#a8683f'],
    choco:    ['#a8683f', '#e9c9a6', '#e0a08a', '#ff6f9d', '#6e3f22'],
    pink:     ['#ffb3c8', '#ffe6ee', '#ff8fb4', '#b9a3ff', '#e58aa9'],
    cream:    ['#fff0e2', '#ffffff', '#ffc1d4', '#ff6f9d', '#e6c9a8'],
    lilac:    ['#cdbdff', '#f1ebff', '#ffc1d4', '#ff6f9d', '#a38fe0'],
    orange:   ['#f5a55c', '#fff0dc', '#ffb3b3', '#ff6f9d', '#c9702e'],
    gray:     ['#b9c0cc', '#f2f4f8', '#ffc1d4', '#ff6f9d', '#7d8697'],
    black:    ['#3d3a4a', '#8a8699', '#ffb3c8', '#ff6f9d', '#23212c'],
    white:    ['#ffffff', '#fff5f7', '#ffc1d4', '#ff6f9d', '#e8dfe3'],
    tan:      ['#e3b27a', '#fff2dd', '#f1b3a0', '#ff6f9d', '#a8683f'],
    navy:     ['#4b5a82', '#ffffff', '#ffb3c8', '#ff6f9d', '#2f3a5c'],
    owlbrown: ['#b98a5e', '#f3dfc3', '#e6b98f', '#ff6f9d', '#7e5636'],
    yellow:   ['#ffd84d', '#fff3b0', '#ffb347', '#ff6f9d', '#e0a800'],
    varunblue:['#5fa8d3', '#8cc5e6', '#e0a07c', '#ff6f9d', '#2a1c19'],
  };
  const DEFAULT_FUR = { bear: 'brown', bunny: 'cream', cat: 'orange', puppy: 'tan', panda: 'white', penguin: 'navy', fox: 'orange', owl: 'owlbrown', duck: 'yellow', varun: 'varunblue' };
  function dollSVG(kind, acc, fur) {
    const P = PRESETS[fur] || PRESETS[DEFAULT_FUR[kind]] || PRESETS.brown;
    const f = P[0], b = P[1], ie = P[2], bow = P[3];
    const d = kind === 'panda' ? '#2b2b33' : P[4];
    const limb = kind === 'panda' ? d : f;
    const flat = kind === 'penguin' || kind === 'duck';
    const foot = (kind === 'penguin' || kind === 'owl' || kind === 'duck') ? '#ffb347' : kind === 'varun' ? '#3a2f2c' : limb;
    const raised = acc === 'pom';
    const bunny = kind === 'bunny';

    // ears
    let ears = '';
    if (kind === 'bear') ears = `<circle cx="30" cy="30" r="16" fill="${f}"/><circle cx="30" cy="30" r="8" fill="${ie}"/><circle cx="90" cy="30" r="16" fill="${f}"/><circle cx="90" cy="30" r="8" fill="${ie}"/>`;
    if (bunny) ears = `<ellipse cx="42" cy="20" rx="10" ry="28" fill="${f}"/><ellipse cx="42" cy="23" rx="5" ry="19" fill="${ie}"/><ellipse cx="78" cy="20" rx="10" ry="28" fill="${f}"/><ellipse cx="78" cy="23" rx="5" ry="19" fill="${ie}"/>`;
    if (kind === 'cat') ears = `<path d="M22 46 L30 8 L54 24 Z" fill="${f}" stroke="${f}" stroke-width="6" stroke-linejoin="round"/><path d="M31 38 L33 21 L45 28 Z" fill="${ie}"/><path d="M98 46 L90 8 L66 24 Z" fill="${f}" stroke="${f}" stroke-width="6" stroke-linejoin="round"/><path d="M89 38 L87 21 L75 28 Z" fill="${ie}"/>`;
    if (kind === 'fox') ears = `<path d="M22 50 L32 4 L58 26 Z" fill="${f}" stroke="${f}" stroke-width="6" stroke-linejoin="round"/><path d="M31 42 L34 17 L48 28 Z" fill="${d}"/><path d="M98 50 L88 4 L62 26 Z" fill="${f}" stroke="${f}" stroke-width="6" stroke-linejoin="round"/><path d="M89 42 L86 17 L72 28 Z" fill="${d}"/>`;
    if (kind === 'panda') ears = `<circle cx="30" cy="30" r="15" fill="${d}"/><circle cx="90" cy="30" r="15" fill="${d}"/>`;
    if (kind === 'owl') ears = `<path d="M26 42 L30 8 L56 24 Z" fill="${f}" stroke="${f}" stroke-width="5" stroke-linejoin="round"/><path d="M94 42 L90 8 L64 24 Z" fill="${f}" stroke="${f}" stroke-width="5" stroke-linejoin="round"/>`;

    if (kind === 'duck') ears = `<path d="M55 24 Q52 8 44 10 M61 22 Q62 4 72 6 M66 25 Q74 12 82 16" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if (kind === 'varun') ears = `<circle cx="21" cy="60" r="8" fill="#e9b48c"/><circle cx="99" cy="60" r="8" fill="#e9b48c"/><circle cx="21" cy="60" r="4" fill="#d99b73"/><circle cx="99" cy="60" r="4" fill="#d99b73"/>`;

    // tails (drawn behind the body, they wag)
    let tail = '';
    if (kind === 'cat') tail = `<path class="tail" d="M88 134 C114 134 120 104 106 92" stroke="${f}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    if (kind === 'puppy') tail = `<path class="tail" d="M90 130 Q112 126 108 104" stroke="${f}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    if (kind === 'fox') tail = `<g class="tail"><ellipse cx="107" cy="106" rx="13" ry="28" transform="rotate(28 107 106)" fill="${f}"/><ellipse cx="115" cy="90" rx="9" ry="10" transform="rotate(28 115 90)" fill="#fff"/></g>`;

    if (kind === 'duck') tail = `<path class="tail" d="M86 128 L110 116 L100 140 Z" fill="${f}" stroke="${f}" stroke-width="4" stroke-linejoin="round"/>`;

    // arms
    const armL = raised
      ? `<ellipse cx="20" cy="94" rx="9" ry="19" transform="rotate(-35 20 94)" fill="${limb}"/>`
      : `<ellipse cx="27" cy="106" rx="10" ry="20" transform="rotate(18 27 106)" fill="${limb}"/>`;
    const armR = raised
      ? `<g class="arm-r"><ellipse cx="100" cy="94" rx="9" ry="19" transform="rotate(35 100 94)" fill="${limb}"/></g>`
      : `<g class="arm-r"><ellipse cx="93" cy="106" rx="10" ry="20" transform="rotate(-18 93 106)" fill="${limb}"/></g>`;

    // accessories
    let extra = '';
    if (acc === 'bow') extra = `<path d="M60 99 L44 90 L44 108 Z" fill="${bow}"/><path d="M60 99 L76 90 L76 108 Z" fill="${bow}"/><circle cx="60" cy="99" r="5" fill="#fff" opacity=".85"/>`;
    if (acc === 'heart') extra = `<path class="heart-held" d="M60 130 C42 116 45 100 60 108 C75 100 78 116 60 130Z" fill="#ff4f86"/>`;
    if (acc === 'mug') extra = `<g><rect x="44" y="110" width="30" height="24" rx="5" fill="#fff1e6"/><path d="M74 115 h6 a6 6 0 0 1 0 12 h-6" stroke="#fff1e6" stroke-width="4" fill="none"/><rect x="44" y="110" width="30" height="8" rx="3" fill="#7a3f2b"/></g>` +
      `<path class="steam" d="M52 106 q-5 -6 0 -12" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path class="steam" d="M62 106 q-5 -6 0 -12" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    if (acc === 'crown') extra = `<path d="M40 24 L46 8 L53 20 L60 4 L67 20 L74 8 L80 24 Z" fill="#ffd58a" stroke="#e0a53a" stroke-width="2" stroke-linejoin="round"/>`;
    if (acc === 'pom') extra = `<circle cx="11" cy="72" r="10" fill="${bow}"/><circle cx="109" cy="72" r="10" fill="${bow}"/><circle cx="8" cy="69" r="3" fill="#fff" opacity=".5"/><circle cx="106" cy="69" r="3" fill="#fff" opacity=".5"/>`;

    // body
    const bellyRx = kind === 'penguin' ? 24 : 19, bellyRy = kind === 'penguin' ? 26 : 20;
    let body = `<ellipse cx="60" cy="108" rx="32" ry="32" fill="${f}"/><ellipse cx="60" cy="${kind === 'penguin' ? 114 : 112}" rx="${bellyRx}" ry="${bellyRy}" fill="${b}"/>`;
    if (kind === 'owl') body += `<path d="M48 102 q4 5 8 0 M64 102 q4 5 8 0 M56 114 q4 5 8 0 M44 116 q4 5 8 0 M68 116 q4 5 8 0" stroke="${d}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".55"/>`;
    const feet = `<ellipse cx="42" cy="140" rx="${flat ? 15 : 14}" ry="${flat ? 7 : 9}" fill="${foot}"/><ellipse cx="78" cy="140" rx="${flat ? 15 : 14}" ry="${flat ? 7 : 9}" fill="${foot}"/>` +
      ((flat || kind === 'owl' || kind === 'varun') ? '' : `<ellipse cx="42" cy="142" rx="6" ry="4" fill="${ie}"/><ellipse cx="78" cy="142" rx="6" ry="4" fill="${ie}"/>`);

    // head + face
    const head = `<circle cx="60" cy="58" r="40" fill="${kind === 'varun' ? '#e9b48c' : f}"/>`;
    let face = '';
    const eyes = `<g class="eyes"><circle cx="45" cy="54" r="4.6" fill="#2a1510"/><circle cx="75" cy="54" r="4.6" fill="#2a1510"/><circle cx="46.6" cy="52.4" r="1.5" fill="#fff"/><circle cx="76.6" cy="52.4" r="1.5" fill="#fff"/></g>`;
    const cheeks = `<ellipse cx="35" cy="68" rx="7" ry="4.5" fill="#ff8fb4" opacity=".55"/><ellipse cx="85" cy="68" rx="7" ry="4.5" fill="#ff8fb4" opacity=".55"/>`;
    const mouth = `<path d="M60 70 V74 M53 76 Q60 83 67 76" stroke="#3b2118" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    if (kind === 'puppy') face += `<ellipse cx="22" cy="58" rx="13" ry="27" transform="rotate(10 22 58)" fill="${d}"/><ellipse cx="98" cy="58" rx="13" ry="27" transform="rotate(-10 98 58)" fill="${d}"/>`;
    if (kind === 'fox') face += `<path d="M21 66 Q38 92 60 86 Q82 92 99 66 Q80 60 60 68 Q40 60 21 66Z" fill="${b}"/>`;
    if (kind === 'panda') face += `<ellipse cx="45" cy="56" rx="10" ry="12" transform="rotate(-20 45 56)" fill="${d}"/><ellipse cx="75" cy="56" rx="10" ry="12" transform="rotate(20 75 56)" fill="${d}"/><circle cx="45" cy="55" r="6.4" fill="#fff"/><circle cx="75" cy="55" r="6.4" fill="#fff"/>`;
    if (kind === 'penguin') {
      face += `<ellipse cx="60" cy="68" rx="29" ry="22" fill="${b}"/>` + cheeks + eyes + `<path d="M52 64 L68 64 L60 77 Z" fill="#ffb347" stroke="#ffb347" stroke-width="2" stroke-linejoin="round"/>`;
    } else if (kind === 'duck') {
      face += cheeks + eyes + `<ellipse cx="60" cy="70" rx="16" ry="9" fill="#ffa63d"/><path d="M46 70 Q60 75 74 70" stroke="#d9801a" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="55" cy="66" r="1.3" fill="#b8650f"/><circle cx="65" cy="66" r="1.3" fill="#b8650f"/>`;
    } else if (kind === 'varun') {
      face += `<ellipse cx="35" cy="68" rx="7" ry="4.5" fill="#ff8fb4" opacity=".5"/><ellipse cx="85" cy="68" rx="7" ry="4.5" fill="#ff8fb4" opacity=".5"/>` + eyes +
        `<path d="M38 45 Q45 41 52 45 M68 45 Q75 41 82 45" stroke="#2a1c19" stroke-width="2.6" fill="none" stroke-linecap="round"/>` +
        `<path d="M60 58 Q56 66 61 67" stroke="#c98f66" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M50 75 Q60 85 70 75" stroke="#7a3f2b" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
        `<path d="M19 58 C13 16 44 6 60 6 C80 6 107 16 101 58 C97 44 91 34 79 30 C66 38 44 38 34 30 C25 36 21 46 19 58 Z" fill="#2a1c19"/>`;
    } else if (kind === 'owl') {
      face += `<circle cx="43" cy="56" r="15" fill="#fff6e6" stroke="${d}" stroke-width="2"/><circle cx="77" cy="56" r="15" fill="#fff6e6" stroke="${d}" stroke-width="2"/>` +
        `<g class="eyes"><circle cx="45" cy="57" r="7" fill="#2a1510"/><circle cx="75" cy="57" r="7" fill="#2a1510"/><circle cx="47.4" cy="54.6" r="2.2" fill="#fff"/><circle cx="77.4" cy="54.6" r="2.2" fill="#fff"/></g>` +
        `<path d="M54 66 L66 66 L60 78 Z" fill="#ffb347" stroke="#ffb347" stroke-width="2" stroke-linejoin="round"/>`;
    } else {
      const nose = (kind === 'bear') ? '#3b2118' : (kind === 'bunny' || kind === 'cat') ? '#ff8fb4' : '#2a1510';
      const nrx = kind === 'puppy' ? 7.5 : 5.5, nry = kind === 'puppy' ? 5 : 4;
      face += `<ellipse cx="60" cy="72" rx="16" ry="12" fill="${b}"/>` + cheeks +
        `<ellipse cx="60" cy="66" rx="${nrx}" ry="${nry}" fill="${nose}"/>` + mouth + eyes;
      if (kind === 'puppy') face += `<path d="M56 79 Q60 94 64 79 Z" fill="#ff7a9a"/>`;
      if (kind === 'cat') face += `<path d="M31 68 L9 63 M31 73 L9 74 M89 68 L111 63 M89 73 L111 74" stroke="#3b2118" stroke-width="1.6" stroke-linecap="round" opacity=".5"/><path d="M60 24 V34 M51 26 L53 34 M69 26 L67 34" stroke="${d}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`;
    }
    return `<svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g transform="translate(0,10)">` +
      tail + ears + feet + body + armL + armR + head + face + extra + `</g></svg>`;
  }
  $$('[data-doll]').forEach(el => {
    el.classList.add('doll'); el.setAttribute('aria-hidden', 'true');
    el.innerHTML = dollSVG(el.dataset.doll, el.dataset.acc || 'none', el.dataset.fur || 'brown');
  });
  const jump = (el) => { if (!el || reduceMotion) return; el.classList.remove('jump'); void el.offsetWidth; el.classList.add('jump'); };
  const jumpAll = (sel) => $$(sel).forEach(jump);
  document.addEventListener('animationend', e => {
    if (e.animationName === 'jump') e.target.classList.remove('jump');
    if (e.animationName === 'swing') e.target.classList.remove('swing');
  });
  // tap a doll: it jumps and sends hearts. Tap empty space: one sparkle.
  const SAYS = {
    bear: ['*big hug* 🤗', 'hug time!', 'grrr… cuddles'], bunny: ['boing boing!', '*hop hop* 🥕', 'nose wiggle!'],
    cat: ['meow~', 'purrr 😸', 'mew mew!', 'nya~ 🐾'], puppy: ['woof woof!', 'arf! arf!', '*tail wags* 🐶', 'boop!'],
    panda: ['*munch bamboo* 🎋', 'nom nom nom', 'sleepy hug…'], penguin: ['noot noot! 🐧', '*waddle waddle*', 'brrr… hug?'],
    fox: ['yip yip! 🦊', 'wa-pa-pa-pow!', '*happy fox noises*'], owl: ['hoo hoo! 🦉', 'hoot hoot~', 'who loves Tannu? 🌙'],
    duck: ['quack quack! 🦆', '*waddle waddle*', 'quaaack~'],
    varun: ['Hi Tannu! 💗', 'hot chocolate? ☕', '*waves nervously*', 'you look great btw 😳'],
  };
  const PETS = { cat: 'purrrrr… 😻', puppy: 'happy wiggles! 🐶', panda: '*sleepy panda smile*', penguin: '*flaps happily*', fox: 'yip! more pats!', owl: 'hoo… that’s nice', bunny: '*binky!*', duck: '*happy quacks*', varun: 'okay okay… *blushes* 😳', bear: '*melts into a hug*' };
  const NAMES = { bear: 'Teddy', bunny: 'Mr Rabbit', cat: 'Mochi', penguin: 'Lilly', duck: 'Lucy' };
  const rndOf = a => a[(Math.random() * a.length) | 0];
  let pats = 0; const patEl = $('#pal-count');
  const addPat = () => { pats++; if (patEl) patEl.textContent = `Pats given: ${pats} 💗`; };
  function sayBubble(el, text) {
    if (document.querySelectorAll('.doll-say').length > 5) return;
    const r = el.getBoundingClientRect();
    const t = document.createElement('span');
    t.className = 'doll-say'; t.textContent = text;
    t.style.left = Math.min(Math.max(r.left + r.width / 2, 70), innerWidth - 70) + 'px'; t.style.top = Math.max(r.top + 6, 64) + 'px';
    document.body.appendChild(t);
    if (reduceMotion) { setTimeout(() => t.remove(), 1300); return; }
    t.animate([
      { opacity: 0, transform: 'translate(-50%,0) scale(.6)' },
      { opacity: 1, transform: 'translate(-50%,-26px) scale(1)', offset: .25 },
      { opacity: 1, transform: 'translate(-50%,-34px) scale(1)', offset: .75 },
      { opacity: 0, transform: 'translate(-50%,-48px) scale(.95)' },
    ], { duration: 1500, easing: 'ease-out' }).onfinish = () => t.remove();
  }
  document.addEventListener('click', e => {
    const d = e.target.closest('.doll');
    if (d) { const k = d.dataset.doll; jump(d); burst(d, 4); buzz(); sayBubble(d, (NAMES[k] ? NAMES[k] + ': ' : '') + rndOf(SAYS[k] || SAYS.bear)); addPat(); }
  });
  // press and hold = head pats: hearts keep coming until you let go
  let petT = null, petD = null;
  const petStop = () => { clearTimeout(petT); clearInterval(petT); if (petD) petD.classList.remove('petted'); petD = null; petT = null; };
  document.addEventListener('pointerdown', e => {
    const d = e.target.closest('.doll'); if (!d) return;
    petStop();
    petT = setTimeout(() => {
      petD = d; d.classList.add('petted'); sayBubble(d, PETS[d.dataset.doll] || PETS.bear); burst(d, 3); buzz(15);
      petT = setInterval(() => { burst(d, 2); addPat(); buzz(8); }, 380);
    }, 450);
  });
  ['pointerup', 'pointercancel', 'pointerleave', 'contextmenu'].forEach(ev => document.addEventListener(ev, petStop));
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('button, a, .doll, [role="button"], .pola, .menu')) burstAt(e.clientX, e.clientY, 1);
  });

  // dolls react to what she taps
  $('#smile-btn').addEventListener('click', () => jumpAll('#page-smile .doll'));
  $('#compliment-btn').addEventListener('click', () => jumpAll('#page-compliments .doll'));
  $$('[data-joke]').forEach(b => b.addEventListener('click', () => jumpAll('#page-laugh .doll')));
  jar.addEventListener('click', () => jumpAll('.jar-row .doll'));
  secretBtn.addEventListener('click', () => jumpAll('#page-secret .doll'));
  $('#confetti-btn').addEventListener('click', () => jumpAll('.dance-row .doll'));
  $('#pal-all').addEventListener('click', e => { $$('#page-pals .doll').forEach((el, i) => setTimeout(() => { jump(el); burst(el, 3); }, i * 90)); burst(e.currentTarget, 8); buzz(25); pats += 8; patEl.textContent = `Pats given: ${pats} 💗`; });
  $('#yes-btn').addEventListener('click', () => jumpAll('#hug .doll'));
  climbBtn.addEventListener('click', () => {
    const cheer = $('#cheer-bear'); jump(cheer);
    if (progress >= 100) setTimeout(() => jump(cheer), 450);
  });

  // polaroids swing when tapped
  $$('.pola').forEach(p => p.addEventListener('click', () => {
    p.classList.remove('swing'); void p.offsetWidth; p.classList.add('swing'); buzz();
    burst(p, 4);
  }));

  /* ============ HERO: letters + photo stack ============ */
  (function heroTitle() {
    const h = $('#hero-title');
    const chars = Array.from(h.textContent);
    h.textContent = '';
    chars.forEach((c, i) => {
      const sp = document.createElement('span');
      sp.className = 'ch'; sp.style.setProperty('--i', i); sp.textContent = c; sp.setAttribute('aria-hidden', 'true');
      h.appendChild(sp);
    });
  })();

  const heroPhotos = $$('#hero-photo .ph');
  let heroIdx = 0, heroTimer;
  const loadLazy = () => $$('img[data-src]').forEach(img => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
  const heroNext = () => {
    loadLazy();
    heroPhotos[heroIdx].classList.remove('is-on');
    heroIdx = (heroIdx + 1) % heroPhotos.length;
    heroPhotos[heroIdx].classList.add('is-on');
  };
  const heroStart = () => {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => { if (current === 'welcome' && !document.hidden) heroNext(); }, 4500);
  };
  const heroBox = $('#hero-photo');
  heroBox.addEventListener('click', () => { heroNext(); heroStart(); burst(heroBox, 5); buzz(); });
  heroBox.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); heroBox.click(); } });
  heroStart();
  // fetch the other photos once the first screen is done
  addEventListener('load', () => (window.requestIdleCallback || (f => setTimeout(f, 700)))(loadLazy));

  window.HP = { say, burst, confetti, buzz, go, bag, jump, $, $$, reduceMotion };
  /* ============ START ============ */
  const start = location.hash.slice(1);
  go(parentOf(start) ? start : 'welcome', true);
  // keep canvas sized if the phone rotates mid-confetti is not needed: it is resized on each launch
})();
