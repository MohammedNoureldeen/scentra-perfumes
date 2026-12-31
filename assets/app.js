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
} catch (e) { }var CONFIG = {brandName: 'ESSENCE',whatsappNumber: '',freeShipThreshold: 2000,shippingFee: 60,orderFormEndpoint: '',analytics: { ga4Id: '', metaPixelId: '', tiktokPixelId: '' }};try {var cfgEl = document.getElementById('store-config');if (cfgEl && cfgEl.textContent) {var parsed = JSON.parse(cfgEl.textContent);Object.assign(CONFIG, parsed);}} catch (e) {  }var I18N = {en: {currency: 'EGP',emptyCart: 'Your bag is empty. Explore our 15 Eau de Parfum scents or start with the 450 EGP Discovery Kit.',freeShipUnlocked: 'Free shipping across Egypt unlocked!',freeShipAway: 'Add {amt} EGP more to unlock free shipping across Egypt.',shippingFree: 'FREE',remove: 'Remove',qtyDec: 'Decrease quantity',qtyInc: 'Increase quantity',kitUpsellTitle: 'Not sure yet? Try 6 × 5 ML for 450 EGP',kitUpsellBody: 'Full 450 EGP credited toward your next 100 ML bottle.',kitUpsellBtn: 'Build Discovery Kit (450 EGP)',boxUpsellTitle: 'Upgrade to The ' + CONFIG.brandName + ' Box (3 × 100 ML — 2,450 EGP)',boxUpsellBody: 'Pick any 3 full bottles for 2,450 EGP and save 400–1,300 EGP depending on your picks.',boxUpsellBtn: 'Build The Box',copied: 'Order details copied!',copyBtn: 'Copy Order Details',errName: 'Please enter your full name.',errPhone: 'Enter a valid Egypt WhatsApp number (e.g. 01012345678).',errGov: 'Please select your governorate.',errAddr: 'Please enter your street address and building/apartment.',errLandmark: 'Please enter the nearest landmark for the courier.',pause: 'Pause',play: 'Play',added: 'Added to bag',noResults: 'No matching scents found. Try a designer name (e.g. Sauvage, Aventus, Layton) or note (Vanilla, Cinnamon).',saveDynamic: 'You save {save} EGP vs. buying these {n} individually ({sum} EGP).',saveRange: 'Select {rem} more bottle(s) — save {range} EGP depending on your {n} picks.',kitRem: 'Choose any {n} fragrances. You can repeat a scent.',kitDone: 'All {n} scents selected — ready to add to bag ({price} EGP).',testerRem: 'Choose {n} fragrances for your {size} set. Repeats are welcome.',testerDone: 'All {n} scents selected — ready to add to bag ({size} · {price} EGP).',allScentsShown: 'Showing {n} of {total} scents',cartPill: 'Bag ({n}) · {total} EGP',picksLabel: 'Picks'
},ar: {currency: 'ج.م',emptyCart: 'حقيبة التسوق فارغة. تصفح الـ ١٥ عطر أو ابدأ بمجموعة التجربة بـ ٤٥٠ ج.م.',freeShipUnlocked: 'تم تفعيل الشحن المجاني لجميع محافظات مصر!',freeShipAway: 'أضف منتجات بقيمة {amt} ج.م للحصول على شحن مجاني.',shippingFree: 'مجاني',remove: 'حذف',qtyDec: 'تقليل الكمية',qtyInc: 'زيادة الكمية',kitUpsellTitle: 'محتار تختار إيه؟ جرّب ٦ عينات × ٥ مل بـ ٤٥٠ ج.م',kitUpsellBody: 'رصيد ٤٥٠ ج.م بالكامل يُخصم من طلبك القادم لزجاجة ١٠٠ مل.',kitUpsellBtn: 'كوّن مجموعة التجربة (٤٥٠ ج.م)',boxUpsellTitle: 'وفّر مع بوكس ' + CONFIG.brandName + ' (٣ × ١٠٠ مل — ٢,٤٥٠ ج.م)',boxUpsellBody: 'اختر أي ٣ زجاجات ١٠٠ مل بـ ٢,٤٥٠ ج.م ووفّر من ٤٠٠ إلى ١,٣٠٠ ج.م حسب اختياراتك.',boxUpsellBtn: 'كوّن البوكس',copied: 'تم نسخ تفاصيل الطلب!',copyBtn: 'نسخ تفاصيل الطلب',errName: 'يرجى إدخال الاسم بالكامل.',errPhone: 'يرجى إدخال رقم واتساب مصري صحيح (مثال: 01012345678).',errGov: 'يرجى اختيار المحافظة.',errAddr: 'يرجى إدخال العنوان بالتفصيل (الشارع، العمارة، الشقة).',errLandmark: 'يرجى إدخال أقرب معلم مشهور لمساعدة المندوب.',pause: 'إيقاف',play: 'تشغيل',added: 'تمت الإضافة للحقيبة',noResults: 'لم نجد عطراً مطابقاً. جرّب البحث باسم براند (سوفاج، أفينتوس، لايتون) أو نوتة (فانيليا، عود).',saveDynamic: 'وفّرت {save} ج.م مقارنة بشراء الـ {n} عطور منفردة ({sum} ج.م).',saveRange: 'فاضل {rem} من {n} — وفّر {range} ج.م حسب اختياراتك.',kitRem: 'فاضل {rem} من {n} لإكمال مجموعة التجربة (٥ مل لكل عطر).',kitDone: 'تم اختيار الـ {n} عطور — جاهز للإضافة للحقيبة ({price} ج.م).',testerRem: 'فاضل {rem} من {n} لإكمال باكدج التيستر ({size} · {price} ج.م).',testerDone: 'تم اختيار الـ {n} عطور — جاهز للإضافة للحقيبة ({size} · {price} ج.م).',allScentsShown: 'عرض {n} من {total} عطر',cartPill: 'الحقيبة ({n}) · {total} ج.م',picksLabel: 'الاختيارات'
}};var T = I18N[LANG] || I18N.en;function fmt(num) {return Number(num || 0).toLocaleString('en-US');}function escapeHtml(str) {return String(str == null ? '' : str)
.replace(/&/g, '&amp;')
.replace(/</g, '&lt;')
.replace(/>/g, '&gt;')
.replace(/"/g, '&quot;')
.replace(/'/g, '&#39;');}window.__ANALYTICS_LOG__ = [];window.trackEvent = function (name, payload) {var entry = { event: name, payload: payload || {}, ts: Date.now() };window.__ANALYTICS_LOG__.push(entry);var a = CONFIG.analytics || {};if (a.ga4Id && typeof window.gtag === 'function') {window.gtag('event', name, payload || {});}if (a.metaPixelId && typeof window.fbq === 'function') {window.fbq('trackCustom', name, payload || {});}if (a.tiktokPixelId && window.ttq && typeof window.ttq.track === 'function') {window.ttq.track(name, payload || {});}};var AR_INTENT_MAP = {'رجالي': 'him','حريمي': 'unisex','نسائي': 'unisex','يونيسكس': 'unisex','للجنسين': 'unisex','شتوي': 'winter','صيفي': 'summer','فريش': 'fresh','عود': 'oud','شغل':'office','للشغل':'office','مناسبات':'formal','خشبي': 'woody','سويت': 'gourmand','حلو': 'gourmand','فانيليا': 'vanilla','زهري': 'floral','ورد': 'floral','عنبر': 'amber','ثابت': 'winter','فواح': 'winter','savage': 'sauvage','sauvge': 'sauvage','sauvag': 'sauvage','women': 'unisex','woman': 'unisex','female': 'unisex','her': 'unisex','ladies': 'unisex','sweet': 'gourmand','sugary': 'gourmand','clean': 'fresh','daily': 'fresh','everyday': 'fresh','strong': 'winter','beast': 'winter','intense': 'winter','warm': 'amber','cozy': 'amber','date': 'date night','night': 'winter','opium': 'vanilla','ysl': 'vanilla'
};
var SEARCH_STOPWORDS = { 'something': 1, 'for': 1, 'a': 1, 'an': 1, 'the': 1, 'scent': 1, 'perfume': 1, 'fragrance': 1, 'like': 1, 'similar': 1, 'to': 1, 'best': 1, 'good': 1, 'عطر': 1, 'برفان': 1, 'عايز': 1, 'محتاج': 1, 'حاجة': 1 };function normalizeText(str) {return westernDigits(str || '')
.toLowerCase()
.replace(/[\u064B-\u065F\u0670]/g, '')
.replace(/[أإآ]/g, 'ا')
.replace(/ة/g, 'ه')
.replace(/ى/g, 'ي')
.replace(/[^\w\u0600-\u06FF\s-]/g, ' ')
.replace(/\s+/g, ' ')
.trim();}var catalogCache = null;var catalogPromise = null;function loadCatalog() {if (catalogCache) return Promise.resolve(catalogCache);if (!catalogPromise) {catalogPromise = fetch(ROOT + 'assets/catalog.json?v=essence-1')
.then(function (r) { if (!r.ok) throw new Error("Catalog unavailable"); return r.json(); })
.then(function (data) {catalogCache = Array.isArray(data) ? data : [];return catalogCache;})
.catch(function () { catalogPromise = null; return []; });}return catalogPromise;}function productUrl(item) {if (LANG === 'ar' && item.hasAr) {return ROOT + 'ar/perfumes/' + item.id + '/';}return ROOT + 'perfumes/' + item.id + '/';}function imgUrl(relPath) {if (!relPath) return '';if (relPath.indexOf('http') === 0 || relPath.indexOf('data:') === 0) return relPath;return ROOT + relPath.replace(/^\.?\//, '');}var activeDialog = null;var lastTrigger = null;function getFocusable(container) {return Array.prototype.slice.call(
container.querySelectorAll(
'a[href], summary, button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
)
).filter(function (el) {return el.offsetParent !== null;});}function openDialog(id, triggerEl) {var backdrop = document.getElementById(id);if (!backdrop) return;if (activeDialog && activeDialog !== backdrop) {activeDialog.hidden = true;}if (!activeDialog) lastTrigger = triggerEl || document.activeElement;activeDialog = backdrop;
if (id === 'menu-dialog') {
  var offers = backdrop.querySelector('.menu-offers');
  if (offers) offers.open = false;
}
backdrop.hidden = false;document.body.classList.add('modal-open');var drawerBody = backdrop.querySelector('.drawer-body');if (drawerBody) drawerBody.scrollTop = 0;var focusables = getFocusable(backdrop);if (focusables.length) {focusables[0].focus({preventScroll:true});}}function closeDialog(backdrop) {var target = backdrop || activeDialog;if (!target) return;target.hidden = true;if (activeDialog === target) {activeDialog = null;}document.body.classList.remove('modal-open');if (lastTrigger && typeof lastTrigger.focus === 'function') {lastTrigger.focus();}lastTrigger = null;}document.addEventListener('keydown', function (e) {if (!activeDialog) return;if (e.key === 'Escape') {e.preventDefault();closeDialog(activeDialog);return;}if (e.key === 'Tab') {var focusables = getFocusable(activeDialog);if (!focusables.length) return;var first = focusables[0];var last = focusables[focusables.length - 1];if (e.shiftKey && (document.activeElement === first || !focusables.includes(document.activeElement))) {e.preventDefault();last.focus();} else if (!e.shiftKey && document.activeElement === last) {e.preventDefault();first.focus();}}});document.addEventListener('click', function (e) {var openBtn = e.target.closest('[data-open-dialog]');if (openBtn) {var dlgId = openBtn.getAttribute('data-open-dialog');if (dlgId === 'cart-dialog') renderCart();if (dlgId === 'checkout-dialog') openCheckoutView();if (dlgId === 'search-dialog') {openDialog(dlgId, openBtn);var inp = document.getElementById('modal-search-input');if (inp) setTimeout(function () { inp.focus(); }, 20);loadCatalog().then(function () { runModalSearch(); });return;}openDialog(dlgId, openBtn);return;}var closeBtn = e.target.closest('[data-close-dialog]');if (closeBtn) {closeDialog(closeBtn.closest('.drawer-backdrop'));return;}if (e.target.classList && e.target.classList.contains('drawer-backdrop')) {closeDialog(e.target);}});
function westernDigits(value) {
  return String(value).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
}
function sizeLabel(size) {
  var value = westernDigits(size).replace(/مل/g, 'ML');
  return LANG === 'ar' ? value.replace(/ML/g, 'مل') : value;
}
function localizeItem(item) {
  if (item.img && item.img.includes('assets/duom/')) {
    var file = {'duom-box':'box', 'tester-kit':'discovery', 'tester-bundle-6':'testers'}[item.id] || item.id;
    item.img = 'assets/essence/' + file + '.webp';
  }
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
});renderCart();}
function money(value) {
  return fmt(value) + ' ' + T.currency;
}

// Render the same line items in the editable bag and read-only review.
function bagLine(item, index, editable) {
  var name = escapeHtml(item.name);
  var quantity = Number(item.qty) || 1;
  var picks = item.picks && item.picks.length
    ? '<p class="cart-picks">' + escapeHtml(item.picks.join(LANG === 'ar' ? '، ' : ', ')) + '</p>' : '';
  var controls = editable ?
    '<div class="cart-qty-row"><div class="qty-controls">' +
    '<button type="button" class="qty-btn" data-cart-dec="' + index + '" aria-label="' + T.qtyDec + ' ' + name + '">−</button>' +
    '<span class="qty-val">' + quantity + '</span>' +
    '<button type="button" class="qty-btn" data-cart-inc="' + index + '" aria-label="' + T.qtyInc + ' ' + name + '">+</button></div>' +
    '<button type="button" class="cart-remove" data-cart-rm="' + index + '" aria-label="' + T.remove + ' ' + name + '">' + T.remove + '</button></div>' : '';
  return '<div class="cart-item">' +
    '<img class="cart-item-img" src="' + escapeHtml(imgUrl(item.img)) + '" alt="" width="84" height="104">' +
    '<div><div class="cart-item-title"><strong>' + name + '</strong><bdi>' + money(item.price * quantity) + '</bdi></div>' +
    '<div class="cart-item-meta">' + escapeHtml(sizeLabel(item.size)) +
    (editable ? '' : ' · ' + (LANG === 'ar' ? 'الكمية ' : 'Qty ') + quantity) + '</div>' + picks + controls + '</div></div>';
}

function totals(prefix, stats) {
  document.getElementById(prefix + '-subtotal').textContent = money(stats.subtotal);
  document.getElementById(prefix + '-shipping').textContent = stats.freeShip ? T.shippingFree : money(stats.shipping);
  document.getElementById(prefix + '-total').textContent = money(stats.total);
}

function renderCart() {
  var cart = getCart();
  var stats = cartStats(cart);
  updateCartBadges(cart);
  var body = document.getElementById('cart-drawer-body');
  var footer = document.getElementById('cart-drawer-footer');
  var store = ROOT + (LANG === 'ar' ? 'ar/' : '');
  document.querySelector('[data-bag-quantity]').textContent = '(' + stats.count + ')';
  footer.hidden = !cart.length;
  if (!cart.length) {
    body.innerHTML = '<div class="empty-bag"><img width="1280" height="512" src="' + ROOT +
      'assets/essence/discovery.webp" alt=""><p>' + escapeHtml(T.emptyCart) + '</p>' +
      '<a class="btn btn-primary" href="' + store + 'perfumes/tester-kit/">' + escapeHtml(T.kitUpsellBtn) + '</a>' +
      '<a class="collection-link" href="' + store + 'collections/">' + (LANG === 'ar' ? 'تصفّح كل العطور' : 'Explore all scents') + '</a></div>';
    return;
  }
  var pct = Math.min(100, Math.floor(stats.subtotal / CONFIG.freeShipThreshold * 100));
  var shipText = stats.freeShip ? T.freeShipUnlocked : T.freeShipAway.replace('{amt}', fmt(stats.remainingForFree));
  body.innerHTML = '<div class="ship-progress">' + escapeHtml(shipText) +
    '<div class="ship-bar-track" aria-hidden="true"><div class="ship-bar-fill" style="width:' + pct + '%"></div></div></div>' +
    cart.map(function (item, i) { return bagLine(item, i, true); }).join('');
  if (stats.single100Count >= 2 && !stats.hasBox) {
    body.insertAdjacentHTML('beforeend', '<div class="upsell-card"><strong>' + escapeHtml(T.boxUpsellTitle) +
      '</strong><span>' + escapeHtml(T.boxUpsellBody) + '</span><a class="collection-link" href="' + store +
      'perfumes/duom-box/">' + escapeHtml(T.boxUpsellBtn) + '</a></div>');
  } else if (!stats.hasKit) {
    body.insertAdjacentHTML('beforeend', '<a class="bag-offer" href="' + store + 'perfumes/tester-kit/">' +
      '<img src="' + ROOT + 'assets/essence/discovery.webp" width="621" height="621" alt=""><span><strong>' +
      escapeHtml(T.kitUpsellTitle) + '</strong><small>' + escapeHtml(T.kitUpsellBody) + '</small></span></a>');
  }
  totals('cart', stats);
}

document.addEventListener('click', function (e) {
  var control = e.target.closest('[data-cart-dec], [data-cart-inc], [data-cart-rm]');
  if (control) {
    var action = control.hasAttribute('data-cart-inc') ? 'inc' : control.hasAttribute('data-cart-dec') ? 'dec' : 'rm';
    var index = Number(control.getAttribute('data-cart-' + action));
    var cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += action === 'inc' ? 1 : -1;
    if (action === 'rm' || cart[index].qty < 1) cart.splice(index, 1);
    saveCart(cart);
    renderCart();
    var stats = cartStats(cart);
    document.getElementById('cart-feedback').textContent = cart.length
      ? (LANG === 'ar' ? 'عدد المنتجات ' : 'Items ') + stats.count + (LANG === 'ar' ? '، الإجمالي ' : ', total ') + money(stats.total)
      : T.emptyCart;
    var next = document.querySelector('[data-cart-' + action + '="' + Math.min(index, cart.length - 1) + '"]');
    (next || document.querySelector('#cart-dialog [data-close-dialog]')).focus({preventScroll:true});
    return;
  }
  var quickAdd = e.target.closest('[data-quick-add]');if (quickAdd) {var item = {id: quickAdd.getAttribute('data-id'),name: quickAdd.getAttribute('data-name'),size: quickAdd.getAttribute('data-size') || '100 ML',price: Number(quickAdd.getAttribute('data-price')) || 0,img: quickAdd.getAttribute('data-img') || '',qty: 1
};addToCart(item, quickAdd.getAttribute('data-source') || 'card');openDialog('cart-dialog', quickAdd);}});
function orderMessage(cart, stats, customer) {
  var ar = LANG === 'ar';
  var lines = [ar ? 'حقيبة إيسنس' : 'ESSENCE shopping bag'];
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
  var ar = LANG === 'ar';
  var message = orderMessage(cart, stats, customer);
  var link = document.getElementById('confirm-wa-link');
  var pre = document.getElementById('confirm-order-text');
  var copy = document.getElementById('confirm-copy-btn');
  var feedback = document.querySelector('.copy-feedback');
  var notice = document.querySelector('.review-notice');
  document.getElementById('review-items').innerHTML = cart.map(function (item, i) {
    return bagLine(item, i, false);
  }).join('');
  totals('review', stats);
  document.getElementById('checkout-form-wrap').hidden = true;
  document.getElementById('checkout-confirm-wrap').hidden = false;
  document.getElementById('review-actions').hidden = false;
  pre.textContent = message;
  pre.dir = ar ? 'rtl' : 'ltr';
  pre.hidden = !customer;
  feedback.textContent = '';
  link.hidden = !CONFIG.whatsappNumber || !customer;
  link.removeAttribute('href');
  if (!link.hidden) {
    notice.textContent = ar ? 'راجع البيانات قبل الإرسال عبر واتساب.' : 'Review your details before sending on WhatsApp.';
    link.href = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
    link.onclick = function () {
      window.trackEvent('whatsapp_click', { placement: 'checkout', cart_value: stats.total, item_count: stats.count });
    };
  }
  copy.onclick = async function () {
    try {
      await navigator.clipboard.writeText(message);
      feedback.textContent = ar ? 'تم نسخ ملخص الحقيبة' : 'Bag summary copied';
    } catch (error) {
      pre.hidden = false;
      pre.focus();
      var range = document.createRange();
      range.selectNodeContents(pre);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      feedback.textContent = ar ? 'انسخ النص المحدد' : 'Copy the selected text';
    }
  };
  document.getElementById('summary-heading').focus();
}
function openCheckoutView() {
  document.getElementById('review-actions').hidden = true;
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
{ el: nameEl, errId: 'err-co-name', ok: nameEl.value.trim().length >= 2, msg: T.errName },{ el: phoneEl, errId: 'err-co-phone', ok: /^(\+?20)?0?1[0125]\d{8}$/.test(westernDigits(phoneEl.value).replace(/[\s-]/g, '')), msg: T.errPhone },{ el: govEl, errId: 'err-co-gov', ok: govEl.value.trim().length > 0, msg: T.errGov },{ el: addrEl, errId: 'err-co-address', ok: addrEl.value.trim().length >= 5, msg: T.errAddr },{ el: lmEl, errId: 'err-co-landmark', ok: true, msg: T.errLandmark }];var summary = document.getElementById('form-errors');
if (!summary) {
  summary = document.createElement('div');
  summary.id = 'form-errors';
  summary.tabIndex = -1;
  coForm.prepend(summary);
}
summary.replaceChildren();
var firstBad = null;fields.forEach(function (f) {var errNode = document.getElementById(f.errId);if (!f.ok) {f.el.setAttribute('aria-invalid', 'true');if (errNode) errNode.textContent = f.msg;f.el.setAttribute('aria-describedby',f.errId);
var error = document.createElement('a');
error.href = '#' + f.el.id;
error.textContent = f.msg;
error.onclick = function (event) { event.preventDefault(); f.el.focus(); };
summary.append(error);
if (!firstBad) firstBad = f.el;} else {f.el.removeAttribute('aria-invalid');if (errNode) errNode.textContent = '';}});summary.hidden = !firstBad;
if (firstBad) {summary.focus();return;}var stats = cartStats(cart);var customer = {name: nameEl.value.trim(),phone: westernDigits(phoneEl.value.trim()),gov: govEl.value.trim(),address: addrEl.value.trim(),landmark: lmEl.value.trim()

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

// Connect the three ingredient previews to their matching note panels.
pdpRoot.querySelectorAll('[data-note-stage]').forEach(function (preview) {
  preview.addEventListener('click', function () {
    var tab = document.getElementById('tab-' + preview.dataset.noteStage);
    tab.click();
    tab.focus({preventScroll: true});
    var panel = document.getElementById(tab.getAttribute('aria-controls'));
    var first = panel.querySelector('.note-btn');
    if (first && first.getAttribute('aria-expanded') !== 'true') first.click();
    tab.closest('.olfactory-studio').scrollIntoView({block:'start'});
  });
});

var pickerSearch = document.getElementById('picker-search');
if (pickerSearch) {
  var choices = Array.from(pdpRoot.querySelectorAll('.picker-item'));
  var searchKeys = choices.map(function (choice) {
    return normalizeText(choice.innerText + ' ' + (CONFIG.productNames[choice.dataset.pickId] || []).join(' '));
  });
  var searchChoices = function () {
    var query = normalizeText(pickerSearch.value);
    var visible = 0;
    choices.forEach(function (choice, i) {
      choice.hidden = !searchKeys[i].includes(query);
      if (!choice.hidden) visible++;
    });
    document.getElementById('picker-empty').hidden = visible !== 0;
    pdpRoot.querySelector('.picker-grid').scrollTop = 0;
  };
  pickerSearch.addEventListener('input', searchChoices);
}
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
  var control = pickerMode ? pdpRoot.querySelector('.picker-item:not([hidden])') || pickerSearch : pdpRoot.querySelector('.size-pill.is-active');
  if (control) { control.focus({preventScroll:true}); control.scrollIntoView({block:'center'}); }
});
var targetCount = Number(pdpRoot.getAttribute('data-pick-count')) || (pickerMode === 'box' ? 3 : ((pickerMode === 'kit' || pickerMode === 'tester-bundle') ? 6 : 0));var bundlePrice = Number(pdpRoot.getAttribute('data-bundle-price')) || currentPrice || 2450;var savingsRange = pdpRoot.getAttribute('data-savings-range') || '400–1,300';pdpRoot.querySelectorAll('.size-pill').forEach(function (btn) {btn.addEventListener('click', function () {currentSize = btn.getAttribute('data-size');currentPrice = Number(btn.getAttribute('data-price')) || 0;currentMl = Number(btn.getAttribute('data-ml')) || 100;if (pickerMode === 'tester-bundle') {bundlePrice = currentPrice;}var sp = Number(btn.getAttribute('data-sprays')) || (currentMl * 10);if (priceDisplay) priceDisplay.textContent = fmt(currentPrice) + ' ' + T.currency;if (spraysDisplay) spraysDisplay.textContent = '~' + fmt(sp) + (LANG === 'ar' ? ' رشة' : ' sprays');if (unitDisplay && currentMl > 0) {unitDisplay.textContent = (currentPrice / currentMl).toFixed(2) + ' ' + T.currency + (LANG === 'ar' ? ' / مل' : ' / ml');}pdpRoot.querySelectorAll('.size-pill').forEach(function (b) {b.classList.remove('is-active');b.setAttribute('aria-pressed', 'false');});btn.classList.add('is-active');btn.setAttribute('aria-pressed', 'true');if (pickerMode) {renderPickerState();} else {syncSelection();}});});syncSelection();function renderPickerState() {syncSelection();var listEl = document.getElementById('picker-selected-list');var statusEl = document.getElementById('picker-status');var testerStatusEl = document.getElementById('picker-status-tester');var savingsEl = document.getElementById('picker-savings');var countEl = document.getElementById('picker-count-label');if (countEl) countEl.textContent = pickProgress();if (listEl) {listEl.innerHTML = selectedPicks.map(function (p, i) {return '<span class="picker-tag">' + escapeHtml(p.name) +
'<button type="button" data-pick-rm="' + i + '" aria-label="' + T.remove + ' ' + escapeHtml(p.name) + '">×</button></span>';}).join('');}pdpRoot.querySelectorAll('.picker-item').forEach(function (btn) {var pid = btn.getAttribute('data-pick-id');var cnt = selectedPicks.filter(function (x) { return x.id === pid; }).length;btn.classList.toggle('is-selected', cnt > 0);var badge = btn.querySelector('.picker-count');if (badge) {badge.textContent = cnt > 0 ? String(cnt) : '+';}});var rem = targetCount - selectedPicks.length;if (pickerMode === 'box' && savingsEl) {if (rem === 0) {var sum = selectedPicks.reduce(function (acc, x) { return acc + x.price; }, 0);var save = Math.max(0, sum - bundlePrice);savingsEl.textContent = T.saveDynamic.replace('{save}', fmt(save)).replace('{sum}', fmt(sum)).replace('{n}', pickNumber(targetCount));} else {savingsEl.textContent = T.saveRange.replace('{rem}', pickNumber(rem)).replace('{range}', savingsRange).replace('{n}', pickNumber(targetCount));}}if (pickerMode === 'kit' && statusEl) {statusEl.textContent = rem === 0 ? T.kitDone.replace('{n}', pickNumber(targetCount)).replace('{price}', fmt(bundlePrice)) : T.kitRem.replace('{rem}', pickNumber(rem)).replace('{n}', pickNumber(targetCount));}if (pickerMode === 'tester-bundle' && testerStatusEl) {testerStatusEl.textContent = rem === 0 ? T.testerDone.replace('{n}', pickNumber(targetCount)).replace('{size}', currentSize).replace('{price}', fmt(currentPrice)) : T.testerRem.replace('{rem}', pickNumber(rem)).replace('{n}', pickNumber(targetCount)).replace('{size}', currentSize).replace('{price}', fmt(currentPrice));}var ready = rem === 0;
  pdpRoot.querySelector('.picker-meter span').style.width = (100 * selectedPicks.length / targetCount) + '%';
  choices.forEach(function (choice) { choice.setAttribute('aria-disabled', String(ready)); });
  pickerSearch.disabled = ready;
  if (ready && pickerSearch.value) { pickerSearch.value = ''; searchChoices(); }
  document.querySelectorAll('[data-pdp-atc], [data-pdp-wa]').forEach(function (b) {b.disabled = !ready;});}if (pickerMode) {pdpRoot.querySelectorAll('.picker-item').forEach(function (btn) {btn.addEventListener('click', function () {if (selectedPicks.length >= targetCount) return;selectedPicks.push({id: btn.getAttribute('data-pick-id'),name: btn.getAttribute('data-pick-name'),price: Number(btn.getAttribute('data-pick-price')) || 0
});renderPickerState();});});pdpRoot.addEventListener('click', function (e) {var rm = e.target.closest('[data-pick-rm]');if (rm) {var removed = selectedPicks.splice(Number(rm.getAttribute('data-pick-rm')), 1)[0];
  renderPickerState();
  pickerSearch.value = '';
  searchChoices();
  var original = choices.find(function (choice) { return choice.dataset.pickId === removed.id; });
  if (original) original.focus();}});renderPickerState();}function commitPdpAdd(source, openCheckoutAfter) {if (pickerMode && selectedPicks.length < targetCount) return;addToCart({id: pId,name: pName,size: currentSize,price: currentPrice,img: pImg,qty: 1,picks: pickerMode ? selectedPicks.map(function (x) { return x.name; }) : []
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
  tab.addEventListener('click', function () {var targetId = tab.getAttribute('aria-controls');tabs.forEach(function (t) { t.tabIndex = -1; t.setAttribute('aria-selected', 'false'); });tab.tabIndex = 0; tab.setAttribute('aria-selected', 'true');panels.forEach(function (p) {p.hidden = p.id !== targetId;});});});pdpRoot.querySelectorAll('.note-btn').forEach(function (btn) {btn.addEventListener('click', function () {var panel = btn.closest('.olfactory-panel');var dossier = panel ? panel.querySelector('.note-dossier') : null;if (!dossier) return;var wasOpen = btn.getAttribute('aria-expanded') === 'true';panel.querySelectorAll('.note-btn').forEach(function (b) {b.setAttribute('aria-expanded', 'false');});if (wasOpen) {dossier.hidden = true;return;}btn.setAttribute('aria-expanded', 'true');var title = btn.getAttribute('data-note-name') || '';var cat = btn.getAttribute('data-note-cat') || '';var desc = btn.getAttribute('data-note-desc') || '';var nImg = btn.getAttribute('data-note-img') || '';var imgHtml = nImg ? '<img class="note-dossier-img" src="' + escapeHtml(nImg) + '" alt="' + escapeHtml(title) + '" width="64" height="64">' : '';dossier.innerHTML = imgHtml + '<div><h3>' + escapeHtml(title) + (cat ? ' · ' + escapeHtml(cat) : '') + '</h3><p>' + escapeHtml(desc) + '</p></div>';dossier.hidden = false;});});}var heroEl = document.getElementById('hero-carousel');if (heroEl) {var slides = heroEl.querySelectorAll('.hero-slide');var dots = heroEl.querySelectorAll('.hero-dot');var pauseBtn = document.getElementById('hero-pause-btn');var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;var slideIdx = 0;var paused = reduceMotion;var timer = null;function showSlide(n) {slideIdx = (n + slides.length) % slides.length;slides.forEach(function (s, i) { s.classList.toggle('is-active', i === slideIdx); });dots.forEach(function (d, i) { d.setAttribute('aria-selected', i === slideIdx ? 'true' : 'false'); });}function syncPauseBtn() {if (!pauseBtn) return;pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');pauseBtn.textContent = paused ? ('▶ ' + T.play) : ('❚❚ ' + T.pause);}function startTimer() {stopTimer();if (paused || slides.length < 2 || document.hidden) return;timer = setInterval(function () { showSlide(slideIdx + 1); }, 6500);}function stopTimer() {if (timer) { clearInterval(timer); timer = null; }}dots.forEach(function (dot, i) {dot.addEventListener('click', function () {showSlide(i);startTimer();});});if (pauseBtn) {pauseBtn.addEventListener('click', function () {paused = !paused;syncPauseBtn();if (paused) stopTimer(); else startTimer();});}document.addEventListener('visibilitychange', function () {if (document.hidden) stopTimer(); else startTimer();});syncPauseBtn();startTimer();}function matchCatalog(items, rawQuery) {
  var q = normalizeText(rawQuery);
  if (!q) return items.slice(0, 8);
  var phraseMap = { 'long lasting': 'long lasting', 'black opium': 'vanilla', 'something sweet': 'gourmand', 'for women': 'unisex', 'for her': 'unisex', 'date night': 'date night' };
  var mapped = phraseMap[q] || AR_INTENT_MAP[q] || q;
  var tokens = q.split(' ').filter(function (tk) { return tk && !SEARCH_STOPWORDS[tk]; });
  if (!tokens.length) tokens = q.split(' ').filter(Boolean);
  return items.filter(function (p) {
    var hay = normalizeText([
      p.name, p.arName, p.inspired, p.arInspired, p.family, p.gender,
      p.mood, p.arMood, p.seasonTag, p.arSeasonTag,
      (p.occasions || []).join(' '),
      (p.aliases || []).join(' '),
      (p.arAliases || []).join(' '),
      (p.notes || []).join(' ')
    ].join(' '));
    if (hay.includes(q) || hay.includes(mapped)) return true;
    return tokens.every(function (tk) {
      var m = AR_INTENT_MAP[tk] || tk;
      return hay.indexOf(tk) !== -1 || hay.indexOf(m) !== -1;
    });
  });
}
function noResultsHtml(hasCatalog) {
  var msg = hasCatalog ? T.noResults : (LANG === 'ar' ? 'تعذر تحميل العطور. حاول تاني.' : 'Unable to load scents. Please try again.');
  var quizCta = LANG === 'ar'
    ? '<div class="search-quiz-fallback"><span>مش متأكد تكتب إيه؟ خلينا نرشّحلك ٣ عطور مناسبة ليك في ٣٠ ثانية.</span><button type="button" class="btn btn-primary btn-sm" data-open-finder>ابدأ اختبار اختيار العطر ←</button></div>'
    : '<div class="search-quiz-fallback"><span>Not sure what to search for? Answer 3 quick questions and we’ll match you to 3 scents.</span><button type="button" class="btn btn-primary btn-sm" data-open-finder>Take the 30-sec Scent Quiz →</button></div>';
  return '<p class="text-muted">' + escapeHtml(msg) + '</p>' + (hasCatalog ? quizCta : '');
}
var searchTimer = null;function runModalSearch() {var inp = document.getElementById('modal-search-input');var out = document.getElementById('modal-search-results');if (!inp || !out) return;var q = inp.value.trim();loadCatalog().then(function (items) {if (inp.value.trim() !== q) return;var hits = matchCatalog(items, q);clearTimeout(searchTimer);if (q.length >= 2) {searchTimer = setTimeout(function () {window.trackEvent('search', { search_term: q, result_count: hits.length });}, 500);}if (!hits.length) {out.innerHTML = noResultsHtml(items.length > 0);return;}out.innerHTML = hits.slice(0, 10).map(function (p) {var title = LANG === 'ar' && p.arName ? p.arName : p.name;var insp = LANG === 'ar' && p.arInspired ? p.arInspired : p.inspired;var season = LANG === 'ar' ? (p.arSeasonTag || '') : (p.seasonTag || '');return '<a class="search-result-item" href="' + escapeHtml(productUrl(p)) + '">' +
'<img class="search-result-thumb" src="' + escapeHtml(imgUrl(p.img)) + '" alt="' + escapeHtml(title) + '" width="52" height="52" loading="lazy">' +
'<div><strong>' + escapeHtml(title) + '</strong>' +
'<div class="cart-item-meta">' + escapeHtml(insp || '') + ' · ' + fmt(p.price) + ' ' + escapeHtml(T.currency) + '</div>' +
(season ? '<div class="cart-item-meta" style="color:var(--gold);">' + escapeHtml(season) + '</div>' : '') +
'</div></a>';}).join('');});}var modalSearchInput = document.getElementById('modal-search-input');if (modalSearchInput) {modalSearchInput.addEventListener('input', runModalSearch);}document.querySelectorAll('[data-search-chip]').forEach(function (chip) {chip.addEventListener('click', function () {var val = chip.getAttribute('data-search-chip');var targetId = chip.getAttribute('data-search-target') || 'modal-search-input';var inp = document.getElementById(targetId);if (inp) {inp.value = val;inp.dispatchEvent(new Event('input', { bubbles: true }));}});});var inlineSearch = document.getElementById('inline-twin-search');var inlineResults = document.getElementById('inline-twin-results');if (inlineSearch) {var applyInline = function () {var q = inlineSearch.value.trim();var rows = document.querySelectorAll('[data-dupe-row]');if (rows.length) {var normQ = normalizeText(q);var mapped = AR_INTENT_MAP[normQ] || normQ;var visible = 0;rows.forEach(function (row) {var hay = normalizeText(row.getAttribute('data-search-hay') || row.textContent);var ok = !normQ || hay.indexOf(normQ) !== -1 || hay.indexOf(mapped) !== -1;row.hidden = !ok;if (ok) visible++;});var cnt = document.getElementById('dupe-count');if (cnt) cnt.textContent = String(visible);return;}if (!inlineResults) return;if (!q) {inlineResults.innerHTML = '';inlineResults.hidden = true;return;}loadCatalog().then(function (items) {if (inlineSearch.value.trim() !== q) return;var hits = matchCatalog(items, q);inlineResults.hidden = false;if (!hits.length) {inlineResults.innerHTML = noResultsHtml(items.length > 0);return;}inlineResults.innerHTML = hits.slice(0, 6).map(function (p) {var title = LANG === 'ar' && p.arName ? p.arName : p.name;var insp = LANG === 'ar' && p.arInspired ? p.arInspired : p.inspired;var season = LANG === 'ar' ? (p.arSeasonTag || '') : (p.seasonTag || '');return '<a class="search-result-item" href="' + escapeHtml(productUrl(p)) + '">' +
'<img class="search-result-thumb" src="' + escapeHtml(imgUrl(p.img)) + '" alt="' + escapeHtml(title) + '" width="52" height="52" loading="lazy">' +
'<div><strong>' + escapeHtml(title) + '</strong>' +
'<div class="cart-item-meta">' + escapeHtml(insp || '') + ' · ' + fmt(p.price) + ' ' + escapeHtml(T.currency) + '</div>' +
(season ? '<div class="cart-item-meta" style="color:var(--gold);">' + escapeHtml(season) + '</div>' : '') +
'</div></a>';}).join('');});};inlineSearch.addEventListener('input', applyInline);var params = new URLSearchParams(window.location.search);if (params.get('q')) {inlineSearch.value = params.get('q');applyInline();}}var colGrid = document.getElementById('collection-grid');if (colGrid) {var cards = Array.prototype.slice.call(colGrid.querySelectorAll('.product-card'));var state = { gender: 'all', family: 'all', occasion: 'all', note: 'all', sort: 'featured' };var countNode = document.getElementById('collection-count');function applyCollectionFilters() {var shown = [];cards.forEach(function (card) {var g = card.getAttribute('data-gender') || '';var f = card.getAttribute('data-family') || '';var occ = (card.getAttribute('data-occasions') || '').split(',');var notes = (card.getAttribute('data-notes') || '').toLowerCase();var okG = state.gender === 'all' || g === state.gender;var okF = state.family === 'all' || f === state.family;var okO = state.occasion === 'all' || occ.indexOf(state.occasion) !== -1;var okN = state.note === 'all' || notes.indexOf(state.note.toLowerCase()) !== -1;var visible = okG && okF && okO && okN;card.hidden = !visible;if (visible) shown.push(card);});if (state.sort === 'price-asc') {shown.sort(function (a, b) { return Number(a.getAttribute('data-price')) - Number(b.getAttribute('data-price')); });} else if (state.sort === 'price-desc') {shown.sort(function (a, b) { return Number(b.getAttribute('data-price')) - Number(a.getAttribute('data-price')); });} else {shown.sort(function (a, b) { return Number(a.getAttribute('data-order')) - Number(b.getAttribute('data-order')); });}shown.forEach(function (c) { colGrid.appendChild(c); });document.getElementById('filter-empty').hidden = shown.length > 0;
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
    if (opening) { overlay.hidden = false; overlay.scrollTop = 0; overlay.querySelector('[data-close-notes]').focus(); notesBtn.setAttribute('aria-expanded', 'true'); }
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
/* Show a preview until the shopper picks a family or expands the collection. */
var homeGrid = document.getElementById('home-product-grid');
if (homeGrid && document.getElementById('family-count')) {
  var homeCards = Array.from(homeGrid.querySelectorAll('.product-card'));
  var families = document.querySelectorAll('.family-tab');
  var familyTrack = document.getElementById('family-tabs');
  var familySteps = document.querySelectorAll('[data-family-step]');
  function updateFamilySteps() {
    var position = Math.abs(familyTrack.scrollLeft);
    var end = familyTrack.scrollWidth - familyTrack.clientWidth;
    familySteps[0].disabled = position < 2;
    familySteps[1].disabled = position >= end - 2;
  }
  familySteps.forEach(function (button) {
    button.addEventListener('click', function () {
      var step = families[1].offsetLeft - families[0].offsetLeft;
      familyTrack.scrollBy({
        left: step * Number(button.dataset.familyStep),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    });
  });
  familyTrack.addEventListener('scroll', updateFamilySteps, { passive: true });
  window.addEventListener('resize', updateFamilySteps);
  updateFamilySteps();
  var resetFamily = document.querySelector('[data-home-family="all"]');
  var showAll = document.querySelector('[data-show-all]');
  var resultCount = document.getElementById('family-count');
  var preview = true;
  function filterHome(selected) {
    closeNotes(false);
    var limit = preview && !selected ? 4 : homeCards.length;
    var count = 0;
    families.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button === selected));
    });
    homeCards.forEach(function (card) {
      card.hidden = count >= limit || (!!selected && card.dataset.family !== selected.dataset.homeFamily);
      if (!card.hidden) count++;
    });
    showAll.hidden = !!selected || limit >= homeCards.length;
    resetFamily.hidden = !selected;
    var label = selected ? selected.textContent.trim() : '';
    var number = count.toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en');
    if (!showAll.hidden) {
      resultCount.textContent = LANG === 'ar' ? 'عطور مختارة' : 'Featured fragrances';
    } else if (LANG === 'ar') {
      var amount = count === 2 ? 'عطران' : number + (count > 10 ? ' عطر' : ' عطور');
      resultCount.textContent = (label ? label + ' · ' : '') + amount;
    } else {
      resultCount.textContent = number + (label ? ' ' + label : '') + ' fragrances';
    }
  }
  families.forEach(function (tab) {
    tab.addEventListener('click', function () {
      preview = false;
      filterHome(tab.getAttribute('aria-pressed') === 'true' ? null : tab);
      // Keep the filter controls and the first results together when possible.
      if (homeGrid.getBoundingClientRect().top > window.innerHeight * 0.55) {
        tab.parentElement.scrollIntoView({ block: 'start' });
      }
    });
  });
  resetFamily.addEventListener('click', function () {
    var active = document.querySelector('.family-tab[aria-pressed="true"]');
    filterHome(null);
    if (active) active.focus();
  });
  showAll.addEventListener('click', function () {
    var next = homeGrid.querySelector('.product-card[hidden] a');
    preview = false;
    filterHome(null);
    if (next) next.focus();
  });
  filterHome(null);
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
// Load the bottle sound only when a visitor requests it.
var capButton = document.querySelector('[data-cap-sound]');
var capAudio = document.getElementById('cap-audio');
if (capButton && capAudio && capAudio.canPlayType('audio/mp4')) {
  capButton.hidden = false;
  capButton.addEventListener('click', function () {
    capAudio.currentTime = 0;
    capAudio.play().catch(function () { capButton.hidden = true; });
  });
}

/* Noir / Ivory palette toggle */
var themeBtns = document.querySelectorAll('[data-theme-toggle]');
function syncThemeLabel(theme) {
  var isSand = theme === 'sand';
  themeBtns.forEach(function (btn) {
    btn.setAttribute('aria-pressed', isSand ? 'true' : 'false');
    var lbl = btn.querySelector('[data-theme-label]');
    if (lbl) lbl.textContent = LANG === 'ar' ? (isSand ? 'ليلي' : 'عاجي') : (isSand ? 'Noir' : 'Ivory');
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

/* ==========================================================================
   Priority 2 & 3 Enhancements:
   - Guided 3-Question Scent Finder -> Pre-filled Discovery Kit
   - Bundle Picker 1-Click Editable Presets, ?preselect=, & Richer Tiles
   - Single-Scent PDP Wear Profile, Honest Performance, & Split Meters
   - Site-Wide Product Card Mood / Season / Unisex Hydration
   ========================================================================== */
(function initUxUpgrades() {
  var ar = LANG === 'ar';
  var storePrefix = ROOT + (ar ? 'ar/' : '');

  function byIdMap(items) {
    var map = {};
    items.forEach(function (it) { map[it.id] = it; });
    return map;
  }

  function itemTitle(it) {
    return (ar && it.arName) ? it.arName : it.name;
  }

  // The finder uses only the current catalogue. Keep choices while the tab is open.
  const t = (en, eg) => ar ? eg : en;
  const questions = [
    {key:'vibe', title:t('Which scent draws you in?', 'أنهي ريحة بتشدّك؟'), options:[
      ['fresh', t('Fresh citrus','حمضيات منعشة'), t('Grapefruit & ginger','جريب فروت وزنجبيل'), 'fresh'],
      ['woody', t('Deep woods','أخشاب غنية'), t('Cedar & smoky oud','أرز وعود مدخّن'), 'woody'],
      ['amber', t('Warm amber','عنبر دافي'), t('Saffron & spice','زعفران وتوابل'), 'amber'],
      ['sweet', t('Soft vanilla','فانيليا حلوة'), t('Honey & praline','عسل وبرالين'), 'gourmand']
    ]},
    {key:'occasion', title:t('When will you wear it most?', 'هتلبسه إمتى أكتر؟'), options:[
      ['Work/Office', t('At work','في الشغل'),t('Meetings & everyday wear','اجتماعات ويوم طويل'),'M3 8h18v12H3z M8 8V4h8v4 M3 12q9 5 18 0 M12 13v3'],
      ['Summer', t('Sunny days','في الحرّ'),t('Hot days outdoors','خروجات الصبح والصيف'),'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2'],
      ['Date Night',t('Evenings','بالليل'),t('Dinner & nights out','عشا وسهرات'),'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z M17 3v6m-3-3h6'],
      ['Wedding/Formal',t('Celebrations','في المناسبات'),t('Weddings & formal events','أفراح وحفلات رسمية'),'M3 9l4-5h10l4 5-9 12Z M3 9h18M12 21 8 9l4-5 4 5-4 12']
    ]},
    {key:'intensity', title:t('How much of a trail?', 'تحب فوحانه يكون إزاي؟'), options:[
      [3,t('Subtle','هادي'),t('Up close','اللي قريب منك يلاحظه')],
      [4,t('Noticeable','متوازن'),t('As you walk by','يسيب أثر وإنت ماشي')],
      [5,t('Bold','قوي'),t('A lasting presence','حضوره واضح في المكان')]
    ]}
  ];
  const finderKey = 'essence-finder-v1';
  let answers = {}, step = 0, scents = [], viewVersion = 0;
  try {
    const saved = JSON.parse(sessionStorage.getItem(finderKey));
    if (saved && questions.every(q => q.options.some(o => o[0] === saved[q.key]))) {
      answers = saved;
      step = questions.length;
    }
  } catch (_) {}

  function rememberFinder() {
    try { sessionStorage.setItem(finderKey,JSON.stringify(answers)); } catch (_) {}
  }

  const crumbs = document.querySelector('.breadcrumbs .container');
  if (step === questions.length && crumbs && document.querySelector('#pdp-app')) {
    const resume = document.createElement('button');
    resume.className = 'finder-resume';
    resume.type = 'button';
    resume.setAttribute('data-open-finder','');
    resume.textContent = t('Compare my matches','قارن ترشيحاتي');
    crumbs.appendChild(resume);
  }

  function rankScents() {
    const favourite = scents.find(s => s.id === answers.favourite);
    return scents.map(s => {
      const sameFamily = s.vibe === answers.vibe;
      const occasion = s.occasions.includes(answers.occasion);
      const distance = Math.abs(s.intensity - answers.intensity);
      const affinity = !favourite ? 0 : s === favourite ? 6 :
        (s.vibe === favourite.vibe ? 2 : 0) + Math.min(2, s.notes.filter(n => favourite.notes.includes(n)).length);
      const score = (sameFamily ? 6 : 0) + (occasion ? 4 : 0) + (4 - 2 * distance) + affinity;
      return {s, score, sameFamily, occasion, distance};
    }).sort((a,b) => b.score - a.score || a.distance - b.distance || a.s.price - b.s.price);
  }

  function finderDialog() {
    let dialog = document.getElementById('scent-finder-dialog');
    if (dialog) return dialog;
    dialog = document.createElement('div');
    dialog.id = 'scent-finder-dialog';
    dialog.className = 'drawer-backdrop';
    dialog.hidden = true;
    dialog.setAttribute('role','dialog');
    dialog.setAttribute('aria-modal','true');
    dialog.setAttribute('aria-labelledby','finder-title');
    dialog.innerHTML = `
      <div class="finder-panel">
        <div class="finder-head">
          <button type="button" data-finder-back>${t('Back','رجوع')}</button>
          <h2 id="finder-title">${t('ESSENCE · Scent finder','إيسنس · اكتشف عطرك')}</h2>
          <button type="button" data-close-dialog aria-label="${t('Close','إغلاق')}">
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" stroke="currentColor"><path d="M3 3l14 14M17 3 3 17"/></svg>
          </button>
        </div>
        <div id="finder-body" class="drawer-body"></div>
      </div>`;
    document.body.appendChild(dialog);
    return dialog;
  }

  function optionVisual(q, option) {
    if (q.key === 'vibe') return `<img src="${ROOT}assets/essence/family-${option[3]}.webp" width="180" height="180" alt="">`;
    const art = q.key === 'occasion' ? `<path d="${option[3]}"/>` :
      [3,6,9].map((r,i) => `<circle cx="12" cy="12" r="${r}" opacity="${i < option[0]-2 ? 1 : .18}"/>`).join('');
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`;
  }

  function questionView(q) {
    const last = q.key === 'intensity';
    return `
      <div class="finder-progress" aria-hidden="true">${questions.map((_,i)=>`<i class="${i<=step?'filled':''}"></i>`).join('')}</div>
      <h3 tabindex="-1"><small>${t('Step','الخطوة')} ${(step+1).toLocaleString(ar?'ar-EG':'en')} ${t('of 3','من ٣')}</small>${q.title}</h3>
      <div class="finder-options ${q.key}">
        ${q.options.map((o,i)=>`<button type="button" data-finder-pick="${i}" aria-pressed="${answers[q.key]===o[0]}">
          ${optionVisual(q,o)}<strong>${o[1]}</strong><span>${o[2]}</span></button>`).join('')}
      </div>
      ${last ? `<label class="finder-favourite">${t('Already love a perfume? (optional)','في عطر بتحبّه؟ (اختياري)')}
        <select id="finder-favourite"><option value="">${t('No preference','مش فارقة')}</option>
        ${scents.map(s=>`<option dir="ltr" value="${escapeHtml(s.id)}" ${answers.favourite===s.id?'selected':''}>${escapeHtml(s.inspired)}</option>`).join('')}</select>
      </label>
      <button class="btn btn-primary" data-finder-show ${answers.intensity?'':'disabled'}>${t('See my matches','شوف ترشيحاتي')}</button>`
      : `<p>${t('Choose one to continue','اختار واحدة عشان تكمّل')}</p>`}`;
  }

  function comparisonView() {
    const ranked = rankScents();
    const order = Array.isArray(answers.order) ? answers.order : [];
    if (order.length === ranked.length && ranked.every(x=>order.includes(x.s.id))) {
      ranked.sort((a,b)=>order.indexOf(a.s.id)-order.indexOf(b.s.id));
    } else delete answers.order;
    const top = ranked.slice(0,3);
    const best = top[0];
    const kit = storePrefix+'perfumes/tester-kit/?preselect='+encodeURIComponent(ranked.slice(0,6).map(x=>x.s.id).join(','))+'&from=quiz';
    const reasons = questions.map((q,i)=>[best.sameFamily,best.occasion,!best.distance][i] ?
      q.options.find(o=>o[0]===answers[q.key])[1] : null).filter(Boolean);
    if (best.s.id === answers.favourite) reasons.push(t('Your favourite','عطرك المفضّل'));
    const row = (label,value) => `<tr><th colspan="3">${label}</th></tr><tr>${top.map(({s})=>`<td><span class="sr-only">${label} </span>${escapeHtml(value(s))}</td>`).join('')}</tr>`;
    return `
      <h3 tabindex="-1">${t('Your three matches','أنسب ٣ عطور ليك')}</h3>
      <p>${order.length ? t('Swap any scent to try a different combination.','بدّل أي عطر عشان تجرّب توليفة تانية.') :
        t('Why we picked ','رشّحنا ')+'<b>'+escapeHtml(itemTitle(best.s))+'</b> · '+reasons.join(' · ')}</p>
      <table class="finder-compare" aria-label="${t('Compare fragrances','مقارنة العطور')}">
       <thead><tr>${top.map(({s})=>`<th scope="col"><a href="${escapeHtml(productUrl(s))}"><img src="${escapeHtml(imgUrl(s.img))}" width="130" height="130" alt="">${escapeHtml(itemTitle(s))}</a></th>`).join('')}</tr></thead>
       <tbody>
       ${row(t('Scent','الريحة'),s=>t(s.mood,s.arMood))}
       ${row(t('Wear time on skin','الثبات على البشرة'),s=>t(s.longevity,s.arLongevity).replace(/ on skin| على البشرة/g,''))}
       ${row(t('Projection','الفوحان'),s=>t(s.sillage,s.arSillage).split('·')[0])}
       ${row(t('100 ml','١٠٠ مل'),s=>fmt(s.price)+' '+T.currency)}
       <tr>${top.map(({s},i)=>`<td><button type="button" class="finder-swap" data-finder-swap="${i}" aria-label="${t('Swap ','بدّل ')}${escapeHtml(itemTitle(s))}">${t('Swap','بدّل')}</button></td>`).join('')}</tr>
       </tbody>
      </table>
      <a class="btn btn-primary" data-finder-kit href="${escapeHtml(kit)}">${t('Try all 3 + 3 more · 450 EGP','جرّب التلاتة و٣ كمان بـ ٤٥٠ ج.م')}</a>
      <p>${t('Pick six 5 ml samples. Take 450 EGP off your first 100 ml bottle.','٦ عينات × ٥ مل تقدر تبدّلها. سعر المجموعة بيتخصم من أول زجاجة ١٠٠ مل.')}</p>
      <button class="finder-reset" data-finder-restart>${t('Start again','ابدأ من جديد')}</button>`;
  }

  function renderFinder() {
    const dialog = finderDialog();
    const body = dialog.querySelector('#finder-body');
    const version = ++viewVersion;
    dialog.querySelector('[data-finder-back]').hidden = step === 0;
    function display(markup) {
      body.innerHTML = markup;
      body.scrollTop = 0;
      if (!dialog.hidden) body.querySelector('h3')?.focus({preventScroll:true});
    }
    if (step >= 2 && !scents.length) {
      display(`<p role="status">${t('Loading fragrances…','بنحمّل العطور…')}</p>`);
      loadCatalog().then(items=>{
        if (version !== viewVersion) return;
        scents = items.filter(s=>s.vibe && s.intensity && s.occasions && s.notes);
        if (scents.length < 6) {
          scents = [];
          catalogPromise = catalogCache = null;
          display(`<h3 tabindex="-1">${t('Could not load fragrances','العطور ما اتحمّلتش')}</h3><button class="btn btn-primary" data-finder-retry>${t('Try again','حاول تاني')}</button>`);
        } else renderFinder();
      });
      return;
    }
    display(step < questions.length ? questionView(questions[step]) : comparisonView());
  }

  document.addEventListener('click', function(e) {
    const open = e.target.closest('[data-open-finder]');
    if (open) {
      e.preventDefault();
      finderDialog();
      renderFinder();
      openDialog('scent-finder-dialog',open);
      window.trackEvent('open_scent_finder',{lang:LANG});
      return;
    }
    const pick = e.target.closest('[data-finder-pick]');
    if (pick) {
      const q = questions[step];
      answers[q.key] = q.options[Number(pick.dataset.finderPick)][0];
      if (q.key === 'intensity') {
        pick.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===pick)));
        document.querySelector('[data-finder-show]').disabled = false;
        return;
      }
      step++;
    } else if (e.target.closest('[data-finder-swap]')) {
      const index = Number(e.target.closest('[data-finder-swap]').dataset.finderSwap);
      const order = answers.order ? answers.order.slice() : rankScents().map(x=>x.s.id);
      // Rotate the next candidate into this slot and keep both other choices pinned.
      const next = order.splice(3,1)[0];
      order.push(order[index]);
      order[index] = next;
      answers.order = order;
      rememberFinder();
      const body = document.getElementById('finder-body');
      body.innerHTML = comparisonView();
      body.querySelectorAll('[data-finder-swap]')[index].focus({preventScroll:true});
      return;
    } else if (e.target.closest('[data-finder-show]')) {
      step = questions.length;
      delete answers.order;
      rememberFinder();
      window.trackEvent('scent_finder_complete',{lang:LANG});
    } else if (e.target.closest('[data-finder-back]')) {
      step = Math.max(0,step-1);
    } else if (e.target.closest('[data-finder-restart]')) {
      step = 0;
      answers = {};
      try { sessionStorage.removeItem(finderKey); } catch (_) {}
    } else if (!e.target.closest('[data-finder-retry]')) return;
    renderFinder();
  });
  document.addEventListener('change', e=>{
    if (e.target.id==='finder-favourite') answers.favourite = e.target.value;
  });

  /* 2. Upgrade "Find my scent" / "اختار عطرك" button on homepage to open real Scent Finder */
  document.querySelectorAll('.gallery-more [data-open-dialog="search-dialog"]').forEach(function (btn) {
    btn.removeAttribute('data-open-dialog');
    btn.setAttribute('data-open-finder', '');
  });

  /* Add "Take 30-sec Scent Quiz" next to Browse A-Z Directory in .find-atelier */
  var findAtelier = document.querySelector('.find-atelier');
  if (findAtelier) {
    var dirLink = findAtelier.querySelector('.link-atelier');
    if (dirLink && dirLink.parentElement) {
      dirLink.parentElement.className = 'find-atelier-actions';
      var quizBtn = document.createElement('button');
      quizBtn.type = 'button';
      quizBtn.className = 'btn btn-outline-dark btn-sm';
      quizBtn.setAttribute('data-open-finder', '');
      quizBtn.textContent = ar ? 'مش عارف اسم براند؟ اختبر ذوقك في ٣٠ ثانية' : 'Not sure? Take the 30-sec Scent Quiz';
      dirLink.parentElement.insertBefore(quizBtn, dirLink);
    }
  }

  /* 3. Hydrate Product Cards, PDPs & Bundle Pickers from catalog.json */
  loadCatalog().then(function (items) {
    if (!items.length) return;
    var map = byIdMap(items);

    /* 3a. Hydrate every .product-card on the page */
    document.querySelectorAll('.product-card').forEach(function (card) {
      var quickBtn = card.querySelector('[data-quick-add]');
      var id = quickBtn ? quickBtn.getAttribute('data-id') : '';
      if (!id) {
        var link = card.querySelector('a[href*="/perfumes/"]');
        if (link) {
          var m = link.getAttribute('href').match(/\/perfumes\/([^\/]+)/);
          if (m) id = m[1];
        }
      }
      var item = map[id];
      if (!item) return;

      if (item.gender) card.setAttribute('data-gender', item.gender);

      var body = card.querySelector('.product-card-body');
      var inspiredEl = body ? body.querySelector('.product-inspired') : null;
      if (body && inspiredEl && !body.querySelector('.card-wear-strip')) {
        var season = ar ? item.arSeasonTag : item.seasonTag;
        var mood = ar ? item.arMood : item.mood;
        var strip = document.createElement('div');
        strip.className = 'card-wear-strip';
        if (season) {
          strip.innerHTML += '<span class="card-season-pill">' + escapeHtml(season) + '</span>';
        }
        if (item.gender === 'unisex') {
          strip.innerHTML += '<span class="card-unisex-pill">' + (ar ? 'للجنسين' : 'Unisex') + '</span>';
        }
        inspiredEl.insertAdjacentElement('afterend', strip);
        if (mood) {
          var moodEl = document.createElement('p');
          moodEl.className = 'card-mood-line';
          moodEl.textContent = mood;
          strip.insertAdjacentElement('afterend', moodEl);
        }
      }
    });

    /* Re-apply collection filters if on collection page so updated data-gender is active */
    if (document.getElementById('collection-grid')) {
      var anyFilter = document.querySelector('[data-filter-key="family"]');
      if (anyFilter) anyFilter.dispatchEvent(new Event('change'));
    }

    /* 3b. PDP Upgrades (Single Scent vs. Bundle Picker) */
    var pdp = document.getElementById('pdp-app');
    if (!pdp) return;
    var pdpId = pdp.getAttribute('data-id');
    var pdpItem = map[pdpId];
    var isPicker = !!(pdp.getAttribute('data-picker-kind') || pdp.getAttribute('data-picker'));

    /* Single-Scent PDP: Wear Profile + Honest Trust Bullet + Pre-filled Kit CTA + Split Meters */
    if (!isPicker && pdpItem && pdpItem.impression) {
      var sizeSelector = pdp.querySelector('.size-selector');
      var pdpActions = pdp.querySelector('.pdp-actions');
      var anchor = pdpActions || sizeSelector;
      if (anchor && !pdp.querySelector('.pdp-wear-profile')) {
        var compareHtml = '';
        if (Array.isArray(pdpItem.compare) && pdpItem.compare.length) {
          var parts = pdpItem.compare.map(function (c) {
            var target = map[c.id];
            if (!target) return '';
            var label = ar ? c.arText : c.text;
            return escapeHtml(label) + ' <a href="' + escapeHtml(productUrl(target)) + '">' + escapeHtml(itemTitle(target)) + '</a>';
          }).filter(Boolean);
          if (parts.length) {
            compareHtml = '<div class="wear-compare"><strong>' + (ar ? 'المقارنة:' : 'How it compares:') + '</strong>' + parts.join(ar ? '، ' : '; ') + '.</div>';
          }
        }
        var profileLabel = pdpItem.gender === 'unisex'
          ? (ar ? 'للجنسين · ' : 'Unisex · ') + (ar ? pdpItem.arSeasonTag : pdpItem.seasonTag)
          : (ar ? 'رجالي · ' : 'Masculine · ') + (ar ? pdpItem.arSeasonTag : pdpItem.seasonTag);

        var wearBox = document.createElement('section');
        wearBox.className = 'pdp-wear-profile';
        wearBox.setAttribute('aria-label', ar ? 'تجربة الارتداء' : 'Wear experience');
        wearBox.innerHTML =
          '<p class="pdp-wear-impression">' + escapeHtml(ar ? pdpItem.arImpression : pdpItem.impression) + '</p>' +
          '<div class="wear-metrics">' +
            '<div class="wear-metric"><span class="wear-metric-label">' + (ar ? 'الثبات' : 'Longevity') + '</span><span class="wear-metric-val">' + escapeHtml(ar ? pdpItem.arLongevity : pdpItem.longevity) + '</span></div>' +
            '<div class="wear-metric"><span class="wear-metric-label">' + (ar ? 'الفوحان' : 'Projection') + '</span><span class="wear-metric-val">' + escapeHtml(ar ? pdpItem.arSillage : pdpItem.sillage) + '</span></div>' +
            '<div class="wear-metric"><span class="wear-metric-label">' + (ar ? 'الملاءمة' : 'Fit') + '</span><span class="wear-metric-val">' + escapeHtml(profileLabel) + '</span></div>' +
          '</div>' +
          '<div class="wear-fit-grid">' +
            '<div class="wear-fit-item"><strong>' + (ar ? 'مناسب لـ' : 'Best for') + '</strong>' + escapeHtml(ar ? pdpItem.arBestFor : pdpItem.bestFor) + '</div>' +
            '<div class="wear-fit-item"><strong>' + (ar ? 'تخطّاه لو' : 'Skip if') + '</strong>' + escapeHtml(ar ? pdpItem.arSkipIf : pdpItem.skipIf) + '</div>' +
          '</div>' +
          compareHtml;
        anchor.insertAdjacentElement('beforebegin', wearBox);
      }

      /* Replace blanket "12–16+ hours" trust bullet with honest per-scent performance */
      var trustFirst = pdp.querySelector('.pdp-trust-list li');
      if (trustFirst && /12–16|12-16|١٢.*١٦/i.test(trustFirst.textContent)) {
        trustFirst.textContent = ar
          ? 'تركيز أو دو بارفان · ثبات ' + pdpItem.arLongevity + ' · فوحان ' + pdpItem.arSillage
          : 'Eau de Parfum · ' + pdpItem.longevity + ' · ' + pdpItem.sillage;
      }

      /* Upgrade secondary Discovery Kit CTA to pre-select this exact scent in slot 1/6 */
      var kitLink = pdp.querySelector('.pdp-actions a[href*="tester-kit"]');
      if (kitLink) {
        kitLink.href = storePrefix + 'perfumes/tester-kit/?preselect=' + encodeURIComponent(pdpId) + '&from=pdp';
        kitLink.classList.add('pdp-kit-cta');
        var scentName = itemTitle(pdpItem);
        kitLink.innerHTML = ar
          ? '<span>محتار؟ جرّب ' + escapeHtml(scentName) + ' في مجموعة التجربة (٤٥٠ ج.م)</span><small>مختار تلقائياً في الخانة ١/٦ · المبلغ يُخصم بالكامل من أول زجاجة ١٠٠ مل</small>'
          : '<span>Not sure? Try ' + escapeHtml(scentName) + ' in the Discovery Kit (450 EGP)</span><small>Pre-selected in slot 1/6 · Full 450 EGP credited toward your first 100 ml bottle</small>';
      }

      /* Split flat 11-bar .meter-list into 3 clean groups: Main Accords, Best Seasons, Day vs. Night */
      var meterList = pdp.querySelector('.olfactory-studio .meter-list');
      if (meterList && !pdp.querySelector('.meter-groups')) {
        var rows = Array.prototype.slice.call(meterList.querySelectorAll('.meter-row'));
        var seasonRe = /^(Spring|Summer|Autumn|Winter|الربيع|الصيف|الخريف|الشتاء)$/i;
        var timeRe = /^(Day|Night|النهار|الليل|صباحاً|مساءً)$/i;
        var accords = [], seasons = [], times = [];
        rows.forEach(function (r) {
          var lbl = (r.querySelector('.meter-label span') || {}).textContent || '';
          lbl = lbl.trim();
          if (seasonRe.test(lbl)) seasons.push(r);
          else if (timeRe.test(lbl)) times.push(r);
          else accords.push(r);
        });
        if (accords.length && (seasons.length || times.length)) {
          var groupsWrap = document.createElement('div');
          groupsWrap.className = 'meter-groups';
          function makeGroup(title, list) {
            if (!list.length) return;
            var g = document.createElement('div');
            g.className = 'meter-group';
            var h = document.createElement('h4');
            h.className = 'meter-group-title';
            h.textContent = title;
            var ml = document.createElement('div');
            ml.className = 'meter-list';
            list.forEach(function (el) { ml.appendChild(el); });
            g.appendChild(h);
            g.appendChild(ml);
            groupsWrap.appendChild(g);
          }
          makeGroup(ar ? 'الطابع العطري الأساسي' : 'Main Accords', accords);
          makeGroup(ar ? 'أفضل الفصول' : 'Seasonal Fit', seasons);
          makeGroup(ar ? 'الوقت المناسب' : 'Day vs. Night', times);
          meterList.replaceWith(groupsWrap);
        }
      }
    }

    /* Bundle Picker Upgrades: Richer Tiles + 1-Click Editable Presets + ?preselect= + Credit Box */
    if (isPicker) {
      var pickerBox = pdp.querySelector('.picker-box');
      var pickerGrid = pdp.querySelector('.picker-grid');
      if (!pickerBox || !pickerGrid) return;

      /* Hydrate each picker tile with season/occasion pill, unisex tag, and top 3 notes */
      pickerGrid.querySelectorAll('.picker-item').forEach(function (btn) {
        var id = btn.getAttribute('data-pick-id');
        var it = map[id];
        if (!it) return;
        var textSpan = btn.querySelector('span:not(.picker-count)');
        if (textSpan && !textSpan.querySelector('.picker-item-meta')) {
          var season = ar ? it.arSeasonTag : it.seasonTag;
          var notes = (it.notes || []).slice(0, 3).join(' · ');
          var metaHtml = '<span class="picker-item-meta">';
          if (season) metaHtml += '<span class="picker-item-tag">' + escapeHtml(season) + '</span>';
          if (it.gender === 'unisex') metaHtml += '<span class="picker-item-tag">' + (ar ? 'للجنسين' : 'Unisex') + '</span>';
          metaHtml += '</span>';
          if (notes && !ar) metaHtml += '<span class="picker-item-notes">' + escapeHtml(notes) + '</span>';
          else if (it.arMood && ar) metaHtml += '<span class="picker-item-notes">' + escapeHtml(it.arMood) + '</span>';
          textSpan.insertAdjacentHTML('beforeend', metaHtml);
        }
      });

      /* 1-Click Editable Presets */
      var kind = pdp.getAttribute('data-picker-kind') || pdp.getAttribute('data-picker');
      var presets = kind === 'box'
        ? [
            { label: ar ? 'توليفة كل الفصول' : 'All-Season Trio', ids: ['azure-mirage', 'royal-stallion', 'crimson-540'] },
            { label: ar ? 'توليفة الشتاء الحلو' : 'Winter Gourmand Trio', ids: ['bourbon-althair', 'velvet-khamrah', 'golden-naxos'] },
            { label: ar ? 'أيقونات للجنسين' : 'Unisex Icons Trio', ids: ['crimson-540', 'azure-mirage', 'cerise-noire'] }
          ]
        : [
            { label: ar ? 'الأكثر مبيعاً (٦)' : 'Best-Sellers 6', ids: ['mineral-sauvage', 'crimson-540', 'bourbon-althair', 'azure-mirage', 'velvet-khamrah', 'frosted-avent'] },
            { label: ar ? 'متوازن طول السنة (٦)' : 'Year-Round 6', ids: ['azure-mirage', 'mineral-sauvage', 'midnight-bleu', 'frosted-avent', 'crimson-540', 'royal-stallion'] },
            { label: ar ? 'سهرات الشتاء (٦)' : 'Winter Evening 6', ids: ['bourbon-althair', 'velvet-khamrah', 'honeyed-elixir', 'golden-naxos', 'chestnut-flame', 'spiced-vanille'] },
            { label: ar ? 'أيقونات للجنسين (٦)' : 'Unisex Icons 6', ids: ['crimson-540', 'azure-mirage', 'cerise-noire', 'velvet-khamrah', 'golden-naxos', 'bourbon-althair'] }
          ];

      function clearAllPicks() {
        var rmBtn = pdp.querySelector('[data-pick-rm]');
        while (rmBtn) {
          rmBtn.click();
          rmBtn = pdp.querySelector('[data-pick-rm]');
        }
      }

      function applyPickIds(ids) {
        clearAllPicks();
        ids.forEach(function (id) {
          var tile = pickerGrid.querySelector('.picker-item[data-pick-id="' + id + '"]');
          if (tile) tile.click();
        });
      }

      if (!pickerBox.querySelector('.picker-presets')) {
        var presetBar = document.createElement('div');
        presetBar.className = 'picker-presets';
        presetBar.innerHTML =
          '<span class="picker-presets-label">' + (ar ? 'اختيارات جاهزة بضغطة واحدة (قابلة للتعديل):' : '1-click curated presets (fully editable):') + '</span>' +
          presets.map(function (pr, idx) {
            return '<button type="button" class="picker-preset-btn" data-preset-idx="' + idx + '">' + escapeHtml(pr.label) + '</button>';
          }).join('') +
          '<button type="button" class="picker-preset-clear" data-preset-clear>' + (ar ? 'مسح الكل' : 'Clear all') + '</button>';

        var meterEl = pickerBox.querySelector('.picker-meter');
        if (meterEl) meterEl.insertAdjacentElement('afterend', presetBar);
        else pickerBox.prepend(presetBar);

        presetBar.addEventListener('click', function (ev) {
          var pBtn = ev.target.closest('[data-preset-idx]');
          if (pBtn) {
            var idx = Number(pBtn.getAttribute('data-preset-idx'));
            presetBar.querySelectorAll('.picker-preset-btn').forEach(function (b) { b.classList.remove('is-active'); });
            pBtn.classList.add('is-active');
            applyPickIds(presets[idx].ids);
            window.trackEvent('picker_preset_apply', { preset: presets[idx].label, picker: kind });
            return;
          }
          if (ev.target.closest('[data-preset-clear]')) {
            presetBar.querySelectorAll('.picker-preset-btn').forEach(function (b) { b.classList.remove('is-active'); });
            clearAllPicks();
          }
        });
      }

      /* Credit redemption clarity box on Discovery Kit */
      if (pdpId === 'tester-kit' && !pdp.querySelector('.kit-credit-box')) {
        var creditBox = document.createElement('div');
        creditBox.className = 'kit-credit-box';
        creditBox.innerHTML = ar
          ? '<strong>كيف يعمل رصيد الـ ٤٥٠ ج.م؟</strong>اطلب مجموعة التجربة وجرّب العطور الـ ٦ على بشرتك. عند طلب أول زجاجة ١٠٠ مل، أرسل لنا رقم طلب المجموعة على واتساب ليتم خصم ٤٥٠ ج.م بالكامل من السعر (العرض سارٍ على زجاجات ١٠٠ مل، ولا ينطبق على باكدج التيستر).'
          : '<strong>How your 450 EGP credit works</strong>Order the kit and wear all 6 scents on skin. When you’re ready for your first 100 ml bottle, share your kit order details at confirmation and the full 450 EGP is deducted (valid toward any 100 ml bottle; not applicable to the Tester Bundle).';
        pickerBox.insertAdjacentElement('beforebegin', creditBox);
      }

      /* ?preselect=id1,id2,... support from Scent Finder or Single-Scent PDPs */
      var urlParams = new URLSearchParams(window.location.search);
      var preParam = urlParams.get('preselect');
      var fromParam = urlParams.get('from') || '';
      if (preParam) {
        var preIds = preParam.split(',').map(function (s) { return s.trim(); }).filter(function (id) { return !!map[id]; });
        if (preIds.length) {
          applyPickIds(preIds);
          var banner = document.createElement('div');
          banner.className = 'picker-preselect-banner';
          if (fromParam === 'quiz') {
            banner.textContent = ar
              ? 'تم تجهيز عطورك الستة بناءً على اختبار اختيار العطر — اضغط × على أي عطر لتبديله بحرية.'
              : 'Pre-filled from your Scent Quiz — tap × on any scent below to swap it freely.';
          } else {
            var firstName = itemTitle(map[preIds[0]]);
            banner.textContent = ar
              ? 'تم اختيار «' + firstName + '» تلقائياً في الخانة الأولى — اختر باقي عطورك أو جرّب توليفة جاهزة.'
              : firstName + ' is pre-selected in slot 1 — pick your remaining scents or tap a 1-click preset below.';
          }
          pickerBox.prepend(banner);
        }
      }
    }
  });
})();
})();
