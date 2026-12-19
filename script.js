/* เวหาเฮาส์ — หน้าเว็บตัวอย่าง: ตะกร้า การนัดชม และฟอร์มทั้งหมดทำงานในเบราว์เซอร์โดยไม่ต้องมีหลังบ้าน */
(function () {
  'use strict';

  /* ข้อมูลสินค้าตัวอย่าง ใช้ร่วมกันทั้งหน้าการ์ดตะกร้า และหน้าต่างสเปก */
  var PRODUCTS = {
    halcyon: {
      id: 'halcyon',
      name: 'Halcyon H1',
      th: 'เวหา ฮาล์ซิออน',
      tag: 'เรือธงของเวหา',
      price: 189900,
      img: 'assets/images/product-halcyon.jpg',
      w: 1600,
      h: 1042,
      alt: 'โดรนสีเทาเข้มลำตัวพับได้กำลังบินอยู่ท่ามกลางแสงไฟสีส้มอุ่น',
      tagMedia: '8K · 60 fps',
      desc: 'สำหรับคนที่ไม่อยากประนีประนอมกับภาพสุดท้าย เซ็นเซอร์ 1 นิ้วจับภาพ 8K/60 เฟรม ทรงตัวนิ่งแม้ลมทะเลตอนบ่าย และบินได้นานพอให้คุณเก็บทุกช่วงแสงของวัน',
      fullSpecs: [
        ['กล้อง', 'CMOS 1 นิ้ว · 8K/60, 4K/120'],
        ['ภาพนิ่ง', '20 ล้านพิกเซล'],
        ['กันสั่น', 'กิมบอล 3 แกน'],
        ['เวลาบินสูงสุด', '48 นาที'],
        ['ความเร็วสูงสุด', '54 กม./ชม.'],
        ['ส่งสัญญาณภาพ', 'ไกลสุด 20 กม. · 1080p/60'],
        ['กันฝุ่นและน้ำ', 'IP55'],
        ['น้ำหนัก', '720 กรัม'],
        ['แบตเตอรี่', '5,000 mAh · ชาร์จเร็ว 100W']
      ],
      box: 'ตัวเครื่อง 1 ลำ, แบตเตอรี่ 3 ก้อน, รีโมทพร้อมจอ 5.5 นิ้ว, กระเป๋าหนังแท้, ที่ชาร์จเร็ว 100W และใบพัดสำรอง 1 ชุด'
    },
    atelier: {
      id: 'atelier',
      name: 'Atelier A5',
      th: 'เวหา อาเตอลิเยร์',
      tag: 'สำหรับนักเล่าเรื่อง',
      price: 124900,
      img: 'assets/images/product-atelier.jpg',
      w: 1600,
      h: 1067,
      alt: 'โดรนตัวเครื่องสีเงินมุมมองจากด้านบนบนพื้นหลังสีขาวสะอาด',
      tagMedia: '6K · 10-bit',
      desc: 'ออกแบบมาเพื่อคนทำงานภาพเคลื่อนไหวโดยเฉพาะ ถ่าย 6K/30 สี 10 บิต เก็บรายละเอียดในเงามืดได้ดี และรองรับการปรับโทนสีในขั้นตอนตัดต่อโดยไม่ต้องเริ่มจากศูนย์',
      fullSpecs: [
        ['กล้อง', 'Micro Four Thirds · 6K/30 สี 10 บิต'],
        ['ภาพนิ่ง', '25 ล้านพิกเซล'],
        ['กันสั่น', 'กิมบอล 3 แกน'],
        ['เวลาบินสูงสุด', '42 นาที'],
        ['ความเร็วสูงสุด', '45 กม./ชม.'],
        ['ส่งสัญญาณภาพ', 'ไกลสุด 15 กม. · 1080p/60'],
        ['กันฝุ่นและน้ำ', 'ไม่กันน้ำ'],
        ['น้ำหนัก', '895 กรัม'],
        ['ระบบจัดเก็บ', 'SSD 512GB ถอดได้']
      ],
      box: 'ตัวเครื่อง, แบตเตอรี่ 2 ก้อน, รีโมทพร้อมจอ 5.5 นิ้ว, กระเป๋าแบบแข็ง, ชุดฟิลเตอร์ ND และที่ชาร์จเร็ว'
    },
    nomad: {
      id: 'nomad',
      name: 'Nomad N2',
      th: 'เวหา โนแมด',
      tag: 'เบาเท่ากาแฟหนึ่งแก้ว',
      price: 54900,
      img: 'assets/images/product-nomad.jpg',
      w: 1200,
      h: 1800,
      alt: 'โดรนพับได้ขนาดกะทัดรัดวางอยู่กลางพื้นหลังสีส้มสด',
      tagMedia: '249 กรัม',
      desc: 'น้ำหนักเพียง 249 กรัม พับเก็บได้ในกระเป๋าแจ็กเก็ต ถ่าย 4K/60 พร้อมโหมดติดตามอัตโนมัติ สำหรับคนที่อยากมีโดรนติดตัวไปทุกที่โดยไม่ต้องแบกอะไรเพิ่ม',
      fullSpecs: [
        ['กล้อง', '1/1.3 นิ้ว · 4K/60'],
        ['ภาพนิ่ง', '48 ล้านพิกเซล'],
        ['กันสั่น', 'กิมบอล 3 แกน'],
        ['เวลาบินสูงสุด', '34 นาที'],
        ['ความเร็วสูงสุด', '48 กม./ชม.'],
        ['ส่งสัญญาณภาพ', 'ไกลสุด 12 กม. · 1080p/60'],
        ['กันฝุ่นและน้ำ', 'ไม่กันน้ำ'],
        ['น้ำหนัก', '249 กรัม'],
        ['ขนาดเมื่อพับ', '142 × 88 × 58 มม.']
      ],
      box: 'ตัวเครื่อง, แบตเตอรี่ 2 ก้อน, รีโมท, กระเป๋าแบบนุ่ม, สายชาร์จเร็ว และใบพัดสำรอง 1 คู่'
    }
  };

  var CART_KEY = 'weha-cart-v1';
  var MAX_QTY = 9;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ค้นหาองค์ประกอบเดียวจาก selector */
  function $(selector, root) { return (root || document).querySelector(selector); }

  /* ค้นหาองค์ประกอบทั้งหมดเป็นอาร์เรย์จาก selector */
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  /* จัดรูปแบบราคาเป็นเงินบาทแบบมี comma และไม่มีทศนิยม */
  function baht(amount) { return '฿' + Number(amount).toLocaleString('en-US'); }

  /* สุ่มรหัสอ้างอิงสั้น ๆ สำหรับคำสั่งจองหรือการนัดชมตัวอย่าง */
  function makeRef(prefix) {
    return prefix + '-' + Date.now().toString(36).toUpperCase().slice(-4) + Math.random().toString(36).slice(2, 5).toUpperCase();
  }

  /* แปลงวันที่แบบ YYYY-MM-DD เป็นข้อความไทย เช่น 19 ธันวาคม 2569 */
  function formatThaiDate(iso) {
    try {
      var parts = iso.split('-');
      var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      return new Intl.DateTimeFormat('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
    } catch (error) {
      return iso;
    }
  }

  /* คืนค่าวันนี้ในรูปแบบ YYYY-MM-DD ตามเวลาท้องถิ่นของผู้ใช้ */
  function todayISO() {
    var now = new Date();
    var local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  /* ---------- ตะกร้าสินค้า ---------- */

  /* อ่านตะกร้าที่บันทึกไว้ใน localStorage อย่างปลอดภัยและกรองข้อมูลเสียทิ้ง */
  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      if (!raw) { return []; }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) { return []; }
      return parsed.filter(function (line) {
        return line && PRODUCTS[line.id] && Number.isFinite(Number(line.qty)) && Number(line.qty) >= 1;
      }).map(function (line) {
        return { id: line.id, qty: Math.min(MAX_QTY, Math.floor(Number(line.qty))) };
      });
    } catch (error) {
      return [];
    }
  }

  /* บันทึกตะกร้าลง localStorage โดยไม่ให้ข้อผิดพลาดทำให้หน้าเว็บหยุดทำงาน */
  function saveCart() {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (error) { /* โหมดส่วนตัวบางเบราว์เซอร์ไม่อนุญาตให้ข้าม */ }
  }

  var cart = loadCart();
  var cartDrawer = $('#cart-drawer');
  var cartOpenBtn = $('#cart-open-btn');
  var cartBody = $('#cart-body');
  var cartFoot = $('#cart-foot');

  /* นับจำนวนชิ้นสินค้ารวมทั้งตะกร้า */
  function cartCount() {
    return cart.reduce(function (sum, line) { return sum + line.qty; }, 0);
  }

  /* คำนวณราคารวมของสินค้าทุกชิ้นในตะกร้า */
  function cartTotal() {
    return cart.reduce(function (sum, line) { return sum + PRODUCTS[line.id].price * line.qty; }, 0);
  }

  /* สร้างข้อความสรุปรายการสินค้าแบบสั้นสำหรับแสดงในหน้าต่างยืนยัน */
  function cartLineText() {
    return cart.map(function (line) { return PRODUCTS[line.id].name + ' × ' + line.qty; }).join(', ');
  }

  /* วาดตะกร้าใหม่ทั้งชุด: ป้ายตัวเลข รายการ หรือสถานะว่าง และยอดรวม */
  function renderCart() {
    var count = cartCount();
    var badge = $('#cart-count');
    badge.textContent = String(count);
    badge.hidden = count === 0;
    $('#cart-drawer-count').textContent = count + ' ชิ้น';
    cartOpenBtn.setAttribute('aria-label', count ? 'เปิดตะกร้าสินค้า มีสินค้า ' + count + ' ชิ้น' : 'เปิดตะกร้าสินค้า ยังไม่มีสินค้า');

    if (!cart.length) {
      cartBody.innerHTML = '<div class="cart-empty">' +
        '<span class="cart-empty__art" aria-hidden="true"><svg class="icon"><use href="#icon-bag"></use></svg></span>' +
        '<h3>ยังไม่มีโดรนในตะกร้า</h3>' +
        '<p>เลือกดูคอลเลกชัน แล้วเพิ่มรุ่นที่ถูกใจไว้ที่นี่ เราจะเก็บรายการให้คุณเอง</p>' +
        '<button class="btn btn--primary" type="button" data-cart-cta>ไปชมคอลเลกชัน <svg class="icon" aria-hidden="true"><use href="#icon-arrow-right"></use></svg></button>' +
        '</div>';
      cartFoot.hidden = true;
      return;
    }

    cartBody.innerHTML = '<ul class="cart-items" aria-label="รายการสินค้าในตะกร้า">' + cart.map(function (line) {
      var product = PRODUCTS[line.id];
      return '<li class="cart-item" data-id="' + product.id + '">' +
        '<div class="cart-item__thumb"><img src="' + product.img + '" alt="' + product.alt + '" width="92" height="92"></div>' +
        '<div class="cart-item__info">' +
          '<p class="cart-item__name">' + product.name + '</p>' +
          '<p class="cart-item__meta">' + product.th + ' · ราคาต่อชิ้น ' + baht(product.price) + '</p>' +
          '<div class="qty" role="group" aria-label="จำนวน ' + product.name + '">' +
            '<button class="qty__btn" type="button" data-qty="-1" aria-label="ลดจำนวน ' + product.name + '"' + (line.qty <= 1 ? ' disabled' : '') + '><svg class="icon" aria-hidden="true"><use href="#icon-minus"></use></svg></button>' +
            '<span class="qty__val" aria-live="polite">' + line.qty + '</span>' +
            '<button class="qty__btn" type="button" data-qty="1" aria-label="เพิ่มจำนวน ' + product.name + '"' + (line.qty >= MAX_QTY ? ' disabled' : '') + '><svg class="icon" aria-hidden="true"><use href="#icon-plus"></use></svg></button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item__right">' +
          '<span class="cart-item__price">' + baht(product.price * line.qty) + '</span>' +
          '<button class="cart-item__remove" type="button" data-remove aria-label="ลบ ' + product.name + ' ออกจากตะกร้า"><svg class="icon" aria-hidden="true"><use href="#icon-trash"></use></svg></button>' +
        '</div>' +
      '</li>';
    }).join('') + '</ul>';
    cartFoot.hidden = false;
    $('#cart-subtotal').textContent = baht(cartTotal());
    $('#cart-total').textContent = baht(cartTotal());
  }

  /* ขยับป้ายจำนวนสินค้าบนหัวเว็บเพื่อบอกว่ามีการเพิ่มรายการ */
  function bumpBadge() {
    var badge = $('#cart-count');
    badge.classList.remove('is-bump');
    void badge.offsetWidth;
    badge.classList.add('is-bump');
  }

  /* เพิ่มสินค้าลงตะกร้า ถ้ามีอยู่แล้วให้บวกจำนวนแต่ไม่เกินเพดานที่กำหนด */
  function addToCart(id) {
    var product = PRODUCTS[id];
    if (!product) { return; }
    var existing = cart.find(function (line) { return line.id === id; });
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + 1);
    } else {
      cart.push({ id: id, qty: 1 });
    }
    saveCart();
    renderCart();
    bumpBadge();
  }

  /* ปรับจำนวนสินค้าในตะกร้าตามส่วนต่าง +1 หรือ -1 และบันทึกใหม่ */
  function changeQty(id, delta) {
    var line = cart.find(function (item) { return item.id === id; });
    if (!line) { return; }
    line.qty = Math.min(MAX_QTY, Math.max(1, line.qty + delta));
    saveCart();
    renderCart();
    var selector = '.cart-item[data-id="' + id + '"] ';
    var target = $(selector + '[data-qty="' + delta + '"]');
    if (target && !target.disabled) { target.focus({ preventScroll: true }); }
  }

  /* ลบสินค้าออกจากตะกร้าแล้ววาดใหม่ */
  function removeFromCart(id) {
    cart = cart.filter(function (line) { return line.id !== id; });
    saveCart();
    renderCart();
  }

  /* ---------- ระบบเลเยอร์ซ้อน: ตะกร้า หน้าต่างย่อย และการคืนโฟกัส ---------- */

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var activeOverlay = null;
  var returnFocusTo = null;
  var mobileMenu = $('#mobile-menu');
  var menuBtn = $('#menu-btn');
  var menuReturnFocus = null;

  /* เปิดเลเยอร์ที่ระบุ พร้อมล็อกการเลื่อนพื้นหลังและย้ายโฟกัสเข้าไปด้านใน */
  function openOverlay(overlay, trigger) {
    if (!overlay) { return; }
    if (!mobileMenu.hidden) { closeMobileMenu(false); }
    if (activeOverlay && activeOverlay !== overlay) { closeOverlay(activeOverlay, false); }
    clearTimeout(overlay._hideTimer);
    returnFocusTo = trigger || document.activeElement;
    activeOverlay = overlay;
    overlay.hidden = false;
    document.body.classList.add('no-scroll');
    window.requestAnimationFrame(function () {
      overlay.classList.add('is-open');
      var focusTarget = $('.drawer__head [data-close-overlay]', overlay) || $('.modal__close', overlay) || $(FOCUSABLE, overlay) || overlay;
      if (focusTarget && focusTarget.focus) { focusTarget.focus({ preventScroll: true }); }
    });
  }

  /* ปิดเลเยอร์ที่ระบุ รอให้แอนิเมชันจบแล้วค่อยซ่อน และคืนโฟกัสตามที่เลือก */
  function closeOverlay(overlay, restoreFocus) {
    if (!overlay) { return; }
    overlay.classList.remove('is-open');
    var isDrawer = overlay.classList.contains('drawer');
    clearTimeout(overlay._hideTimer);
    overlay._hideTimer = window.setTimeout(function () { overlay.hidden = true; }, reduceMotion ? 0 : (isDrawer ? 500 : 380));
    if (activeOverlay === overlay) {
      activeOverlay = null;
      if (mobileMenu.hidden) { document.body.classList.remove('no-scroll'); }
      if (restoreFocus !== false && returnFocusTo && document.contains(returnFocusTo)) {
        returnFocusTo.focus({ preventScroll: true });
      }
    }
  }

  /* เปิดเมนูมือถือแบบเต็มจอและจำปุ่มที่ใช้เปิดไว้คืนโฟกัส */
  function openMobileMenu() {
    menuReturnFocus = menuBtn;
    mobileMenu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    var closeBtn = $('#menu-close-btn');
    if (closeBtn) { closeBtn.focus({ preventScroll: true }); }
  }

  /* ปิดเมนูมือถือและคืนโฟกัสกลับปุ่มเมนูเมื่อต้องการ */
  function closeMobileMenu(restoreFocus) {
    if (mobileMenu.hidden) { return; }
    mobileMenu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    if (!activeOverlay) { document.body.classList.remove('no-scroll'); }
    if (restoreFocus !== false && menuReturnFocus) { menuReturnFocus.focus({ preventScroll: true }); }
  }

  /* ---------- หน้าต่างสเปกสินค้า ---------- */

  var productModal = $('#product-modal');

  /* สร้างเนื้อหาหน้าต่างสเปกจากข้อมูลสินค้าแล้วเปิดแสดง */
  function openProductModal(id, trigger) {
    var product = PRODUCTS[id];
    if (!product) { return; }
    $('#product-modal-body').innerHTML =
      '<div class="pmodal">' +
        '<div class="pmodal__media">' +
          '<img src="' + product.img + '" alt="' + product.alt + '" width="' + product.w + '" height="' + product.h + '">' +
          '<span class="media-tag">' + product.tagMedia + '</span>' +
        '</div>' +
        '<div class="pmodal__content">' +
          '<p class="pmodal__tag">' + product.tag + '</p>' +
          '<h2 class="pmodal__name" id="product-modal-title">' + product.name + '<span>' + product.th + '</span></h2>' +
          '<p class="pmodal__desc">' + product.desc + '</p>' +
          '<dl class="pmodal__specs">' + product.fullSpecs.map(function (spec) {
            return '<div><dt>' + spec[0] + '</dt><dd>' + spec[1] + '</dd></div>';
          }).join('') + '</dl>' +
          '<p class="pmodal__include"><strong>ในกล่องมี:</strong> ' + product.box + '</p>' +
          '<div class="pmodal__buy">' +
            '<div class="pmodal__price-wrap"><span class="price">' + baht(product.price) + '</span><span class="price-note">รวม VAT · ส่งมอบฟรี</span></div>' +
            '<button class="btn btn--primary" type="button" data-add-modal="' + product.id + '"><svg class="icon" aria-hidden="true"><use href="#icon-bag"></use></svg>เพิ่มลงตะกร้า</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    openOverlay(productModal, trigger);
  }

  /* ---------- หน้าต่างยืนยันคำสั่งจอง (เดโม) ---------- */

  var checkoutModal = $('#checkout-modal');
  var checkoutForm = $('#checkout-form');

  /* เติมสรุปรายการสั่งจองจากตะกร้าปัจจุบันก่อนเปิดหน้าต่าง */
  function renderCheckoutSummary() {
    var wrap = $('#checkout-summary');
    if (!cart.length) {
      wrap.innerHTML = '<p class="checkout-summary__line"><span>ตะกร้าของคุณว่างอยู่</span></p>';
      return;
    }
    wrap.innerHTML =
      '<p class="checkout-summary__title">สรุปรายการสั่งจอง</p>' +
      cart.map(function (line) {
        var product = PRODUCTS[line.id];
        return '<div class="checkout-summary__line"><span>' + product.name + ' × ' + line.qty + '</span><span>' + baht(product.price * line.qty) + '</span></div>';
      }).join('') +
      '<div class="checkout-summary__total"><span>ยอดรวม</span><strong>' + baht(cartTotal()) + '</strong></div>';
  }

  /* ล้างฟอร์ม คำเตือน และสลับกลับไปหน้าฟอร์มก่อนส่งคำสั่งจอง */
  function resetCheckoutForm() {
    checkoutForm.reset();
    $$('.field.is-invalid', checkoutForm).forEach(function (field) { field.classList.remove('is-invalid'); });
    $$('.field-error', checkoutForm).forEach(function (errorEl) { errorEl.textContent = ''; });
    $$('[aria-invalid]', checkoutForm).forEach(function (input) { input.setAttribute('aria-invalid', 'false'); });
    $('#checkout-content').hidden = false;
    $('#checkout-success').hidden = true;
  }

  /* ---------- ฟอร์มและการตรวจสอบความถูกต้อง ---------- */

  /* แสดงหรือล้างข้อความผิดพลาดใต้ช่องกรอกพร้อมปรับสถานะ accessibility */
  function setFieldError(input, message) {
    var field = input.closest('.field');
    var errorEl = document.getElementById(input.id + '-error');
    if (errorEl) { errorEl.textContent = message || ''; }
    if (field) { field.classList.toggle('is-invalid', Boolean(message)); }
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  /* ตรวจว่าชื่อที่กรอกมีตัวอักษรอย่างน้อยสองตัว */
  function isValidName(value) { return value.trim().length >= 2; }

  /* ตรวจเบอร์โทรศัพท์ไทย: ตัวเลข 9–10 หลักและขึ้นต้นด้วย 0 */
  function isValidPhone(value) {
    var digits = value.replace(/[^0-9]/g, '');
    return /^0[0-9]{8,9}$/.test(digits);
  }

  /* ตรวจรูปแบบอีเมลแบบพื้นฐานที่เพียงพอต่อการใช้งานฟอร์ม */
  function isValidEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()); }

  /* ตรวจว่าวันที่ที่เลือกไม่ใช่ปีอธิกสุรทินผิดหรือวันที่ผ่านมาแล้ว */
  function isValidBookingDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) { return false; }
    var parts = value.split('-');
    var chosen = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(chosen.getTime())) { return false; }
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    return chosen >= today;
  }

  /* ล้างคำเตือนของช่องที่ผู้ใช้เพิ่งแก้ไขทันทีที่เริ่มพิมพ์ใหม่ */
  function bindLiveValidation(form) {
    form.addEventListener('input', function (event) {
      var target = event.target;
      if (target.name === 'time') {
        var timeError = document.getElementById('booking-time-error');
        if (timeError) {
          timeError.textContent = '';
          timeError.closest('.field').classList.remove('is-invalid');
        }
        return;
      }
      if (target.id) {
        var errorEl = document.getElementById(target.id + '-error');
        if (errorEl && errorEl.textContent) { setFieldError(target, ''); }
      }
    });
  }

  /* ตรวจฟอร์มนัดชมทั้งหมด ทีละช่อง และคืนค่าความถูกต้องพร้อมโฟกัสช่องแรกที่ผิด */
  function validateBooking() {
    var name = $('#booking-name');
    var phone = $('#booking-phone');
    var email = $('#booking-email');
    var date = $('#booking-date');
    var timeError = $('#booking-time-error');
    var timeInputs = $$('input[name="time"]', $('#booking-form'));
    var firstInvalid = null;

    var checks = [
      [name, isValidName(name.value), 'กรุณากรอกชื่อที่ให้เราเรียกคุณ (อย่างน้อย 2 ตัวอักษร)'],
      [phone, isValidPhone(phone.value), 'กรุณากรอกเบอร์โทรศัพท์เป็นตัวเลข 9–10 หลัก ขึ้นต้นด้วย 0'],
      [email, isValidEmail(email.value), 'อีเมลยังไม่ถูกต้อง ลองตรวจอีกครั้ง เช่น name@email.com'],
      [date, date.value ? isValidBookingDate(date.value) : false, date.value ? 'วันที่ต้องเป็นวันนี้หรือหลังจากนี้' : 'กรุณาเลือกวันที่สะดวก']
    ];

    checks.forEach(function (check) {
      var input = check[0];
      setFieldError(input, check[1] ? '' : check[2]);
      if (!check[1] && !firstInvalid) { firstInvalid = input; }
    });

    var timeChosen = timeInputs.some(function (input) { return input.checked; });
    timeError.textContent = timeChosen ? '' : 'กรุณาเลือกช่วงเวลาที่สะดวก';
    timeError.closest('.field').classList.toggle('is-invalid', !timeChosen);
    if (!timeChosen && !firstInvalid) { firstInvalid = timeInputs[0]; }

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      firstInvalid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      return false;
    }
    return true;
  }

  /* ตรวจฟอร์มยืนยันคำสั่งจองทั้งหมดและคืนค่าความถูกต้อง */
  function validateCheckout() {
    var name = $('#co-name');
    var phone = $('#co-phone');
    var email = $('#co-email');
    var address = $('#co-address');
    var firstInvalid = null;

    var checks = [
      [name, isValidName(name.value), 'กรุณากรอกชื่อ-นามสกุล'],
      [phone, isValidPhone(phone.value), 'กรุณากรอกเบอร์โทรศัพท์เป็นตัวเลข 9–10 หลัก ขึ้นต้นด้วย 0'],
      [email, isValidEmail(email.value), 'อีเมลยังไม่ถูกต้อง ลองตรวจอีกครั้ง เช่น name@email.com'],
      [address, address.value.trim().length >= 10, 'กรุณากรอกที่อยู่สำหรับจัดส่งให้ละเอียดขึ้น เช่น บ้านเลขที่ ถนน เขต และจังหวัด']
    ];

    checks.forEach(function (check) {
      var input = check[0];
      setFieldError(input, check[1] ? '' : check[2]);
      if (!check[1] && !firstInvalid) { firstInvalid = input; }
    });

    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: false });
      firstInvalid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      return false;
    }
    return true;
  }

  /* ---------- แท็บเทคโนโลยี ---------- */

  /* เปิดแท็บที่เลือก แสดงเฉพาะเนื้อหาคู่กัน และรีเซ็ตแอนิเมชันให้เล่นใหม่ */
  function activateTab(selectedTab) {
    var tabs = $$('[role="tab"]', $('.tablist'));
    tabs.forEach(function (tab) {
      var isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.tabIndex = isSelected ? 0 : -1;
      var panel = document.getElementById(tab.getAttribute('aria-controls'));
      panel.classList.remove('is-active');
      if (isSelected) {
        panel.hidden = false;
        void panel.offsetWidth;
        panel.classList.add('is-active');
      } else {
        panel.hidden = true;
      }
    });
  }

  /* ผูกเหตุการณ์คลิกและคีย์ลูกศรให้แท็บเทคโนโลยีทั้งหมด */
  function initTabs() {
    var tabs = $$('[role="tab"]', $('.tablist'));
    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { activateTab(tab); });
      tab.addEventListener('keydown', function (event) {
        var nextIndex = index;
        if (event.key === 'ArrowRight') { nextIndex = (index + 1) % tabs.length; }
        else if (event.key === 'ArrowLeft') { nextIndex = (index - 1 + tabs.length) % tabs.length; }
        else if (event.key === 'Home') { nextIndex = 0; }
        else if (event.key === 'End') { nextIndex = tabs.length - 1; }
        else { return; }
        event.preventDefault();
        activateTab(tabs[nextIndex]);
        tabs[nextIndex].focus();
      });
    });
    tabs.forEach(function (tab) {
      var panel = document.getElementById(tab.getAttribute('aria-controls'));
      panel.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          var current = tabs.indexOf(tab);
          var nextIndex = event.key === 'ArrowRight' ? (current + 1) % tabs.length : (current - 1 + tabs.length) % tabs.length;
          activateTab(tabs[nextIndex]);
          tabs[nextIndex].focus();
        }
      });
    });
  }

  /* ---------- คำถามที่พบบ่อย: เปิดได้ทีละข้อ ---------- */

  /* ผูกเหตุการณ์ให้ accordion ปิดข้ออื่นเมื่อมีข้อใหม่ถูกเปิด */
  function initFaq() {
    var items = $$('.faq-item');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (item.open) {
          items.forEach(function (other) { if (other !== item && other.open) { other.open = false; } });
        }
      });
    });
  }

  /* ---------- แอนิเมชันเปิดเผยเนื้อหาเมื่อเลื่อนถึง ---------- */

  /* สังเกตองค์ประกอบ .reveal แล้วค่อยเพิ่มคลาสแสดงผลเมื่อเข้ามาในจอ */
  function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) { return; }
    document.documentElement.classList.add('reveal-ready');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    $$('.reveal').forEach(function (el) { observer.observe(el); });
  }

  /* ---------- จดหมายข่าวในฟุตเตอร์ ---------- */

  /* ผูกฟอร์มสมัครจดหมายข่าวและแสดงข้อความตอบกลับแบบเดโมในบรรทัด */
  function initNewsletter() {
    var form = $('#newsletter-form');
    var email = $('#newsletter-email');
    var msg = $('#newsletter-msg');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!isValidEmail(email.value)) {
        form.classList.add('is-invalid');
        email.setAttribute('aria-invalid', 'true');
        msg.classList.remove('is-success');
        msg.classList.add('is-error');
        msg.textContent = 'อีเมลยังไม่ถูกต้อง ลองตรวจอีกครั้ง เช่น name@email.com';
        email.focus();
        return;
      }
      form.classList.remove('is-invalid');
      email.setAttribute('aria-invalid', 'false');
      msg.classList.remove('is-error');
      msg.classList.add('is-success');
      msg.textContent = 'ขอบคุณครับ! นี่คือการสมัครตัวอย่างสำหรับเดโม ไม่มีอีเมลถูกส่งออกไป';
      form.reset();
    });
    email.addEventListener('input', function () {
      if (form.classList.contains('is-invalid')) {
        form.classList.remove('is-invalid');
        email.setAttribute('aria-invalid', 'false');
        msg.textContent = '';
        msg.classList.remove('is-error');
      }
    });
  }

  /* ---------- การนัดชม ---------- */

  /* เตรียมฟอร์มนัดชม: กำหนดวันขั้นต่ำเป็นวันนี้ ตรวจข้อมูล และแสดงสรุปเมื่อสำเร็จ */
  function initBooking() {
    var form = $('#booking-form');
    var success = $('#booking-success');
    var dateInput = $('#booking-date');
    dateInput.min = todayISO();
    bindLiveValidation(form);

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validateBooking()) { return; }

      var name = $('#booking-name').value.trim();
      var phone = $('#booking-phone').value.trim();
      var email = $('#booking-email').value.trim();
      var model = $('#booking-model').value || 'ยังไม่แน่ใจ อยากให้ช่วยแนะนำ';
      var dateValue = dateInput.value;
      var time = $('input[name="time"]:checked', form).value;
      var format = $('#booking-format').value;
      var ref = makeRef('WH-B');

      $('#booking-success-name').textContent = name;
      $('#booking-ref').textContent = ref;
      var rows = [
        ['รุ่นที่สนใจ', model],
        ['วันที่สะดวก', formatThaiDate(dateValue)],
        ['ช่วงเวลา', time + ' น.'],
        ['รูปแบบ', format],
        ['ติดต่อกลับ', phone + ' · ' + email]
      ];
      $('#booking-recap').innerHTML = rows.map(function (row) {
        return '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>';
      }).join('');
      form.hidden = true;
      success.hidden = false;
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });

    $('#booking-again').addEventListener('click', function () {
      form.reset();
      dateInput.min = todayISO();
      $$('.field.is-invalid', form).forEach(function (field) { field.classList.remove('is-invalid'); });
      $$('.field-error', form).forEach(function (errorEl) { errorEl.textContent = ''; });
      $$('[aria-invalid]', form).forEach(function (input) { input.setAttribute('aria-invalid', 'false'); });
      success.hidden = true;
      form.hidden = false;
      $('#booking-name').focus({ preventScroll: true });
    });
  }

  /* ---------- ฟังเหตุการณ์คลิกทั้งหน้า ---------- */

  /* ผูกปุ่มเพิ่มลงตะกร้า ปุ่มดูสเปก ปุ่มในตะกร้า และปุ่มปิดเลเยอร์ทั้งหมด */
  function bindGlobalEvents() {
    document.addEventListener('click', function (event) {
      var target = event.target;

      var scrim = target.closest('[data-close-overlay]');
      if (scrim) {
        var overlay = scrim.closest('.overlay');
        if (overlay === productModal) { closeOverlay(overlay); return; }
        if (overlay === checkoutModal) {
          if (!$('#checkout-success').hidden) { resetCheckoutForm(); }
          closeOverlay(overlay);
          return;
        }
        closeOverlay(overlay);
        return;
      }

      var addBtn = target.closest('[data-add]');
      if (addBtn) {
        addToCart(addBtn.dataset.add);
        openOverlay(cartDrawer, addBtn);
        return;
      }

      var detailBtn = target.closest('[data-detail]');
      if (detailBtn) {
        openProductModal(detailBtn.dataset.detail, detailBtn);
        return;
      }

      var addModalBtn = target.closest('[data-add-modal]');
      if (addModalBtn) {
        var origin = returnFocusTo;
        addToCart(addModalBtn.dataset.addModal);
        closeOverlay(productModal, false);
        openOverlay(cartDrawer, origin || addModalBtn);
        return;
      }

      var emptyCta = target.closest('[data-cart-cta]');
      if (emptyCta) {
        closeOverlay(cartDrawer);
        var collection = $('#collection');
        window.setTimeout(function () {
          collection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }, 60);
        return;
      }

      var qtyBtn = target.closest('[data-qty]');
      if (qtyBtn) {
        var item = qtyBtn.closest('.cart-item');
        if (item) { changeQty(item.dataset.id, Number(qtyBtn.dataset.qty)); }
        return;
      }

      var removeBtn = target.closest('[data-remove]');
      if (removeBtn) {
        var removeItem = removeBtn.closest('.cart-item');
        if (removeItem) { removeFromCart(removeItem.dataset.id); }
        return;
      }

      var closeMenuLink = target.closest('[data-close-menu]');
      if (closeMenuLink) {
        closeMobileMenu(false);
      }
    });

    menuBtn.addEventListener('click', openMobileMenu);
    $('#menu-close-btn').addEventListener('click', function () { closeMobileMenu(); });
    cartOpenBtn.addEventListener('click', function () { openOverlay(cartDrawer, cartOpenBtn); });
    $('#cart-close-btn').addEventListener('click', function () { closeOverlay(cartDrawer); });

    $('#checkout-btn').addEventListener('click', function () {
      if (!cart.length) { return; }
      var opener = cartOpenBtn;
      renderCheckoutSummary();
      resetCheckoutForm();
      closeOverlay(cartDrawer, false);
      openOverlay(checkoutModal, opener);
    });

    $('#order-done').addEventListener('click', function () { closeOverlay(checkoutModal); });

    checkoutForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validateCheckout()) { return; }
      var name = $('#co-name').value.trim();
      var phone = $('#co-phone').value.trim();
      var email = $('#co-email').value.trim();
      var ref = makeRef('WH');
      var itemText = cartLineText();
      var totalText = baht(cartTotal());

      $('#order-ref').textContent = ref;
      var rows = [
        ['รายการ', itemText],
        ['ยอดรวม', totalText],
        ['ผู้สั่งจอง', name],
        ['ติดต่อกลับ', phone + ' · ' + email]
      ];
      $('#order-recap').innerHTML = rows.map(function (row) {
        return '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>';
      }).join('');

      cart = [];
      saveCart();
      renderCart();

      $('#checkout-content').hidden = true;
      var success = $('#checkout-success');
      success.hidden = false;
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (!mobileMenu.hidden) { closeMobileMenu(); event.preventDefault(); return; }
        if (activeOverlay) { closeOverlay(activeOverlay); event.preventDefault(); }
        return;
      }
      if (event.key !== 'Tab') { return; }
      var layer = !mobileMenu.hidden ? mobileMenu : activeOverlay;
      if (!layer) { return; }
      var focusables = $$(FOCUSABLE, layer).filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) { event.preventDefault(); return; }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && (document.activeElement === first || !layer.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !layer.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- เริ่มทำงานทุกส่วนเมื่อเอกสารพร้อม ---------- */

  /* เรียกใช้ทุกโมดูลตามลำดับ: วาดตะกร้า ผูกเหตุการณ์ แท็บ FAQ และแอนิเมชัน */
  function init() {
    renderCart();
    bindGlobalEvents();
    bindLiveValidation(checkoutForm);
    initTabs();
    initFaq();
    initReveal();
    initNewsletter();
    initBooking();

    var header = $('#site-header');
    function syncHeader() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
    window.addEventListener('scroll', syncHeader, { passive: true });
    syncHeader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
