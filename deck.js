(() => {
  if (location.search.includes('static')) document.documentElement.classList.add('no-anim');
  const STATIC = document.documentElement.classList.contains('no-anim');
  const deck = document.getElementById('deck');
  const slides = [...document.querySelectorAll('.slide')];
  let cur = 0;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, STATIC ? 0 : ms));
  const clearTimers = () => { while (timers.length) clearTimeout(timers.pop()); };
  const fmt = n => Math.round(n).toLocaleString('en-US');

  /* scale the 1600x900 stage to the window */
  function fit() {
    const s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    deck.style.transform = `scale(${s})`;
  }
  window.addEventListener('resize', fit); fit();

  /* count-up numbers */
  function countUp(root) {
    root.querySelectorAll('[data-count]').forEach(el => {
      const target = +el.dataset.count, suf = el.dataset.suffix || '';
      const t0 = performance.now(), dur = STATIC ? 0 : 1300;
      if (dur) el.textContent = '0' + suf;
      const tick = now => {
        const p = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * e) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* horizontal bars */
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

  /* 100-dot grid */
  const grid = document.getElementById('dotgrid');
  if (grid) grid.innerHTML = Array.from({ length: 100 }, () => '<i></i>').join('');
  function dots(slide) {
    const g = slide.querySelector('#dotgrid'); if (!g) return;
    const used = +g.dataset.used, credit = +g.dataset.credit;
    const cells = [...g.children];
    cells.forEach(c => c.className = '');
    cells.forEach((c, i) => {
      if (i < used) later(() => c.classList.add(i < credit ? 'credit' : 'used'), 400 + i * 40);
    });
  }


  /* final state for every slide, so printing to PDF shows everything */
  function finalState() {
    document.querySelectorAll('[data-count]').forEach(el => el.textContent = fmt(+el.dataset.count) + (el.dataset.suffix || ''));
    document.querySelectorAll('.hbars').forEach(hb => {
      const rows = [...hb.querySelectorAll('.hb')];
      const max = Math.max(...rows.map(r => +r.dataset.v));
      rows.forEach(r => r.querySelector('.hb-b').style.width = (100 * (+r.dataset.v) / max) + '%');
    });
    document.querySelectorAll('.dotgrid').forEach(g => [...g.children].forEach((c, i) => {
      c.className = i < +g.dataset.credit ? 'credit' : i < +g.dataset.used ? 'used' : '';
    }));
    document.querySelectorAll('.bubble.user').forEach(u => u.textContent = u.dataset.type);
    document.querySelectorAll('#botAnswer,#chatReveal').forEach(e => e.classList.remove('hidden'));
  }
  finalState();

  /* chat animation on the persona slide */
  function chat(slide) {
    const u = slide.querySelector('.bubble.user');
    const bot = slide.querySelector('#botAnswer');
    const rev = slide.querySelector('#chatReveal');
    const text = u.dataset.type;
    const chip = bot.querySelector('.chip');
    if (STATIC) { u.textContent = text; bot.classList.remove('hidden'); rev.classList.remove('hidden'); return; }
    u.textContent = ''; u.classList.add('caret');
    bot.classList.add('hidden'); rev.classList.add('hidden'); chip.classList.remove('pulse');
    let i = 0;
    const type = () => {
      if (i <= text.length) { u.textContent = text.slice(0, i++); later(type, 28); }
      else {
        u.classList.remove('caret');
        later(() => bot.classList.remove('hidden'), 700);
        later(() => chip.classList.add('pulse'), 1700);
        later(() => rev.classList.remove('hidden'), 3000);
      }
    };
    later(type, 900);
  }

  function enter(slide) {
    clearTimers();
    countUp(slide);
    bars(slide);
    dots(slide);
    if (slide.querySelector('#chat')) chat(slide);
  }

  /* navigation */
  /* steps inside a slide: data-steps="N" on the slide; → shows step 1..N before the next slide.
     The slide gets data-at="<current step>" and classes s1..sN for the steps shown so far. */
  const stepsOf = s => +(s.dataset.steps || 0);
  let step = 0;
  function setStep(n, s = slides[cur]) {
    if (s === slides[cur]) step = n;
    s.dataset.at = n;
    for (let k = 1; k <= stepsOf(s); k++) s.classList.toggle('s' + k, k <= n);
  }
  if (STATIC) slides.forEach(s => setStep(stepsOf(s), s));
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation(); setStep(+b.dataset.go);
  }));
  document.querySelectorAll('[data-tip]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const open = b.classList.contains('tip-open');
    b.closest('.slide').querySelectorAll('.tip-open').forEach(x => x.classList.remove('tip-open'));
    b.classList.toggle('tip-open', !open);
  }));

  function go(i, push = true, atEnd = false) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, j) => { s.classList.toggle('active', j === i); s.classList.toggle('past', j < i); });
    cur = i;
    setStep(STATIC || atEnd ? stepsOf(slides[i]) : 0);
    enter(slides[i]);
    document.querySelector('#progress span').style.width = (100 * (i + 1) / slides.length) + '%';
    document.getElementById('counter').textContent = `${i + 1} / ${slides.length}`;
    document.getElementById('notesBody').textContent = slides[i].dataset.notes || '';
    if (push) history.replaceState(null, '', '#' + (i + 1));
    buildOverview();
  }
  const next = () => (step < stepsOf(slides[cur]) && !STATIC) ? setStep(step + 1) : go(cur + 1);
  const prev = () => (step > 0 && !STATIC) ? setStep(step - 1) : go(cur - 1, true, true);

  document.addEventListener('keydown', e => {
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'n' || k === 'N') document.getElementById('notes').classList.toggle('hidden');
    else if (k === 'o' || k === 'O' || k === 'Escape') toggleOverview(k === 'Escape' ? false : undefined);
    else if (k === 'f' || k === 'F') {
      try { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen(); } catch (_) {}
    }
  });

  document.getElementById('viewport').addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    (e.clientX / window.innerWidth) < 0.25 ? prev() : next();
  });
  document.getElementById('nextBtn').addEventListener('click', next);
  document.getElementById('prevBtn').addEventListener('click', prev);

  let tx = null;
  document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
    tx = null;
  });

  /* overview */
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
