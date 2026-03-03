/* ============================================
   SCOOPS & DREAMS — App Logic (Frontend Only)
   ============================================ */

'use strict';

// ── Data ──────────────────────────────────────
const FLAVORS = [
  { id: 'strawberry', name: 'Strawberry', emoji: '🍓', color: 'radial-gradient(circle at 35% 35%, #ff9cc2, #e84393)', price: 3.50, cat: 'fruit' },
  { id: 'chocolate', name: 'Chocolate', emoji: '🍫', color: 'radial-gradient(circle at 35% 35%, #8b4513, #4a2507)', price: 3.50, cat: 'classic' },
  { id: 'vanilla', name: 'Vanilla Bean', emoji: '🍨', color: 'radial-gradient(circle at 35% 35%, #fff5c0, #e8d56a)', price: 3.00, cat: 'classic' },
  { id: 'mint', name: 'Mint Chip', emoji: '🌿', color: 'radial-gradient(circle at 35% 35%, #b5ead7, #3db88a)', price: 3.50, cat: 'classic' },
  { id: 'blueberry', name: 'Blueberry', emoji: '🫐', color: 'radial-gradient(circle at 35% 35%, #9b72cf, #5a189a)', price: 4.00, cat: 'fruit' },
  { id: 'mango', name: 'Mango Sorbet', emoji: '🥭', color: 'radial-gradient(circle at 35% 35%, #ffcb47, #f77f00)', price: 4.00, cat: 'fruit' },
  { id: 'pistachio', name: 'Pistachio', emoji: '🌰', color: 'radial-gradient(circle at 35% 35%, #c9e4a0, #74b840)', price: 4.50, cat: 'premium' },
  { id: 'cookie', name: 'Cookies & Cream', emoji: '🍪', color: 'radial-gradient(circle at 35% 35%, #c6947a, #8b5e3c)', price: 4.50, cat: 'classic' },
];

const TOPPINGS = [
  { id: 'choc_drizzle', name: 'Choco Drizzle', emoji: '🍫', price: 0.75 },
  { id: 'sprinkles', name: 'Sprinkles', emoji: '🌈', price: 0.50 },
  { id: 'cherry', name: 'Cherry', emoji: '🍒', price: 0.75 },
  { id: 'cookie_crumb', name: 'Cookie Crumbs', emoji: '🍪', price: 1.00 },
  { id: 'nuts', name: 'Nuts', emoji: '🥜', price: 1.00 },
  { id: 'caramel', name: 'Caramel Sauce', emoji: '🍯', price: 0.75 },
];

const MENU_ITEMS = [
  { name: 'Classic Vanilla Dream', emoji: '🍦', cat: 'classic', price: 4.99, desc: 'Creamy Madagascar vanilla with a hint of caramel sweetness.', isNew: false, isVegan: false, img: 'assets/vanilla.png' },
  { name: 'Triple Chocolate Fudge', emoji: '🍫', cat: 'classic', price: 5.99, desc: 'Three layers of rich dark, milk & white chocolate.', isNew: false, isVegan: false, img: 'assets/chocolate.png' },
  { name: 'Strawberry Shortcake', emoji: '🍓', cat: 'fruit', price: 5.49, desc: 'Fresh strawberries blended with light cream & biscuit crumbles.', isNew: true, isVegan: false, img: 'assets/strawberry.png' },
  { name: 'Mango Chili Sorbet', emoji: '🥭', cat: 'fruit', price: 5.99, desc: 'Real Alphonso mango with a fiery chili kick. Vegan & bold.', isNew: true, isVegan: true, img: 'assets/mango.png' },
  { name: 'Pistachio Royale', emoji: '🌰', cat: 'premium', price: 7.49, desc: 'Sicilian pistachios ground into ultra-rich gelato-style cream.', isNew: false, isVegan: false, img: 'assets/pistachio.png' },
  { name: 'Cookies & Cream Bliss', emoji: '🍪', cat: 'classic', price: 5.99, desc: 'Oreo-style cookies swirled into dreamy vanilla cream.', isNew: false, isVegan: false, img: 'assets/cookies.png' },
  { name: 'Blueberry Cheesecake', emoji: '🫐', cat: 'fruit', price: 6.49, desc: 'Wild blueberry compote on a tangy cream cheese base.', isNew: true, isVegan: false, gradient: 'linear-gradient(160deg,#1a0533 0%,#3b0764 45%,#6a0dad 100%)' },
  { name: 'Matcha Zen', emoji: '🍵', cat: 'premium', price: 6.99, desc: 'Premium Japanese ceremonial matcha in silky smooth gelato.', isNew: false, isVegan: true, gradient: 'linear-gradient(160deg,#0a1a0d 0%,#1b4332 45%,#40916c 100%)' },
  { name: 'Birthday Cake Surprise', emoji: '🎂', cat: 'premium', price: 7.99, desc: 'Rainbow sprinkles, cake batter & a surprise center.', isNew: true, isVegan: false, gradient: 'linear-gradient(160deg,#2d0030 0%,#7b2d8b 45%,#ff80c0 100%)' },
  { name: 'Coconut Lime Vegan', emoji: '🥥', cat: 'vegan', price: 5.49, desc: 'Tropical coconut milk base with fresh lime zest. 100% plant-based.', isNew: false, isVegan: true, gradient: 'linear-gradient(160deg,#0d2e1a 0%,#1b5e20 45%,#a5d6a7 100%)' },
  { name: 'Passion Fruit Paradise', emoji: '🌺', cat: 'vegan', price: 5.99, desc: 'Exotic passion fruit sorbet — dairy-free & vibrant.', isNew: false, isVegan: true, gradient: 'linear-gradient(160deg,#3e0000 0%,#bf360c 45%,#ff8f00 100%)' },
  { name: 'Caramel Pretzel Crunch', emoji: '🥨', cat: 'premium', price: 7.49, desc: 'Salted pretzel pieces in buttery caramel ice cream.', isNew: true, isVegan: false, gradient: 'linear-gradient(160deg,#1a0800 0%,#6d3a00 45%,#d4a017 100%)' },
];

const BASE_PRICES = { cone: 1.00, cup: 0.50 };

// ── State ─────────────────────────────────────
const state = {
  base: 'cone',
  selectedFlavors: [],   // array of flavor IDs (max 3)
  selectedToppings: [],  // array of topping IDs
  cart: [],
};

// ── DOM Refs ──────────────────────────────────
const menuGrid = document.getElementById('menuGrid');
const flavorGrid = document.getElementById('flavorGrid');
const toppingsGrid = document.getElementById('toppingsGrid');
const previewScoops = document.getElementById('previewScoops');
const previewToppings = document.getElementById('previewToppings');
const previewLabel = document.getElementById('previewLabel');
const previewPrice = document.getElementById('previewPrice');
const previewCone = document.getElementById('previewCone');
const previewCup = document.getElementById('previewCup');
const totalPriceEl = document.getElementById('totalPrice');
const addToCartBtn = document.getElementById('addToCartBtn');
const orderSummary = document.getElementById('orderSummary');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const toast = document.getElementById('toast');
const navbar = document.getElementById('navbar');

// ── Init ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildParticles();
  buildMenuGrid();
  buildFlavorGrid();
  buildToppingsGrid();
  wireBaseChoice();
  wireNavbar();
  wireCart();
  wireFilterTabs();
  wireHamburger();
  wireReveal();
});

// ── Particles ─────────────────────────────────
function buildParticles() {
  const container = document.getElementById('particles');
  const colors = ['#ff6b9d', '#c77dff', '#f4a261', '#06d6a0', '#ffd93d', '#4d96ff'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 8 + 3;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      left:${Math.random() * 100}%;
      --dur:${Math.random() * 8 + 6}s;
      animation-delay:${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
}

// ── Menu Grid ─────────────────────────────────
function buildMenuGrid() {
  menuGrid.innerHTML = '';
  MENU_ITEMS.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card reveal';
    card.dataset.cat = item.cat;
    card.style.animationDelay = `${i * 0.08}s`;

    // Build the image area: real photo OR gradient art
    let imgHTML = '';
    if (item.img) {
      imgHTML = `
        <div class="menu-card-img menu-card-img--photo">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
          <div class="menu-card-img-overlay"></div>
        </div>`;
    } else {
      imgHTML = `
        <div class="menu-card-img menu-card-img--gradient" style="background:${item.gradient}">
          <span class="card-art-emoji">${item.emoji}</span>
          <div class="card-art-glow"></div>
        </div>`;
    }

    card.innerHTML = `
      ${item.isNew ? '<div class="badge-new">New</div>' : ''}
      ${item.isVegan ? '<div class="badge-vegan">Vegan 🌱</div>' : ''}
      ${imgHTML}
      <div class="menu-card-body">
        <div class="menu-card-tag">${item.cat}</div>
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-footer">
          <div class="menu-card-price">$${item.price.toFixed(2)}</div>
          <button class="add-btn" title="Add to cart" onclick="addMenuItemToCart(${i})">+</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// ── Flavor Grid ───────────────────────────────
function buildFlavorGrid() {
  flavorGrid.innerHTML = '';
  FLAVORS.forEach(flavor => {
    const btn = document.createElement('button');
    btn.className = 'flavor-btn';
    btn.id = `fl-${flavor.id}`;
    btn.innerHTML = `
      <div class="fl-swatch" style="background:${flavor.color}"></div>
      <span class="fl-name">${flavor.name}</span>
      <span class="fl-price">+$${flavor.price.toFixed(2)}</span>
    `;
    btn.addEventListener('click', () => toggleFlavor(flavor.id));
    flavorGrid.appendChild(btn);
  });
}

// ── Toppings Grid ─────────────────────────────
function buildToppingsGrid() {
  toppingsGrid.innerHTML = '';
  TOPPINGS.forEach(top => {
    const btn = document.createElement('button');
    btn.className = 'topping-btn';
    btn.id = `top-${top.id}`;
    btn.innerHTML = `
      <span>${top.emoji}</span>
      <div class="topping-txt">
        <strong>${top.name}</strong>
        <small>+$${top.price.toFixed(2)}</small>
      </div>
    `;
    btn.addEventListener('click', () => toggleTopping(top.id));
    toppingsGrid.appendChild(btn);
  });
}

// ── Base Choice ───────────────────────────────
function wireBaseChoice() {
  document.querySelectorAll('input[name="base"]').forEach(radio => {
    radio.addEventListener('change', () => {
      state.base = radio.value;
      // toggle UI labels
      document.querySelectorAll('.choice-card').forEach(c => c.classList.remove('selected'));
      radio.closest('.choice-card').classList.add('selected');
      // toggle preview
      if (state.base === 'cone') {
        previewCone.classList.remove('hidden');
        previewCup.classList.add('hidden');
      } else {
        previewCone.classList.add('hidden');
        previewCup.classList.remove('hidden');
      }
      updateScoopPositions();
      recalc();
    });
  });
  // label clicks
  document.querySelectorAll('.choice-card').forEach(label => {
    label.addEventListener('click', () => {
      document.querySelectorAll('.choice-card').forEach(c => c.classList.remove('selected'));
      label.classList.add('selected');
      const radio = label.querySelector('input[type="radio"]');
      if (radio) { radio.checked = true; radio.dispatchEvent(new Event('change')); }
    });
  });
}

// ── Flavors ───────────────────────────────────
function toggleFlavor(id) {
  const idx = state.selectedFlavors.indexOf(id);
  if (idx !== -1) {
    // deselect
    state.selectedFlavors.splice(idx, 1);
    document.getElementById(`fl-${id}`).classList.remove('selected');
  } else {
    if (state.selectedFlavors.length >= 3) {
      showToast('Max 3 scoops! 🍦', 'error');
      return;
    }
    state.selectedFlavors.push(id);
    document.getElementById(`fl-${id}`).classList.add('selected');
  }
  // disable others if max reached
  FLAVORS.forEach(f => {
    const btn = document.getElementById(`fl-${f.id}`);
    if (state.selectedFlavors.length >= 3 && !state.selectedFlavors.includes(f.id)) {
      btn.classList.add('disabled');
    } else {
      btn.classList.remove('disabled');
    }
  });
  renderPreviewScoops();
  recalc();
}

// ── Toppings ──────────────────────────────────
function toggleTopping(id) {
  const idx = state.selectedToppings.indexOf(id);
  if (idx !== -1) {
    state.selectedToppings.splice(idx, 1);
    document.getElementById(`top-${id}`).classList.remove('selected');
  } else {
    state.selectedToppings.push(id);
    document.getElementById(`top-${id}`).classList.add('selected');
  }
  renderPreviewToppings();
  recalc();
}

// ── Preview: Scoops ───────────────────────────
function renderPreviewScoops() {
  previewScoops.innerHTML = '';
  const reversedFlavors = [...state.selectedFlavors].reverse();
  reversedFlavors.forEach(id => {
    const flavor = FLAVORS.find(f => f.id === id);
    if (!flavor) return;
    const scoop = document.createElement('div');
    scoop.className = 'prev-scoop';
    scoop.style.background = flavor.color;
    scoop.innerHTML = '<div class="scoop-shine"></div>';
    previewScoops.appendChild(scoop);
  });
  updateScoopPositions();
}

function updateScoopPositions() {
  // Cone opening is ~140px from bottom; Cup rim is ~110px from bottom
  previewScoops.style.bottom = state.base === 'cone' ? '140px' : '108px';
}

// ── Preview: Toppings ─────────────────────────
function renderPreviewToppings() {
  const emojis = state.selectedToppings.map(id => {
    const t = TOPPINGS.find(t => t.id === id);
    return t ? t.emoji : '';
  });
  previewToppings.textContent = emojis.join(' ');
}

// ── Recalculate Price + Summary ───────────────
function recalc() {
  const basePrice = BASE_PRICES[state.base] || 1.00;
  const flavorsTotal = state.selectedFlavors.reduce((sum, id) => {
    const f = FLAVORS.find(f => f.id === id);
    return sum + (f ? f.price : 0);
  }, 0);
  const toppingsTotal = state.selectedToppings.reduce((sum, id) => {
    const t = TOPPINGS.find(t => t.id === id);
    return sum + (t ? t.price : 0);
  }, 0);
  const total = basePrice + flavorsTotal + toppingsTotal;

  totalPriceEl.textContent = `$${total.toFixed(2)}`;
  previewPrice.textContent = `$${total.toFixed(2)}`;

  // update label
  if (state.selectedFlavors.length === 0) {
    previewLabel.textContent = 'Your creation awaits...';
  } else {
    const names = state.selectedFlavors.map(id => FLAVORS.find(f => f.id === id)?.name).filter(Boolean);
    previewLabel.textContent = names.join(' + ');
  }

  // enable/disable cart btn
  addToCartBtn.disabled = state.selectedFlavors.length === 0;

  // order summary
  if (state.selectedFlavors.length === 0) {
    orderSummary.innerHTML = '<p class="os-text">Select at least one scoop to continue.</p>';
  } else {
    let html = '';
    // base
    html += `<div class="os-item"><span>${state.base === 'cone' ? '🍦 Waffle Cone' : '🍨 Cup / Dish'}</span><span>$${basePrice.toFixed(2)}</span></div>`;
    // scoops
    state.selectedFlavors.forEach(id => {
      const f = FLAVORS.find(f => f.id === id);
      if (f) html += `<div class="os-item"><span>${f.emoji} ${f.name}</span><span>$${f.price.toFixed(2)}</span></div>`;
    });
    // toppings
    if (state.selectedToppings.length > 0) {
      html += '<div class="os-divider"></div>';
      state.selectedToppings.forEach(id => {
        const t = TOPPINGS.find(t => t.id === id);
        if (t) html += `<div class="os-item"><span>${t.emoji} ${t.name}</span><span>$${t.price.toFixed(2)}</span></div>`;
      });
    }
    html += '<div class="os-divider"></div>';
    html += `<div class="os-item"><strong>Total</strong><span>$${total.toFixed(2)}</span></div>`;
    orderSummary.innerHTML = html;
  }

  return total;
}

// ── Add Custom to Cart ────────────────────────
document.getElementById('addToCartBtn').addEventListener('click', () => {
  if (state.selectedFlavors.length === 0) return;
  const total = recalc();
  const flavorsStr = state.selectedFlavors.map(id => FLAVORS.find(f => f.id === id)?.name).join(', ');
  const toppStr = state.selectedToppings.map(id => TOPPINGS.find(t => t.id === id)?.emoji).join(' ');

  const item = {
    id: Date.now(),
    name: 'Custom Creation',
    emoji: '🍦',
    sub: `${state.base === 'cone' ? 'Waffle Cone' : 'Cup'} · ${flavorsStr}${toppStr ? ' · ' + toppStr : ''}`,
    price: total,
  };
  addToCart(item);
});

// ── Add Menu Item to Cart ─────────────────────
function addMenuItemToCart(idx) {
  const item = MENU_ITEMS[idx];
  addToCart({
    id: Date.now(),
    name: item.name,
    emoji: item.emoji,
    sub: item.cat,
    price: item.price,
  });
}
window.addMenuItemToCart = addMenuItemToCart;

// ── Cart Logic ────────────────────────────────
function addToCart(item) {
  state.cart.push(item);
  renderCart();
  showToast(`${item.emoji} Added to cart!`, 'success');
  cartCount.textContent = state.cart.length;
  // bounce count
  cartCount.style.transform = 'scale(1.5)';
  setTimeout(() => cartCount.style.transform = '', 300);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  renderCart();
  cartCount.textContent = state.cart.length;
}
window.removeFromCart = removeFromCart;

function renderCart() {
  if (state.cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Your cart is empty.<br>Build your scoop! 🍦</div>';
    cartFooter.style.display = 'none';
    return;
  }
  cartFooter.style.display = 'block';
  cartItems.innerHTML = '';
  let total = 0;
  state.cart.forEach(item => {
    total += item.price;
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="ci-emoji">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-sub">${item.sub}</div>
      </div>
      <div class="ci-price">$${item.price.toFixed(2)}</div>
      <button class="ci-remove" onclick="removeFromCart(${item.id})">🗑</button>
    `;
    cartItems.appendChild(el);
  });
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

function wireCart() {
  document.getElementById('cartBtn').addEventListener('click', () => {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
  });
  document.getElementById('cartClose').addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

function checkout() {
  if (state.cart.length === 0) return;
  const total = state.cart.reduce((s, i) => s + i.price, 0);
  showToast(`🎉 Order placed! Total: $${total.toFixed(2)} — Thank you!`, 'success');
  state.cart = [];
  renderCart();
  cartCount.textContent = 0;
  closeCart();
}
window.checkout = checkout;

// ── Filter Tabs ───────────────────────────────
function wireFilterTabs() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.menu-card').forEach(card => {
        if (filter === 'all' || card.dataset.cat === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// ── Navbar Scroll ─────────────────────────────
function wireNavbar() {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ── Hamburger ─────────────────────────────────
function wireHamburger() {
  const ham = document.getElementById('hamburger');
  const nav = document.querySelector('.nav-links');
  ham.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '70px';
    nav.style.right = '20px';
    nav.style.background = 'rgba(26,26,46,0.97)';
    nav.style.backdropFilter = 'blur(20px)';
    nav.style.padding = '20px 28px';
    nav.style.borderRadius = '16px';
    nav.style.border = '1px solid rgba(255,255,255,0.1)';
    nav.style.gap = '16px';
    nav.style.zIndex = '999';
  });
}

// ── Scroll Reveal ─────────────────────────────
function wireReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // also observe sections for reveal
  document.querySelectorAll('.menu-card, .testi-card, .feature-item, .about-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ── Newsletter ────────────────────────────────
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('nlEmail').value;
  const note = document.getElementById('nlNote');
  note.textContent = `🎉 You're in! Sweet deals coming to ${email}`;
  note.style.color = '#06d6a0';
  e.target.reset();
}
window.subscribeNewsletter = subscribeNewsletter;

// ── Toast ─────────────────────────────────────
let toastTimer;
function showToast(msg, type = 'success') {
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}
