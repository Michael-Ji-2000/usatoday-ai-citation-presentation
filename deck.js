(() => {
  if (location.search.includes('static')) document.documentElement.classList.add('no-anim');
  const deck = document.getElementById('deck');
  const slides = [...document.querySelectorAll('.slide')];
  let cur = 0;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };
  const fmt = n => Math.round(n).toLocaleString('en-US');

  /* ---------- scale 1600x900 stage to window ---------- */
  function fit() {
    const s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    deck.style.transform = `scale(${s})`;
  }
  window.addEventListener('resize', fit); fit();

  /* ---------- count-up numbers ---------- */
  function countUp(root) {
    root.querySelectorAll('[data-count]').forEach(el => {
      const target = +el.dataset.count, suf = el.dataset.suffix || '';
      const t0 = performance.now(), dur = document.documentElement.classList.contains('no-anim') ? 0 : 1300;
      const tick = now => {
        const p = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * e) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0' + suf;
      requestAnimationFrame(tick);
    });
  }

  /* ---------- horizontal bars ---------- */
  function bars(root) {
    root.querySelectorAll('.hbars').forEach(hb => {
      const rows = [...hb.querySelectorAll('.hb')];
      const max = Math.max(...rows.map(r => +r.dataset.v));
      rows.forEach((r, i) => {
        const b = r.querySelector('.hb-b');
        b.style.width = '0';
        later(() => { b.style.width = (100 * (+r.dataset.v) / max) + '%'; }, 300 + i * 110);
      });
    });
  }

  /* ---------- slide 2: chat animation ---------- */
  function chat(slide) {
    const u = slide.querySelector('.bubble.user');
    const bot = slide.querySelector('#botAnswer');
    const rev = slide.querySelector('#chatReveal');
    if (!u) return;
    const text = u.dataset.type;
    u.textContent = ''; u.classList.add('caret');
    bot.classList.add('hidden'); rev.classList.add('hidden');
    const chip = bot.querySelector('.chip'); chip.classList.remove('pulse');
    let i = 0;
    const type = () => {
      if (i <= text.length) { u.textContent = text.slice(0, i++); later(type, 28); }
      else {
        u.classList.remove('caret');
        later(() => bot.classList.remove('hidden'), 700);
        later(() => chip.classList.add('pulse'), 1700);
        later(() => rev.classList.remove('hidden'), 3200);
      }
    };
    later(type, 900);
  }

  /* ---------- process steps ---------- */
  const STEPS = [
    ['1 · Pick stories', 'We pulled <b>3,992 real USA TODAY Network stories</b> from the content system: about half from 2025 and half from January to October 2026, across sports, news, life and entertainment.'],
    ['2 · Ask like Linda', 'An AI writes <b>one natural question per story</b>, playing a daily news reader who saw the headline but didn\'t read the story. The questions never mention USA TODAY, so ChatGPT picks its own sources.'],
    ['3 · Let ChatGPT answer', 'Up to <b>25 robot browsers</b> open ChatGPT (guest mode, web search on) and ask in parallel, pausing 20–30 seconds like a person. If ChatGPT asks to log in, the story goes back in the queue. <b>4,000 answers took about 2 days.</b>'],
    ['4 · Collect every source', 'For every answer we save the text, every cited source, <b>and every page ChatGPT read but didn\'t cite</b>: 43,576 search results. An early bug lost some of these pages; we found it and fixed it.'],
    ['5 · Check: is it ours?', 'We check whether any source is a <b>copy of our story</b> (same headline on another site) and whether the answer <b>repeats our exact phrases</b>. Results land in one table per story, ready for a monthly report.']
  ];
  document.querySelectorAll('.step').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    document.querySelectorAll('.step').forEach(b => b.classList.remove('sel'));
    btn.classList.add('sel');
    const [t, b] = STEPS[+btn.dataset.step];
    const d = document.getElementById('stepDetail');
    d.innerHTML = `<div class="sd-title">${t}</div><div class="sd-body">${b}</div>`;
  }));

  /* ---------- finding 2: section toggle ---------- */
  const SEC = { all: [11.6, 23.2], sports: [13.4, 26.0], news: [11.7, 26.3], life: [9.6, 20.2], ent: [11.6, 20.5] };
  function setSection(k) {
    const [a, b] = SEC[k];
    const bars = document.querySelectorAll('#copyBars .vb');
    const scale = v => (v / 30 * 360) + 'px';
    bars[0].querySelector('.vb-bar').style.height = scale(a);
    bars[1].querySelector('.vb-bar').style.height = scale(b);
    bars[0].querySelector('.vb-v').textContent = a.toFixed(1) + '%';
    bars[1].querySelector('.vb-v').textContent = b.toFixed(1) + '%';
    document.getElementById('copyX').textContent = (b / a).toFixed(1) + '×';
    document.querySelectorAll('#secToggle .tg').forEach(t => t.classList.toggle('on', t.dataset.k === k));
  }
  document.querySelectorAll('#secToggle .tg').forEach(t => t.addEventListener('click', e => { e.stopPropagation(); setSection(t.dataset.k); }));

  /* ---------- finding 5: people icons ---------- */
  function people(slide) {
    slide.querySelectorAll('.pp-row').forEach(row => {
      const on = +row.dataset.n;
      row.innerHTML = '';
      for (let i = 0; i < 10; i++) row.appendChild(document.createElement('i'));
      [...row.children].slice(0, on).forEach((el, i) => later(() => el.classList.add('on'), 700 + i * 250));
    });
    // fix 1 in 5 => 2 of 10
  }

  /* ---------- calculator ---------- */
  const vol = document.getElementById('vol'), ctr = document.getElementById('ctr');
  function calc() {
    const v = +vol.value, c = +ctr.value / 100;
    const impr = v * 0.101, visits = impr * c;
    document.getElementById('volOut').textContent = fmt(v);
    document.getElementById('ctrOut').textContent = Math.round(c * 100) + '%';
    document.getElementById('outImpr').textContent = fmt(impr);
    document.getElementById('outVisits').textContent = fmt(visits);
  }
  [vol, ctr].forEach(el => {
    el.addEventListener('input', calc);
    ['click', 'mousedown', 'keydown'].forEach(ev => el.addEventListener(ev, e => e.stopPropagation()));
  });
  calc();

  /* ---------- recommendations ---------- */
  const RECS = [
    { t: 'Put our name back on syndicated copies', imp: 'Very high', eff: 'Medium', own: 'Syndication & partnerships, with legal',
      why: 'Yahoo (463) and AOL (223) are ChatGPT\'s top “sources” for our reporting. USA TODAY: 0. The leak happens in syndication.',
      first: 'Require every partner copy to carry a visible “Originally published by USA TODAY” line, a canonical link back to usatoday.com, and source metadata. Re-run the pipeline to see if credit moves.', x: 60, y: 12 },
    { t: 'Ask Yahoo and AOL what changed', imp: 'High', eff: 'Low', own: 'Partnerships',
      why: 'Copies moved from Yahoo to AOL around August 2025 and April 2026. Either AOL removes older articles, or the deals changed.',
      first: 'Share deal start and end dates by partner. The team can match them to the monthly pattern in a day.', x: 18, y: 28 },
    { t: 'Check copies on non-partner sites', imp: 'High', eff: 'Low', own: 'Legal & licensing',
      why: 'bluewaterhealthyliving.com holds 80 of our sampled stories and was credited 54 times. It isn\'t on the partner list.',
      first: 'Confirm whether it is licensed. Add a monthly watch list of new copy sites the pipeline finds.', x: 27, y: 36 },
    { t: 'Name an owner and run it monthly', imp: 'High', eff: 'Low', own: 'Audience / data team',
      why: 'Copies doubled in a year (12% → 23%) and no one is watching. The pipeline is built; it needs a person and a budget.',
      first: 'Assign one owner, a paid AI key (estimate: under $10 per run) and a dedicated 32 GB machine. Report “share of answers that credit USA TODAY” every month.', x: 36, y: 18 },
    { t: 'Test more AI platforms', imp: 'High', eff: 'Medium–high', own: 'Data team, with partnerships',
      why: 'USA TODAY licenses content to Perplexity, Microsoft and Meta. We only tested guest-mode ChatGPT, so we don\'t know if those deals deliver credit.',
      first: 'Run the same stories on Perplexity, Microsoft Copilot, Google AI and logged-in ChatGPT. Compare credit share, and benchmark against competitors.', x: 76, y: 24 },
    { t: 'Don\'t rely on crawler blocking alone', imp: 'Medium', eff: 'Medium', own: 'Product, SEO & strategy',
      why: 'Blocking works for usatoday.com, yet our reporting still reaches ChatGPT through copies, with someone else\'s name on it.',
      first: 'Pair blocking with attribution terms and licensing, and track AI credit share, not just bot traffic.', x: 52, y: 58 }
  ];
  const dots = [...document.querySelectorAll('.dot-r')];
  dots.forEach((d, i) => { d.style.left = RECS[i].x + '%'; d.style.top = RECS[i].y + '%'; });
  function showRec(i) {
    const r = RECS[i];
    dots.forEach((d, j) => d.classList.toggle('sel', j === i));
    document.getElementById('recDetail').innerHTML = `
      <div class="rd-n">Recommendation ${i + 1} of 6</div>
      <div class="rd-t">${r.t}</div>
      <div class="rd-why">${r.why}</div>
      <div class="rd-meta"><div><span>Impact</span>${r.imp}</div><div><span>Effort</span>${r.eff}</div><div><span>Likely owner</span>${r.own}</div></div>
      <div class="rd-first"><b>First step:</b> ${r.first}</div>
      <div class="rd-list">${RECS.map((x, j) => `<button data-r="${j}" class="${j === i ? 'sel' : ''}">${j + 1}. ${x.t}</button>`).join('')}</div>`;
    document.querySelectorAll('.rd-list button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); showRec(+b.dataset.r); }));
  }
  dots.forEach(d => d.addEventListener('click', e => { e.stopPropagation(); showRec(+d.dataset.r); }));
  showRec(0);

  /* ---------- per-slide entry hooks ---------- */
  function enter(slide) {
    clearTimers();
    countUp(slide);
    bars(slide);
    if (slide.querySelector('#chat')) chat(slide);
    if (slide.querySelector('#copyBars')) {
      slide.querySelectorAll('.vb-bar').forEach(b => b.style.height = '0');
      later(() => setSection(document.querySelector('#secToggle .tg.on').dataset.k), 400);
    }
    if (slide.querySelector('.pp-row')) people(slide);
  }

  /* ---------- navigation ---------- */
  function go(i, push = true) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, j) => { s.classList.toggle('active', j === i); s.classList.toggle('past', j < i); });
    cur = i;
    enter(slides[i]);
    document.querySelector('#progress span').style.width = (100 * (i + 1) / slides.length) + '%';
    document.getElementById('counter').textContent = `${i + 1} / ${slides.length}`;
    document.getElementById('notesBody').textContent = slides[i].dataset.notes || '';
    if (push) history.replaceState(null, '', '#' + (i + 1));
    buildOverview();
  }
  const next = () => go(cur + 1), prev = () => go(cur - 1);

  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'n' || k === 'N') document.getElementById('notes').classList.toggle('hidden');
    else if (k === 'o' || k === 'O' || k === 'Escape') toggleOverview(k === 'Escape' ? false : undefined);
    else if (k === 'f' || k === 'F') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.();
    }
  });

  // click empty space to advance; ignore interactive elements
  document.getElementById('viewport').addEventListener('click', e => {
    if (e.target.closest('button,a,input,label,details,summary,.chart-card,.calc')) return;
    const x = e.clientX / window.innerWidth;
    x < 0.25 ? prev() : next();
  });
  document.getElementById('nextBtn').addEventListener('click', next);
  document.getElementById('prevBtn').addEventListener('click', prev);

  // touch swipe
  let tx = null;
  document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
    tx = null;
  });

  /* ---------- overview ---------- */
  const ov = document.getElementById('overview');
  function buildOverview() {
    ov.innerHTML = slides.map((s, i) => `<button class="ov ${i === cur ? 'cur' : ''}" data-i="${i}"><b>${i + 1}</b>${s.dataset.title || ''}</button>`).join('');
    ov.querySelectorAll('.ov').forEach(b => b.addEventListener('click', () => { toggleOverview(false); go(+b.dataset.i); }));
  }
  function toggleOverview(force) {
    const show = force === undefined ? ov.classList.contains('hidden') : force;
    ov.classList.toggle('hidden', !show);
  }

  const start = parseInt(location.hash.slice(1), 10);
  go(isNaN(start) ? 0 : start - 1, false);
})();
