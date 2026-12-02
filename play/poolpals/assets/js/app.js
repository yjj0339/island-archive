/* Pool Pals — page interactions */
(function () {
  'use strict';

  var PRODUCTS = [
    {
      id: 'duck',
      name: 'Duck Duck Splash',
      chip: 'Duck',
      price: 18,
      color: '#ffd447',
      icon: 'toy-duck',
      kicker: 'Float · Squeak · Fetch',
      desc: 'A soft-float duck with a squeaker where its brain should be. Built for fetch, tug, and dramatic exits from the water.',
      material: 'Natural rubber',
      size: '18 cm'
    },
    {
      id: 'star',
      name: 'Superstar Float',
      chip: 'Star',
      price: 16,
      color: '#ffe88a',
      icon: 'toy-star',
      kicker: 'Squeak · Spin · Show off',
      desc: 'A five-pointed show-off. Squeaks on every catch and floats like it pays rent.',
      material: 'Natural rubber',
      size: '16 cm'
    },
    {
      id: 'bone',
      name: 'Bone Voyage',
      chip: 'Bone',
      price: 15,
      color: '#fff3dc',
      icon: 'toy-bone',
      kicker: 'Float · Tug · Travel',
      desc: 'A classic bone with a poolside passport. Tough enough for teething, light enough to launch.',
      material: 'Recycled rubber',
      size: '22 cm'
    },
    {
      id: 'dice',
      name: 'Lucky Bounce',
      chip: 'Dice',
      price: 17,
      color: '#5dc7ff',
      icon: 'toy-dice',
      kicker: 'Roll · Squeak · Repeat',
      desc: 'Six sides, one squeaker, zero impulse control. Rolls, floats and settles arguments.',
      material: 'Natural rubber',
      size: '12 cm'
    },
    {
      id: 'melon',
      name: 'Melon Collie',
      chip: 'Melon',
      price: 19,
      color: '#9ce8c5',
      icon: 'toy-watermelon',
      kicker: 'Crinkle · Float · Fetch',
      desc: 'A slice of summer that never melts. Crinkly rind, squishy middle, extremely fetchable.',
      material: 'Recycled rubber',
      size: '17 cm'
    },
    {
      id: 'heart',
      name: 'Heart of Gold',
      chip: 'Heart',
      price: 16,
      color: '#ff7fb6',
      icon: 'toy-heart',
      kicker: 'Float · Squeak · Forgive',
      desc: 'For the dog who loves everyone. A squishy heart that floats, squeaks and forgives.',
      material: 'Natural rubber',
      size: '15 cm'
    }
  ];

  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function money(n) { return '$' + n; }

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = {
    index: 0,
    qty: 1,
    cart: loadCart(),
    autoRotate: !prefersReduced
  };
  var scene = null;
  var filmTimer = null;

  /* ---------- theme ---------- */
  var themeToggle = $('#theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('poolpals-theme', theme); } catch (e) {}
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#0b1730' : '#fff6e8');
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (scene && scene.setTheme) scene.setTheme(theme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- cart persistence ---------- */
  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem('poolpals-cart') || '{}');
      var clean = {};
      Object.keys(raw).forEach(function (id) {
        var qty = parseInt(raw[id], 10);
        if (byId[id] && qty > 0) clean[id] = Math.min(99, qty);
      });
      return clean;
    } catch (e) {
      return {};
    }
  }

  function saveCart() {
    try { localStorage.setItem('poolpals-cart', JSON.stringify(state.cart)); } catch (e) {}
  }

  /* ---------- pool scene ---------- */
  var loading = $('#pool-loading');
  var hint = $('#pool-hint');
  var coarsePointer = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  if (hint && coarsePointer) hint.textContent = 'SWIPE TO SPIN · TAP WATER TO TOSS';

  function initPool() {
    if (!window.PoolScene) return;
    try {
      scene = window.PoolScene.init({
        canvas: $('#pool-canvas'),
        products: PRODUCTS,
        onSelect: function (id) { selectToy(id, true); },
        onToyHit: function (id) {
          var hit = byId[id];
          if (hit) toast('BONK · ' + hit.name.toUpperCase());
        },
        onGame: handleGameEvent
      });
    } catch (err) {
      scene = null;
      console.error('[Pool Pals] 3D pool failed:', err);
    }

    if (!scene) {
      if (loading) {
        loading.innerHTML = 'THE POOL NEEDS WEBGL · TRY ANOTHER BROWSER';
        loading.classList.remove('is-hidden');
      }
      return;
    }

    scene.setTheme(POOL_LEVELS[selectedLevel].theme);
    scene.select(PRODUCTS[state.index].id);
    scene.setAutoRotate(state.autoRotate);
    if (scene.setLevelPreview) scene.setLevelPreview(selectedLevel);
    window.__poolScene = scene;
    window.setTimeout(function () {
      if (loading) loading.classList.add('is-hidden');
      openLevelSelect();
    }, 420);
  }

  /* ---------- product selection ---------- */
  var panel = $('#product-panel');
  var panelIcon = $('#panel-icon');
  var panelIconUse = $('#panel-icon-use');
  var qtyValue = $('#qty-value');
  var chips = $$('.toy-chip');

  function selectToy(id, fromScene) {
    var idx = PRODUCTS.findIndex(function (p) { return p.id === id; });
    if (idx < 0) return;
    state.index = idx;
    state.qty = 1;

    var p = PRODUCTS[idx];
    $('#toy-index').textContent = ('0' + (idx + 1)).slice(-2);
    $('#toy-name').textContent = p.name;
    $('#toy-desc').textContent = p.desc;
    $('#toy-kicker').textContent = p.kicker.toUpperCase();
    $('#toy-material').textContent = p.material;
    $('#toy-size').textContent = p.size;
    $('#toy-price').textContent = money(p.price);
    qtyValue.textContent = '1';

    if (panelIcon) panelIcon.style.setProperty('--toy', p.color);
    if (panelIconUse) panelIconUse.setAttribute('href', '#' + p.icon);

    chips.forEach(function (chip) {
      var active = chip.getAttribute('data-toy') === id;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-selected', active ? 'true' : 'false');
      chip.tabIndex = active ? 0 : -1;
    });

    if (panel) {
      panel.classList.remove('is-swapping');
      void panel.offsetWidth;
      panel.classList.add('is-swapping');
    }

    if (scene && scene.select) scene.select(id);

    if (fromScene && window.innerWidth < 900 && hint) {
      hint.textContent = coarsePointer ? 'TAP A TOY · OR USE THE CARDS BELOW' : 'CLICK A TOY · OR USE THE CARDS BELOW';
    }
  }

  var rail = $('.toy-rail');
  if (rail) {
    rail.addEventListener('click', function (e) {
      var chip = e.target.closest('.toy-chip');
      if (chip) selectToy(chip.getAttribute('data-toy'));
    });
    rail.addEventListener('keydown', function (e) {
      var keys = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (keys.indexOf(e.key) < 0) return;
      e.preventDefault();
      var current = chips.findIndex(function (chip) { return chip.classList.contains('is-active'); });
      var next = current;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (current + 1) % chips.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (current + chips.length - 1) % chips.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = chips.length - 1;
      if (chips[next]) {
        selectToy(chips[next].getAttribute('data-toy'));
        chips[next].focus();
      }
    });
  }

  var panelMore = $('#panel-more');
  var panelSpecs = $('#panel-specs');

  function setSpecs(open) {
    if (!panelMore || !panelSpecs) return;
    panelMore.setAttribute('aria-expanded', open ? 'true' : 'false');
    panelSpecs.classList.toggle('is-open', open);
    panelSpecs.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  if (panelMore) {
    panelMore.addEventListener('click', function () {
      setSpecs(panelMore.getAttribute('aria-expanded') !== 'true');
    });
  }

  chips.forEach(function (chip) {
    chip.tabIndex = chip.classList.contains('is-active') ? 0 : -1;
  });

  var prevBtn = $('#toy-prev');
  var nextBtn = $('#toy-next');
  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      selectToy(PRODUCTS[(state.index + PRODUCTS.length - 1) % PRODUCTS.length].id);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      selectToy(PRODUCTS[(state.index + 1) % PRODUCTS.length].id);
    });
  }

  $$('.qty [data-qty]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var delta = parseInt(btn.getAttribute('data-qty'), 10);
      state.qty = Math.max(1, Math.min(9, state.qty + delta));
      qtyValue.textContent = String(state.qty);
    });
  });

  /* ---------- toast ---------- */
  var toastEl = $('#toast');
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  /* ---------- cart ---------- */
  var cartEl = $('#cart');
  var scrim = $('#scrim');
  var cartItems = $('#cart-items');
  var bagCount = $('#bag-count');
  var cartCount = $('#cart-count');
  var cartSubtotal = $('#cart-subtotal');
  var checkoutOpenBtn = $('#checkout-open');

  function cartEntries() {
    return Object.keys(state.cart).map(function (id) {
      return { product: byId[id], qty: state.cart[id] };
    }).filter(function (entry) { return entry.product; });
  }

  function cartTotals() {
    var count = 0;
    var subtotal = 0;
    cartEntries().forEach(function (entry) {
      count += entry.qty;
      subtotal += entry.qty * entry.product.price;
    });
    return { count: count, subtotal: subtotal };
  }

  function cartItemHTML(entry) {
    var p = entry.product;
    return '' +
      '<article class="cart-item">' +
        '<div class="cart-thumb" style="--toy:' + p.color + '">' +
          '<svg viewBox="0 0 120 120" aria-hidden="true"><use href="#' + p.icon + '"/></svg>' +
        '</div>' +
        '<div class="cart-info">' +
          '<h4>' + p.name + '</h4>' +
          '<p>' + money(p.price) + ' each · ' + p.size + '</p>' +
        '</div>' +
        '<div class="cart-side">' +
          '<span class="cart-price">' + money(p.price * entry.qty) + '</span>' +
          '<div class="mini-qty">' +
            '<button type="button" data-cart-minus="' + p.id + '" aria-label="Decrease ' + p.name + ' quantity">−</button>' +
            '<span>' + entry.qty + '</span>' +
            '<button type="button" data-cart-plus="' + p.id + '" aria-label="Increase ' + p.name + ' quantity">+</button>' +
          '</div>' +
          '<button type="button" class="cart-remove" data-cart-remove="' + p.id + '">Remove</button>' +
        '</div>' +
      '</article>';
  }

  function renderCart() {
    var entries = cartEntries();
    var totals = cartTotals();

    if (bagCount) bagCount.textContent = String(totals.count);
    if (cartCount) cartCount.textContent = String(totals.count);
    if (cartSubtotal) cartSubtotal.textContent = money(totals.subtotal);
    if (checkoutOpenBtn) checkoutOpenBtn.disabled = entries.length === 0;

    if (!cartItems) return;
    if (!entries.length) {
      cartItems.innerHTML = '' +
        '<div class="cart-empty">' +
          '<svg viewBox="0 0 120 120" aria-hidden="true"><use href="#toy-duck"/></svg>' +
          '<h4>Your bag is empty.</h4>' +
          '<p>Very dry. Very sad. Let’s fix that with something that squeaks.</p>' +
          '<button type="button" class="btn btn-ghost" data-empty-shop>Find a pal</button>' +
        '</div>';
      return;
    }
    cartItems.innerHTML = entries.map(cartItemHTML).join('');
  }

  function bumpBadge() {
    if (!bagCount) return;
    bagCount.classList.remove('is-bumped');
    void bagCount.offsetWidth;
    bagCount.classList.add('is-bumped');
  }

  function flyToBag() {
    if (prefersReduced || !panelIcon || !cartOpenBtn) return;
    var svg = panelIcon.querySelector('svg');
    if (!svg || !svg.animate) return;
    var from = svg.getBoundingClientRect();
    var to = cartOpenBtn.getBoundingClientRect();
    if (!from.width || !to.width) return;
    var clone = svg.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.classList.add('fly-toy');
    clone.style.left = (from.left + from.width / 2 - 32) + 'px';
    clone.style.top = (from.top + from.height / 2 - 32) + 'px';
    document.body.appendChild(clone);
    var dx = (to.left + to.width / 2) - (from.left + from.width / 2);
    var dy = (to.top + to.height / 2) - (from.top + from.height / 2);
    var anim = clone.animate([
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: 'translate(' + dx * 0.48 + 'px, ' + (dy * 0.48 - 46) + 'px) scale(0.86) rotate(-16deg)', opacity: 1, offset: 0.55 },
      { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(0.16) rotate(26deg)', opacity: 0.05 }
    ], { duration: 720, easing: 'cubic-bezier(0.22, 0.75, 0.3, 1)' });
    anim.onfinish = function () { clone.remove(); };
    anim.oncancel = function () { clone.remove(); };
  }

  var addBtn = $('#add-to-cart');
  var addTimer = null;
  if (addBtn) {
    addBtn.addEventListener('click', function () {
      var p = PRODUCTS[state.index];
      state.cart[p.id] = Math.min(99, (state.cart[p.id] || 0) + state.qty);
      saveCart();
      renderCart();
      bumpBadge();
      flyToBag();
      toast(p.name + ' added to your bag.');

      var label = addBtn.querySelector('span');
      if (label) {
        addBtn.classList.add('is-added');
        label.textContent = 'Added to bag';
        window.clearTimeout(addTimer);
        addTimer = window.setTimeout(function () {
          addBtn.classList.remove('is-added');
          label.textContent = 'Add to bag';
        }, 1250);
      }
    });
  }

  function openCart() {
    renderCart();
    if (!cartEl) return;
    if (toastEl) toastEl.classList.remove('is-visible');
    cartEl.classList.add('is-open');
    cartEl.setAttribute('aria-hidden', 'false');
    cartEl.inert = false;
    scrim.classList.add('is-open');
    document.body.classList.add('no-scroll');
    var closeBtn = $('#cart-close');
    if (closeBtn) window.setTimeout(function () { closeBtn.focus(); }, 120);
  }

  function closeCart() {
    if (!cartEl) return;
    var hadFocus = cartEl.contains(document.activeElement);
    cartEl.classList.remove('is-open');
    cartEl.setAttribute('aria-hidden', 'true');
    cartEl.inert = true;
    scrim.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    if (hadFocus && cartOpenBtn) cartOpenBtn.focus({ preventScroll: true });
  }

  var cartOpenBtn = $('#cart-open');
  if (cartEl) cartEl.inert = true;
  if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCart);
  if (scrim) {
    scrim.addEventListener('click', function () {
      closeCart();
      if (cartOpenBtn) cartOpenBtn.focus();
    });
  }
  ['#cart-close', '#cart-continue'].forEach(function (sel) {
    var el = $(sel);
    if (el) el.addEventListener('click', closeCart);
  });

  if (cartItems) {
    cartItems.addEventListener('click', function (e) {
      var plus = e.target.closest('[data-cart-plus]');
      var minus = e.target.closest('[data-cart-minus]');
      var remove = e.target.closest('[data-cart-remove]');
      var shop = e.target.closest('[data-empty-shop]');
      var id;
      var refocus = null;

      if (plus) {
        id = plus.getAttribute('data-cart-plus');
        state.cart[id] = Math.min(99, (state.cart[id] || 0) + 1);
        refocus = '[data-cart-plus="' + id + '"]';
      } else if (minus) {
        id = minus.getAttribute('data-cart-minus');
        state.cart[id] = (state.cart[id] || 0) - 1;
        if (state.cart[id] <= 0) delete state.cart[id];
        refocus = '[data-cart-minus="' + id + '"]';
      } else if (remove) {
        id = remove.getAttribute('data-cart-remove');
        delete state.cart[id];
        refocus = '#cart-close';
      } else if (shop) {
        closeCart();
        $('#pool').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        return;
      } else {
        return;
      }
      saveCart();
      renderCart();
      bumpBadge();
      if (refocus) {
        var target = refocus === '#cart-close' ? $('#cart-close') : cartItems.querySelector(refocus);
        if (!target) target = cartItems.querySelector('[data-cart-plus], [data-cart-minus], [data-cart-remove]') || $('#cart-close');
        if (target) target.focus({ preventScroll: true });
      }
    });
  }

  /* ---------- checkout concept ---------- */
  var checkoutDialog = $('#checkout');
  var checkoutSummary = $('#checkout-summary');
  var checkoutTotal = $('#checkout-total');

  function openCheckout() {
    var totals = cartTotals();
    if (!totals.count) {
      toast('Your bag is empty. Pick a pal first.');
      return;
    }
    if (checkoutSummary) checkoutSummary.textContent = totals.count + (totals.count === 1 ? ' pal · ' : ' pals · ') + money(totals.subtotal);
    if (checkoutTotal) checkoutTotal.textContent = money(totals.subtotal);
    closeCart();
    if (checkoutDialog && typeof checkoutDialog.showModal === 'function') {
      checkoutDialog.showModal();
      document.body.classList.add('no-scroll');
      var done = $('#checkout-done');
      if (done) window.setTimeout(function () { done.focus(); }, 120);
    }
  }

  if (checkoutOpenBtn) checkoutOpenBtn.addEventListener('click', openCheckout);
  ['#checkout-close', '#checkout-done'].forEach(function (sel) {
    var el = $(sel);
    if (el) el.addEventListener('click', function () {
      if (checkoutDialog) checkoutDialog.close();
    });
  });
  if (checkoutDialog) {
    checkoutDialog.addEventListener('click', function (e) {
      if (e.target === checkoutDialog) checkoutDialog.close();
    });
    checkoutDialog.addEventListener('close', function () {
      document.body.classList.remove('no-scroll');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (checkoutDialog && checkoutDialog.open) return;
    if (cartEl && cartEl.classList.contains('is-open')) {
      closeCart();
      if (cartOpenBtn) cartOpenBtn.focus();
    }
  });

  /* ---------- film ---------- */
  var film = $('#film');
  var filmCanvas = $('#film-canvas');
  var filmToggle = $('#film-toggle');
  var timecodeEl = $('#timecode');
  var filmCtx = filmCanvas ? filmCanvas.getContext('2d') : null;
  var filmPaused = prefersReduced;
  var filmVisible = true;
  var filmFrame = 7 * 24 + 12;
  var filmLast = 0;
  var filmW = 0;
  var filmH = 0;
  var filmDpr = 1;
  var filmNoise = null;
  var filmBubbles = [];

  function makeFilmNoise() {
    if (!filmCtx) return null;
    var size = 180;
    var off = document.createElement('canvas');
    off.width = off.height = size;
    var octx = off.getContext('2d');
    var data = octx.createImageData(size, size);
    for (var i = 0; i < data.data.length; i += 4) {
      var v = Math.random() * 255;
      data.data[i] = v;
      data.data[i + 1] = v;
      data.data[i + 2] = v;
      data.data[i + 3] = Math.random() * 34;
    }
    octx.putImageData(data, 0, 0);
    return filmCtx.createPattern(off, 'repeat');
  }

  function resizeFilm() {
    if (!filmCanvas || !filmCtx) return;
    var rect = filmCanvas.getBoundingClientRect();
    filmDpr = Math.min(window.devicePixelRatio || 1, 2);
    filmW = Math.max(1, rect.width);
    filmH = Math.max(1, rect.height);
    filmCanvas.width = Math.round(filmW * filmDpr);
    filmCanvas.height = Math.round(filmH * filmDpr);
    filmCtx.setTransform(filmDpr, 0, 0, filmDpr, 0, 0);

    var count = Math.max(18, Math.min(58, Math.round(filmW / 26)));
    filmBubbles = [];
    for (var i = 0; i < count; i += 1) {
      filmBubbles.push({
        x: Math.random() * filmW,
        y: Math.random() * filmH,
        r: 1.2 + Math.random() * 5.5,
        vy: 8 + Math.random() * 26,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.12 + Math.random() * 0.3
      });
    }
  }

  function drawFilm(now) {
    if (!filmCtx || !filmW || !filmH) return;
    var t = now * 0.001;
    var ctx = filmCtx;
    ctx.clearRect(0, 0, filmW, filmH);

    ctx.globalCompositeOperation = 'screen';
    for (var i = 0; i < 5; i += 1) {
      var cx = filmW * (0.16 + i * 0.18) + Math.sin(t * 0.24 + i * 1.7) * filmW * 0.08;
      var cy = filmH * (0.18 + (i % 3) * 0.2) + Math.cos(t * 0.19 + i) * filmH * 0.06;
      var radius = Math.max(filmW, filmH) * (0.22 + (i % 3) * 0.06);
      var grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, 'rgba(190, 255, 248, 0.075)');
      grad.addColorStop(0.55, 'rgba(140, 240, 240, 0.035)');
      grad.addColorStop(1, 'rgba(140, 240, 240, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    }

    // anamorphic streak — a slow lens flare that gives the shot depth
    var flareX = filmW * 0.62 + Math.sin(t * 0.07) * filmW * 0.05;
    var flareY = filmH * 0.2 + Math.cos(t * 0.09) * filmH * 0.02;
    ctx.save();
    ctx.translate(flareX, flareY);
    ctx.scale(1, 0.075);
    var flare = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(filmW, filmH) * 0.34);
    flare.addColorStop(0, 'rgba(220, 255, 252, 0.22)');
    flare.addColorStop(0.4, 'rgba(170, 246, 245, 0.075)');
    flare.addColorStop(1, 'rgba(170, 246, 245, 0)');
    ctx.fillStyle = flare;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(filmW, filmH) * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.lineWidth = 1.4;
    for (var j = 0; j < 4; j += 1) {
      ctx.beginPath();
      for (var x = -30; x <= filmW + 30; x += 26) {
        var y = filmH * (0.2 + j * 0.16) + Math.sin(x * 0.009 + t * 0.5 + j * 1.3) * 20;
        if (x === -30) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(200, 255, 250, ' + (0.045 + j * 0.008) + ')';
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';

    var dt = Math.min(0.05, Math.max(0.001, (now - filmLast) / 1000 || 0.016));
    for (var b = 0; b < filmBubbles.length; b += 1) {
      var bubble = filmBubbles[b];
      bubble.y -= bubble.vy * dt;
      bubble.x += Math.sin(t * 1.4 + bubble.phase) * 0.18;
      if (bubble.y < -14) {
        bubble.y = filmH + 14;
        bubble.x = Math.random() * filmW;
      }
      ctx.beginPath();
      ctx.arc(bubble.x, bubble.y, bubble.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + bubble.alpha * 0.75 + ')';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bubble.x - bubble.r * 0.28, bubble.y - bubble.r * 0.28, Math.max(0.6, bubble.r * 0.22), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.fill();
    }

    if (filmNoise) {
      ctx.globalAlpha = 0.055;
      ctx.save();
      ctx.translate(-Math.random() * 80, -Math.random() * 80);
      ctx.fillStyle = filmNoise;
      ctx.fillRect(0, 0, filmW + 90, filmH + 90);
      ctx.restore();
      ctx.globalAlpha = 1;
    }
  }

  function updateTimecode(dt) {
    if (!timecodeEl) return;
    var total = 12 * 24;
    var previousFrame = filmFrame;
    filmFrame = (filmFrame + Math.max(0, dt) * 24) % total;
    if (film && filmFrame < previousFrame) film.classList.add('is-finished');
    var frameIndex = Math.floor(filmFrame);
    var frames = frameIndex % 24;
    var seconds = Math.floor(frameIndex / 24);
    var mm = Math.floor(seconds / 60);
    var ss = seconds % 60;
    timecodeEl.textContent =
      '00:' + ('0' + mm).slice(-2) + ':' + ('0' + ss).slice(-2) + ':' + ('0' + frames).slice(-2);
  }

  function filmLoop(now) {
    if (!filmPaused && filmVisible) {
      var dt = filmLast ? Math.min(0.1, Math.max(0, (now - filmLast) / 1000)) : 0.016;
      drawFilm(now);
      updateTimecode(dt);
      filmLast = now;
    } else {
      filmLast = now;
    }
    filmTimer = window.requestAnimationFrame(filmLoop);
  }

  function syncFilmUI() {
    if (!film) return;
    film.classList.toggle('is-paused', filmPaused);
    if (filmToggle) {
      filmToggle.textContent = filmPaused ? 'PLAY' : 'PAUSE';
      filmToggle.setAttribute('aria-pressed', filmPaused ? 'true' : 'false');
    }
  }

  if (filmCanvas && filmCtx && film) {
    resizeFilm();
    filmNoise = makeFilmNoise();
    drawFilm(performance.now());
    syncFilmUI();
    filmTimer = window.requestAnimationFrame(filmLoop);

    if (filmToggle) {
      filmToggle.addEventListener('click', function () {
        filmPaused = !filmPaused;
        syncFilmUI();
      });
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        resizeFilm();
        if (filmPaused) drawFilm(performance.now());
      }).observe(film);
    } else {
      window.addEventListener('resize', resizeFilm);
    }
  }

  /* ---------- film → pool entrance ---------- */
  var diveLink = $('.film-scroll');
  var poolSection = $('#pool');
  var diveLock = false;

  function diveIntoPool(event) {
    if (event) event.preventDefault();
    if (diveLock) return;
    diveLock = true;

    filmPaused = true;
    syncFilmUI();

    if (prefersReduced) {
      if (poolSection) poolSection.scrollIntoView({ block: 'start' });
      toast('CANONBALL · THE POOL IS OPEN');
      window.setTimeout(function () { diveLock = false; }, 700);
      return;
    }

    document.body.classList.add('is-diving');
    window.setTimeout(function () {
      if (poolSection) {
        var top = poolSection.getBoundingClientRect().top + window.scrollY - 8;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
      if (scene && scene.diveIn) scene.diveIn();
    }, 260);

    window.setTimeout(function () {
      document.body.classList.remove('is-diving');
      toast('CANONBALL · THE POOL IS OPEN');
      if (poolSection) {
        poolSection.setAttribute('tabindex', '-1');
        poolSection.focus({ preventScroll: true });
      }
      diveLock = false;
    }, 1500);
  }

  if (diveLink) diveLink.addEventListener('click', diveIntoPool);

  /* ---------- observers: nav + reveals ---------- */
  if (film) {
    var nav = $('#site-nav');
    if (nav) nav.inert = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var entry = entries[0];
        filmVisible = entry.isIntersecting;
        if (nav) {
          nav.classList.toggle('is-visible', !entry.isIntersecting);
          nav.inert = entry.isIntersecting;
        }
      }, { threshold: 0.12 }).observe(film);
    } else if (nav) {
      nav.classList.add('is-visible');
      nav.inert = false;
    }
  }

  var progressEl = $('#scroll-progress');
  var navLinks = $$('.nav-links a');
  var chapterEls = { film: $('#film'), pool: $('#pool'), letter: $('#letter') };
  var storyQueued = false;

  function updateStory() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (progressEl) progressEl.style.transform = 'scaleX(' + ratio + ')';
    var show = window.scrollY > window.innerHeight * 0.6;
    if (progressEl) progressEl.classList.toggle('is-visible', show);

    var marker = window.innerHeight * 0.46;
    var active = '';
    Object.keys(chapterEls).forEach(function (key) {
      var el = chapterEls[key];
      if (!el) return;
      var rect = el.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom >= marker) active = key;
    });
    navLinks.forEach(function (link) {
      var hash = link.getAttribute('href') || '';
      var current = !!active && hash === '#' + active;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function onStoryScroll() {
    if (storyQueued) return;
    storyQueued = true;
    window.requestAnimationFrame(function () {
      storyQueued = false;
      updateStory();
    });
  }

  window.addEventListener('scroll', onStoryScroll, { passive: true });
  window.addEventListener('resize', onStoryScroll);
  updateStory();

  var revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReduced) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- newsletter (concept) ---------- */
  var newsletter = $('#newsletter-form');
  if (newsletter) {
    newsletter.addEventListener('submit', function (e) {
      e.preventDefault();
      toast('You’re on the splash list. Conceptually.');
      newsletter.reset();
    });
  }

  /* ---------- pool controls ---------- */
  var orbitToggle = $('#orbit-toggle');
  var poolReset = $('#pool-reset');

  function syncOrbit() {
    if (!orbitToggle) return;
    orbitToggle.textContent = state.autoRotate ? 'AUTO-SPIN ON' : 'AUTO-SPIN OFF';
    orbitToggle.setAttribute('aria-pressed', state.autoRotate ? 'true' : 'false');
    orbitToggle.classList.toggle('is-off', !state.autoRotate);
  }

  if (orbitToggle) {
    orbitToggle.addEventListener('click', function () {
      state.autoRotate = !state.autoRotate;
      syncOrbit();
      if (scene && scene.setAutoRotate) scene.setAutoRotate(state.autoRotate);
    });
  }

  if (poolReset) {
    poolReset.addEventListener('click', function () {
      if (scene && scene.reset) scene.reset();
      toast('Back to the shallow end.');
    });
  }

  var throwBall = $('#throw-ball');
  if (throwBall) {
    throwBall.addEventListener('click', function () {
      if (scene && scene.throwBall) {
        scene.throwBall();
        toast('BALL INCOMING · SPLASH');
      }
    });
  }

  /* ---------- pool hoops game ---------- */
  var poolWrap = $('#pool-canvas-wrap');
  var gameBtn = $('#pool-game');
  var gameHud = $('#pool-game-hud');
  var pgScore = $('#pg-score');
  var pgTime = $('#pg-time');
  var pgBest = $('#pg-best');
  var pgRound = $('#pg-round');
  var pgBanner = $('#pg-banner');
  var pgResult = $('#pg-result');
  var pgResultKicker = $('#pg-result-kicker');
  var pgResultScore = $('#pg-result-score');
  var pgResultNote = $('#pg-result-note');
  var pgAgain = $('#pg-again');
  var pgShoot = $('#pg-shoot');
  var pgJoystick = $('#pg-joystick');
  var pgKnob = $('#pg-knob');
  var bannerTimer = 0;
  var gameKeys = {};
  var joy = { active: false, id: null, cx: 0, cy: 0, max: 40 };

  /* ---------- level progression ---------- */
  var POOL_LEVELS = [
    {
      id: 'sunset', name: 'SUNSET POOL', desc: '60s · TARGET 14',
      theme: 'light', time: 60, target: 14, drift: 0, lanes: false, obstacles: false
    },
    {
      id: 'neon', name: 'NEON LANES', desc: '50s · TARGET 18 · BUOYS',
      theme: 'dark', time: 50, target: 18, drift: 0.85, lanes: true, obstacles: true
    },
    {
      id: 'tide', name: 'TIDE POOL', desc: '45s · TARGET 22 · FAST DRIFT',
      theme: 'dark', time: 45, target: 22, drift: 1.15, lanes: true, obstacles: true
    }
  ];
  var POOL_SAVE_KEY = 'poolpals-hoops-progress-v1';
  var progress = loadPoolProgress();
  var selectedLevel = 0;

  function blankPoolProgress() {
    return { levels: POOL_LEVELS.map(function () { return { best: 0, cleared: false, stars: 0 }; }) };
  }

  function loadPoolProgress() {
    var base = blankPoolProgress();
    try {
      var raw = JSON.parse(window.localStorage.getItem(POOL_SAVE_KEY) || 'null');
      if (raw && Array.isArray(raw.levels)) {
        base.levels.forEach(function (entry, i) {
          var s = raw.levels[i];
          if (!s) return;
          entry.best = Math.max(0, parseInt(s.best, 10) || 0);
          entry.cleared = !!s.cleared;
          entry.stars = Math.max(0, Math.min(3, parseInt(s.stars, 10) || 0));
          if (entry.best === 0 && entry.cleared) entry.stars = Math.max(1, entry.stars);
        });
      }
    } catch (err) {}
    return base;
  }

  function savePoolProgress() {
    try { window.localStorage.setItem(POOL_SAVE_KEY, JSON.stringify(progress)); } catch (err) {}
  }

  function levelUnlocked(i) {
    return i === 0 || !!(progress.levels[i - 1] && progress.levels[i - 1].cleared);
  }

  function starsFor(levelIndex, score) {
    var target = POOL_LEVELS[levelIndex].target;
    if (score < target) return 0;
    if (score >= Math.round(target * 1.8)) return 3;
    if (score >= Math.round(target * 1.3)) return 2;
    return 1;
  }

  function starText(n) {
    return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n);
  }

  var lvSelect = $('#lv-select');
  var lvResult = $('#lv-result');
  var lvCards = $('#lv-cards');
  var lvStart = $('#lv-start');
  var lvNote = $('#lv-note');
  var lvResultKicker = $('#lv-result-kicker');
  var lvResultTitle = $('#lv-result-title');
  var lvResultScore = $('#lv-result-score');
  var lvResultStars = $('#lv-result-stars');
  var lvResultNote = $('#lv-result-note');
  var lvResultRetry = $('#lv-result-retry');
  var lvResultSelect = $('#lv-result-select');
  var lvResultNext = $('#lv-result-next');

  function renderLevelCards() {
    if (!lvCards) return;
    lvCards.innerHTML = POOL_LEVELS.map(function (lvl, i) {
      var pg = progress.levels[i];
      var open = levelUnlocked(i);
      var locked = open ? '' : ' is-locked';
      var active = i === selectedLevel ? ' is-active' : '';
      return '<button class="lv-card' + locked + active + '" type="button" data-level="' + i + '"' +
        (open ? '' : ' disabled') + '>' +
        '<span class="lv-no">0' + (i + 1) + '</span>' +
        (open ? '' : '<span class="lv-lock">LOCK</span>') +
        '<span class="lv-name">' + lvl.name + '</span>' +
        '<span class="lv-meta">' + lvl.desc + '</span>' +
        '<span class="lv-best">BEST ' + pg.best + '</span>' +
        '<span class="lv-stars">' + starText(pg.stars) + '</span>' +
        '</button>';
    }).join('');
  }

  function openLevelSelect() {
    if (!lvSelect) return;
    if (scene && scene.gameState && scene.gameState().active) return;
    if (!levelUnlocked(selectedLevel)) selectedLevel = 0;
    if (lvResult) lvResult.hidden = true;
    if (gameHud) gameHud.hidden = true;
    if (poolWrap) poolWrap.classList.remove('game-on');
    if (gameBtn) gameBtn.textContent = 'PLAY HOOPS';
    renderLevelCards();
    lvSelect.hidden = false;
    if (scene) {
      if (scene.setLevelPreview) scene.setLevelPreview(selectedLevel);
      if (scene.setTheme) scene.setTheme(POOL_LEVELS[selectedLevel].theme);
    }
    if (lvNote) {
      var clearedCount = 0;
      progress.levels.forEach(function (p) { if (p.cleared) clearedCount += 1; });
      if (clearedCount >= POOL_LEVELS.length) {
        lvNote.textContent = '三座泳池都已开放。刷新纪录，或者去最深的一池再试一次。';
      } else {
        var nextLvl = POOL_LEVELS[Math.min(clearedCount, POOL_LEVELS.length - 1)];
        lvNote.textContent = '在 ' + nextLvl.name + ' 拿到 ' + nextLvl.target + ' 分，解锁 ' +
          POOL_LEVELS[Math.min(clearedCount + 1, POOL_LEVELS.length - 1)].name + '。';
      }
    }
  }

  function selectPoolLevel(i) {
    if (!levelUnlocked(i)) return;
    selectedLevel = i;
    renderLevelCards();
    if (scene) {
      if (scene.setLevelPreview) scene.setLevelPreview(i);
      if (scene.setTheme) scene.setTheme(POOL_LEVELS[i].theme);
    }
    if (hint) hint.textContent = POOL_LEVELS[i].desc;
  }

  function startSelectedLevel() {
    if (!scene || !scene.startGame) {
      toast('THE POOL IS STILL FILLING');
      return;
    }
    if (scene.gameState().active) return;
    var lvl = POOL_LEVELS[selectedLevel];
    var pg = progress.levels[selectedLevel];
    if (lvSelect) lvSelect.hidden = true;
    if (lvResult) lvResult.hidden = true;
    if (scene.setLevelPreview) scene.setLevelPreview(selectedLevel);
    if (scene.setTheme) scene.setTheme(lvl.theme);
    scene.setAutoRotate(false);
    scene.startGame({
      level: selectedLevel,
      time: lvl.time,
      target: lvl.target,
      drift: lvl.drift,
      lanes: lvl.lanes,
      obstacles: lvl.obstacles,
      best: pg.best
    });
    if (poolSection) {
      var poolTop = poolSection.getBoundingClientRect().top + window.scrollY - 8;
      window.scrollTo({ top: poolTop, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }

  function finishPoolLevel(ev) {
    var idx = Math.max(0, Math.min(POOL_LEVELS.length - 1, ev.level || 0));
    var lvl = POOL_LEVELS[idx];
    var pg = progress.levels[idx];
    var pass = ev.score >= ev.target;
    var stars = starsFor(idx, ev.score);
    var newBest = ev.score > pg.best;
    pg.best = Math.max(pg.best, ev.score);
    if (pass) pg.cleared = true;
    pg.stars = Math.max(pg.stars, stars);
    savePoolProgress();
    if (window.CoastalPlayground) {
      try {
        window.CoastalPlayground.report('pool', { cleared: pass, daily: ev.score, hoops: ev.made || 0 });
      } catch (err) {}
    }

    if (lvResultKicker) lvResultKicker.textContent = lvl.name + ' · ' + (pass ? 'CLEARED' : 'TIME UP');
    if (lvResultTitle) {
      if (pass && idx + 1 < POOL_LEVELS.length && !progress.levels[idx + 1].cleared) {
        lvResultTitle.textContent = '下一座泳池，解锁。';
      } else if (pass) {
        lvResultTitle.textContent = '这一局，漂亮。';
      } else {
        lvResultTitle.textContent = '再来一局，追回来。';
      }
    }
    if (lvResultScore) lvResultScore.textContent = String(ev.score);
    if (lvResultStars) lvResultStars.textContent = starText(pass ? Math.max(1, stars) : 0);
    if (lvResultNote) {
      lvResultNote.textContent = (newBest ? 'NEW BEST · ' : 'BEST ') + pg.best + ' · 目标 ' + ev.target;
    }
    if (lvResultNext) {
      var canNext = pass && idx + 1 < POOL_LEVELS.length;
      lvResultNext.hidden = idx + 1 >= POOL_LEVELS.length;
      lvResultNext.disabled = !canNext;
      lvResultNext.textContent = canNext ? '下一座泳池' : '已通关';
    }
    if (lvResult) lvResult.hidden = false;
    renderLevelCards();
  }

  if (lvCards) {
    lvCards.addEventListener('click', function (e) {
      var card = e.target.closest('.lv-card');
      if (!card || card.disabled) return;
      selectPoolLevel(parseInt(card.getAttribute('data-level'), 10) || 0);
    });
  }
  if (lvStart) lvStart.addEventListener('click', startSelectedLevel);
  if (lvResultRetry) {
    lvResultRetry.addEventListener('click', function () {
      if (lvResult) lvResult.hidden = true;
      startSelectedLevel();
    });
  }
  if (lvResultSelect) {
    lvResultSelect.addEventListener('click', function () {
      if (lvResult) lvResult.hidden = true;
      openLevelSelect();
    });
  }
  if (lvResultNext) {
    lvResultNext.addEventListener('click', function () {
      if (selectedLevel + 1 >= POOL_LEVELS.length) return;
      if (!levelUnlocked(selectedLevel + 1)) return;
      selectedLevel += 1;
      if (lvResult) lvResult.hidden = true;
      startSelectedLevel();
    });
  }

  function banner(text, tone) {
    if (!pgBanner) return;
    pgBanner.textContent = text;
    pgBanner.classList.remove('is-show');
    void pgBanner.offsetWidth;
    pgBanner.style.color = tone === 'pink' ? '#ff9fc5' : (tone === 'gold' ? '#ffd447' : '#fff6e3');
    pgBanner.classList.add('is-show');
    window.clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(function () {
      pgBanner.classList.remove('is-show');
    }, 1250);
  }

  function refreshGameUI() {
    if (!scene || !scene.gameState) return;
    var g = scene.gameState();
    if (pgScore) pgScore.textContent = String(g.score);
    if (pgTime) {
      pgTime.textContent = String(Math.ceil(g.timeLeft));
      pgTime.classList.toggle('is-hot', g.timeLeft <= 10 && g.active);
    }
    if (pgBest) pgBest.textContent = String(g.best);
    if (pgRound) pgRound.textContent = 'ROUND ' + ('0' + Math.max(1, g.round)).slice(-2);
    if (pgShoot) pgShoot.classList.toggle('is-cool', g.cooldown > 0.05);
    if (gameHud) gameHud.hidden = !g.active;
    if (gameBtn) gameBtn.textContent = g.active ? 'END ROUND' : 'PLAY HOOPS';
  }

  function handleGameEvent(ev) {
    if (!ev) return;
    if (ev.type === 'start') {
      if (poolWrap) poolWrap.classList.add('game-on');
      if (pgResult) pgResult.hidden = true;
      banner('ROUND ' + ('0' + ev.round).slice(-2) + ' · GO', 'gold');
      if (hint) hint.textContent = coarsePointer ? 'LEFT STICK STEER · TAP SHOOT' : 'WASD / ARROWS STEER · SPACE SHOOT';
      refreshGameUI();
    } else if (ev.type === 'score') {
      banner((ev.perfect ? 'PERFECT +' : 'SWISH +') + ev.points + (ev.combo > 1 ? ' · x' + ev.combo : ''), 'gold');
    } else if (ev.type === 'miss') {
      banner('RIM · TRY AGAIN', 'pink');
    } else if (ev.type === 'far') {
      banner('GET CLOSER · ' + ev.dist.toFixed(1) + 'M', 'pink');
    } else if (ev.type === 'pickup') {
      banner('+1 · SQUEAK', 'gold');
    } else if (ev.type === 'warning') {
      toast('10 SECONDS · KEEP SHOOTING');
    } else if (ev.type === 'bump') {
      banner('BUOY · WATCH YOUR LINE', 'pink');
    } else if (ev.type === 'end') {
      if (poolWrap) poolWrap.classList.remove('game-on');
      if (gameHud) gameHud.hidden = true;
      finishPoolLevel(ev);
      if (hint) hint.textContent = coarsePointer ? 'SWIPE TO SPIN · TAP WATER TO TOSS' : 'DRAG TO ORBIT · CLICK A TOY · TAP WATER TO TOSS';
      refreshGameUI();
    }
  }

  function shootNow() {
    if (!scene || !scene.shoot) return;
    var res = scene.shoot();
    if (res && res.ok && pgShoot) {
      pgShoot.classList.add('is-cool');
    }
  }

  function startHoops() {
    if (!scene || !scene.startGame) {
      toast('THE POOL IS STILL FILLING');
      return;
    }
    var g = scene.gameState();
    if (g.active) {
      scene.endGame();
      return;
    }
    scene.setGameMove(0, 0);
    openLevelSelect();
  }

  if (gameBtn) gameBtn.addEventListener('click', startHoops);
  if (pgAgain) pgAgain.addEventListener('click', function () {
    if (pgResult) pgResult.hidden = true;
    startSelectedLevel();
  });
  var pgExit = $('#pg-exit');
  if (pgExit) {
    pgExit.addEventListener('click', function () {
      if (scene && scene.endGame) scene.endGame();
    });
  }
  if (pgShoot) {
    pgShoot.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      shootNow();
    });
  }

  function joyMove(e) {
    var dx = e.clientX - joy.cx;
    var dy = e.clientY - joy.cy;
    var d = Math.sqrt(dx * dx + dy * dy);
    var limit = joy.max;
    if (d > limit) {
      dx = dx / d * limit;
      dy = dy / d * limit;
    }
    if (pgKnob) pgKnob.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
    if (scene && scene.setGameMove) scene.setGameMove(dx / limit, -dy / limit);
  }

  function joyEnd() {
    joy.active = false;
    joy.id = null;
    if (pgKnob) pgKnob.style.transform = 'translate(0,0)';
    if (scene && scene.setGameMove) scene.setGameMove(0, 0);
  }

  if (pgJoystick) {
    pgJoystick.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      var rect = pgJoystick.getBoundingClientRect();
      joy.active = true;
      joy.id = e.pointerId;
      joy.cx = rect.left + rect.width / 2;
      joy.cy = rect.top + rect.height / 2;
      joy.max = rect.width * 0.34;
      try { pgJoystick.setPointerCapture(e.pointerId); } catch (err) {}
      joyMove(e);
    });
    pgJoystick.addEventListener('pointermove', function (e) {
      if (!joy.active || e.pointerId !== joy.id) return;
      e.preventDefault();
      joyMove(e);
    });
    pgJoystick.addEventListener('pointerup', joyEnd);
    pgJoystick.addEventListener('pointercancel', joyEnd);
  }

  function applyGameKeys() {
    var left = gameKeys.ArrowLeft || gameKeys.KeyA;
    var right = gameKeys.ArrowRight || gameKeys.KeyD;
    var up = gameKeys.ArrowUp || gameKeys.KeyW;
    var down = gameKeys.ArrowDown || gameKeys.KeyS;
    var x = (right ? 1 : 0) - (left ? 1 : 0);
    var z = (down ? 1 : 0) - (up ? 1 : 0);
    if (scene && scene.setGameMove) scene.setGameMove(x, z);
  }

  window.addEventListener('keydown', function (e) {
    if (!poolWrap || !poolWrap.classList.contains('game-on')) return;
    var t = e.target;
    if (t && t.closest && t.closest('input, textarea, select')) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space'].indexOf(e.code) >= 0) {
      e.preventDefault();
    }
    if (e.code === 'Space') {
      shootNow();
      return;
    }
    gameKeys[e.code] = true;
    applyGameKeys();
  });

  window.addEventListener('keyup', function (e) {
    if (!gameKeys[e.code]) return;
    delete gameKeys[e.code];
    applyGameKeys();
  });

  window.setInterval(refreshGameUI, 120);

  /* ---------- init ---------- */
  applyTheme(currentTheme());
  renderCart();
  syncOrbit();
  initPool();
  selectToy(PRODUCTS[state.index].id);

  /* Expose a tiny bit of state for debugging / demo */
  window.poolPals = {
    products: PRODUCTS,
    select: selectToy,
    openCart: openCart,
    levels: POOL_LEVELS,
    openLevels: openLevelSelect,
    startLevel: function (i) { selectPoolLevel(i); startSelectedLevel(); },
    resetProgress: function () { progress = blankPoolProgress(); selectedLevel = 0; savePoolProgress(); renderLevelCards(); },
    get scene() { return scene; },
    get progress() { return progress; },
    get selectedLevel() { return selectedLevel; }
  };




})();
