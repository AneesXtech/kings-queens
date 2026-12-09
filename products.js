/**
 * Kings & Queens Fine Fragrances — Single Shared Product Catalog
 * Read by index.html, shop.html, collection pages, product.html, search.html, cart drawer, and Quick View.
 */
(function (global) {
  const P = 'asset/';

  const prods = [
    {
      id: 101,
      tab: 'him',
      collection: 'Kings Collection',
      type: 'bottle',
      name: 'King’s Gold',
      price: 120,
      opt: '100ml',
      label: '100ml Bottle',
      img: P + 'updated images/bottle-kings-gold.webp',
      hover: P + 'updated images/hover-kings-gold.webp',
      gallery: [
        P + 'updated images/bottle-kings-gold.webp',
        P + 'updated images/hover-kings-gold.webp'
      ],
      rating: 5,
      notesSummary: 'Warm Radiant Amber · Royal Musk',
      desc: 'Warm, radiant and made to be noticed. Finished in brushed gold with a faceted cap, for the man who leads with quiet confidence.',
      companionSetId: 104,
      companionPackId: 105
    },
    {
      id: 102,
      tab: 'him',
      collection: 'Kings Collection',
      type: 'bottle',
      name: 'King’s Silver',
      price: 120,
      opt: '100ml',
      label: '100ml Bottle',
      img: P + 'updated images/bottle-kings-silver.webp',
      hover: P + 'updated images/hover-kings-silver.webp',
      gallery: [
        P + 'updated images/bottle-kings-silver.webp',
        P + 'updated images/hover-kings-silver.webp'
      ],
      rating: 5,
      notesSummary: 'Faceted Citrus · Crisp Vetiver',
      desc: 'Cool, clear and composed. Polished silver glass beneath a faceted cap, for the man who values precision over show.',
      companionSetId: 104,
      companionPackId: 105
    },
    {
      id: 103,
      tab: 'him',
      collection: 'Kings Collection',
      type: 'bottle',
      name: 'King’s Bronze',
      price: 120,
      opt: '100ml',
      label: '100ml Bottle',
      img: P + 'updated images/bottle-kings-bronze.webp',
      hover: P + 'updated images/hover-kings-bronze.webp',
      gallery: [
        P + 'updated images/bottle-kings-bronze.webp',
        P + 'updated images/hover-kings-bronze.webp'
      ],
      rating: 4.5,
      notesSummary: 'Deep Agarwood · Warm Smoke',
      desc: 'Deep, warm and grounded. Warm copper-bronze glass for the man with a steady, commanding presence.',
      companionSetId: 104,
      companionPackId: 105
    },
    {
      id: 104,
      tab: 'him',
      collection: 'Kings Collection',
      type: 'set',
      name: 'Kings Complete Set',
      price: 360,
      opt: 'Complete Set',
      label: 'Complete Set',
      img: P + 'updated images/Kings Fragrance Set.webp',
      hover: P + 'updated images/Kings Fragrance Set hover.webp',
      gallery: [
        P + 'updated images/Kings Fragrance Set.webp',
        P + 'updated images/Kings Fragrance Set hover.webp',
        P + 'updated images/bottle-kings-gold.webp',
        P + 'updated images/bottle-kings-silver.webp',
        P + 'updated images/bottle-kings-bronze.webp'
      ],
      rating: 5,
      notesSummary: 'King’s Gold · King’s Silver · King’s Bronze',
      desc: 'All three 100ml bottles: King’s Gold, King’s Silver, King’s Bronze',
      companionPackId: 105
    },
    {
      id: 105,
      tab: 'him',
      collection: 'Kings Collection',
      type: 'pack',
      name: 'Kings Carry-On Spray 3-Pack',
      price: 75,
      opt: 'Carry-On 3-Pack',
      label: 'Carry-On 3-Pack',
      img: P + 'updated images/Kings Tester Set.webp',
      hover: '',
      gallery: [
        P + 'updated images/Kings Tester Set.webp'
      ],
      rating: 5,
      notesSummary: 'King’s Gold · King’s Silver · King’s Bronze (3 × 5ml)',
      desc: 'Three 5ml carry-on sprayers: King’s Gold, King’s Silver, King’s Bronze',
      companionSetId: 104
    },
    {
      id: 201,
      tab: 'her',
      collection: 'Queens Collection',
      type: 'bottle',
      name: 'Queen’s Diamond',
      price: 120,
      opt: '100ml',
      label: '100ml Bottle',
      img: P + 'updated images/bottle-queens-diamond.webp',
      hover: P + 'updated images/hover-queens-diamond.webp',
      gallery: [
        P + 'updated images/bottle-queens-diamond.webp',
        P + 'updated images/hover-queens-diamond.webp'
      ],
      rating: 5,
      notesSummary: 'Luminous Floral · Rare Woods',
      desc: 'Royal beauty, strength and grace. Deep royal-blue glass with a gold cap, for the woman who carries herself with calm authority.',
      companionSetId: 204,
      companionPackId: 205
    },
    {
      id: 202,
      tab: 'her',
      collection: 'Queens Collection',
      type: 'bottle',
      name: 'Queen’s Ruby',
      price: 120,
      opt: '100ml',
      label: '100ml Bottle',
      img: P + 'updated images/bottle-queens-ruby.webp',
      hover: P + 'updated images/hover-queens-ruby.webp',
      gallery: [
        P + 'updated images/bottle-queens-ruby.webp',
        P + 'updated images/hover-queens-ruby.webp'
      ],
      rating: 5,
      notesSummary: 'Ruby Rose · Sultry Vanilla',
      desc: 'Timeless luxe, mystique and poise. Cut in rich ruby-red glass with a gold cap, for the woman who is bold without being loud.',
      companionSetId: 204,
      companionPackId: 205
    },
    {
      id: 203,
      tab: 'her',
      collection: 'Queens Collection',
      type: 'bottle',
      name: 'Queen’s Emerald',
      price: 120,
      opt: '100ml',
      label: '100ml Bottle',
      img: P + 'updated images/bottle-queens-emerald.webp',
      hover: P + 'updated images/hover-queens-emerald.webp',
      gallery: [
        P + 'updated images/bottle-queens-emerald.webp',
        P + 'updated images/hover-queens-emerald.webp'
      ],
      rating: 4.5,
      notesSummary: 'Mystic Luxe · Velvety Green',
      desc: 'Timeless luxe, mystique and poise. Emerald-green glass beneath its gold cap, for the woman who is elegant, self-assured and mysterious.',
      companionSetId: 204,
      companionPackId: 205
    },
    {
      id: 204,
      tab: 'her',
      collection: 'Queens Collection',
      type: 'set',
      name: 'Queens Complete Set',
      price: 360,
      opt: 'Complete Set',
      label: 'Complete Set',
      img: P + 'updated images/Queens  Fragrance Set.webp',
      hover: P + 'updated images/queens Fragrance Set hover.webp',
      gallery: [
        P + 'updated images/Queens  Fragrance Set.webp',
        P + 'updated images/queens Fragrance Set hover.webp',
        P + 'updated images/bottle-queens-diamond.webp',
        P + 'updated images/bottle-queens-ruby.webp',
        P + 'updated images/bottle-queens-emerald.webp'
      ],
      rating: 5,
      notesSummary: 'Queen’s Diamond · Queen’s Ruby · Queen’s Emerald',
      desc: 'All three 100ml bottles: Queen’s Diamond, Queen’s Ruby, Queen’s Emerald',
      companionPackId: 205
    },
    {
      id: 205,
      tab: 'her',
      collection: 'Queens Collection',
      type: 'pack',
      name: 'Queens Carry-On Spray 3-Pack',
      price: 75,
      opt: 'Carry-On 3-Pack',
      label: 'Carry-On 3-Pack',
      img: P + 'updated images/Queens Tester Set.webp',
      hover: '',
      gallery: [
        P + 'updated images/Queens Tester Set.webp'
      ],
      rating: 5,
      notesSummary: 'Queen’s Diamond · Queen’s Ruby · Queen’s Emerald (3 × 5ml)',
      desc: 'Three 5ml carry-on sprayers: Queen’s Diamond, Queen’s Ruby, Queen’s Emerald',
      companionSetId: 204
    }
  ];

  const upsell = [
    { id: 105, name: 'Kings Carry-On Spray 3-Pack', img: P + 'updated images/Kings Tester Set.webp', price: 75, opt: 'Carry-On 3-Pack' },
    { id: 205, name: 'Queens Carry-On Spray 3-Pack', img: P + 'updated images/Queens Tester Set.webp', price: 75, opt: 'Carry-On 3-Pack' },
    { id: 201, name: 'Queen’s Diamond', img: P + 'updated images/bottle-queens-diamond.webp', price: 120, opt: '100ml' },
    { id: 102, name: 'King’s Silver', img: P + 'updated images/bottle-kings-silver.webp', price: 120, opt: '100ml' }
  ];

  function normalizeText(str) {
    return String(str || '').toLowerCase().replace(/[’']/g, '');
  }

  function getProductById(id) {
    const num = Number(id);
    return prods.find(p => p.id === num) || null;
  }

  function searchProducts(query) {
    const q = normalizeText(query).trim();
    if (!q) return prods.slice();
    return prods.filter(p => {
      const hay = normalizeText([p.name, p.collection, p.label, p.opt, p.desc, p.notesSummary, p.tab === 'him' ? 'men male kings for him' : 'women female queens for her'].join(' '));
      return hay.includes(q);
    });
  }

  function getRelatedProducts(prod, limit) {
    if (!prod) return prods.slice(0, limit || 4);
    const sameTab = prods.filter(p => p.id !== prod.id && p.tab === prod.tab);
    const otherTab = prods.filter(p => p.id !== prod.id && p.tab !== prod.tab);
    return sameTab.concat(otherTab).slice(0, limit || 4);
  }

  global.KQ_ASSET_PREFIX = P;
  global.prods = prods;
  global.KQ_PRODUCTS = prods;
  global.KQ_UPSELL = upsell;
  global.kqGetProductById = getProductById;
  global.kqSearchProducts = searchProducts;
  global.kqGetRelatedProducts = getRelatedProducts;
})(window);
