// Cart and checkout. The cart is kept in the visitor's own browser. CATALOG comes from catalog.js, written by build.mjs.
(() => {
  const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const { root, tail, to: mail } = document.body.dataset, link = s => root + s + '/' + tail, KEY = 'mahipal-cart', MAX = 99999;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = n => n.toLocaleString('en-IN', { maximumFractionDigits: 2 }), rs = n => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const isPack = u => / pack$/.test(u);
  // Packs come in whole numbers, loose goods can be 2.5 kg
  const okQty = (v, u = '') => { let n = Math.round(parseFloat(v) * 100) / 100; if (n > 0 && isPack(u)) n = Math.max(1, Math.round(n)); return n > 0 ? Math.min(n, MAX) : null; };
  const valid = l => l && CATALOG[l.id] && CATALOG[l.id].units.some(u => u[0] === l.unit) && okQty(l.qty, l.unit);
  let memory = [];
  const read = () => { try { const l = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(l) ? l.filter(valid) : []; } catch { return memory; } };
  const save = l => { memory = l; try { localStorage.setItem(KEY, JSON.stringify(l)); } catch { } draw(); };
  // The best offer the quantity has earned. Offers and delivery are set in content/shop.mjs.
  const deal = l => (isPack(l.unit) ? SHOP.offers : []).filter(o => l.qty >= o.buy).sort((a, b) => b.off - a.off)[0];
  const next = l => (isPack(l.unit) ? SHOP.offers : []).filter(o => l.qty < o.buy).sort((a, b) => a.buy - b.buy)[0];
  const each = (id, unit) => { const p = CATALOG[id], v = p.price && p.price * p.units.find(u => u[0] === unit)[1]; return v ? isPack(unit) ? Math.round(v) : v : null; };
  const full = l => { const e = each(l.id, l.unit); return e === null ? null : e * l.qty; };
  const cost = l => { const f = full(l), d = deal(l); return f === null ? null : d ? Math.round(f * (100 - d.off) / 100) : f; };
  const amount = l => isPack(l.unit) ? `${l.qty} × ${l.unit}` : `${num(l.qty)} ${l.unit}${l.unit === 'tonne' || l.unit === 'litre' ? (l.qty === 1 ? '' : 's') : ''}`;
  // Delivery is worked out only when every line is a priced pack. Loose and bulk orders are quoted.
  const sum = c => { const k = c.map(cost), known = k.reduce((a, b) => a + (b || 0), 0), all = k.every(x => x !== null), post = SHOP.ship && all && c.every(l => isPack(l.unit)) ? (known >= SHOP.ship.freeOver ? 0 : SHOP.ship.fee) : null;
    return { known, all, post, saved: c.reduce((a, l) => a + (cost(l) === null ? 0 : full(l) - cost(l)), 0) }; };
  const totalText = c => { const s = sum(c); return s.all ? rs(s.known + (s.post || 0)) : s.known ? `${rs(s.known)} + items to be priced` : 'Price on request'; };

  /* ---- Drawer ---- */
  const drawer = document.createElement('dialog'); drawer.className = 'drawer'; drawer.setAttribute('aria-labelledby', 'dt');
  drawer.innerHTML = '<div class="dh"><h2 id="dt">Your cart</h2><button type="button" class="x" data-close aria-label="Close cart">×</button></div><div data-cart="drawer"></div>';
  document.body.append(drawer);
  const status = document.createElement('p'); status.className = 'vh'; status.setAttribute('role', 'status'); drawer.append(status);
  drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('[data-close]')) drawer.close(); });
  $$('.bag').forEach(b => b.addEventListener('click', e => { if ($('[data-cart=page]') || $('#checkout')) return; e.preventDefault(); status.textContent = ''; drawer.showModal(); }));

  /* ---- Drawing ---- */
  const row = (l, i, edit) => { const p = CATALOG[l.id], c = cost(l), href = link('product/' + l.id);
    return `<li class="line"><a href="${href}" class="th" tabindex="-1" aria-hidden="true"><img${p.pack ? ' class="pk"' : ''} src="${root + p.img}" alt=""></a><div class="li"><a href="${href}"><b>${esc(p.name)}</b></a>${l.note ? `<span class="nt">${esc(l.note)}</span>` : ''}${deal(l) ? `<span class="off">${deal(l).off}% off for buying ${deal(l).buy}${l.qty > deal(l).buy ? ' or more' : ''}</span>` : ''}${edit && next(l) ? `<button type="button" class="nudge" data-act="set" data-q="${next(l).buy}" data-i="${i}">Add ${next(l).buy - l.qty} more, save ${next(l).off}%</button>` : ''}${edit ? `<span class="step"><button type="button" data-act="less" data-i="${i}" aria-label="Less ${esc(p.name)}">−</button><input data-act="qty" data-i="${i}" inputmode="decimal" value="${l.qty}" aria-label="Quantity of ${esc(p.name)} in ${l.unit}"><button type="button" data-act="more" data-i="${i}" aria-label="More ${esc(p.name)}">+</button><i>${l.unit}</i></span>` : `<span class="nt">${amount(l)}</span>`}</div><div class="lp"><span>${c === null ? 'On request' : `${full(l) > c ? `<s>${rs(full(l))}</s> ` : ''}${rs(c)}`}</span>${edit ? `<button type="button" class="rm" data-act="remove" data-i="${i}" aria-label="Remove ${esc(p.name)}">Remove</button>` : ''}</div></li>`; };
  const empty = `<div class="none"><p>Your cart is empty.</p><a class="btn" href="${link('products')}">See all products</a></div>`;
  const quote = c => sum(c).all ? 'We confirm the total by reply. You pay nothing now.' : 'We reply with the price, delivery cost and availability. You pay nothing now.';
  const goal = c => { const s = sum(c); if (s.post === null) return ''; const left = SHOP.ship.freeOver - s.known; return `<div class="goal"><p>${left > 0 ? `Add <b>${rs(left)}</b> more for free delivery` : '<b>You have free delivery</b>'}</p><span><i style="width:${Math.min(100, s.known / SHOP.ship.freeOver * 100)}%"></i></span></div>`; };
  const bill = c => { const s = sum(c); return `<dl class="bill">${s.saved ? `<div class="good"><dt>You save</dt><dd>${rs(s.saved)}</dd></div>` : ''}${s.post === null ? '' : `<div><dt>Delivery</dt><dd>${s.post ? rs(s.post) : 'Free'}</dd></div>`}</dl><p class="tot"><span>Total</span><b>${totalText(c)}</b></p><p class="note">${quote(c)}</p>`; };
  function draw() {
    const c = read(), n = c.length;
    $$('.bag').forEach(b => { b.setAttribute('aria-label', `Cart, ${n} ${n === 1 ? 'product' : 'products'}`); const k = $('i', b); k.textContent = n; k.hidden = !n; });
    $$('[data-cart]').forEach(box => {
      const a = document.activeElement, keep = box.contains(a) && a.dataset.act ? [a.dataset.act, +a.dataset.i] : null, view = box.dataset.cart, edit = view !== 'checkout';
      const lines = `<ul class="lines">${c.map((l, i) => row(l, i, edit)).join('')}</ul>`, tot = bill(c);
      box.innerHTML = !n ? empty : view === 'page' ? `${lines}<aside class="sumup"><h2>Summary</h2>${goal(c)}${tot}<a class="btn" href="${link('checkout')}">Go to checkout</a><a class="more" href="${link('products')}">Add more products</a></aside>`
        : view === 'drawer' ? `${goal(c)}${lines}<div class="df">${tot}<a class="btn" href="${link('checkout')}">Go to checkout</a><a class="more" href="${link('cart')}">View cart</a></div>` : `${lines}${tot}<a class="more" href="${link('cart')}">Change cart</a>`;
      if (keep) ($(`[data-act="${keep[0]}"][data-i="${Math.min(keep[1], n - 1)}"]`, box) || $('a,button', box))?.focus();
    });
    const f = $('#checkout'); if (f) { f.hidden = !n; f.parentElement.classList.toggle('bare', !n); }
  }

  /* ---- Changing the cart ---- */
  const add = (id, unit, qty, note = '', open = true) => { const c = read(), same = c.find(l => l.id === id && l.unit === unit && l.note === note);
    if (same) same.qty = okQty(same.qty + qty, unit); else c.push({ id, unit, qty, note }); save(c);
    if (open && !drawer.open) drawer.showModal(); status.textContent = `${CATALOG[id].name} added to cart`; };
  document.addEventListener('click', e => {
    const quick = e.target.closest('[data-quick]'); if (quick) { const p = CATALOG[quick.dataset.quick]; return add(quick.dataset.quick, p.units[p.pack ? 1 : 0][0], 1); }
    const b = e.target.closest('button[data-act]'); if (!b) return;
    const c = read(), i = +b.dataset.i, l = c[i]; if (!l) return;
    if (b.dataset.act === 'remove') c.splice(i, 1); else if (b.dataset.act === 'set') l.qty = okQty(b.dataset.q, l.unit); else if (b.dataset.act === 'more') l.qty = okQty(l.qty + 1, l.unit); else if (l.qty > 1) l.qty = okQty(l.qty - 1, l.unit);
    save(c); });
  document.addEventListener('change', e => { if (e.target.dataset.act !== 'qty') return; const c = read(), l = c[+e.target.dataset.i], q = l && okQty(e.target.value, l.unit); if (q) l.qty = q; save(c); });

  /* ---- Product page ---- */
  const shots = $('.shots');
  if (shots) { const dots = $$('[data-slide]'), at = () => Math.round(shots.scrollLeft / shots.clientWidth);
    dots.forEach(b => b.addEventListener('click', () => shots.scrollTo({ left: b.dataset.slide * shots.clientWidth, behavior: 'smooth' })));
    shots.addEventListener('scroll', () => dots.forEach((x, i) => x.setAttribute('aria-pressed', i === at())), { passive: true }); }
  const buy = $('#buy');
  if (buy) { const id = buy.dataset.id, q = buy.elements.qty, bad = $('#qbad'), unit = () => buy.elements.unit.value, now = () => okQty(q.value, unit()), put = (s, t) => $$(s).forEach(e => { e.textContent = t; e.hidden = !t; });
    // Keeps every price on the page in step with the size and quantity chosen
    const sync = () => { const l = { id, unit: unit(), qty: now() || 1 }, c = cost(l), d = deal(l), size = l.unit.replace(' pack', '');
      if (c !== null) { put('[data-now]', rs(c)); put('[data-was]', d ? rs(full(l)) : ''); const g = CATALOG[id].price * (100 - (d?.off || 0)) / 1000; if (isPack(l.unit)) put('[data-per]', `${rs(Math.round(g * 10) / 10)} per 100 g`); } else put('[data-now]', 'Price on request');
      put('[data-off]', d ? `Save ${d.off}%` : ''); put('[data-what]', isPack(l.unit) ? `${l.qty} × ${size}` : amount(l));
      $$('[data-sum]').forEach(e => { const n = +e.dataset.sum, k = cost({ ...l, qty: n }); e.textContent = k === null ? '' : rs(k); $(`[data-each="${n}"]`).textContent = k === null ? size : n > 1 ? `${rs(Math.round(k / n))} per pack` : size; }); };
    if ($('[data-less]', buy)) { const step = d => { q.value = Math.max(1, okQty((now() || 0) + d, unit()) || 1); bad.hidden = true; sync(); }; $('[data-less]', buy).addEventListener('click', () => step(-1)); $('[data-more]', buy).addEventListener('click', () => step(1)); q.addEventListener('input', sync); }
    buy.addEventListener('change', e => { if (e.target.name === 'deal') q.value = e.target.value; if (e.target === q && now()) q.value = now(); sync(); });
    buy.addEventListener('submit', e => { e.preventDefault(); const n = now(), fast = e.submitter?.name === 'now'; bad.hidden = !!n; q.setAttribute('aria-invalid', !n); if (!n) return q.focus(); add(id, unit(), n, '', !fast);
      // One place to swap in a payment checkout later
      if (fast) location.href = link('checkout'); });
    sync();
    // The bar at the bottom of a phone appears once the main button is off screen
    const bar = $('.stick'); if (bar) new IntersectionObserver(([e]) => { bar.classList.toggle('up', !e.isIntersecting); bar.inert = e.isIntersecting; }).observe($('#add')); }
  const set = $('[data-with]');
  if (set) { const on = () => $$('input:checked', set).map(x => x.value), b = $('.btn', set), size = Object.values(CATALOG).find(p => p.pack).units[1][0], tell = () => { const k = on(); b.disabled = !k.length; b.textContent = k.length ? `Add ${k.length} ${k.length === 1 ? 'pack' : 'packs'} for ${rs(k.reduce((a, i) => a + each(i, size), 0))}` : 'Choose a pack'; };
    set.addEventListener('change', tell); b.addEventListener('click', () => on().forEach((i, k, a) => add(i, size, 1, '', k === a.length - 1))); tell(); }
  // Delivery estimate from the PIN code
  const pin = $('.pin');
  if (pin) pin.addEventListener('submit', e => { e.preventDefault(); const v = pin.elements.pin.value.trim(), out = $('p', pin), ok = /^[1-9]\d{5}$/.test(v); out.hidden = false; out.className = ok ? '' : 'err'; if (!ok) return out.textContent = 'Enter a 6-digit PIN code.';
    const [, a, z] = SHOP.ship.days.find(d => v.startsWith(d[0])), day = n => new Date(Date.now() + n * 864e5).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); out.textContent = `Estimated delivery ${day(a)} to ${day(z)}`; });

  /* ---- Checkout: writes the order as an email in the visitor's own mail app ---- */
  const f = $('#checkout');
  if (f) { const v = k => f.elements[k].value.trim();
    const text = () => { const c = read(); return ['Order from the website', '', ...c.map((l, i) => { const p = cost(l); return `${i + 1}. ${CATALOG[l.id].name}, ${amount(l)}${deal(l) ? `, offer: ${deal(l).off}% off` : ''}${l.note ? ` (${l.note})` : ''}${p === null ? '' : `, ${rs(p)}`}`; }), '', ...(sum(c).post === null ? [] : [`Delivery: ${sum(c).post ? rs(sum(c).post) : 'Free'}`]), `Total: ${totalText(c)}`, '',
      ...[['Name', 'name'], ['Company', 'company'], ['GSTIN', 'gstin'], ['Email', 'email'], ['Phone', 'phone'], ['Address', 'address'], ['City', 'city'], ['Postcode', 'postcode'], ['Country', 'country'], ['Note', 'message']].filter(([, k]) => v(k)).map(([l, k]) => `${l}: ${v(k).replace(/\s*\n\s*/g, ', ')}`)].join('\n'); };
    f.addEventListener('submit', e => { e.preventDefault(); if (!read().length) return; const done = $('#placed');
      $('#ordertext').value = text(); done.hidden = false; done.focus();
      location.href = `mailto:${mail}?subject=${encodeURIComponent(`Order: ${v('name')}, ${read().length} ${read().length === 1 ? 'product' : 'products'}`)}&body=${encodeURIComponent(text())}`; });
    $('#copyorder').addEventListener('click', async e => { const t = $('#ordertext'), b = e.currentTarget; try { await navigator.clipboard.writeText(t.value); } catch { t.select(); document.execCommand('copy'); } b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy order', 1500); });
    $('#clearcart').addEventListener('click', () => { save([]); $('#placed').hidden = true; }); }

  addEventListener('storage', e => { if (e.key === KEY || e.key === null) draw(); }); addEventListener('pageshow', e => e.persisted && draw());
  draw();
})();
