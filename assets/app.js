(function () {'use strict';var htmlEl = document.documentElement;var ROOT = htmlEl.getAttribute('data-root') || './';var LANG = (htmlEl.getAttribute('lang') || 'en').indexOf('ar') === 0 ? 'ar' : 'en';var CART_KEY = 'duom_cart_v1';
var LEGACY_CART_KEY = 'zile_cart_v2';
try {
  if (!localStorage.getItem(CART_KEY)) {
    var legacyRaw = localStorage.getItem(LEGACY_CART_KEY);
    if (legacyRaw) {
      localStorage.setItem(CART_KEY, legacyRaw);
      localStorage.removeItem(LEGACY_CART_KEY);
    }
  }
} catch (e) { }var CONFIG = {brandName: 'DUOM',whatsappNumber: '',freeShipThreshold: 2000,shippingFee: 60,orderFormEndpoint: '',analytics: { ga4Id: '', metaPixelId: '', tiktokPixelId: '' }};try {var cfgEl = document.getElementById('store-config');if (cfgEl && cfgEl.textContent) {var parsed = JSON.parse(cfgEl.textContent);Object.assign(CONFIG, parsed);}} catch (e) {  }var I18N = {en: {currency: 'EGP',emptyCart: 'Your bag is empty. Explore our 15 Extrait de Parfum scents or start with the 450 EGP Discovery Kit.',freeShipUnlocked: 'Free shipping across Egypt unlocked!',freeShipAway: 'Add {amt} EGP more to unlock free shipping across Egypt.',shippingFree: 'FREE',remove: 'Remove',qtyDec: 'Decrease quantity',qtyInc: 'Increase quantity',kitUpsellTitle: 'Not sure yet? Try 6 × 5 ML for 450 EGP',kitUpsellBody: 'Full 450 EGP credited toward your next 100 ML bottle.',kitUpsellBtn: 'Build Discovery Kit (450 EGP)',boxUpsellTitle: 'Upgrade to The ' + CONFIG.brandName + ' Box (3 × 100 ML — 2,450 EGP)',boxUpsellBody: 'Pick any 3 full bottles for 2,450 EGP and save 400–1,300 EGP depending on your picks.',boxUpsellBtn: 'Build The Box',copied: 'Order details copied!',copyBtn: 'Copy Order Details',errName: 'Please enter your full name.',errPhone: 'Enter a valid Egypt WhatsApp number (e.g. 01012345678).',errGov: 'Please select your governorate.',errAddr: 'Please enter your street address and building/apartment.',errLandmark: 'Please enter the nearest landmark for the courier.',pause: 'Pause',play: 'Play',added: 'Added to bag',noResults: 'No matching scents found. Try a designer name (e.g. Sauvage, Aventus, Layton) or note (Vanilla, Cinnamon).',saveDynamic: 'You save {save} EGP vs. buying these {n} individually ({sum} EGP).',saveRange: 'Select {rem} more bottle(s) — save {range} EGP depending on your {n} picks.',kitRem: 'Select {rem} more scent(s) to complete your {n} × 5 ML Discovery Kit.',kitDone: 'All {n} scents selected — ready to add to bag ({price} EGP).',testerRem: 'Select {rem} more scent(s) to complete your {size} Tester Bundle ({price} EGP).',testerDone: 'All {n} scents selected — ready to add to bag ({size} · {price} EGP).',allScentsShown: 'Showing {n} of {total} scents',cartPill: 'Bag ({n}) · {total} EGP',picksLabel: 'Picks'
},ar: {currency: 'ج.م',emptyCart: 'حقيبة التسوق فارغة. تصفح الـ ١٥ عطر أو ابدأ بمجموعة التجربة بـ ٤٥٠ ج.م.',freeShipUnlocked: 'تم تفعيل الشحن المجاني لجميع محافظات مصر!',freeShipAway: 'أضف منتجات بقيمة {amt} ج.م للحصول على شحن مجاني.',shippingFree: 'مجاني',remove: 'حذف',qtyDec: 'تقليل الكمية',qtyInc: 'زيادة الكمية',kitUpsellTitle: 'محتار تختار إيه؟ جرّب ٦ عينات × ٥ مل بـ ٤٥٠ ج.م',kitUpsellBody: 'رصيد ٤٥٠ ج.م بالكامل يُخصم من طلبك القادم لزجاجة ١٠٠ مل.',kitUpsellBtn: 'كوّن مجموعة التجربة (٤٥٠ ج.م)',boxUpsellTitle: 'وفّر مع بوكس ' + CONFIG.brandName + ' (٣ × ١٠٠ مل — ٢,٤٥٠ ج.م)',boxUpsellBody: 'اختر أي ٣ زجاجات ١٠٠ مل بـ ٢,٤٥٠ ج.م ووفّر من ٤٠٠ إلى ١,٣٠٠ ج.م حسب اختياراتك.',boxUpsellBtn: 'كوّن البوكس',copied: 'تم نسخ تفاصيل الطلب!',copyBtn: 'نسخ تفاصيل الطلب',errName: 'يرجى إدخال الاسم بالكامل.',errPhone: 'يرجى إدخال رقم واتساب مصري صحيح (مثال: 01012345678).',errGov: 'يرجى اختيار المحافظة.',errAddr: 'يرجى إدخال العنوان بالتفصيل (الشارع، العمارة، الشقة).',errLandmark: 'يرجى إدخال أقرب معلم مشهور لمساعدة المندوب.',pause: 'إيقاف',play: 'تشغيل',added: 'تمت الإضافة للحقيبة',noResults: 'لم نجد عطراً مطابقاً. جرّب البحث باسم براند (سوفاج، أفينتوس، لايتون) أو نوتة (فانيليا، عود).',saveDynamic: 'وفّرت {save} ج.م مقارنة بشراء الـ {n} عطور منفردة ({sum} ج.م).',saveRange: 'فاضل {rem} من {n} — وفّر {range} ج.م حسب اختياراتك.',kitRem: 'فاضل {rem} من {n} لإكمال مجموعة التجربة (٥ مل لكل عطر).',kitDone: 'تم اختيار الـ {n} عطور — جاهز للإضافة للحقيبة ({price} ج.م).',testerRem: 'فاضل {rem} من {n} لإكمال باكدج التيستر ({size} · {price} ج.م).',testerDone: 'تم اختيار الـ {n} عطور — جاهز للإضافة للحقيبة ({size} · {price} ج.م).',allScentsShown: 'عرض {n} من {total} عطر',cartPill: 'الحقيبة ({n}) · {total} ج.م',picksLabel: 'الاختيارات'
}};var T = I18N[LANG] || I18N.en;function fmt(num) {return Number(num || 0).toLocaleString('en-US');}function escapeHtml(str) {return String(str == null ? '' : str)
.replace(/&/g, '&amp;')
.replace(/</g, '&lt;')
.replace(/>/g, '&gt;')
.replace(/"/g, '&quot;')
.replace(/'/g, '&#39;');}window.__ANALYTICS_LOG__ = [];window.trackEvent = function (name, payload) {var entry = { event: name, payload: payload || {}, ts: Date.now() };window.__ANALYTICS_LOG__.push(entry);var a = CONFIG.analytics || {};if (a.ga4Id && typeof window.gtag === 'function') {window.gtag('event', name, payload || {});}if (a.metaPixelId && typeof window.fbq === 'function') {window.fbq('trackCustom', name, payload || {});}if (a.tiktokPixelId && window.ttq && typeof window.ttq.track === 'function') {window.ttq.track(name, payload || {});}};var AR_INTENT_MAP = {'رجالي': 'him','حريمي': 'her','نسائي': 'her','يونيسكس': 'unisex','للجنسين': 'unisex','شتوي': 'winter','صيفي': 'summer','فريش': 'fresh','عود': 'oud','شغل':'office','للشغل':'office','مناسبات':'formal','خشبي': 'woody','سويت': 'gourmand','فانيليا': 'vanilla','زهري': 'floral','ورد': 'floral','عنبر': 'amber'
};function normalizeText(str) {return westernDigits(str || '')
.toLowerCase()
.replace(/[\u064B-\u065F\u0670]/g, '')
.replace(/[أإآ]/g, 'ا')
.replace(/ة/g, 'ه')
.replace(/ى/g, 'ي')
.replace(/[^\w\u0600-\u06FF\s-]/g, ' ')
.replace(/\s+/g, ' ')
.trim();}var catalogCache = null;var catalogPromise = null;function loadCatalog() {if (catalogCache) return Promise.resolve(catalogCache);if (!catalogPromise) {catalogPromise = fetch(ROOT + 'assets/catalog.json')
.then(function (r) { if (!r.ok) throw new Error("Catalog unavailable"); return r.json(); })
.then(function (data) {catalogCache = Array.isArray(data) ? data : [];return catalogCache;})
.catch(function () { catalogPromise = null; return []; });}return catalogPromise;}function productUrl(item) {if (LANG === 'ar' && item.hasAr) {return ROOT + 'ar/perfumes/' + item.id + '/';}return ROOT + 'perfumes/' + item.id + '/';}function imgUrl(relPath) {if (!relPath) return '';if (relPath.indexOf('http') === 0 || relPath.indexOf('data:') === 0) return relPath;return ROOT + relPath.replace(/^\.?\//, '');}var activeDialog = null;var lastTrigger = null;function getFocusable(container) {return Array.prototype.slice.call(
container.querySelectorAll(
'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
)
).filter(function (el) {return el.offsetParent !== null;});}function openDialog(id, triggerEl) {var backdrop = document.getElementById(id);if (!backdrop) return;if (activeDialog && activeDialog !== backdrop) {activeDialog.hidden = true;}if (!activeDialog) lastTrigger = triggerEl || document.activeElement;activeDialog = backdrop;backdrop.hidden = false;document.body.classList.add('modal-open');var drawerBody = backdrop.querySelector('.drawer-body');if (drawerBody) drawerBody.scrollTop = 0;var focusables = getFocusable(backdrop);if (focusables.length) {focusables[0].focus();}}function closeDialog(backdrop) {var target = backdrop || activeDialog;if (!target) return;target.hidden = true;if (activeDialog === target) {activeDialog = null;}document.body.classList.remove('modal-open');if (lastTrigger && typeof lastTrigger.focus === 'function') {lastTrigger.focus();}lastTrigger = null;}document.addEventListener('keydown', function (e) {if (!activeDialog) return;if (e.key === 'Escape') {e.preventDefault();closeDialog(activeDialog);return;}if (e.key === 'Tab') {var focusables = getFocusable(activeDialog);if (!focusables.length) return;var first = focusables[0];var last = focusables[focusables.length - 1];if (e.shiftKey && document.activeElement === first) {e.preventDefault();last.focus();} else if (!e.shiftKey && document.activeElement === last) {e.preventDefault();first.focus();}}});document.addEventListener('click', function (e) {var openBtn = e.target.closest('[data-open-dialog]');if (openBtn) {var dlgId = openBtn.getAttribute('data-open-dialog');if (dlgId === 'cart-dialog') renderCart();if (dlgId === 'checkout-dialog') openCheckoutView();if (dlgId === 'search-dialog') {openDialog(dlgId, openBtn);var inp = document.getElementById('modal-search-input');if (inp) setTimeout(function () { inp.focus(); }, 20);loadCatalog().then(function () { runModalSearch(); });return;}openDialog(dlgId, openBtn);return;}var closeBtn = e.target.closest('[data-close-dialog]');if (closeBtn) {closeDialog(closeBtn.closest('.drawer-backdrop'));return;}if (e.target.classList && e.target.classList.contains('drawer-backdrop')) {closeDialog(e.target);}});
function westernDigits(value) {
  return String(value).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function sizeLabel(size) {
  var value = westernDigits(size).replace(/مل/g, 'ML');
  return LANG === 'ar' ? value.replace(/ML/g, 'مل') : value;
}
function localizeItem(item) {
  var names = CONFIG.productNames || {};
  var langIndex = LANG === 'ar' ? 1 : 0;
  if (names[item.id]) item.name = names[item.id][langIndex];
  if (Array.isArray(item.picks)) {
    item.picks = item.picks.map(function (name) {
      var pair = Object.values(names).find(function (entry) { return entry.includes(name); });
      return pair ? pair[langIndex] : name;
    });
  }
  return item;
}
function getCart() {try {var raw = localStorage.getItem(CART_KEY);var arr = raw ? JSON.parse(raw) : [];return Array.isArray(arr) ? arr.map(localizeItem) : [];} catch (e) {return [];}}function saveCart(cart) {try {localStorage.setItem(CART_KEY, JSON.stringify(cart));} catch (e) {  }updateCartBadges(cart);}function cartStats(cart) {var count = 0;var subtotal = 0;var single100Count = 0;var hasKit = false;var hasBox = false;cart.forEach(function (item) {var q = Number(item.qty) || 1;count += q;subtotal += (Number(item.price) || 0) * q;if (item.id === 'tester-kit' || item.id === 'tester-bundle-6') hasKit = true;if (item.id === 'duom-box') hasBox = true;if (item.id !== 'duom-box' && item.id !== 'tester-kit' && item.id !== 'tester-bundle-6' && String(item.size).indexOf('100') !== -1) {single100Count += q;}});var freeShip = subtotal >= CONFIG.freeShipThreshold && subtotal > 0;var shipping = subtotal === 0 ? 0 : (freeShip ? 0 : CONFIG.shippingFee);return {count: count,subtotal: subtotal,shipping: shipping,total: subtotal + shipping,freeShip: freeShip,remainingForFree: Math.max(0, CONFIG.freeShipThreshold - subtotal),single100Count: single100Count,hasKit: hasKit,hasBox: hasBox
};}function updateCartBadges(cart) {var stats = cartStats(cart || getCart());document.querySelectorAll('[data-cart-count]').forEach(function (el) {el.textContent = stats.count > 0 ? String(stats.count) : '';el.setAttribute('data-count', String(stats.count));
  var button = el.closest('button');
  if (button) button.setAttribute('aria-label', (LANG === 'ar' ? 'فتح حقيبة التسوق، ' : 'Open shopping bag, ') + stats.count);
});var pill = document.getElementById('floating-cart-pill');if (pill) {if (stats.count > 0) {pill.hidden = false;pill.textContent = T.cartPill
.replace('{n}', String(stats.count))
.replace('{total}', fmt(stats.total));} else {pill.hidden = true;}}}function addToCart(item, source) {var cart = getCart();var picks = Array.isArray(item.picks) ? item.picks.slice() : [];var uid = item.id + '::' + (item.size || '100 ML') + '::' + picks.join('|');var existing = cart.find(function (c) { return c.id === item.id && sizeLabel(c.size) === sizeLabel(item.size || '100 ML') &&
    JSON.stringify(c.picks || []) === JSON.stringify(picks); });if (existing) {existing.qty += (item.qty || 1);} else {cart.push({uid: uid,id: item.id,name: item.name,size: item.size || '100 ML',price: Number(item.price) || 0,qty: item.qty || 1,img: item.img || '',picks: picks
});}saveCart(cart);window.trackEvent('add_to_cart', {item_id: item.id,item_name: item.name,variant: item.size || '100 ML',price: Number(item.price) || 0,quantity: item.qty || 1,value: (Number(item.price) || 0) * (item.qty || 1),currency: 'EGP',source: source || 'pdp'
});renderCart();}function renderCart() {var cart = getCart();var stats = cartStats(cart);updateCartBadges(cart);var body = document.getElementById('cart-drawer-body');var footer = document.getElementById('cart-drawer-footer');if (!body || !footer) return;var pct = Math.min(100, Math.round((stats.subtotal / CONFIG.freeShipThreshold) * 100));var shipText = stats.freeShip
? T.freeShipUnlocked
: T.freeShipAway.replace('{amt}', fmt(stats.remainingForFree));var html = '<div class="ship-progress">' +
'<div>' + escapeHtml(shipText) + '</div>' +
'<div class="ship-bar-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">' +
'<div class="ship-bar-fill" style="width:' + pct + '%"></div>' +
'</div></div>';if (!cart.length) {html += '<p class="text-muted">' + escapeHtml(T.emptyCart) + '</p>';html += '<div class="upsell-card">' +
'<strong>' + escapeHtml(T.kitUpsellTitle) + '</strong>' +
'<span>' + escapeHtml(T.kitUpsellBody) + '</span>' +
'<a class="btn btn-primary btn-sm" href="' + ROOT + (LANG === 'ar' ? 'ar/' : '') + 'perfumes/tester-kit/">' + escapeHtml(T.kitUpsellBtn) + '</a>' +
'</div>';body.innerHTML = html;footer.hidden = true;return;}cart.forEach(function (item, idx) {var picksHtml = '';if (item.picks && item.picks.length) {picksHtml = '<div class="cart-item-meta"><strong>' + escapeHtml(T.picksLabel) + ' (' + item.picks.length + '):</strong> ' +
escapeHtml(item.picks.join(LANG === 'ar' ? '، ' : ', ')) + '</div>';}html += '<div class="cart-item">' +
'<img class="cart-item-img" src="' + escapeHtml(imgUrl(item.img)) + '" alt="' + escapeHtml(item.name) + '" width="72" height="72" loading="lazy">' +
'<div>' +
'<strong>' + escapeHtml(item.name) + '</strong>' +
'<div class="cart-item-meta">' + escapeHtml(sizeLabel(item.size)) + ' · ' + fmt(item.price * item.qty) + ' ' + escapeHtml(T.currency) + '</div>' +
picksHtml +
'<div class="cart-qty-row">' +
'<div class="qty-controls">' +
'<button type="button" class="qty-btn" data-cart-dec="' + idx + '" aria-label="' + escapeHtml(T.qtyDec) + '">−</button>' +
'<span class="qty-val">' + item.qty + '</span>' +
'<button type="button" class="qty-btn" data-cart-inc="' + idx + '" aria-label="' + escapeHtml(T.qtyInc) + '">+</button>' +
'</div>' +
'<button type="button" class="btn btn-sm btn-outline-light" data-cart-rm="' + idx + '">' + escapeHtml(T.remove) + '</button>' +
'</div></div></div>';});if (!stats.hasKit) {html += '<div class="upsell-card">' +
'<strong>' + escapeHtml(T.kitUpsellTitle) + '</strong>' +
'<span>' + escapeHtml(T.kitUpsellBody) + '</span>' +
'<a class="btn btn-outline-light btn-sm" href="' + ROOT + (LANG === 'ar' ? 'ar/' : '') + 'perfumes/tester-kit/">' + escapeHtml(T.kitUpsellBtn) + '</a>' +
'</div>';}if (stats.single100Count >= 2 && !stats.hasBox) {html += '<div class="upsell-card">' +
'<strong>' + escapeHtml(T.boxUpsellTitle) + '</strong>' +
'<span>' + escapeHtml(T.boxUpsellBody) + '</span>' +
'<a class="btn btn-primary btn-sm" href="' + ROOT + (LANG === 'ar' ? 'ar/' : '') + 'perfumes/duom-box/">' + escapeHtml(T.boxUpsellBtn) + '</a>' +
'</div>';}body.innerHTML = html;footer.hidden = false;var subEl = document.getElementById('cart-subtotal');var shpEl = document.getElementById('cart-shipping');var totEl = document.getElementById('cart-total');if (subEl) subEl.textContent = fmt(stats.subtotal) + ' ' + T.currency;if (shpEl) shpEl.textContent = stats.freeShip ? T.shippingFree : (fmt(stats.shipping) + ' ' + T.currency);if (totEl) totEl.textContent = fmt(stats.total) + ' ' + T.currency;}document.addEventListener('click', function (e) {var dec = e.target.closest('[data-cart-dec]');if (dec) {var i = Number(dec.getAttribute('data-cart-dec'));var c = getCart();if (c[i]) {c[i].qty -= 1;if (c[i].qty <= 0) c.splice(i, 1);saveCart(c);renderCart();}return;}var inc = e.target.closest('[data-cart-inc]');if (inc) {var j = Number(inc.getAttribute('data-cart-inc'));var c2 = getCart();if (c2[j]) {c2[j].qty += 1;saveCart(c2);renderCart();}return;}var rm = e.target.closest('[data-cart-rm]');if (rm) {var k = Number(rm.getAttribute('data-cart-rm'));var c3 = getCart();c3.splice(k, 1);saveCart(c3);renderCart();return;}var quickAdd = e.target.closest('[data-quick-add]');if (quickAdd) {var item = {id: quickAdd.getAttribute('data-id'),name: quickAdd.getAttribute('data-name'),size: quickAdd.getAttribute('data-size') || '100 ML',price: Number(quickAdd.getAttribute('data-price')) || 0,img: quickAdd.getAttribute('data-img') || '',qty: 1
};addToCart(item, quickAdd.getAttribute('data-source') || 'card');openDialog('cart-dialog', quickAdd);}});
function orderMessage(cart, stats, customer) {
  var ar = LANG === 'ar';
  function money(amount) { return fmt(amount) + ' ' + T.currency; }
  var lines = [ar ? 'حقيبة دُوم' : 'DUOM shopping bag'];
  cart.forEach(function (item) {
    lines.push(item.qty + ' × ' + item.name + ' (' + sizeLabel(item.size) + ') — ' + money(item.price * item.qty));
    if (item.picks && item.picks.length) lines.push(T.picksLabel + ' — ' + item.picks.join(ar ? '، ' : ', '));
  });
  lines.push((ar ? 'المجموع الفرعي' : 'Subtotal') + ' — ' + money(stats.subtotal),
             (ar ? 'الشحن' : 'Shipping') + ' — ' + (stats.freeShip ? T.shippingFree : money(stats.shipping)),
             (ar ? 'الإجمالي' : 'Total') + ' — ' + money(stats.total),
             ar ? 'الدفع عند الاستلام' : 'Cash on delivery');
  if (customer) {
    lines.push((ar ? 'الاسم' : 'Name') + ' — ' + customer.name, (ar ? 'واتساب' : 'WhatsApp') + ' — ' + customer.phone,
               (ar ? 'المحافظة' : 'Governorate') + ' — ' + customer.gov, (ar ? 'العنوان' : 'Address') + ' — ' + customer.address);
    if (customer.landmark) lines.push((ar ? 'علامة مميزة' : 'Landmark') + ' — ' + customer.landmark);
  }
  return lines.join('\n');
}
function showSummary(cart, stats, customer) {
  var message = orderMessage(cart, stats, customer);
  var link = document.getElementById('confirm-wa-link');
  var pre = document.getElementById('confirm-order-text');
  pre.textContent = message;
  pre.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  link.hidden = !CONFIG.whatsappNumber || !customer;
  link.removeAttribute('href');
  if (!link.hidden) {
    link.href = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
    link.onclick = function () {
      window.trackEvent('whatsapp_click', { placement: 'checkout', cart_value: stats.total, item_count: stats.count });
    };
  }
  var copy = document.getElementById('confirm-copy-btn');
  copy.textContent = T.copyBtn;
  copy.onclick = async function () {
    try {
      await navigator.clipboard.writeText(message);
      copy.textContent = T.copied;
    } catch (error) {
      var range = document.createRange();
      range.selectNodeContents(pre);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      copy.textContent = LANG === 'ar' ? 'انسخ النص المحدد' : 'Copy the selected text';
    }
  };
  document.getElementById('checkout-form-wrap').hidden = true;
  document.getElementById('checkout-confirm-wrap').hidden = false;
  document.getElementById('summary-heading').focus();
}
function openCheckoutView() {
  var cart = getCart();
  var stats = cartStats(cart);
  if (!CONFIG.whatsappNumber) {
    showSummary(cart, stats);
    return;
  }
  document.getElementById('checkout-form-wrap').hidden = false;
  document.getElementById('checkout-confirm-wrap').hidden = true;
  document.getElementById('checkout-mini-summary').textContent =
    (LANG === 'ar' ? 'الإجمالي شامل الشحن' : 'Total including shipping') + ' · ' + fmt(stats.total) + ' ' + T.currency;
  window.trackEvent('begin_checkout', {
    value: stats.total, shipping: stats.shipping, free_shipping_unlocked: stats.freeShip, item_count: stats.count,
    items: cart.map(function (c) { return { item_id: c.id, item_name: c.name, quantity: c.qty, price: c.price }; }),
    currency: 'EGP'
  });
}
var coForm = document.getElementById('cod-checkout-form');if (coForm) {coForm.addEventListener('submit', function (e) {e.preventDefault();var cart = getCart();if (!cart.length) return;var nameEl = document.getElementById('co-name');var phoneEl = document.getElementById('co-phone');var govEl = document.getElementById('co-gov');var addrEl = document.getElementById('co-address');var lmEl = document.getElementById('co-landmark');var fields = [
{ el: nameEl, errId: 'err-co-name', ok: nameEl.value.trim().length >= 2, msg: T.errName },{ el: phoneEl, errId: 'err-co-phone', ok: /^(\+?20)?0?1[0125]\d{8}$/.test(westernDigits(phoneEl.value).replace(/[\s-]/g, '')), msg: T.errPhone },{ el: govEl, errId: 'err-co-gov', ok: govEl.value.trim().length > 0, msg: T.errGov },{ el: addrEl, errId: 'err-co-address', ok: addrEl.value.trim().length >= 5, msg: T.errAddr },{ el: lmEl, errId: 'err-co-landmark', ok: true, msg: T.errLandmark }];var firstBad = null;fields.forEach(function (f) {var errNode = document.getElementById(f.errId);if (!f.ok) {f.el.setAttribute('aria-invalid', 'true');if (errNode) errNode.textContent = f.msg;if (!firstBad) firstBad = f.el;} else {f.el.removeAttribute('aria-invalid');if (errNode) errNode.textContent = '';}});if (firstBad) {firstBad.focus();return;}var stats = cartStats(cart);var customer = {name: nameEl.value.trim(),phone: westernDigits(phoneEl.value.trim()),gov: govEl.value.trim(),address: addrEl.value.trim(),landmark: lmEl.value.trim()

};
if (!CONFIG.whatsappNumber) return;
showSummary(cart, stats, customer);
// Optional lead capture only when the operator has explicitly configured it.
if (CONFIG.orderFormEndpoint) {
  fetch(CONFIG.orderFormEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({brand: CONFIG.brandName, customer: customer, items: cart,
      subtotal: stats.subtotal, shipping: stats.shipping, total: stats.total, payment: 'COD'})
  }).catch(function () { /* The customer can still send the WhatsApp message. */ });
}
// A click can only establish intent. Record purchases after merchant confirmation.
window.trackEvent('order_review', { value: stats.total, currency: 'EGP', item_count: stats.count });
});}
var pdpRoot = document.getElementById('pdp-app');if (pdpRoot) {var pId = pdpRoot.getAttribute('data-id');var pName = pdpRoot.getAttribute('data-name');var pImg = pdpRoot.getAttribute('data-img');var pFamily = pdpRoot.getAttribute('data-family') || '';var pInspired = pdpRoot.getAttribute('data-inspired') || '';var currentSize = pdpRoot.getAttribute('data-default-size') || '100 ML';var currentPrice = Number(pdpRoot.getAttribute('data-price')) || 0;var currentMl = Number(pdpRoot.getAttribute('data-ml')) || 100;window.trackEvent('view_item', {item_id: pId,item_name: pName,item_category: pFamily,inspired_by: pInspired,size_ml: currentMl,price: currentPrice,egp_per_ml: currentMl ? Number((currentPrice / currentMl).toFixed(2)) : 0,currency: 'EGP'
});var mainImg = document.getElementById('pdp-main-photo');pdpRoot.querySelectorAll('.pdp-thumb').forEach(function (btn) {btn.addEventListener('click', function () {var src = btn.getAttribute('data-src');var alt = btn.getAttribute('data-alt');if (mainImg && src) {mainImg.parentNode.querySelectorAll('source').forEach(function (s) {s.remove();});mainImg.src = src;if (alt) mainImg.alt = alt;}pdpRoot.querySelectorAll('.pdp-thumb').forEach(function (b) {b.classList.remove('is-active');b.setAttribute('aria-pressed', 'false');});btn.classList.add('is-active');btn.setAttribute('aria-pressed', 'true');});});var priceDisplay = document.getElementById('pdp-price-display');var unitDisplay = document.getElementById('pdp-unit-display');var spraysDisplay = document.getElementById('pdp-sprays-display');var pickerMode = pdpRoot.getAttribute('data-picker-kind') || pdpRoot.getAttribute('data-picker') || '';
var selectedPicks = [];
var selection = document.querySelector('[data-select-size]');
function pickNumber(n) {
  return LANG === 'ar' ? n.toLocaleString('ar-EG') : String(n);
}
function pickProgress() {
  return pickNumber(selectedPicks.length) + (LANG === 'ar' ? ' من ' : ' / ') + pickNumber(targetCount);
}
function syncSelection() {
  if (!selection || selection.hidden) return;
  var label = sizeLabel(currentSize);
  if (pickerMode) label = (LANG === 'ar' ? 'اختياراتك ' : 'Picked ') + pickProgress();
  document.getElementById('sticky-size').textContent = label;
  document.getElementById('sticky-price').textContent = fmt(currentPrice) + ' ' + T.currency;

}
if (selection) selection.addEventListener('click', function () {
  var control = pdpRoot.querySelector('.size-pill.is-active, .picker-item');
  if (control) { control.focus({preventScroll:true}); control.scrollIntoView({block:'center'}); }
});
var targetCount = Number(pdpRoot.getAttribute('data-pick-count')) || (pickerMode === 'box' ? 3 : ((pickerMode === 'kit' || pickerMode === 'tester-bundle') ? 6 : 0));var bundlePrice = Number(pdpRoot.getAttribute('data-bundle-price')) || currentPrice || 2450;var savingsRange = pdpRoot.getAttribute('data-savings-range') || '400–1,300';pdpRoot.querySelectorAll('.size-pill').forEach(function (btn) {btn.addEventListener('click', function () {currentSize = btn.getAttribute('data-size');currentPrice = Number(btn.getAttribute('data-price')) || 0;currentMl = Number(btn.getAttribute('data-ml')) || 100;if (pickerMode === 'tester-bundle') {bundlePrice = currentPrice;}var sp = Number(btn.getAttribute('data-sprays')) || (currentMl * 10);if (priceDisplay) priceDisplay.textContent = fmt(currentPrice) + ' ' + T.currency;if (spraysDisplay) spraysDisplay.textContent = '~' + fmt(sp) + (LANG === 'ar' ? ' رشة' : ' sprays');if (unitDisplay && currentMl > 0) {unitDisplay.textContent = (currentPrice / currentMl).toFixed(2) + ' ' + T.currency + (LANG === 'ar' ? ' / مل' : ' / ml');}pdpRoot.querySelectorAll('.size-pill').forEach(function (b) {b.classList.remove('is-active');b.setAttribute('aria-pressed', 'false');});btn.classList.add('is-active');btn.setAttribute('aria-pressed', 'true');if (pickerMode) {renderPickerState();} else {syncSelection();}});});syncSelection();function renderPickerState() {syncSelection();var listEl = document.getElementById('picker-selected-list');var statusEl = document.getElementById('picker-status');var testerStatusEl = document.getElementById('picker-status-tester');var savingsEl = document.getElementById('picker-savings');var countEl = document.getElementById('picker-count-label');if (countEl) countEl.textContent = pickProgress();if (listEl) {listEl.innerHTML = selectedPicks.map(function (p, i) {return '<span class="picker-tag">' + escapeHtml(p.name) +
'<button type="button" data-pick-rm="' + i + '" aria-label="' + T.remove + ' ' + escapeHtml(p.name) + '">×</button></span>';}).join('');}pdpRoot.querySelectorAll('.picker-item').forEach(function (btn) {var pid = btn.getAttribute('data-pick-id');var cnt = selectedPicks.filter(function (x) { return x.id === pid; }).length;btn.classList.toggle('is-selected', cnt > 0);var badge = btn.querySelector('.picker-count');if (badge) {badge.textContent = cnt > 0 ? String(cnt) : '+';}});var rem = targetCount - selectedPicks.length;if (pickerMode === 'box' && savingsEl) {if (rem === 0) {var sum = selectedPicks.reduce(function (acc, x) { return acc + x.price; }, 0);var save = Math.max(0, sum - bundlePrice);savingsEl.textContent = T.saveDynamic.replace('{save}', fmt(save)).replace('{sum}', fmt(sum)).replace('{n}', pickNumber(targetCount));} else {savingsEl.textContent = T.saveRange.replace('{rem}', pickNumber(rem)).replace('{range}', savingsRange).replace('{n}', pickNumber(targetCount));}}if (pickerMode === 'kit' && statusEl) {statusEl.textContent = rem === 0 ? T.kitDone.replace('{n}', pickNumber(targetCount)).replace('{price}', fmt(bundlePrice)) : T.kitRem.replace('{rem}', pickNumber(rem)).replace('{n}', pickNumber(targetCount));}if (pickerMode === 'tester-bundle' && testerStatusEl) {testerStatusEl.textContent = rem === 0 ? T.testerDone.replace('{n}', pickNumber(targetCount)).replace('{size}', currentSize).replace('{price}', fmt(currentPrice)) : T.testerRem.replace('{rem}', pickNumber(rem)).replace('{n}', pickNumber(targetCount)).replace('{size}', currentSize).replace('{price}', fmt(currentPrice));}var ready = rem === 0;document.querySelectorAll('[data-pdp-atc], [data-pdp-wa]').forEach(function (b) {b.disabled = !ready;});}if (pickerMode) {pdpRoot.querySelectorAll('.picker-item').forEach(function (btn) {btn.addEventListener('click', function () {if (selectedPicks.length >= targetCount) return;selectedPicks.push({id: btn.getAttribute('data-pick-id'),name: btn.getAttribute('data-pick-name'),price: Number(btn.getAttribute('data-pick-price')) || 0
});renderPickerState();});});pdpRoot.addEventListener('click', function (e) {var rm = e.target.closest('[data-pick-rm]');if (rm) {selectedPicks.splice(Number(rm.getAttribute('data-pick-rm')), 1);renderPickerState();}});renderPickerState();}function commitPdpAdd(source, openCheckoutAfter) {if (pickerMode && selectedPicks.length < targetCount) return;addToCart({id: pId,name: pName,size: currentSize,price: currentPrice,img: pImg,qty: 1,picks: pickerMode ? selectedPicks.map(function (x) { return x.name; }) : []
}, source);if (openCheckoutAfter) {openCheckoutView();openDialog('checkout-dialog');} else {openDialog('cart-dialog');}}document.querySelectorAll('[data-pdp-atc]').forEach(function (btn) {btn.addEventListener('click', function () {commitPdpAdd(btn.getAttribute('data-source') || 'pdp', false);});});document.querySelectorAll('[data-pdp-wa]').forEach(function (btn) {btn.addEventListener('click', function () {commitPdpAdd(btn.getAttribute('data-source') || 'pdp_sticky', true);});});var tabs = pdpRoot.querySelectorAll('.olfactory-tab');var panels = pdpRoot.querySelectorAll('.olfactory-panel');tabs.forEach(function (tab, index) {
  tab.addEventListener('keydown', function (event) {
    var step = LANG === 'ar' ? -1 : 1;
    var positions = { ArrowRight:index+step, ArrowLeft:index-step, Home:0, End:tabs.length-1 };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    var next = tabs[(positions[event.key]+tabs.length) % tabs.length];
    next.click();
    next.focus();
  });
  tab.addEventListener('click', function () {var targetId = tab.getAttribute('aria-controls');tabs.forEach(function (t) { t.tabIndex = -1; t.setAttribute('aria-selected', 'false'); });tab.tabIndex = 0; tab.setAttribute('aria-selected', 'true');panels.forEach(function (p) {p.hidden = p.id !== targetId;});});});pdpRoot.querySelectorAll('.note-btn').forEach(function (btn) {btn.addEventListener('click', function () {var panel = btn.closest('.olfactory-panel');var dossier = panel ? panel.querySelector('.note-dossier') : null;if (!dossier) return;var wasOpen = btn.getAttribute('aria-expanded') === 'true';panel.querySelectorAll('.note-btn').forEach(function (b) {b.setAttribute('aria-expanded', 'false');});if (wasOpen) {dossier.hidden = true;return;}btn.setAttribute('aria-expanded', 'true');var title = btn.getAttribute('data-note-name') || '';var cat = btn.getAttribute('data-note-cat') || '';var desc = btn.getAttribute('data-note-desc') || '';var nImg = btn.getAttribute('data-note-img') || '';var imgHtml = nImg ? '<img class="note-dossier-img" src="' + escapeHtml(nImg) + '" alt="' + escapeHtml(title) + '" width="64" height="64">' : '';dossier.innerHTML = imgHtml + '<div><h3>' + escapeHtml(title) + (cat ? ' · ' + escapeHtml(cat) : '') + '</h3><p>' + escapeHtml(desc) + '</p></div>';dossier.hidden = false;});});}var heroEl = document.getElementById('hero-carousel');if (heroEl) {var slides = heroEl.querySelectorAll('.hero-slide');var dots = heroEl.querySelectorAll('.hero-dot');var pauseBtn = document.getElementById('hero-pause-btn');var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;var slideIdx = 0;var paused = reduceMotion;var timer = null;function showSlide(n) {slideIdx = (n + slides.length) % slides.length;slides.forEach(function (s, i) { s.classList.toggle('is-active', i === slideIdx); });dots.forEach(function (d, i) { d.setAttribute('aria-selected', i === slideIdx ? 'true' : 'false'); });}function syncPauseBtn() {if (!pauseBtn) return;pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');pauseBtn.textContent = paused ? ('▶ ' + T.play) : ('❚❚ ' + T.pause);}function startTimer() {stopTimer();if (paused || slides.length < 2 || document.hidden) return;timer = setInterval(function () { showSlide(slideIdx + 1); }, 6500);}function stopTimer() {if (timer) { clearInterval(timer); timer = null; }}dots.forEach(function (dot, i) {dot.addEventListener('click', function () {showSlide(i);startTimer();});});if (pauseBtn) {pauseBtn.addEventListener('click', function () {paused = !paused;syncPauseBtn();if (paused) stopTimer(); else startTimer();});}document.addEventListener('visibilitychange', function () {if (document.hidden) stopTimer(); else startTimer();});syncPauseBtn();startTimer();}function matchCatalog(items, rawQuery) {var q = normalizeText(rawQuery);if (!q) return items.slice(0, 8);var mapped = AR_INTENT_MAP[q] || q;var tokens = q.split(' ').filter(Boolean);return items.filter(function (p) {var hay = normalizeText([
p.name, p.arName, p.inspired, p.arInspired, p.family, p.gender,(p.aliases || []).join(' '),(p.arAliases || []).join(' '),(p.notes || []).join(' ')
].join(' '));if (hay.includes(q) || hay.includes(mapped)) return true;return tokens.every(function (tk) {var m = AR_INTENT_MAP[tk] || tk;return hay.indexOf(tk) !== -1 || hay.indexOf(m) !== -1;});});}var searchTimer = null;function runModalSearch() {var inp = document.getElementById('modal-search-input');var out = document.getElementById('modal-search-results');if (!inp || !out) return;var q = inp.value.trim();loadCatalog().then(function (items) {if (inp.value.trim() !== q) return;var hits = matchCatalog(items, q);clearTimeout(searchTimer);if (q.length >= 2) {searchTimer = setTimeout(function () {window.trackEvent('search', { search_term: q, result_count: hits.length });}, 500);}if (!hits.length) {out.innerHTML = '<p class="text-muted">' + escapeHtml(items.length ? T.noResults : (LANG === 'ar' ? 'تعذر تحميل العطور. حاول تاني.' : 'Unable to load scents. Please try again.')) + '</p>';return;}out.innerHTML = hits.slice(0, 10).map(function (p) {var title = LANG === 'ar' && p.arName ? p.arName : p.name;var insp = LANG === 'ar' && p.arInspired ? p.arInspired : p.inspired;return '<a class="search-result-item" href="' + escapeHtml(productUrl(p)) + '">' +
'<img class="search-result-thumb" src="' + escapeHtml(imgUrl(p.img)) + '" alt="' + escapeHtml(title) + '" width="52" height="52" loading="lazy">' +
'<div><strong>' + escapeHtml(title) + '</strong>' +
'<div class="cart-item-meta">' + escapeHtml(insp || '') + ' · ' + fmt(p.price) + ' ' + escapeHtml(T.currency) + '</div>' +
'</div></a>';}).join('');});}var modalSearchInput = document.getElementById('modal-search-input');if (modalSearchInput) {modalSearchInput.addEventListener('input', runModalSearch);}document.querySelectorAll('[data-search-chip]').forEach(function (chip) {chip.addEventListener('click', function () {var val = chip.getAttribute('data-search-chip');var targetId = chip.getAttribute('data-search-target') || 'modal-search-input';var inp = document.getElementById(targetId);if (inp) {inp.value = val;inp.dispatchEvent(new Event('input', { bubbles: true }));}});});var inlineSearch = document.getElementById('inline-twin-search');var inlineResults = document.getElementById('inline-twin-results');if (inlineSearch) {var applyInline = function () {var q = inlineSearch.value.trim();var rows = document.querySelectorAll('[data-dupe-row]');if (rows.length) {var normQ = normalizeText(q);var mapped = AR_INTENT_MAP[normQ] || normQ;var visible = 0;rows.forEach(function (row) {var hay = normalizeText(row.getAttribute('data-search-hay') || row.textContent);var ok = !normQ || hay.indexOf(normQ) !== -1 || hay.indexOf(mapped) !== -1;row.hidden = !ok;if (ok) visible++;});var cnt = document.getElementById('dupe-count');if (cnt) cnt.textContent = String(visible);return;}if (!inlineResults) return;if (!q) {inlineResults.innerHTML = '';inlineResults.hidden = true;return;}loadCatalog().then(function (items) {if (inlineSearch.value.trim() !== q) return;var hits = matchCatalog(items, q);inlineResults.hidden = false;if (!hits.length) {inlineResults.innerHTML = '<p class="text-muted">' + escapeHtml(items.length ? T.noResults : (LANG === 'ar' ? 'تعذر تحميل العطور. حاول تاني.' : 'Unable to load scents. Please try again.')) + '</p>';return;}inlineResults.innerHTML = hits.slice(0, 6).map(function (p) {var title = LANG === 'ar' && p.arName ? p.arName : p.name;var insp = LANG === 'ar' && p.arInspired ? p.arInspired : p.inspired;return '<a class="search-result-item" href="' + escapeHtml(productUrl(p)) + '">' +
'<img class="search-result-thumb" src="' + escapeHtml(imgUrl(p.img)) + '" alt="' + escapeHtml(title) + '" width="52" height="52" loading="lazy">' +
'<div><strong>' + escapeHtml(title) + '</strong>' +
'<div class="cart-item-meta">' + escapeHtml(insp || '') + ' · ' + fmt(p.price) + ' ' + escapeHtml(T.currency) + '</div>' +
'</div></a>';}).join('');});};inlineSearch.addEventListener('input', applyInline);var params = new URLSearchParams(window.location.search);if (params.get('q')) {inlineSearch.value = params.get('q');applyInline();}}var colGrid = document.getElementById('collection-grid');if (colGrid) {var cards = Array.prototype.slice.call(colGrid.querySelectorAll('.product-card'));var state = { gender: 'all', family: 'all', occasion: 'all', note: 'all', sort: 'featured' };var countNode = document.getElementById('collection-count');function applyCollectionFilters() {var shown = [];cards.forEach(function (card) {var g = card.getAttribute('data-gender') || '';var f = card.getAttribute('data-family') || '';var occ = (card.getAttribute('data-occasions') || '').split(',');var notes = (card.getAttribute('data-notes') || '').toLowerCase();var okG = state.gender === 'all' || g === state.gender || (state.gender !== 'unisex' && g === 'unisex');if (state.gender === 'unisex') okG = g === 'unisex';var okF = state.family === 'all' || f === state.family;var okO = state.occasion === 'all' || occ.indexOf(state.occasion) !== -1;var okN = state.note === 'all' || notes.indexOf(state.note.toLowerCase()) !== -1;var visible = okG && okF && okO && okN;card.hidden = !visible;if (visible) shown.push(card);});if (state.sort === 'price-asc') {shown.sort(function (a, b) { return Number(a.getAttribute('data-price')) - Number(b.getAttribute('data-price')); });} else if (state.sort === 'price-desc') {shown.sort(function (a, b) { return Number(b.getAttribute('data-price')) - Number(a.getAttribute('data-price')); });} else {shown.sort(function (a, b) { return Number(a.getAttribute('data-order')) - Number(b.getAttribute('data-order')); });}shown.forEach(function (c) { colGrid.appendChild(c); });document.getElementById('filter-empty').hidden = shown.length > 0;
var showResults = document.querySelector('#filter-dialog .drawer-body [data-close-dialog]');
if (showResults) showResults.textContent = (LANG === 'ar' ? 'عرض النتائج' : 'Show results') + ' (' + shown.length + ')';
if (countNode) {countNode.textContent = T.allScentsShown
.replace('{n}', String(shown.length))
.replace('{total}', String(cards.length));}}document.querySelectorAll('[data-filter-key]').forEach(function (el) {el.addEventListener('change', function () {var k = el.getAttribute('data-filter-key');state[k] = el.value;document.querySelectorAll('[data-filter-key="' + k + '"]').forEach(function (peer) {if (peer !== el) peer.value = el.value;});applyCollectionFilters();});});var resetBtn = document.getElementById('filter-reset-btn');document.querySelectorAll('[data-reset-filters]').forEach(function (button) {
  button.addEventListener('click', function () {
    resetBtn.click();
    if (button.closest('#filter-empty')) {
      var mobile = document.querySelector('.mobile-filter-trigger');
      (mobile.offsetWidth ? mobile : resetBtn).focus();
    }
  });
});
if (resetBtn) {resetBtn.addEventListener('click', function () {state = { gender: 'all', family: 'all', occasion: 'all', note: 'all', sort: 'featured' };document.querySelectorAll('[data-filter-key]').forEach(function (el) {el.value = el.getAttribute('data-filter-key') === 'sort' ? 'featured' : 'all';});applyCollectionFilters();});}applyCollectionFilters();}function closeNotes(returnFocus) {
  document.querySelectorAll('.card-notes-overlay:not([hidden])').forEach(function (el) { el.hidden = true; });
  document.querySelectorAll('[data-toggle-notes][aria-expanded="true"]').forEach(function (b) {
    b.setAttribute('aria-expanded', 'false');
    if (returnFocus) b.focus();
  });
}
document.addEventListener('click', function (e) {
  var notesBtn = e.target.closest('[data-toggle-notes]');
  if (notesBtn) {
    var overlay = document.getElementById(notesBtn.getAttribute('data-toggle-notes'));
    if (!overlay) return;
    var opening = overlay.hidden;
    closeNotes(false);
    if (opening) { overlay.hidden = false; overlay.querySelector('[data-close-notes]').focus({preventScroll:true}); notesBtn.setAttribute('aria-expanded', 'true'); }
    return;
  }
  if (e.target.closest('[data-close-notes]')) { closeNotes(true); return; }
  if (!e.target.closest('.card-notes-overlay')) closeNotes(false);
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !e.defaultPrevented) closeNotes(true);
});
updateCartBadges();
/* Floating editorial header scroll state */
var siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  var syncHeaderScroll = function () {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();
}
/* Homepage olfactory family hairline filter tabs */
var homeGrid = document.getElementById('home-product-grid');
var homeTabs = document.querySelectorAll('[data-home-family]');
if (homeGrid && homeTabs.length) {
  var homeCards = Array.prototype.slice.call(homeGrid.querySelectorAll('.product-card'));
  homeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var fam = tab.getAttribute('data-home-family') || 'all';
      homeTabs.forEach(function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); });
      homeCards.forEach(function (card) {
        var f = card.getAttribute('data-family') || '';
        card.hidden = fam !== 'all' && f !== fam;
      });
    });
  });
}
/* Subtle atelier scroll reveal (reduced-motion safe) */
var revealEls = document.querySelectorAll('[data-reveal]');
var prefersReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (revealEls.length) {
  if (prefersReduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
}
/* Obsidian Noir / Warm Desert Sand palette toggle */
var themeBtns = document.querySelectorAll('[data-theme-toggle]');
function syncThemeLabel(theme) {
  var isSand = theme === 'sand';
  themeBtns.forEach(function (btn) {
    btn.setAttribute('aria-pressed', isSand ? 'true' : 'false');
    var lbl = btn.querySelector('[data-theme-label]');
    if (lbl) lbl.textContent = LANG === 'ar' ? (isSand ? 'ليلي' : 'رملي') : (isSand ? 'Noir' : 'Sand');
  });
}
syncThemeLabel(document.documentElement.getAttribute('data-theme') || 'noir');
themeBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    var next = (document.documentElement.getAttribute('data-theme') === 'sand') ? 'noir' : 'sand';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('duom_theme_v1', next); } catch (e) { }
    syncThemeLabel(next);
  });
});
})();
