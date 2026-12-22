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

  /* ---------- ตะกร้าสินค้า (รองรับทั้งสินค้าปกติและรายการจัดสเปก 3D) ---------- */

  var WehaConfig = window.WehaConfig || null;
  var SVG_NS = 'http://www.w3.org/2000/svg';

  /* ตรวจว่า id เป็นรุ่นที่มีอยู่จริงใน PRODUCTS แบบ key ของตัวเอง ไม่รับ prototype key จาก storage */
  function isKnownProductId(id) {
    return typeof id === 'string' && Object.prototype.hasOwnProperty.call(PRODUCTS, id);
  }

  /* สร้างคีย์ประจำรายการในตะกร้า: สินค้าปกติใช้ std|id ส่วนจัดสเปกใช้ cfg|รุ่น|สี|วัสดุ|แพ็กเกจ */
  function cartLineKey(line) {
    if (line && line.config && WehaConfig) { return 'cfg|' + WehaConfig.configKey(line.id, line.config); }
    return 'std|' + (line ? line.id : '');
  }

  /* ทำความสะอาดรายการจาก storage: รับทั้งรูปเดิม {id,qty} และรายการจัดสเปก {id,qty,config} แล้วคืน null ถ้าไม่ผ่าน allowlist */
  function normalizeStoredLine(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) { return null; }
    if (!Object.prototype.hasOwnProperty.call(raw, 'id') || !isKnownProductId(raw.id)) { return null; }
    if (typeof raw.qty !== 'number' || !Number.isFinite(raw.qty) || raw.qty < 1) { return null; }
    var qty = Math.min(MAX_QTY, Math.floor(raw.qty));
    if (!Object.prototype.hasOwnProperty.call(raw, 'config') || raw.config === undefined) {
      return { id: raw.id, qty: qty };
    }
    if (!WehaConfig || !raw.config || typeof raw.config !== 'object' || Array.isArray(raw.config)) { return null; }
    return { id: raw.id, qty: qty, config: WehaConfig.normalizeConfig(raw.id, raw.config) };
  }

  /* อ่านตะกร้าที่บันทึกไว้ใน localStorage อย่างปลอดภัย กรองข้อมูลเสียทิ้ง และรวมรายการคีย์เดียวกันให้จำนวนไม่เกินเพดาน */
  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      if (!raw) { return []; }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) { return []; }
      var merged = [];
      var indexByKey = Object.create(null);
      parsed.forEach(function (rawLine) {
        var line = normalizeStoredLine(rawLine);
        if (!line) { return; }
        var key = cartLineKey(line);
        if (Object.prototype.hasOwnProperty.call(indexByKey, key)) {
          var existing = merged[indexByKey[key]];
          existing.qty = Math.min(MAX_QTY, existing.qty + line.qty);
        } else {
          indexByKey[key] = merged.length;
          merged.push(line);
        }
      });
      return merged;
    } catch (error) {
      return [];
    }
  }

  /* บันทึกตะกร้าลง localStorage โดยไม่ให้ข้อผิดพลาดทำให้หน้าเว็บหยุดทำงาน */
  function saveCart() {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (error) { /* โหมดส่วนตัวบางเบราว์เซอร์ไม่อนุญาตให้ข้าม */ }
  }

  var cart = loadCart();
  /* เขียนตะกร้าที่ทำความสะอาดแล้วกลับลง storage เพื่อล้างรายการที่ไม่ผ่าน allowlist ทิ้งถาวร */
  saveCart();
  var cartDrawer = $('#cart-drawer');
  var cartOpenBtn = $('#cart-open-btn');
  var cartBody = $('#cart-body');
  var cartFoot = $('#cart-foot');
  var cartLive = $('#cart-live');

  /* ประกาศข้อความจำนวน/ยอดรวมผ่าน live region คงที่ในตะกร้าโดยไม่ถูกวาดใหม่ตอน renderCart */
  function announceCart(message) {
    if (!cartLive) { return; }
    cartLive.textContent = '';
    window.setTimeout(function () { cartLive.textContent = message; }, 30);
  }

  /* สร้างไอคอน SVG จาก symbol ในหน้าเว็บด้วย DOM API สำหรับปุ่มที่สร้างใหม่ในตะกร้า */
  function createCartIcon(name) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#' + name);
    svg.appendChild(use);
    return svg;
  }

  /* นับจำนวนชิ้นสินค้ารวมทั้งตะกร้า ทั้งสินค้าปกติและรายการจัดสเปก */
  function cartCount() {
    return cart.reduce(function (sum, line) { return sum + line.qty; }, 0);
  }

  /* คำนวณราคาต่อชิ้นจากแคตตาล็อกกลาง: สินค้าปกติใช้ราคา PRODUCTS ส่วนจัดสเปกใช้ราคาฐาน+วัสดุ+แพ็กเกจสด */
  function cartUnitPrice(line) {
    if (line && line.config && WehaConfig) {
      var priced = WehaConfig.priceConfig(line.id, line.config);
      return priced ? priced.total : 0;
    }
    return isKnownProductId(line && line.id) ? PRODUCTS[line.id].price : 0;
  }

  /* คำนวณราคารวมของสินค้าทุกชิ้นในตะกร้าโดยใช้ราคาต่อชิ้นที่คำนวณสด */
  function cartTotal() {
    return cart.reduce(function (sum, line) { return sum + cartUnitPrice(line) * line.qty; }, 0);
  }

  /* สร้างชื่อที่อ่านออกเสียงสำหรับปุ่ม +/- และลบ โดยแยกรายการจัดสเปกที่รุ่นเดียวกันให้ชัดเจน */
  function cartLineAccessibleName(line) {
    var product = PRODUCTS[line.id];
    if (line.config && WehaConfig) {
      return product.name + ' แบบจัดสเปก ' + WehaConfig.summary(line.id, line.config).text;
    }
    return product.name;
  }

  /* สร้างข้อความสรุปรายการสินค้าสำหรับหน้าต่างยืนยัน รวมสรุปตัวเลือกของรายการจัดสเปก */
  function cartLineText() {
    return cart.map(function (line) {
      var product = PRODUCTS[line.id];
      if (line.config && WehaConfig) {
        return product.name + ' (จัดสเปก: ' + WehaConfig.summary(line.id, line.config).text + ') × ' + line.qty;
      }
      return product.name + ' × ' + line.qty;
    }).join(', ');
  }

  /* ค้นหาองค์ประกอบแถวสินค้าในตะกร้าตามคีย์รายการ ใช้คืนโฟกัสหลังวาดใหม่ */
  function findCartItemEl(key) {
    return $$('.cart-item', cartBody).find(function (el) { return el.dataset.key === key; });
  }

  /* วาดตะกร้าใหม่ทั้งชุดด้วย createElement/textContent: ป้ายตัวเลข รายการจัดสเปก/ปกติ หรือสถานะว่าง และยอดรวม */
  function renderCart() {
    var count = cartCount();
    var badge = $('#cart-count');
    badge.textContent = String(count);
    badge.hidden = count === 0;
    $('#cart-drawer-count').textContent = count + ' ชิ้น';
    cartOpenBtn.setAttribute('aria-label', count ? 'เปิดตะกร้าสินค้า มีสินค้า ' + count + ' ชิ้น' : 'เปิดตะกร้าสินค้า ยังไม่มีสินค้า');

    if (!cart.length) {
      var empty = document.createElement('div');
      empty.className = 'cart-empty';
      var art = document.createElement('span');
      art.className = 'cart-empty__art';
      art.setAttribute('aria-hidden', 'true');
      art.appendChild(createCartIcon('icon-bag'));
      var emptyTitle = document.createElement('h3');
      emptyTitle.textContent = 'ยังไม่มีโดรนในตะกร้า';
      var emptyText = document.createElement('p');
      emptyText.textContent = 'เลือกดูคอลเลกชัน แล้วเพิ่มรุ่นที่ถูกใจไว้ที่นี่ ระบบจะเก็บรายการไว้ในเบราว์เซอร์ของคุณเอง';
      var emptyCta = document.createElement('button');
      emptyCta.className = 'btn btn--primary';
      emptyCta.type = 'button';
      emptyCta.setAttribute('data-cart-cta', '');
      emptyCta.appendChild(document.createTextNode('ไปชมคอลเลกชัน '));
      emptyCta.appendChild(createCartIcon('icon-arrow-right'));
      empty.appendChild(art);
      empty.appendChild(emptyTitle);
      empty.appendChild(emptyText);
      empty.appendChild(emptyCta);
      cartBody.replaceChildren(empty);
      cartFoot.hidden = true;
      return;
    }

    var list = document.createElement('ul');
    list.className = 'cart-items';
    list.setAttribute('aria-label', 'รายการสินค้าในตะกร้า');
    cart.forEach(function (line) {
      var product = PRODUCTS[line.id];
      var key = cartLineKey(line);
      var unitPrice = cartUnitPrice(line);
      var accessibleName = cartLineAccessibleName(line);
      var configured = Boolean(line.config && WehaConfig);
      var priced = configured ? WehaConfig.priceConfig(line.id, line.config) : null;
      var summary = configured ? WehaConfig.summary(line.id, line.config) : null;

      var item = document.createElement('li');
      item.className = 'cart-item' + (configured ? ' cart-item--configured' : '');
      item.dataset.key = key;
      item.dataset.id = product.id;

      var thumb = document.createElement('div');
      thumb.className = 'cart-item__thumb';
      var img = document.createElement('img');
      img.src = product.img;
      img.alt = product.alt;
      img.width = 92;
      img.height = 92;
      img.loading = 'lazy';
      thumb.appendChild(img);

      var info = document.createElement('div');
      info.className = 'cart-item__info';

      var name = document.createElement('p');
      name.className = 'cart-item__name';
      name.appendChild(document.createTextNode(product.name));
      if (configured) {
        var tag = document.createElement('span');
        tag.className = 'cart-item__badge';
        tag.textContent = 'จัดสเปก';
        name.appendChild(document.createTextNode(' '));
        name.appendChild(tag);
      }

      var configLine = null;
      if (summary) {
        configLine = document.createElement('p');
        configLine.className = 'cart-item__config';
        var swatch = document.createElement('span');
        swatch.className = 'cart-item__swatch';
        swatch.setAttribute('aria-hidden', 'true');
        if (priced) { swatch.style.backgroundColor = priced.color.hex; }
        configLine.appendChild(swatch);
        configLine.appendChild(document.createTextNode(summary.text));
      }

      var meta = document.createElement('p');
      meta.className = 'cart-item__meta';
      meta.textContent = product.th + ' · ราคาต่อชิ้น ' + baht(unitPrice) + (configured ? ' · ราคารวมตัวเลือกแล้ว' : '');

      var qtyWrap = document.createElement('div');
      qtyWrap.className = 'qty';
      qtyWrap.setAttribute('role', 'group');
      qtyWrap.setAttribute('aria-label', 'จำนวน ' + accessibleName);

      var minus = document.createElement('button');
      minus.className = 'qty__btn';
      minus.type = 'button';
      minus.dataset.qty = '-1';
      minus.disabled = line.qty <= 1;
      minus.setAttribute('aria-label', 'ลดจำนวน ' + accessibleName);
      minus.appendChild(createCartIcon('icon-minus'));

      var qtyVal = document.createElement('span');
      qtyVal.className = 'qty__val';
      qtyVal.textContent = String(line.qty);

      var plus = document.createElement('button');
      plus.className = 'qty__btn';
      plus.type = 'button';
      plus.dataset.qty = '1';
      plus.disabled = line.qty >= MAX_QTY;
      plus.setAttribute('aria-label', 'เพิ่มจำนวน ' + accessibleName);
      plus.appendChild(createCartIcon('icon-plus'));

      qtyWrap.appendChild(minus);
      qtyWrap.appendChild(qtyVal);
      qtyWrap.appendChild(plus);

      info.appendChild(name);
      if (configLine) { info.appendChild(configLine); }
      info.appendChild(meta);
      info.appendChild(qtyWrap);

      var right = document.createElement('div');
      right.className = 'cart-item__right';
      var priceEl = document.createElement('span');
      priceEl.className = 'cart-item__price';
      priceEl.textContent = baht(unitPrice * line.qty);
      var remove = document.createElement('button');
      remove.className = 'cart-item__remove';
      remove.type = 'button';
      remove.setAttribute('data-remove', '');
      remove.setAttribute('aria-label', 'ลบ ' + accessibleName + ' ออกจากตะกร้า');
      remove.appendChild(createCartIcon('icon-trash'));
      right.appendChild(priceEl);
      right.appendChild(remove);

      item.appendChild(thumb);
      item.appendChild(info);
      item.appendChild(right);
      list.appendChild(item);
    });
    cartBody.replaceChildren(list);
    cartFoot.hidden = false;
    var total = baht(cartTotal());
    $('#cart-subtotal').textContent = total;
    $('#cart-total').textContent = total;
  }

  /* ขยับป้ายจำนวนสินค้าบนหัวเว็บเพื่อบอกว่ามีการเพิ่มรายการ */
  function bumpBadge() {
    var badge = $('#cart-count');
    badge.classList.remove('is-bump');
    void badge.offsetWidth;
    badge.classList.add('is-bump');
  }

  /* เพิ่มสินค้าปกติลงตะกร้า: รวมจำนวนเฉพาะรายการปกติรุ่นเดียวกัน ไม่ปนกับรายการจัดสเปก */
  function addToCart(id) {
    if (!isKnownProductId(id)) { return; }
    var existing = cart.find(function (line) { return line.id === id && !line.config; });
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + 1);
    } else {
      cart.push({ id: id, qty: 1 });
    }
    saveCart();
    renderCart();
    bumpBadge();
  }

  /* เพิ่มรายการจัดสเปกจากแคตตาล็อกกลาง: normalize ตัวเลือกใหม่ ตรวจ allowlist และรวมจำนวนเฉพาะการตั้งค่าที่เหมือนกันทุกค่า */
  function addConfiguredToCart(modelId, rawConfig) {
    if (!WehaConfig || typeof modelId !== 'string') { return false; }
    if (!Object.prototype.hasOwnProperty.call(WehaConfig.models, modelId) || !isKnownProductId(modelId)) { return false; }
    if (!rawConfig || typeof rawConfig !== 'object' || Array.isArray(rawConfig)) { return false; }
    var config = WehaConfig.normalizeConfig(modelId, rawConfig);
    var newLine = { id: modelId, qty: 1, config: config };
    var key = cartLineKey(newLine);
    var existing = cart.find(function (line) { return cartLineKey(line) === key; });
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + 1);
    } else {
      cart.push(newLine);
    }
    saveCart();
    renderCart();
    bumpBadge();
    return true;
  }

  /* ปรับจำนวนสินค้าตามส่วนต่าง +1/-1 จากคีย์รายการ แล้วคืนโฟกัสให้ปุ่มที่ยังใช้งานได้แม้ถึงขอบหรือปุ่มตรงข้ามถูก disable */
  function changeQty(key, delta) {
    var line = cart.find(function (item) { return cartLineKey(item) === key; });
    if (!line) { return; }
    line.qty = Math.min(MAX_QTY, Math.max(1, line.qty + delta));
    saveCart();
    renderCart();
    var spokenName = cartLineAccessibleName(line);
    announceCart((delta > 0 ? 'เพิ่มจำนวน ' : 'ลดจำนวน ') + spokenName + ' เป็น ' + line.qty + ' ชิ้น ยอดรวม ' + baht(cartTotal()) + ' บาท');
    var itemEl = findCartItemEl(key);
    if (!itemEl) { return; }
    var target = itemEl.querySelector('[data-qty="' + (delta < 0 ? '-1' : '1') + '"]');
    if (!target || target.disabled) {
      target = itemEl.querySelector('[data-qty="' + (delta < 0 ? '1' : '-1') + '"]');
    }
    if (!target || target.disabled) { target = itemEl.querySelector('[data-remove]'); }
    if (!target || target.disabled) { target = $('#cart-close-btn'); }
    if (target && !target.disabled) { target.focus({ preventScroll: true }); }
  }

  /* ลบสินค้าตามคีย์รายการแล้ววาดใหม่ พร้อมย้ายโฟกัสไปปุ่มลบของรายการถัดไปหรือ CTA ตะกร้าว่าง */
  function removeFromCart(key) {
    var index = cart.findIndex(function (line) { return cartLineKey(line) === key; });
    if (index < 0) { return; }
    var removed = cart.splice(index, 1)[0];
    saveCart();
    renderCart();
    announceCart('ลบ ' + cartLineAccessibleName(removed) + ' ออกจากตะกร้าแล้ว ' + (cart.length ? 'ยอดรวม ' + baht(cartTotal()) + ' บาท' : 'ขณะนี้ตะกร้าว่างแล้ว'));
    var items = $$('.cart-item', cartBody);
    if (items.length) {
      var nextItem = items[Math.min(index, items.length - 1)];
      var nextRemove = nextItem.querySelector('[data-remove]');
      if (nextRemove) { nextRemove.focus({ preventScroll: true }); }
    } else {
      var fallback = $('[data-cart-cta]', cartBody) || $('#cart-close-btn');
      if (fallback) { fallback.focus({ preventScroll: true }); }
    }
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
      var focusTarget = $('#cart-close-btn', overlay) || $('.modal__close', overlay) || $(FOCUSABLE, overlay) || overlay;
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

  /* ปิดเมนูมือถือแล้วพาไปยังส่วนเป้าหมาย: โฟกัส section ปลายทาง (เติม tabindex=-1 ถ้ายังไม่มี) เลื่อนตาม reduced motion และอัปเดต hash */
  function goToMenuTarget(link) {
    var href = link.getAttribute('href') || '';
    var target = href.charAt(0) === '#' && href.length > 1 ? document.getElementById(href.slice(1)) : null;
    if (!target) { closeMobileMenu(); return false; }
    closeMobileMenu(false);
    if (!target.hasAttribute('tabindex')) { target.setAttribute('tabindex', '-1'); }
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    try { window.history.pushState(null, '', '#' + target.id); } catch (error) { /* ถ้าเปลี่ยน hash ไม่ได้ก็ยังเลื่อนและโฟกัสเป้าหมายได้ */ }
    return true;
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

  /* เติมสรุปรายการสั่งจองด้วย createElement/textContent: แสดงชื่อรุ่น สรุปตัวเลือกของรายการจัดสเปก จำนวน และราคาต่อรายการ */
  function renderCheckoutSummary() {
    var wrap = $('#checkout-summary');
    wrap.replaceChildren();
    if (!cart.length) {
      var emptyRow = document.createElement('p');
      emptyRow.className = 'checkout-summary__line';
      var emptyText = document.createElement('span');
      emptyText.textContent = 'ตะกร้าของคุณว่างอยู่';
      emptyRow.appendChild(emptyText);
      wrap.appendChild(emptyRow);
      return;
    }

    var title = document.createElement('p');
    title.className = 'checkout-summary__title';
    title.textContent = 'สรุปรายการสั่งจอง';
    wrap.appendChild(title);

    cart.forEach(function (line) {
      var product = PRODUCTS[line.id];
      var summary = line.config && WehaConfig ? WehaConfig.summary(line.id, line.config) : null;
      var priced = line.config && WehaConfig ? WehaConfig.priceConfig(line.id, line.config) : null;
      var row = document.createElement('div');
      row.className = 'checkout-summary__line' + (summary ? ' checkout-summary__line--configured' : '');

      var info = document.createElement('span');
      info.className = 'checkout-summary__info';
      var name = document.createElement('span');
      name.className = 'checkout-summary__name';
      name.textContent = product.name + ' × ' + line.qty + (summary ? ' · จัดสเปก' : '');
      info.appendChild(name);
      if (summary) {
        var sub = document.createElement('small');
        sub.className = 'checkout-summary__config';
        if (priced) {
          var swatch = document.createElement('span');
          swatch.className = 'cart-item__swatch';
          swatch.setAttribute('aria-hidden', 'true');
          swatch.style.backgroundColor = priced.color.hex;
          sub.appendChild(swatch);
        }
        sub.appendChild(document.createTextNode(summary.text));
        info.appendChild(sub);
      }

      var priceEl = document.createElement('span');
      priceEl.className = 'checkout-summary__price';
      priceEl.textContent = baht(cartUnitPrice(line) * line.qty);
      row.appendChild(info);
      row.appendChild(priceEl);
      wrap.appendChild(row);
    });

    var totalRow = document.createElement('div');
    totalRow.className = 'checkout-summary__total';
    var totalLabel = document.createElement('span');
    totalLabel.textContent = 'ยอดรวม';
    var totalValue = document.createElement('strong');
    totalValue.textContent = baht(cartTotal());
    totalRow.appendChild(totalLabel);
    totalRow.appendChild(totalValue);
    wrap.appendChild(totalRow);
  }

  /* ล้างฟอร์ม คำเตือน และสลับกลับไปหน้าฟอร์มก่อนส่งคำสั่งจอง รวมทั้งคืน aria-labelledby ให้หัวข้อฟอร์ม */
  function resetCheckoutForm() {
    checkoutForm.reset();
    $$('.field.is-invalid', checkoutForm).forEach(function (field) { field.classList.remove('is-invalid'); });
    $$('.field-error', checkoutForm).forEach(function (errorEl) { errorEl.textContent = ''; });
    $$('[aria-invalid]', checkoutForm).forEach(function (input) { input.setAttribute('aria-invalid', 'false'); });
    $('#checkout-content').hidden = false;
    $('#checkout-success').hidden = true;
    checkoutModal.setAttribute('aria-labelledby', 'checkout-title');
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

  /* ตรวจว่าชื่อที่กรอกมีตัวอักษรอย่างน้อยสองตัว และไม่ใช่แท็กมาร์กอัปหรืออักขระควบคุม (รับชื่อไทย/อังกฤษและเครื่องหมายวรรคตอนปกติ) */
  function isValidName(value) {
    if (typeof value !== 'string') { return false; }
    var trimmed = value.trim();
    if (trimmed.length < 2) { return false; }
    if (/[<>]/.test(trimmed)) { return false; }
    if (/[\u0000-\u001F\u007F-\u009F]/.test(trimmed)) { return false; }
    return true;
  }

  /* ตรวจเบอร์โทรศัพท์ไทย: อนุญาตเฉพาะตัวเลข ช่องว่าง - ( ) และ + นำหน้าได้ อักขระอื่นถูกปฏิเสธทันที แล้วจึงเช็กตัวเลข 9–10 หลักขึ้นต้นด้วย 0 */
  function isValidPhone(value) {
    if (typeof value !== 'string') { return false; }
    var trimmed = value.trim();
    if (!trimmed || !/^\+?[0-9()\- ]+$/.test(trimmed)) { return false; }
    var digits = trimmed.replace(/[^0-9]/g, '');
    return /^0[0-9]{8,9}$/.test(digits);
  }

  /* ตรวจรูปแบบอีเมลด้วย allowlist ที่ไม่ยอมให้มีช่องว่าง อักขระ HTML เครื่องหมายคำพูด แบ็กทิก หรืออักขระควบคุม */
  function isValidEmail(value) {
    if (typeof value !== 'string') { return false; }
    var trimmed = value.trim();
    if (!trimmed || trimmed.length > 254) { return false; }
    return /^[A-Za-z0-9]+(?:[._%+-][A-Za-z0-9]+)*@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/.test(trimmed);
  }

  /* แปลงข้อความวันที่ YYYY-MM-DD เป็น Date หลังตรวจ round-trip ปี/เดือน/วันตรงกับค่าที่กรอก คืน null ถ้าวันที่เกินจริงหรือรูปแบบผิด */
  function parseBookingDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) { return null; }
    var parts = value.split('-');
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    var chosen = new Date(year, month - 1, day);
    if (Number.isNaN(chosen.getTime())) { return null; }
    if (chosen.getFullYear() !== year || chosen.getMonth() !== month - 1 || chosen.getDate() !== day) { return null; }
    return chosen;
  }

  /* ตรวจว่าวันที่ที่เลือกเป็นวันจริง ไม่ผ่านมาแล้ว และไม่ใช่วันอาทิตย์ (นัดชมจันทร์–เสาร์) */
  function isValidBookingDate(value) {
    var chosen = parseBookingDate(value);
    if (!chosen) { return false; }
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) { return false; }
    return chosen.getDay() !== 0;
  }

  /* คืนข้อความผิดพลาดรายช่องของวันที่นัดชม หรือคืนข้อความว่างถ้าวันที่ใช้ได้ */
  function bookingDateMessage(value) {
    if (!value) { return 'กรุณาเลือกวันที่สะดวก'; }
    var chosen = parseBookingDate(value);
    if (!chosen) { return 'วันที่ไม่ถูกต้อง กรุณาเลือกวันใหม่จากปฏิทิน'; }
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    if (chosen < today) { return 'วันที่ต้องเป็นวันนี้หรือหลังจากนี้'; }
    if (chosen.getDay() === 0) { return 'นัดชมได้เฉพาะวันจันทร์–เสาร์ ไม่รวมวันอาทิตย์ กรุณาเลือกวันอื่น'; }
    return '';
  }

  /* ล้างคำเตือนของช่องที่แก้ไขทันที ทั้งเหตุการณ์ input และ change (รวมตัวเลือกเวลา) */
  function clearFieldErrorOnEdit(target) {
    if (!target) { return; }
    if (target.name === 'time') {
      var timeError = document.getElementById('booking-time-error');
      if (timeError && timeError.textContent) {
        timeError.textContent = '';
        timeError.closest('.field').classList.remove('is-invalid');
      }
      return;
    }
    if (target.id) {
      var errorEl = document.getElementById(target.id + '-error');
      if (errorEl && errorEl.textContent) { setFieldError(target, ''); }
    }
  }

  /* ล้างคำเตือนของช่องที่ผู้ใช้เพิ่งแก้ไขทันทีที่เริ่มพิมพ์ใหม่ */
  function bindLiveValidation(form) {
    form.addEventListener('input', function (event) { clearFieldErrorOnEdit(event.target); });
    form.addEventListener('change', function (event) { clearFieldErrorOnEdit(event.target); });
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

    var dateMessage = bookingDateMessage(date.value);
    var checks = [
      [name, isValidName(name.value), 'กรุณากรอกชื่อที่ให้เราเรียกคุณ (อย่างน้อย 2 ตัวอักษร และไม่มีอักขระพิเศษอย่าง < หรือ >)'],
      [phone, isValidPhone(phone.value), 'กรุณากรอกเบอร์โทรศัพท์เป็นตัวเลข 9–10 หลัก ขึ้นต้นด้วย 0 ใช้ได้เฉพาะตัวเลข ช่องว่าง - ( ) และ + นำหน้า'],
      [email, isValidEmail(email.value), 'อีเมลยังไม่ถูกต้อง ลองตรวจอีกครั้ง เช่น name@email.com'],
      [date, !dateMessage, dateMessage]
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
      [name, isValidName(name.value), 'กรุณากรอกชื่อ-นามสกุล (อย่างน้อย 2 ตัวอักษร และไม่มีอักขระพิเศษอย่าง < หรือ >)'],
      [phone, isValidPhone(phone.value), 'กรุณากรอกเบอร์โทรศัพท์เป็นตัวเลข 9–10 หลัก ขึ้นต้นด้วย 0 ใช้ได้เฉพาะตัวเลข ช่องว่าง - ( ) และ + นำหน้า'],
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

  /* ---------- แถบข้อความบริการเลื่อน: ปุ่มหยุด/เล่นจริง ---------- */

  /* ผูกปุ่มหยุด/เล่นของ ticker: สลับคลาส is-paused, aria-pressed, ชื่อ accessible และข้อความไทยตามสถานะ */
  function initTicker() {
    var ticker = $('.ticker');
    var toggle = $('#ticker-toggle');
    var label = $('#ticker-toggle-label');
    if (!ticker || !toggle) { return; }
    var paused = false;
    function syncTicker() {
      ticker.classList.toggle('is-paused', paused);
      toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
      toggle.setAttribute('aria-label', paused ? 'เล่นข้อความบริการเลื่อนต่อ' : 'หยุดข้อความบริการเลื่อน');
      if (label) { label.textContent = paused ? 'เล่นต่อ' : 'หยุด'; }
    }
    toggle.addEventListener('click', function () {
      paused = !paused;
      syncTicker();
    });
    syncTicker();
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
        ['ช่องทางติดต่อ', phone + ' · ' + email]
      ];
      /* สร้าง recap นัดชมด้วย createElement + textContent ทุกแถว ไม่ต่อสตริง HTML จากค่าที่ผู้ใช้กรอกหรือค่าจาก select */
      var bookingRecap = $('#booking-recap');
      bookingRecap.replaceChildren();
      rows.forEach(function (row) {
        var rowEl = document.createElement('div');
        var term = document.createElement('dt');
        var detail = document.createElement('dd');
        term.textContent = row[0];
        detail.textContent = row[1];
        rowEl.appendChild(term);
        rowEl.appendChild(detail);
        bookingRecap.appendChild(rowEl);
      });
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
        if (item) { changeQty(item.dataset.key, Number(qtyBtn.dataset.qty)); }
        return;
      }

      var removeBtn = target.closest('[data-remove]');
      if (removeBtn) {
        var removeItem = removeBtn.closest('.cart-item');
        if (removeItem) { removeFromCart(removeItem.dataset.key); }
        return;
      }

      var closeMenuLink = target.closest('[data-close-menu]');
      if (closeMenuLink) {
        if (goToMenuTarget(closeMenuLink)) { event.preventDefault(); }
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
        ['ผู้กรอกข้อมูล', name],
        ['ช่องทางติดต่อ', phone + ' · ' + email]
      ];
      var recap = $('#order-recap');
      recap.replaceChildren();
      rows.forEach(function (row) {
        var rowEl = document.createElement('div');
        var term = document.createElement('dt');
        var detail = document.createElement('dd');
        term.textContent = row[0];
        detail.textContent = row[1];
        rowEl.appendChild(term);
        rowEl.appendChild(detail);
        recap.appendChild(rowEl);
      });

      cart = [];
      saveCart();
      renderCart();

      $('#checkout-content').hidden = true;
      var success = $('#checkout-success');
      success.hidden = false;
      checkoutModal.setAttribute('aria-labelledby', 'checkout-success-title');
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    });

    /* รับการตั้งค่าที่ normalize แล้วจากโชว์รูม 3D: เพิ่มลงตะกร้าและเปิดลิ้นชักพร้อมคืนโฟกัสไปปุ่มหลักเมื่อปิด */
    document.addEventListener('weha:add-configured', function (event) {
      var detail = event && event.detail ? event.detail : {};
      var added = addConfiguredToCart(detail.modelId, detail.config);
      if (added) { openOverlay(cartDrawer, $('#config-add-btn')); }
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
    initTicker();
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
