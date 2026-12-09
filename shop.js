/**
 * Kings & Queens Fine Fragrances — Shop & Collection Filter Engine
 * Supports URL-synced filters & sort (?c=her&type=bottle&maxPrice=360&sort=pasc&page=1),
 * category/format counts, interactive price slider bar, removable chips,
 * mobile filter drawer, skeleton loading state, and Load More pagination with progress bar.
 */
(function (global) {
  function initShopPage(options) {
    const opts = options || {};
    const grid = document.getElementById('shopGrid');
    const countBox = document.getElementById('shopCount');
    const sortSelect = document.getElementById('shopSort');
    const pagerBox = document.getElementById('shopPager');
    const sidebar = document.getElementById('shopSidebar');
    const filterOv = document.getElementById('shopFilterOv');
    const priceSlider = document.getElementById('priceRangeSlider');
    const priceVal = document.getElementById('priceRangeVal');
    if (!grid) return;

    const lockedCollection = opts.lockedCollection || null; // 'him' | 'her' | 'sets'
    const pageSize = Number(opts.pageSize || 6);
    const allProds = (global.KQ_PRODUCTS || global.prods || []).slice();
    const MIN_PRICE = 75;
    const MAX_PRICE = 360;

    const state = {
      collection: lockedCollection || 'all',
      types: new Set(),
      maxPrice: MAX_PRICE,
      sort: 'featured',
      page: 1
    };

    function readUrlState() {
      const params = new URLSearchParams(global.location.search);
      if (!lockedCollection && params.has('c')) {
        const c = params.get('c');
        if (['all', 'him', 'her', 'sets'].includes(c)) state.collection = c;
      }
      if (params.has('type')) {
        state.types = new Set(params.get('type').split(',').filter(Boolean));
      } else {
        state.types.clear();
      }
      if (params.has('maxPrice')) {
        const mp = Number(params.get('maxPrice'));
        state.maxPrice = (mp >= MIN_PRICE && mp <= MAX_PRICE) ? mp : MAX_PRICE;
      }
      if (params.has('sort')) state.sort = params.get('sort') || 'featured';
      const p = Number(params.get('page') || 1);
      state.page = p > 0 ? p : 1;
    }

    function syncUrlState() {
      const params = new URLSearchParams();
      if (!lockedCollection && state.collection !== 'all') params.set('c', state.collection);
      if (state.types.size) params.set('type', Array.from(state.types).join(','));
      if (state.maxPrice < MAX_PRICE) params.set('maxPrice', String(state.maxPrice));
      if (state.sort !== 'featured') params.set('sort', state.sort);
      if (state.page > 1) params.set('page', String(state.page));
      const qs = params.toString();
      const target = global.location.pathname + (qs ? '?' + qs : '');
      try {
        global.history.replaceState(null, '', target);
      } catch (e) {
        // ignore
      }
    }

    function syncInputsFromState() {
      document.querySelectorAll('input[name="fCol"]').forEach(el => {
        el.checked = el.value === state.collection;
      });
      document.querySelectorAll('input[name="fType"]').forEach(el => {
        el.checked = state.types.has(el.value);
      });
      if (priceSlider) {
        priceSlider.value = String(state.maxPrice);
        const pct = ((state.maxPrice - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;
        priceSlider.style.setProperty('--pct', pct.toFixed(1) + '%');
      }
      if (priceVal) {
        priceVal.textContent = state.maxPrice >= MAX_PRICE ? `A$${MIN_PRICE} – A$${MAX_PRICE}` : `Up to A$${state.maxPrice}`;
      }
      if (sortSelect) sortSelect.value = state.sort;
    }

    function getFilteredProducts() {
      let list = allProds.slice();
      if (state.collection === 'him') list = list.filter(p => p.tab === 'him');
      else if (state.collection === 'her') list = list.filter(p => p.tab === 'her');
      else if (state.collection === 'sets') list = list.filter(p => p.type === 'set' || p.type === 'pack');

      if (state.types.size) {
        list = list.filter(p => state.types.has(p.type));
      }

      if (state.maxPrice < MAX_PRICE) {
        list = list.filter(p => p.price <= state.maxPrice);
      }

      if (state.sort === 'pasc') list.sort((a, b) => a.price - b.price);
      else if (state.sort === 'pdesc') list.sort((a, b) => b.price - a.price);
      else if (state.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
      else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

      return list;
    }

    function syncHeroForCollection() {
      if (lockedCollection) return;
      const titleEl = document.getElementById('shopHeroTitle');
      const leadEl = document.getElementById('shopHeroLead');
      const crumbEl = document.getElementById('shopHeroCrumb');
      const imgEl = document.getElementById('shopHeroImg');
      if (!titleEl) return;

      const meta = {
        all: {
          crumb: 'Shop All',
          title: 'Royal Pure Extract Collection',
          lead: 'Six signature fragrances across 100ml bottles (A$120), Complete Sets (A$360), and Carry-On 3-Packs (A$75).',
          img: 'asset/updated images/Hero Banner for Him.webp',
          alt: 'Kings & Queens Pure Extract Collection'
        },
        him: {
          crumb: 'For Him',
          title: 'For Him — Kings Collection',
          lead: 'Bold Pure Extract fragrances crafted in small batches in Australia: King’s Gold, King’s Silver, and King’s Bronze.',
          img: 'asset/updated images/Hero Banner for Him.webp',
          alt: 'Kings Collection — Gold, Silver and Bronze'
        },
        her: {
          crumb: 'For Her',
          title: 'For Her — Queens Collection',
          lead: 'Jewel-toned Pure Extract perfumes crafted in small batches in Australia: Queen’s Diamond, Queen’s Ruby, and Queen’s Emerald.',
          img: 'asset/updated images/Woomen Collection Banner.webp',
          alt: 'Queens Collection — Diamond, Ruby and Emerald'
        },
        sets: {
          crumb: 'Sets & Carry-On Packs',
          title: 'Gift Sets & Carry-On Packs',
          lead: 'Complete Sets (three 100ml bottles, A$360) and Carry-On Spray 3-Packs (A$75) for gifting and travel.',
          img: 'asset/updated images/Hero Banner for Him.webp',
          alt: 'Kings & Queens Complete Sets and Carry-On Packs'
        }
      }[state.collection] || null;
      if (!meta) return;

      titleEl.textContent = meta.title;
      if (leadEl) leadEl.textContent = meta.lead;
      if (crumbEl) crumbEl.textContent = meta.crumb;
      if (imgEl && imgEl.getAttribute('src') !== meta.img) {
        imgEl.setAttribute('src', meta.img);
        imgEl.setAttribute('alt', meta.alt);
      }
    }

    function renderChips() {
      const mobBtn = document.getElementById('shopMobFilterBtn');
      const activeCount = (!lockedCollection && state.collection !== 'all' ? 1 : 0) + state.types.size + (state.maxPrice < MAX_PRICE ? 1 : 0);
      if (mobBtn) {
        mobBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/></svg><span>${activeCount ? `Filters (${activeCount})` : 'Filters'}</span>`;
      }
      syncHeroForCollection();
    }

    function renderSkeleton() {
      grid.innerHTML = Array.from({ length: Math.min(6, pageSize) }).map(() => `
        <div class="kq-skeleton-card" aria-hidden="true">
          <div class="kq-skel-box kq-skel-img"></div>
          <div class="kq-skel-box kq-skel-line" style="width:45%"></div>
          <div class="kq-skel-box kq-skel-line" style="width:75%"></div>
          <div class="kq-skel-box kq-skel-line" style="width:35%"></div>
        </div>
      `).join('');
    }

    function renderResults() {
      const list = getFilteredProducts();
      const visibleCount = Math.min(list.length, state.page * pageSize);
      const shown = list.slice(0, visibleCount);

      if (countBox) {
        countBox.textContent = `Showing ${shown.length} of ${list.length} ${list.length === 1 ? 'fragrance' : 'fragrances'}`;
      }
      const applyBtn = document.getElementById('shopDrawerApplyBtn');
      if (applyBtn) {
        applyBtn.textContent = `View Results (${list.length})`;
      }

      if (!list.length) {
        grid.innerHTML = `
          <div class="kq-empty-state" style="grid-column:1 / -1">
            <h2>No fragrances match these filters</h2>
            <p>Clear one or more filter selections to browse the full Kings &amp; Queens collection.</p>
            <button type="button" class="btn" id="shopResetInline">Reset Filters</button>
          </div>`;
        const inlineReset = document.getElementById('shopResetInline');
        if (inlineReset) inlineReset.addEventListener('click', resetAll);
      } else {
        grid.innerHTML = shown.map(p => global.kqRenderCard(p)).join('');
      }

      if (pagerBox) {
        if (!list.length) {
          pagerBox.innerHTML = '';
        } else {
          const pct = Math.round((visibleCount / list.length) * 100);
          pagerBox.innerHTML = `
            <div class="shop-pager-wrap">
              <div style="font-size:13px;color:var(--mut);">You’ve viewed ${visibleCount} of ${list.length} products</div>
              <div class="shop-pager-progress"><div class="shop-pager-fill" style="width:${pct}%"></div></div>
              ${visibleCount < list.length
                ? `<button type="button" class="btn" id="shopLoadMoreBtn">LOAD MORE PRODUCTS (${list.length - visibleCount} REMAINING)</button>`
                : (list.length > pageSize ? `<span style="font-size:12px;color:var(--gd2);letter-spacing:.08em;text-transform:uppercase;font-family:'Manrope',sans-serif;">All ${list.length} products displayed</span>` : '')}
            </div>`;
          const loadBtn = document.getElementById('shopLoadMoreBtn');
          if (loadBtn) {
            loadBtn.addEventListener('click', () => {
              state.page += 1;
              syncUrlState();
              renderResults();
            });
          }
        }
      }

      renderChips();
      syncUrlState();
    }

    function apply(showSkeleton) {
      if (showSkeleton) {
        renderSkeleton();
        setTimeout(renderResults, 120);
      } else {
        renderResults();
      }
    }

    function resetAll() {
      if (!lockedCollection) state.collection = 'all';
      state.types.clear();
      state.maxPrice = MAX_PRICE;
      state.sort = 'featured';
      state.page = 1;
      syncInputsFromState();
      apply(true);
    }

    function openFilterDrawer(open) {
      if (!sidebar || !filterOv) return;
      sidebar.classList.toggle('on', Boolean(open));
      filterOv.classList.toggle('on', Boolean(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    document.querySelectorAll('input[name="fCol"]').forEach(el => {
      el.addEventListener('change', () => {
        state.collection = el.value;
        state.page = 1;
        apply(true);
      });
    });

    document.querySelectorAll('input[name="fType"]').forEach(el => {
      el.addEventListener('change', () => {
        if (el.checked) state.types.add(el.value);
        else state.types.delete(el.value);
        state.page = 1;
        apply(true);
      });
    });

    if (priceSlider) {
      priceSlider.addEventListener('input', () => {
        state.maxPrice = Number(priceSlider.value);
        syncInputsFromState();
      });
      priceSlider.addEventListener('change', () => {
        state.maxPrice = Number(priceSlider.value);
        state.page = 1;
        syncInputsFromState();
        apply(true);
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        state.page = 1;
        apply(true);
      });
    }

    const clearBtn = document.getElementById('shopClearBtn');
    if (clearBtn) clearBtn.addEventListener('click', resetAll);

    const mobBtn = document.getElementById('shopMobFilterBtn');
    const closeFilterBtn = document.getElementById('shopFilterClose');
    const applyFilterBtn = document.getElementById('shopDrawerApplyBtn');
    if (mobBtn) mobBtn.addEventListener('click', () => openFilterDrawer(true));
    if (closeFilterBtn) closeFilterBtn.addEventListener('click', () => openFilterDrawer(false));
    if (applyFilterBtn) applyFilterBtn.addEventListener('click', () => openFilterDrawer(false));
    if (filterOv) filterOv.addEventListener('click', () => openFilterDrawer(false));

    readUrlState();
    syncInputsFromState();
    apply(false);
  }

  global.kqInitShopPage = initShopPage;
})(window);
