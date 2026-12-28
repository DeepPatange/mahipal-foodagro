(() => {
  const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  // Menus
  const burger = $('.burger'), nav = $('.nav');
  burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Menu'); });
  const subs = $$('.has-sub > button'), shut = x => subs.forEach(b => b !== x && b.setAttribute('aria-expanded', 'false'));
  subs.forEach(b => b.addEventListener('click', () => { shut(b); b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); }));
  document.addEventListener('click', e => { if (!e.target.closest('.has-sub')) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = subs.find(b => b.getAttribute('aria-expanded') === 'true'); shut(); o && o.focus(); } });
  // Home opening: the packs, the words and the loose nuts move at different speeds. Still for visitors who prefer less motion.
  const scenes = matchMedia('(prefers-reduced-motion:reduce)').matches ? [] : $$('.scene').map(s => ({ s, l: $$('[data-d]', s) })); let busy = false;
  const move = () => { busy = false; const h = innerHeight, top = $('.head').offsetHeight; for (const { s, l } of scenes) { const b = s.getBoundingClientRect(); if (b.bottom < -50 || b.top > h + 50) continue;
    // 0 when a scene locks in place, 1 when it lets go
    const p = Math.max(-.6, Math.min(1.2, (top - b.top) / (b.height - h + top)));
    for (const e of l) { const d = +e.dataset.d, far = p - (e.dataset.m ?? .45), t = e.dataset.t;
      e.style.transform = e.classList.contains('word') ? `translateX(${far * d * Math.min(h, innerWidth)}px)` : e.dataset.r ? `translateY(${p * d * h}px) rotate(${p * e.dataset.r}deg)` : `translateY(${far * d * h}px)` + (t ? ` rotate(${far * t}deg) scale(${1 + far * .07})` : ''); } } };
  if (scenes.length) { const ask = () => busy || (busy = !!requestAnimationFrame(move)); addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); move(); }
  // Product search
  const q = $('#q'), asked = new URLSearchParams(location.search).get('q'); if (q && asked) q.value = asked.slice(0, 60); if (q && location.hash === '#q') q.focus();
  if (q) {
    const run = () => { const t = q.value.trim().toLowerCase(); let n = 0;
      $$('.range-group').forEach(g => { let k = 0; $$('.product', g).forEach(p => { const m = p.dataset.name.includes(t); p.hidden = !m; k += m; }); g.hidden = !k; n += k; });
      $('#count').textContent = t ? `${n} ${n === 1 ? 'product matches' : 'products match'}` : `${n} products`; $('#none').hidden = n > 0; };
    q.addEventListener('input', run); if (q.value) run();
  }
  // Enquiry form: writes the email in the visitor's own mail app
  const f = $('#enquiry');
  if (f) {
    const v = k => f.elements[k]?.value.trim() || '';
    const p = new URLSearchParams(location.search).get('product'); if (p && f.elements.product) f.elements.product.value = p.slice(0, 80);
    // Tapping a popular product adds it to the Products box, tapping again removes it
    const box = f.elements.product, chips = $$('[data-add]', f), list = () => box.value.split(',').map(s => s.trim()).filter(Boolean);
    const mark = () => { const l = list().map(s => s.toLowerCase()); chips.forEach(c => c.setAttribute('aria-pressed', l.includes(c.dataset.add.toLowerCase()))); };
    chips.forEach(c => c.addEventListener('click', () => { const n = c.dataset.add, l = list(), on = l.some(s => s.toLowerCase() === n.toLowerCase()); box.value = (on ? l.filter(s => s.toLowerCase() !== n.toLowerCase()) : [...l, n]).join(', '); mark(); }));
    box.addEventListener('input', mark); mark();
    f.addEventListener('submit', e => { e.preventDefault();
      const rows = [['Product', 'product'], ['Name', 'name'], ['Email', 'email'], ['Phone', 'phone'], ['City', 'city'], ['Country', 'country']].filter(([, k]) => v(k)).map(([l, k]) => `${l}: ${v(k)}`);
      location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent('Enquiry' + (v('product') ? ': ' + v('product') : ''))}&body=${encodeURIComponent([v('message'), '', ...rows].join('\n'))}`;
      $('#sent').hidden = false; });
  }
})();
