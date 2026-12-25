(() => {
  'use strict';

  /* ========= Settings ========= */
  const CONFIG = { telegram: 'KedyBeautyAdmin', phone: '+251116394720' };
  const MARQUEE = ['A House to Glamor', 'Hair', 'Spa', 'Nails', 'Premium Care', 'Everyone is Beautiful'];

  /* Filled from /api/data (managed in the admin panel) */
  let SERVICES = [];
  let GALLERY = [];

  /* Sample menu items, shown only until you add real services in the admin panel */
  const unsplash = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=72`;
  const PLACEHOLDERS = [
    { name: 'Signature Hair Styling (sample)', category: 'Hair',  price: 'Price coming soon', image: unsplash('photo-1562322140-8baeececf3df') },
    { name: 'Full Body Massage (sample)',      category: 'Spa',   price: 'Price coming soon', image: unsplash('photo-1544161515-4ab6ce6db874') },
    { name: 'Luxury Gel Manicure (sample)',    category: 'Nails', price: 'Price coming soon', image: unsplash('photo-1522337660859-02fbefca4702') }
  ];

  /* ========= Helpers ========= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Ask Cloudinary for a smaller, browser-friendly copy.
  const img = (url, w) => String(url).replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${w}/`);
  const srcset = (url, ws) => ws.map(w => `${img(url, w)} ${w}w`).join(', ');
  const buzz = (ms = 10) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* unsupported */ } };

  /* ========= Language ========= */
  const getLang = () => { try { return localStorage.getItem('kedyLang') || 'en'; } catch (e) { return 'en'; } };
  function translateService(s) {
    if (getLang() === 'am') return s;
    const en = (window.KEDY_SERVICE_EN || {})[s.name] || {};
    return { ...s, name: s.name_en || en.name || s.name, category: en.category || s.category, description: s.description_en || en.description || s.description };
  }

  /* ========= Toast ========= */
  const toastEl = $('#toast'), toastText = $('#toast-text');
  let toastTimer;
  function toast(msg) {
    toastText.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ========= Scroll lock + overlays ========= */
  let locks = 0, activeOverlay = null, lastFocus = null;
  const lockScroll = () => { if (locks++ === 0) { document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden'; } };
  const unlockScroll = () => { if (--locks <= 0) { locks = 0; document.documentElement.style.overflow = ''; document.body.style.overflow = ''; } };

  function openOverlay(el, focusSel) {
    lastFocus = document.activeElement;
    activeOverlay = el;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    lockScroll();
    setTimeout(() => {
      const target = (focusSel && $(focusSel, el)) || $('button[data-close]', el) || el;
      if (target && target.focus) target.focus({ preventScroll: true });
    }, 80);
  }
  function closeOverlay(el) {
    if (!el || !el.classList.contains('open')) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    unlockScroll();
    if (activeOverlay === el) activeOverlay = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  /* ========= Copy / share ========= */
  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      }
      buzz(); toast(label || 'Copied');
    } catch (e) { toast('Could not copy'); }
  }
  async function shareSite() {
    const data = { title: 'Kedy Beauty Salon & Spa', text: 'A House to Glamor. Premium beauty and spa treatments.', url: location.href.split('#')[0] };
    if (navigator.share) { try { await navigator.share(data); } catch (e) { /* cancelled */ } }
    else copyText(data.url, 'Link copied');
  }

  /* ========= Render ========= */
  const tgBook = (text) => `https://t.me/${CONFIG.telegram}?text=${encodeURIComponent(text)}`;
  const empty = (text) => `<p class="empty">${text}</p>`;
  const photo = (s, w, attrs) => s.image
    ? `<img data-fade loading="lazy" decoding="async" ${attrs} src="${esc(img(s.image, w))}" alt="${esc(s.name)}">` : '';

  function serviceCard(s) {
    return `
    <article class="card spot svc reveal">
      <div class="svc-media${s.image ? ' shimmer' : ''}">
        ${photo(s, 800, 'width="800" height="500"')}
        ${s.category ? `<span class="pill cat">${esc(s.category)}</span>` : ''}
        ${s.price ? `<span class="pill price">${esc(s.price)}</span>` : ''}
      </div>
      <div class="svc-body">
        <h3>${esc(s.name)}</h3>
        <div class="svc-actions">
          <button type="button" class="btn btn-primary" data-book="${esc(s.name)}"><i class="fa-brands fa-telegram" aria-hidden="true"></i> Book</button>
          <a class="btn btn-ghost" href="tel:${CONFIG.phone}"><i class="fa-solid fa-phone" aria-hidden="true"></i> Call</a>
        </div>
      </div>
    </article>`;
  }

  function serviceRow(raw) {
    const s = translateService(raw);
    return `
    <article class="card spot row reveal">
      <div class="row-img${s.image ? ' shimmer' : ''}">${photo(s, 360, 'width="136" height="136"')}</div>
      <div class="row-info"><h4>${esc(s.name)}</h4><p>${esc(s.price)}</p></div>
      <button type="button" class="icon-btn" data-book="${esc(s.name)}" aria-label="Book ${esc(s.name)}"><i class="fa-regular fa-calendar-check" aria-hidden="true"></i></button>
    </article>`;
  }

  function renderServices(filter = 'All') {
    const box = $('#svc-grid');
    if (!box) return;
    const list = filter === 'All' ? SERVICES : SERVICES.filter(s => s.category === filter);
    box.innerHTML = list.map(serviceCard).join('') || empty('Services coming soon');
    hydrate(box);
  }

  function renderFilters() {
    const box = $('#svc-filter');
    const cats = ['All', ...new Set(SERVICES.map(s => s.category).filter(Boolean))];
    if (!box || SERVICES.length <= 4 || cats.length < 3) return;
    box.hidden = false;
    box.innerHTML = cats.map((c, i) => `<button type="button" class="fchip" data-filter="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('');
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-filter]'); if (!b) return;
      $$('.fchip', box).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderServices(b.dataset.filter);
    });
  }

  function renderStatic() {
    const marquee = $('#marquee');
    if (marquee) {
      const m = MARQUEE.concat(MARQUEE).map(t => `<span>${t}</span>`).join('');
      marquee.innerHTML = m + m;
    }
    $('#year').textContent = new Date().getFullYear();
  }

  function renderData() {
    const menu = $('#home-menu'), teaser = $('#home-gallery'), grid = $('#gallery-grid'), hero = $('#hero-img');
    if (menu) menu.innerHTML = SERVICES.slice(0, 3).map(serviceRow).join('') || empty('Services coming soon');
    if (teaser) teaser.innerHTML = GALLERY.slice(0, 3).map(u =>
      `<a href="/gallery.html" aria-label="Open gallery"><img data-fade loading="lazy" decoding="async" width="300" height="400" src="${esc(img(u, 420))}" alt="Kedy Beauty work"></a>`).join('') || empty('Gallery coming soon');
    if (grid) grid.innerHTML = GALLERY.map((u, i) =>
      `<button type="button" class="g-item shimmer" data-lightbox="${i}" aria-label="Open photo ${i + 1} of ${GALLERY.length}">
         <img data-fade loading="lazy" decoding="async" width="600" height="700" src="${esc(img(u, 640))}" srcset="${esc(srcset(u, [360, 640, 900]))}" sizes="(min-width: 640px) 33vw, 50vw" alt="Beauty and spa work at Kedy, photo ${i + 1}">
       </button>`).join('') || empty('Gallery coming soon');
    if (hero && GALLERY[0]) hero.src = img(GALLERY[0], 1300);
    renderServices();
    renderFilters();
    setupServiceOptions();
    hydrate();
  }

  function refreshHomeLang() {
    if (!SERVICES.length) return;
    const menu = $('#home-menu');
    if (menu) { menu.innerHTML = SERVICES.slice(0, 3).map(serviceRow).join(''); hydrate(menu); }
    setupServiceOptions();
  }
  window.refreshHomeLang = refreshHomeLang;
  window.addEventListener('storage', e => { if (e.key === 'kedyLang') refreshHomeLang(); });
  // Same-tab toggle: this runs after the button's own handler has saved the language.
  document.addEventListener('click', e => { if (e.target.closest('#langToggle')) refreshHomeLang(); });

  async function loadData() {
    try {
      const res = await fetch('/api/data');
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      SERVICES = data.services && data.services.length ? data.services : PLACEHOLDERS;
      GALLERY = data.gallery || [];
      renderData();
    } catch (e) {
      ['#home-menu', '#home-gallery', '#svc-grid', '#gallery-grid'].forEach(s => {
        const box = $(s);
        if (box) box.innerHTML = empty('Could not load. Please check your connection.');
      });
    }
  }

  /* ========= Reveal + image fade ========= */
  const io = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;

  function hydrate(root = document) {
    $$('.reveal:not(.in)', root).forEach(el => io ? io.observe(el) : el.classList.add('in'));
    $$('img[data-fade]:not(.loaded)', root).forEach(im => {
      const done = () => { im.classList.add('loaded'); if (im.parentElement) im.parentElement.classList.remove('shimmer'); };
      if (im.complete && im.naturalWidth) done();
      else { im.addEventListener('load', done, { once: true }); im.addEventListener('error', done, { once: true }); }
    });
  }

  /* ========= Booking sheet ========= */
  const sheet = $('#sheet'), form = $('#book-form'), fService = $('#f-service'), fDate = $('#f-date'), fName = $('#f-name');

  function setupServiceOptions() {
    const chosen = fService.value;
    fService.innerHTML = `<option value="">${SERVICES.length ? 'Select a service' : 'Services coming soon'}</option>` +
      SERVICES.map(translateService).map(s => `<option value="${esc(s.name)}">${esc(s.name)}${s.price ? ` (${esc(s.price)})` : ''}</option>`).join('') +
      '<option value="Other / Not sure yet">Other / Not sure yet</option>';
    fService.value = chosen;
  }
  function setupForm() {
    setupServiceOptions();
    const now = new Date();
    fDate.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    try { fName.value = localStorage.getItem('kedy_name') || ''; } catch (e) { /* storage blocked */ }
  }
  function openBooking(service) {
    const value = service === 'other' ? 'Other / Not sure yet' : service;
    fService.value = [...fService.options].some(o => o.value === value) ? value : '';
    buzz();
    openOverlay(sheet, value ? '#f-date' : '#f-service');
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const body = {
      service: fService.value, date: fDate.value, time: form.elements.time.value,
      name: fName.value.trim(), notes: form.elements.notes.value.trim()
    };
    if (!body.service) return toast('Please choose a service');
    if (!body.date) return toast('Please choose a date');
    if (!body.name) return toast('Please enter your name');
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    const win = window.open('', '_blank');
    try {
      const res = await fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const out = await res.json();
      if (!res.ok || !out.ok) throw new Error();
      const lines = ['Hello Kedy Beauty! I would like to book an appointment.',
        `Service: ${body.service}`, `Preferred date: ${body.date}`, `Preferred time: ${body.time}`, `Name: ${body.name}`];
      if (body.notes) lines.push(`Notes: ${body.notes}`);
      try { localStorage.setItem('kedy_name', body.name); } catch (err) { /* storage blocked */ }
      toast('Booking saved. Opening Telegram...');
      closeOverlay(sheet);
      const url = tgBook(lines.join('\n'));
      if (win) { win.opener = null; win.location.href = url; } else location.href = url;
    } catch (err) {
      if (win) win.close();
      toast('Could not send. Please call 011-639-47-20');
    } finally {
      button.disabled = false;
    }
  });

  /* ========= Lightbox ========= */
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCount = $('#lb-count');
  let lbIndex = 0;
  function lbLoad(i) {
    lbIndex = (i + GALLERY.length) % GALLERY.length;
    lbImg.classList.remove('loaded');
    const id = GALLERY[lbIndex];
    const next = new Image();
    next.onload = () => { lbImg.src = next.src; lbImg.alt = `Kedy Beauty gallery photo ${lbIndex + 1}`; requestAnimationFrame(() => lbImg.classList.add('loaded')); };
    next.src = img(id, 1400, 78);
    lbCount.textContent = `${lbIndex + 1} / ${GALLERY.length}`;
    [1, -1].forEach(d => { const p = new Image(); p.src = img(GALLERY[(lbIndex + d + GALLERY.length) % GALLERY.length], 1400, 78); });
  }
  const lbOpen = (i) => { lbLoad(i); openOverlay(lb); };
  if (lb) {
  $('#lb-prev').addEventListener('click', () => { buzz(6); lbLoad(lbIndex - 1); });
  $('#lb-next').addEventListener('click', () => { buzz(6); lbLoad(lbIndex + 1); });
  let sx = 0, sy = 0;
  const stage = $('#lb-stage');
  stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointerup', e => {
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) lbLoad(lbIndex + (dx < 0 ? 1 : -1));
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && e.target === stage) closeOverlay(lb);
  });
  }

  /* ========= Global events ========= */
  document.addEventListener('click', e => {
    const t = e.target;
    const book = t.closest('[data-book]');
    if (book) { e.preventDefault(); openBooking(book.dataset.book || ''); return; }
    const close = t.closest('[data-close]');
    if (close) { closeOverlay(close.closest('.overlay')); return; }
    const lbBtn = t.closest('[data-lightbox]');
    if (lbBtn) { lbOpen(Number(lbBtn.dataset.lightbox)); return; }
    const copy = t.closest('[data-copy]');
    if (copy) { copyText(copy.dataset.copy, copy.dataset.copyLabel); return; }
    if (t.closest('[data-share]')) { shareSite(); return; }
    const todo = t.closest('[data-todo]');
    if (todo) { e.preventDefault(); toast(`${todo.dataset.todo} link coming soon`); return; }
    const nav = t.closest('a[data-nav], .brand, .link-more, .g-teaser a');
    if (nav) buzz(6);
  });

  document.addEventListener('keydown', e => {
    if (!activeOverlay) return;
    if (e.key === 'Escape') { closeOverlay(activeOverlay); return; }
    if (activeOverlay === lb) {
      if (e.key === 'ArrowRight') lbLoad(lbIndex + 1);
      if (e.key === 'ArrowLeft') lbLoad(lbIndex - 1);
    }
    if (e.key === 'Tab') {
      const f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', activeOverlay)
        .filter(el => el.offsetParent !== null || el === document.activeElement);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ========= Header state ========= */
  const topbar = $('#topbar');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { topbar.classList.toggle('scrolled', window.scrollY > 12); ticking = false; });
  }, { passive: true });

  /* ========= Card spotlight (desktop pointers) ========= */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let raf = 0;
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.spot');
      if (!c || raf) return;
      raf = requestAnimationFrame(() => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        c.style.setProperty('--my', (e.clientY - r.top) + 'px');
        raf = 0;
      });
    }, { passive: true });
  }

  /* ========= Hero: typewriter + counter ========= */
  function typewriter() {
    const el = $('#typed'); if (!el || reduceMotion) return;
    const text = el.textContent; el.textContent = '\u00A0';
    let i = 0;
    const step = () => { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(step, 85); };
    setTimeout(step, 900);
  }
  function counters() {
    $$('[data-count]').forEach(el => {
      const end = Number(el.dataset.count);
      if (reduceMotion || !io) return;
      el.textContent = '0';
      const start = performance.now(), dur = 1400;
      const tick = now => {
        const p = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      setTimeout(() => requestAnimationFrame(tick), 900);
    });
  }

  /* ========= Boot ========= */
  renderStatic();
  setupForm();
  hydrate();
  loadData();
  topbar.classList.toggle('scrolled', window.scrollY > 12);

  const splash = $('#splash');
  const hideSplash = () => { splash.classList.add('done'); typewriter(); counters(); };
  let splashDone = false;
  const finish = () => { if (splashDone) return; splashDone = true; setTimeout(hideSplash, 350); };
  if (document.readyState === 'complete') finish(); else window.addEventListener('load', finish);
  setTimeout(finish, 1800);

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
})();
