/**
 * Kings & Queens Fine Fragrances — Shared Storefront Shell & Cart Engine
 * Handles shared localStorage cart ("kq_cart"), live cart badge, slide-out drawer,
 * upsell carousel, "Added to cart" mini-notification, Quick View modal,
 * recently viewed items, navigation drawer, focus trapping, and search routing.
 */
(function (global) {
  const CART_KEY = 'kq_cart';
  const META_KEY = 'kq_cart_meta';
  const RECENT_KEY = 'kq_recent';
  const ORDER_KEY = 'kq_last_order';

  const cfg = global.KQ_CONFIG || {
    currency: { symbol: 'A$', code: 'AUD' },
    shipping: { freeThreshold: 150 },
    contact: {
      email: 'info@kingsandqueensfragrances.com.au',
      phone: '+61 000 000 000',
      phoneHref: 'tel:+61000000000'
    },
    reviews: []
  };

  const CUR = (cfg.currency && cfg.currency.symbol) || 'A$';
  const STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z"/></svg>';
  const BIN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l1 2h4v2H4V5h4l1-2zM6 9h12l-1 12H7L6 9z"/></svg>';

  const $ = id => document.getElementById(id);
  const money = n => CUR + Number(n || 0).toFixed(2);

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function starsMarkup(rating) {
    const r = Number(rating || 5);
    const full = Math.round(r);
    let out = '';
    for (let i = 0; i < full; i++) out += STAR_SVG;
    return `${out}<span style="margin-left:4px">${r.toFixed(1)}</span>`;
  }

  /* ---------------- Shared LocalStorage Cart ---------------- */
  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(items) {
    const clean = Array.isArray(items) ? items : [];
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(clean));
    } catch (e) {
      // storage quota unavailable
    }
    global.cart = clean;
    return clean;
  }

  function readCartMeta() {
    try {
      const raw = localStorage.getItem(META_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        note: typeof parsed.note === 'string' ? parsed.note : '',
        giftWrap: Boolean(parsed.giftWrap)
      };
    } catch (e) {
      return { note: '', giftWrap: false };
    }
  }

  function writeCartMeta(patch) {
    const next = Object.assign(readCartMeta(), patch || {});
    try {
      localStorage.setItem(META_KEY, JSON.stringify(next));
    } catch (e) {
      // ignore
    }
    return next;
  }

  function addRecentlyViewed(prodId) {
    const id = Number(prodId);
    if (!id) return;
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      const prev = raw ? JSON.parse(raw) : [];
      const list = [id].concat((Array.isArray(prev) ? prev : []).filter(x => Number(x) !== id)).slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch (e) {
      // ignore
    }
  }

  function getRecentlyViewed(excludeId) {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      const ids = raw ? JSON.parse(raw) : [];
      const catalog = global.KQ_PRODUCTS || global.prods || [];
      return (Array.isArray(ids) ? ids : [])
        .filter(id => Number(id) !== Number(excludeId))
        .map(id => catalog.find(p => p.id === Number(id)))
        .filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function resolveProductId(name, fallbackId) {
    if (fallbackId) return Number(fallbackId);
    const catalog = global.KQ_PRODUCTS || global.prods || [];
    const match = catalog.find(p => p.name === name);
    return match ? match.id : Date.now();
  }

  /* ---------------- Toast & Mini Added-to-Cart Notification ---------------- */
  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 2800);
  }

  let miniTimer = null;
  function ensureMiniToast() {
    let box = $('kqMiniToast');
    if (box) return box;
    box = document.createElement('div');
    box.id = 'kqMiniToast';
    box.className = 'kq-mini-toast';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    box.innerHTML = `
      <div class="kq-mini-head">
        <span>Added to cart</span>
        <button type="button" class="kq-mini-close" aria-label="Dismiss notification">✕</button>
      </div>
      <div class="kq-mini-body">
        <img id="kqMiniImg" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="">
        <div>
          <div id="kqMiniTitle" style="font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:700;color:var(--cream)"></div>
          <div id="kqMiniMeta" style="font-size:12px;color:var(--mut)"></div>
        </div>
      </div>
      <div class="kq-mini-actions">
        <a class="btn-outline" href="cart.html">View Cart</a>
        <a class="btn" href="checkout.html">Checkout</a>
      </div>`;
    document.body.appendChild(box);
    box.querySelector('.kq-mini-close').addEventListener('click', () => box.classList.remove('on'));
    return box;
  }

  function showMiniAddedToast(item) {
    const box = ensureMiniToast();
    $('kqMiniImg').src = item.img;
    $('kqMiniImg').alt = item.name;
    $('kqMiniTitle').textContent = item.name;
    $('kqMiniMeta').textContent = `${item.opt === '100ml' ? '100ml Bottle' : item.opt} · ${money(item.price)}`;
    box.classList.add('on');
    clearTimeout(miniTimer);
    miniTimer = setTimeout(() => box.classList.remove('on'), 4500);
  }

  /* ---------------- Header Badge, Cart Drawer & Upsell ---------------- */
  function updateCartBadges(items) {
    const list = items || readCart();
    const count = list.reduce((sum, it) => sum + Number(it.qty || 1), 0);
    document.querySelectorAll('.cn, .cb').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  }

  const SHIP_BUS_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="5" width="14" height="10" rx="1.5"/><path d="M15 8h4l3 3v4h-7V8z"/><circle cx="5.5" cy="17.5" r="2"/><circle cx="18.5" cy="17.5" r="2"/></svg>';

  function updateShippingProgress(subtotal, msgEl, fillEl) {
    if (!msgEl || !fillEl) return;
    if (!fillEl.querySelector('.kc-ship-bus')) {
      const bus = document.createElement('span');
      bus.className = 'kc-ship-bus';
      bus.innerHTML = SHIP_BUS_SVG;
      fillEl.appendChild(bus);
    }
    const threshold = Number((cfg.shipping && cfg.shipping.freeThreshold) || 150);
    const pct = Math.max(0, Math.min(100, (subtotal / threshold) * 100));
    fillEl.style.width = pct.toFixed(0) + '%';
    fillEl.classList.toggle('unlocked', subtotal >= threshold);
    if (subtotal <= 0) {
      msgEl.innerHTML = `Free shipping across Australia on orders ${CUR}${threshold}+`;
    } else if (subtotal >= threshold) {
      msgEl.innerHTML = `You qualify for free Australia-wide shipping (${CUR}${threshold}+)`;
    } else {
      const diff = threshold - subtotal;
      msgEl.innerHTML = `Add <strong>${money(diff)}</strong> more for free Australia-wide shipping`;
    }
  }

  function stepUpsell(dir) {
    const r = $('kr');
    if (!r) return;
    const step = r.clientWidth || r.offsetWidth || 300;
    r.scrollBy({ left: dir * step, behavior: 'smooth' });
  }

  function updateUpsellArrows() {
    const r = $('kr'), prev = $('alPrev'), next = $('alNext');
    if (!r || !prev || !next) return;
    const atStart = r.scrollLeft <= 2;
    const atEnd = r.scrollWidth <= r.clientWidth + 2 || r.scrollLeft + r.clientWidth >= r.scrollWidth - 2;
    prev.disabled = atStart;
    next.disabled = atEnd;
  }

  function renderCart() {
    const items = readCart();
    global.cart = items;
    const totalCount = items.reduce((a, i) => a + Number(i.qty || 1), 0);
    const subtotal = items.reduce((a, i) => a + Number(i.price || 0) * Number(i.qty || 1), 0);

    updateCartBadges(items);

    if ($('kt')) $('kt').textContent = `Your Cart (${totalCount} ${totalCount === 1 ? 'item' : 'items'})`;
    updateShippingProgress(subtotal, $('kcShipMsg'), $('kcShipFill'));

    const ki = $('ki');
    if (ki) {
      ki.innerHTML = items.length ? items.map((i, k) => `
        <div class="ci">
          <img src="${escapeHtml(i.img)}" alt="${escapeHtml(i.name)}" width="76" height="92">
          <div>
            <p><a href="product.html?id=${encodeURIComponent(i.id)}">${escapeHtml(i.name)}</a></p>
            <div class="ci-opt">${escapeHtml(i.opt === '100ml' ? '100ml Bottle' : i.opt)}</div>
          </div>
          <div class="ci-r">
            <b>${money(i.price * i.qty)}</b>
            <div class="ci-c">
              <div class="qt">
                <button type="button" aria-label="Decrease quantity of ${escapeHtml(i.name)}" onclick="qty(${k},-1)">−</button>
                <span>${i.qty}</span>
                <button type="button" aria-label="Increase quantity of ${escapeHtml(i.name)}" onclick="qty(${k},1)">+</button>
              </div>
              <button type="button" class="del" aria-label="Remove ${escapeHtml(i.name)}" onclick="removeCartItem(${k})">${BIN_SVG}</button>
            </div>
          </div>
        </div>
      `).join('') : `
        <div style="text-align:center;padding:34px 12px;color:var(--mut);">
          <p style="margin-bottom:14px;">Your royal cart is currently empty.</p>
          <a class="btn-outline" href="shop.html">Browse Collection</a>
        </div>`;
    }

    const upsellList = global.KQ_UPSELL || [];
    const availUpsell = upsellList
      .map((u, idx) => ({ u, idx }))
      .filter(x => !items.some(i => i.name === x.u.name));

    if ($('alSection')) $('alSection').style.display = availUpsell.length ? '' : 'none';
    const kr = $('kr');
    if (kr) {
      kr.innerHTML = availUpsell.map(({ u, idx }) => `
        <div class="uc">
          <div class="uc-top">
            <div class="uc-img-box"><img src="${escapeHtml(u.img)}" alt="${escapeHtml(u.name)}" width="88" height="112" loading="lazy"></div>
            <div class="uc-meta">
              <p class="uc-title">${escapeHtml(u.name)}</p>
              <div class="uc-opt">${escapeHtml(u.opt === '100ml' ? '100ml Bottle' : u.opt)}</div>
              <div class="uc-price"><b>${money(u.price)}</b></div>
            </div>
          </div>
          <button type="button" class="uc-add-btn" onclick="addUp(${idx})">+ ADD</button>
        </div>
      `).join('');
      kr.scrollLeft = 0;
      kr.onscroll = updateUpsellArrows;
      updateUpsellArrows();
    }

    if ($('kn')) $('kn').textContent = money(subtotal);
    if ($('kb')) {
      $('kb').innerHTML = `
        <div><span>Subtotal</span><span>${money(subtotal)}</span></div>
        <div><span>Shipping</span><span>Calculated at checkout</span></div>`;
    }

    document.dispatchEvent(new CustomEvent('kq:cart-updated', { detail: { items, totalCount, subtotal } }));
  }

  function qty(index, delta) {
    const items = readCart();
    if (!items[index]) return;
    items[index].qty = Number(items[index].qty || 1) + delta;
    if (items[index].qty < 1) items.splice(index, 1);
    writeCart(items);
    renderCart();
  }

  function removeCartItem(index) {
    const items = readCart();
    items.splice(index, 1);
    writeCart(items);
    renderCart();
  }

  function addItem(name, price, img, opt = '100ml', options) {
    const opts = options || {};
    const qtyToAdd = Math.max(1, Number(opts.qty || 1));
    const items = readCart();
    const id = resolveProductId(name, opts.id);
    const existing = items.find(i => i.name === name && i.opt === opt);
    if (existing) {
      existing.qty = Number(existing.qty || 1) + qtyToAdd;
      if (img) existing.img = img;
    } else {
      items.unshift({ id, name, img, opt, price: Number(price), qty: qtyToAdd });
    }
    writeCart(items);
    renderCart();

    if (opts.giftWrap) {
      writeCartMeta({ giftWrap: true });
    }

    document.querySelectorAll('.cb, .cn').forEach(el => {
      el.classList.remove('pulse');
      void el.offsetWidth;
      el.classList.add('pulse');
    });

    if (opts.openDrawer !== false) {
      openCart(true);
    } else if (!opts.silent) {
      showMiniAddedToast({ name, price: Number(price), img, opt });
    }
  }

  function addUp(idx) {
    const u = (global.KQ_UPSELL || [])[idx];
    if (!u) return;
    addItem(u.name, u.price, u.img, u.opt, { id: u.id, openDrawer: true });
  }

  /* ---------------- Focus Trap & Drawers ---------------- */
  let lastFocusedEl = null;
  function trapFocusContainer(container) {
    if (!container) return;
    const focusables = container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (focusables.length) focusables[0].focus();
  }

  function openCart(open) {
    const kc = $('kc'), kv = $('kv');
    if (open) {
      lastFocusedEl = document.activeElement;
      const mini = $('kqMiniToast');
      if (mini) mini.classList.remove('on');
      renderCart();
    }
    if (kc) kc.classList.toggle('on', Boolean(open));
    if (kv) kv.classList.toggle('on', Boolean(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      setTimeout(() => {
        updateUpsellArrows();
        trapFocusContainer(kc);
      }, 60);
    } else if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function drawer(open) {
    const dr = $('dr'), ov = $('ov');
    if (open) lastFocusedEl = document.activeElement;
    if (dr) dr.classList.toggle('on', Boolean(open));
    if (ov) ov.classList.toggle('on', Boolean(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      setTimeout(() => trapFocusContainer(dr), 60);
    } else if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function checkout() {
    const items = readCart();
    if (!items.length) {
      toast('Your cart is empty.');
      return;
    }
    global.location.href = 'checkout.html';
  }

  /* ---------------- Quick View Modal ---------------- */
  let qvCurProduct = null;
  let qvCurQty = 1;

  function openQv(id) {
    const catalog = global.KQ_PRODUCTS || global.prods || [];
    const p = catalog.find(x => x.id === Number(id));
    if (!p || !$('qvOverlay')) return;
    lastFocusedEl = document.activeElement;
    qvCurProduct = p;
    qvCurQty = 1;

    if ($('qvSub')) $('qvSub').textContent = 'Kings & Queens · ' + p.label;
    if ($('qvTitle')) $('qvTitle').textContent = p.name;
    if ($('qvImg')) {
      $('qvImg').src = p.img;
      $('qvImg').alt = p.name;
    }
    if ($('qvRating')) $('qvRating').textContent = `★ ${Number(p.rating || 5).toFixed(1)} / 5`;
    if ($('qvQtyVal')) $('qvQtyVal').textContent = qvCurQty;
    if ($('qvPriceNow')) $('qvPriceNow').textContent = money(p.price);
    if ($('qvOptNote')) $('qvOptNote').textContent = p.desc || '';
    if ($('qvFullLink')) $('qvFullLink').href = `product.html?id=${p.id}`;

    $('qvOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => trapFocusContainer($('qvModal')), 40);
  }

  function closeQv() {
    const ov = $('qvOverlay');
    if (!ov || !ov.classList.contains('active')) return;
    ov.classList.remove('active');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function qvChangeQty(delta) {
    qvCurQty = Math.max(1, qvCurQty + delta);
    if ($('qvQtyVal')) $('qvQtyVal').textContent = qvCurQty;
  }

  function qvAddToCart() {
    if (!qvCurProduct) return;
    const p = qvCurProduct;
    closeQv();
    addItem(p.name, p.price, p.img, p.opt, { id: p.id, qty: qvCurQty, openDrawer: true });
  }

  /* ---------------- Shared Product Card HTML ---------------- */
  function renderCard(p) {
    const href = `product.html?id=${p.id}`;
    return `
      <article class="cd" data-id="${p.id}">
        <div class="cd-im">
          <a class="cd-link-img" href="${href}" aria-label="View ${escapeHtml(p.name)}">
            <img class="img-main" src="${escapeHtml(p.img)}" alt="${escapeHtml(p.name)}" width="400" height="420" loading="lazy">
            ${p.hover ? `<img class="img-hover" src="${escapeHtml(p.hover)}" alt="" width="400" height="420" loading="lazy" aria-hidden="true">` : ''}
          </a>
        </div>
        <div class="cd-i">
          <div class="rt" aria-label="Rated ${p.rating} out of 5"><svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01z"/></svg><span>${Number(p.rating || 4.9).toFixed(1)} / 5</span></div>
          <h3 class="nm"><a href="${href}">${escapeHtml(p.name)}</a></h3>
          <span class="cd-lbl">${escapeHtml(p.label)}</span>
          <div class="pr"><b>${money(p.price)}</b></div>
          <button type="button" class="btn" onclick="addItem('${p.name.replace(/'/g, "\\'")}', ${p.price}, '${p.img.replace(/'/g, "\\'")}', '${p.opt.replace(/'/g, "\\'")}', { id: ${p.id}, openDrawer: true })">ADD TO CART <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-left:4px;"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg></button>
        </div>
      </article>
    `;
  }

  /* ---------------- Header Search & Footer Helpers ---------------- */
  function search(query) {
    const q = String(query || '').trim();
    if (!q) {
      global.location.href = 'search.html';
      return;
    }
    global.location.href = 'search.html?q=' + encodeURIComponent(q);
  }

  function toggleFtAcc(btn) {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector('.ft-acc-icon');
    const isOpen = content.classList.contains('open');
    content.classList.toggle('open', !isOpen);
    if (icon) icon.textContent = isOpen ? '+' : '−';
  }

  function hydrateContactDetails() {
    const emailEl = document.querySelector('.ft-brand a[href^="mailto:"]');
    const phoneEl = document.querySelector('.ft-brand a[href^="tel:"]');
    if (emailEl && cfg.contact && cfg.contact.email) {
      emailEl.href = 'mailto:' + cfg.contact.email;
      emailEl.textContent = cfg.contact.email;
    }
    if (phoneEl && cfg.contact && cfg.contact.phone) {
      phoneEl.href = cfg.contact.phoneHref || 'tel:+61000000000';
      phoneEl.textContent = cfg.contact.phone;
    }
  }

  /* ---------------- Keyboard & Scroll Listeners ---------------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeQv();
      openCart(false);
      drawer(false);
    }
    if (e.key === 'Tab') {
      const qvActive = $('qvOverlay') && $('qvOverlay').classList.contains('active') && $('qvModal');
      const kcActive = $('kc') && $('kc').classList.contains('on') && $('kc');
      const drActive = $('dr') && $('dr').classList.contains('on') && $('dr');
      const target = qvActive || kcActive || drActive;
      if (target) {
        const focusables = target.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (focusables.length) {
          const first = focusables[0], last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    }
  });

  global.addEventListener('scroll', () => {
    const hd = $('hd');
    if (hd) hd.classList.toggle('sc', global.scrollY > 40);
    const btt = $('backToTop');
    if (btt) btt.classList.toggle('show', global.scrollY > 350);
  }, { passive: true });

  global.addEventListener('resize', updateUpsellArrows);
  global.addEventListener('storage', e => {
    if (e.key === CART_KEY) renderCart();
  });

  document.addEventListener('DOMContentLoaded', () => {
    hydrateContactDetails();
    renderCart();
  });

  /* Expose Globals */
  global.$ = $;
  global.CUR = CUR;
  global.STAR = STAR_SVG;
  global.money = money;
  global.escapeHtml = escapeHtml;
  global.toast = toast;
  global.drawer = drawer;
  global.openCart = openCart;
  global.renderCart = renderCart;
  global.addItem = addItem;
  global.addUp = addUp;
  global.qty = qty;
  global.removeCartItem = removeCartItem;
  global.stepUpsell = stepUpsell;
  global.updateUpsellArrows = updateUpsellArrows;
  global.checkout = checkout;
  global.openQv = openQv;
  global.closeQv = closeQv;
  global.qvChangeQty = qvChangeQty;
  global.qvAddToCart = qvAddToCart;
  global.search = search;
  global.toggleFtAcc = toggleFtAcc;
  global.kqRenderCard = renderCard;
  global.kqUpdateShippingProgress = updateShippingProgress;
  global.KQ_CART = {
    CART_KEY,
    META_KEY,
    RECENT_KEY,
    ORDER_KEY,
    readCart,
    writeCart,
    readCartMeta,
    writeCartMeta,
    addRecentlyViewed,
    getRecentlyViewed
  };
})(window);
