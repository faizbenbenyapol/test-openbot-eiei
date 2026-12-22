/* เวหาเฮาส์ — Atelier 3D: แคตตาล็อกตัวเลือก (ใช้ร่วมกับตะกร้า) และโชว์รูม Three.js แบบโหลดเมื่อใกล้จอ */
(function () {
  'use strict';

  /* ============================================================
     1) แคตตาล็อกเดโม: เป็นแหล่งข้อมูลเดียวของราคา/ข้อความจัดสเปก
     ============================================================ */

  /* ตรวจว่า object มี key ของตัวเองหรือไม่ ใช้กรองข้อมูลจาก storage และค่าอินพุต */
  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  /* รายการรุ่น: ราคาฐาน ภาพสำรอง สเปกเด่น พิกัด hotspot/กล้อง และคำอธิบายจุดสำคัญของโดรนแต่ละลำ */
  var MODELS = {
    halcyon: {
      name: 'Halcyon H1',
      th: 'เวหา ฮาล์ซิออน',
      tier: 'เรือธงเพื่องานภาพยนตร์',
      basePrice: 189900,
      defaultColor: 'obsidian',
      fallbackImg: 'assets/images/product-halcyon.jpg',
      highlights: { flight: '48 นาที', camera: '8K/60 · 1 นิ้ว', weight: '720 กรัม' },
      camera: { radius: 11.2, target: [0, 0.66, 0], lens: [-0.025, 0.62, 1.36], gimbal: [0.29, 0.66, 1.02], battery: [0, 1.22, -0.24], rotor: [1.52, 1.22, 1.26] },
      hotspots: {
        camera: { label: 'กล้อง 8K', title: 'กล้อง 8K/60 · เซ็นเซอร์ 1 นิ้ว', text: 'เซ็นเซอร์ CMOS 1 นิ้ว จับภาพ 8K/60 และเก็บรายละเอียดในเงามืดได้ครบสำหรับงานภาพยนตร์' },
        gimbal: { label: 'กิมบอล', title: 'กิมบอล 3 แกน', text: 'กิมบอล 3 แกน ประคองภาพให้นิ่ง รองรับสโลว์โมชัน 4K/120 เพื่อเก็บทุกช่วงแสงของวัน' },
        battery: { label: 'แบตเตอรี่', title: 'แบตเตอรี่ 48 นาที', text: 'แบตเตอรี่ 5,000 mAh จ่ายไฟบินต่อเนื่องได้นานสุด 48 นาที รองรับการชาร์จเร็ว 100W' },
        rotor: { label: 'ใบพัด', title: 'ใบพัด 4 ตัว · กันน้ำ IP55', text: 'ใบพัด 4 ตัว ตัวเครื่องกันฝุ่นและน้ำ IP55 พร้อมเซ็นเซอร์รอบทิศทางช่วยเบรกอัตโนมัติ' }
      }
    },
    atelier: {
      name: 'Atelier A5',
      th: 'เวหา อาเตอลิเยร์',
      tier: 'สายภาพยนตร์และงานตัดต่อ',
      basePrice: 124900,
      defaultColor: 'titanium',
      fallbackImg: 'assets/images/product-atelier.jpg',
      highlights: { flight: '42 นาที', camera: '6K/30 · M4/3', weight: '895 กรัม' },
      camera: { radius: 11.2, target: [0, 0.66, 0], lens: [-0.04, 0.62, 1.44], gimbal: [0.3, 0.66, 1.04], battery: [0, 1.24, -0.28], rotor: [1.4, 1.22, 1.15] },
      hotspots: {
        camera: { label: 'กล้อง 6K', title: 'กล้อง 6K/30 · สี 10 บิต', text: 'เซ็นเซอร์ Micro Four Thirds จับภาพ 6K/30 สี 10 บิต เก็บรายละเอียดในเงามืดได้ดีสำหรับงานภาพยนตร์' },
        gimbal: { label: 'กิมบอล', title: 'กิมบอล 3 แกน', text: 'กิมบอล 3 แกน ประคองกล้องให้มั่นคง รองรับงานภาพเคลื่อนไหวและภาพนิ่ง 25 ล้านพิกเซล' },
        battery: { label: 'แบตเตอรี่', title: 'แบตเตอรี่ 42 นาที', text: 'แบตเตอรี่จ่ายไฟสำหรับงานถ่ายต่อเนื่องได้นานสุด 42 นาที เหมาะกับกองถ่ายที่ต้องการความต่อเนื่อง' },
        rotor: { label: 'ใบพัด', title: 'ใบพัด 4 ชุด · 895 กรัม', text: 'ใบพัด 4 ชุด ตัวเครื่องน้ำหนัก 895 กรัม ออกแบบมาเพื่อคนทำงานภาพเคลื่อนไหวโดยเฉพาะ' }
      }
    },
    nomad: {
      name: 'Nomad N2',
      th: 'เวหา โนแมด',
      tier: 'พกพาง่าย น้ำหนักเบา',
      basePrice: 54900,
      defaultColor: 'signal',
      fallbackImg: 'assets/images/product-nomad.jpg',
      highlights: { flight: '34 นาที', camera: '4K/60 · 1/1.3 นิ้ว', weight: '249 กรัม' },
      camera: { radius: 11.6, target: [0, 0.58, 0], lens: [0, 0.62, 1.12], gimbal: [0.16, 0.63, 0.94], battery: [0, 1.03, -0.22], rotor: [1.18, 1.01, 0.95] },
      hotspots: {
        camera: { label: 'กล้อง 4K', title: 'กล้อง 4K/60 · 1/1.3 นิ้ว', text: 'เซ็นเซอร์ 1/1.3 นิ้ว จับภาพ 4K/60 พร้อมโหมดติดตามอัตโนมัติสำหรับคนที่อยากถ่ายคล่องตัว' },
        gimbal: { label: 'กิมบอล', title: 'กิมบอล 3 แกน', text: 'กิมบอล 3 แกน ช่วยประคองภาพให้นิ่งแม้ตัวเครื่องเพียง 249 กรัม พร้อมภาพนิ่ง 48 ล้านพิกเซล' },
        battery: { label: 'แบตเตอรี่', title: 'แบตเตอรี่ 34 นาที', text: 'แบตเตอรี่น้ำหนักเบาจ่ายไฟได้นานสุด 34 นาที ตัวเครื่องรวมแล้วเพียง 249 กรัม' },
        rotor: { label: 'ใบพัด', title: 'ใบพัด 4 ตัว · 249 กรัม', text: 'ใบพัดขนาดกะทัดรัด 4 ตัว พับเก็บได้ในกระเป๋าแจ็กเก็ต น้ำหนักรวมเพียง 249 กรัม' }
      }
    }
  };

  var MODEL_ORDER = ['halcyon', 'atelier', 'nomad'];

  /* สีตัวเครื่องแบบคัดสรร: hex ถูกใช้ทั้งป้ายสีใน UI และสีวัสดุจริงบนตัวแบบ */
  var COLORS = {
    obsidian: { name: 'Obsidian Ink', th: 'ดำหมึก', hex: '#1b1e24' },
    titanium: { name: 'Titanium', th: 'ไทเทเนียม', hex: '#a6abb0' },
    signal: { name: 'Signal Orange', th: 'ส้มสัญญาณ', hex: '#e4571b' },
    ivory: { name: 'Ivory', th: 'งาช้าง', hex: '#ece3d0' }
  };

  var COLOR_ORDER = ['obsidian', 'titanium', 'signal', 'ivory'];

  /* วัสดุ/ผิว: ราคาเสริมและค่าพารามิเตอร์สำหรับ MeshPhysicalMaterial */
  var MATERIALS = {
    satin: { name: 'Satin', th: 'ซาติน', price: 0, metalness: 0.08, roughness: 0.56, clearcoat: 0.14, clearcoatRoughness: 0.52, envIntensity: 0.55, map: null },
    anodized: { name: 'Anodized', th: 'อะโนไดซ์', price: 7900, metalness: 0.82, roughness: 0.24, clearcoat: 0.46, clearcoatRoughness: 0.2, envIntensity: 0.95, map: null },
    carbon: { name: 'Carbon Signature', th: 'คาร์บอน', price: 15900, metalness: 0.38, roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.15, envIntensity: 0.72, map: 'carbon' }
  };

  var MATERIAL_ORDER = ['satin', 'anodized', 'carbon'];

  /* แพ็กเกจเสริมแบบเลือกหลายรายการ: ลำดับใน PACKAGE_ORDER ใช้จัดเรียงคีย์ตะกร้าให้คงที่ */
  var PACKAGES = {
    range: { label: 'ชุดแบตเตอรี่เดินทางไกล', price: 18900 },
    creator: { label: 'ชุดภาพยนตร์ Creator', price: 32900 },
    leather: { label: 'กระเป๋าขนส่งหนังแท้', price: 9900 }
  };

  var PACKAGE_ORDER = ['range', 'creator', 'leather'];
  var DEFAULT_CUSTOM_HEX = '#3a6ea5';

  /* ตรวจ hex สีแบบเข้มงวด: รับเฉพาะ #RRGGBB หกหลักเท่านั้น คืนค่าตัวพิมพ์เล็กหรือ null */
  function normalizeHex(value) {
    if (typeof value !== 'string') { return null; }
    var trimmed = value.trim();
    return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed.toLowerCase() : null;
  }

  /* สร้างการตั้งค่าเริ่มต้นของรุ่นนั้น (วัสดุ Satin ราคาเสริม 0 และยังไม่เลือกแพ็กเกจ) */
  function defaultConfig(modelId) {
    var model = hasOwn(MODELS, modelId) ? MODELS[modelId] : MODELS.halcyon;
    var colorKey = model.defaultColor;
    return { color: { preset: colorKey, hex: COLORS[colorKey].hex }, material: 'satin', packages: [] };
  }

  /* คัดลอกการตั้งค่าแบบลึก เพื่อไม่ให้ state ภายในแชร์ object เดียวกับผู้เรียก */
  function cloneConfig(config) {
    return {
      color: { preset: config.color.preset, hex: config.color.hex },
      material: config.material,
      packages: config.packages.slice()
    };
  }

  /* ทำความสะอาดการตั้งค่าจากแหล่งใดก็ตาม: allowlist สี วัสดุ และแพ็กเกจ พร้อม normalize hex และคีย์ */
  function normalizeConfig(modelId, raw) {
    var fallback = defaultConfig(modelId);
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) { return fallback; }

    var result = fallback;
    if (raw.color && typeof raw.color === 'object' && !Array.isArray(raw.color)) {
      var preset = raw.color.preset;
      if (typeof preset === 'string' && hasOwn(COLORS, preset)) {
        result.color = { preset: preset, hex: COLORS[preset].hex };
      } else if (preset === 'custom') {
        var customHex = normalizeHex(raw.color.hex);
        if (customHex) { result.color = { preset: 'custom', hex: customHex }; }
      }
    }

    if (typeof raw.material === 'string' && hasOwn(MATERIALS, raw.material)) {
      result.material = raw.material;
    }

    if (Array.isArray(raw.packages)) {
      var chosen = {};
      raw.packages.forEach(function (id) {
        if (typeof id === 'string' && hasOwn(PACKAGES, id)) { chosen[id] = true; }
      });
      result.packages = PACKAGE_ORDER.filter(function (id) { return chosen[id] === true; });
    }

    return result;
  }

  /* คีย์การตั้งค่าที่เป็นเอกภาพ ใช้เทียบว่าเป็นการตั้งค่าเดิมซ้ำหรือไม่ */
  function configKey(modelId, raw) {
    var config = normalizeConfig(modelId, raw);
    return modelId + '|' + config.color.preset + ':' + config.color.hex + '|' + config.material + '|' + config.packages.join(',');
  }

  /* คืนข้อมูลสีสำหรับแสดงผล รองรับทั้งสีคัดสรรและสีสั่งทำ */
  function colorInfo(color) {
    if (color.preset === 'custom') {
      return { preset: 'custom', name: 'สีสั่งทำ', th: color.hex.toUpperCase(), hex: color.hex, custom: true };
    }
    var preset = hasOwn(COLORS, color.preset) ? COLORS[color.preset] : COLORS.obsidian;
    return { preset: color.preset, name: preset.name, th: preset.th, hex: preset.hex, custom: false };
  }

  /* สรุปข้อความตัวเลือกสำหรับแสดงในตะกร้า/หน้าต่างยืนยัน และคืนค่าสีกับวัสดุที่ resolve แล้ว */
  function configSummary(modelId, raw) {
    var config = normalizeConfig(modelId, raw);
    var color = colorInfo(config.color);
    var material = MATERIALS[config.material];
    var packages = config.packages.map(function (id) { return PACKAGES[id]; });
    var packagesText = packages.length ? packages.map(function (pkg) { return pkg.label; }).join(', ') : 'ไม่เลือกแพ็กเกจเสริม';
    var colorPlain = color.custom ? 'สีสั่งทำ ' + color.hex.toUpperCase() : color.name;
    var colorFull = color.custom ? color.th : color.name + ' · ' + color.th;
    var packagePhrase = packages.length ? 'แพ็กเกจ ' + packagesText : 'ไม่เลือกแพ็กเกจเสริม';
    return {
      color: color,
      colorPlain: colorPlain,
      colorFull: colorFull,
      material: material,
      materialFull: material.name + ' · ' + material.th,
      packages: packages,
      packagesText: packagesText,
      text: 'สี ' + colorPlain + ' · ผิว ' + material.name + ' · ' + packagePhrase
    };
  }

  /* คำนวณราคาจากแคตตาล็อกเท่านั้น ไม่เชื่อราคาที่อาจถูกฝังมาใน storage */
  function priceConfig(modelId, raw) {
    if (!hasOwn(MODELS, modelId)) { return null; }
    var config = normalizeConfig(modelId, raw);
    var model = MODELS[modelId];
    var material = MATERIALS[config.material];
    var packages = config.packages.map(function (id) { return PACKAGES[id]; });
    var packagesPrice = packages.reduce(function (sum, pkg) { return sum + pkg.price; }, 0);
    return {
      modelId: modelId,
      model: model,
      config: config,
      color: colorInfo(config.color),
      material: material,
      packages: packages,
      base: model.basePrice,
      materialPrice: material.price,
      packagesPrice: packagesPrice,
      total: model.basePrice + material.price + packagesPrice
    };
  }

  /* เปิด API แคตตาล็อกให้ script.js ใช้ตรวจสอบและคิดราคาตะกร้าจากแหล่งเดียวกัน */
  window.WehaConfig = {
    models: MODELS,
    modelOrder: MODEL_ORDER,
    colors: COLORS,
    colorOrder: COLOR_ORDER,
    materials: MATERIALS,
    materialOrder: MATERIAL_ORDER,
    packages: PACKAGES,
    packageOrder: PACKAGE_ORDER,
    defaultConfig: defaultConfig,
    cloneConfig: cloneConfig,
    normalizeConfig: normalizeConfig,
    configKey: configKey,
    colorInfo: colorInfo,
    summary: configSummary,
    priceConfig: priceConfig,
    normalizeHex: normalizeHex
  };

  /* ============================================================
     2) สถานะและตัวควบคุมแผงจัดสเปก (ทำงานได้แม้ WebGL ยังไม่พร้อม)
     ============================================================ */

  var doc = document;
  var THREE = null;
  var els = {};
  var activeModel = 'halcyon';
  var modelStates = {
    halcyon: defaultConfig('halcyon'),
    atelier: defaultConfig('atelier'),
    nomad: defaultConfig('nomad')
  };
  var activePreset = 'hero';
  var VIEW_ORDER = ['hero', 'side', 'top', 'camera'];
  var VIEW_LABELS = { hero: '3/4 หน้า', side: 'ด้านข้าง', top: 'ด้านบน', camera: 'โชว์กล้อง' };
  var autoRotate = false;
  var HOTSPOT_KEYS = ['camera', 'gimbal', 'battery', 'rotor'];
  var HOTSPOT_VIEWS = {
    camera: { theta: 0.34, phi: 1.33, radiusFactor: 0.42 },
    gimbal: { theta: 0.42, phi: 1.36, radiusFactor: 0.45 },
    battery: { theta: 2.55, phi: 0.62, radiusFactor: 0.5 },
    rotor: { theta: 0.98, phi: 0.78, radiusFactor: 0.52 }
  };
  var HOTSPOT_OFFSETS = {
    camera: { x: -0.21, y: 0.14 },
    gimbal: { x: 0.19, y: 0.2 },
    battery: { x: -0.2, y: -0.17 },
    rotor: { x: 0.2, y: -0.12 }
  };

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var prefersReduced = motionQuery ? motionQuery.matches : false;

  var isReady = false;
  var isFallback = false;
  var threeStarted = false;
  var stageInView = false;
  var frameId = null;
  var lastFrameTime = 0;
  var isCompact = window.matchMedia ? window.matchMedia('(max-width: 720px)').matches : false;
  var hotspotsVisible = !isCompact;
  var pinnedHotspot = null;
  var hoveredHotspot = null;
  var shownHotspot = null;
  var barExpanded = !isCompact;

  /* ค่าเป้าหมายกล้องแบบ spherical: theta=มุมหมุนรอบตัว, phi=เงยจากด้านบน, radius=ระยะห่าง */
  var cam = { theta: 0.64, phi: 1.12, radius: 9.4, tx: 0, ty: 0.68, tz: 0 };
  var velTheta = 0;
  var velPhi = 0;
  var tween = null;
  var isDragging = false;
  var activePointerId = null;
  var lastPointerX = 0;
  var lastPointerY = 0;
  var lastPointerTime = 0;
  var isPinching = false;
  var pinchStartDistance = 0;
  var pinchStartRadius = 5;

  var ROTATE_SPEED = 0.0082;
  var TILT_SPEED = 0.0058;
  var AUTO_SPEED = 0.28;
  var TAU = Math.PI * 2;
  var BASE_FOV = 31;
  var BASE_ASPECT = 16 / 10;

  var renderer = null;
  var scene = null;
  var camera = null;
  var droneRoot = null;
  var bodyMaterial = null;
  var carbonTexture = null;
  var envRenderTarget = null;
  var propRotors = [];
  var propAngle = 0;
  var phase = null;

  /* ค้นหาองค์ประกอบเดียวจาก selector */
  function $(selector, root) { return (root || doc).querySelector(selector); }

  /* ค้นหาองค์ประกอบทั้งหมดเป็นอาร์เรย์จาก selector */
  function $$(selector, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(selector)); }

  /* จัดรูปแบบจำนวนเงินเป็นบาทแบบไม่มีทศนิยม ใช้ตัวเลขสากลเพื่อให้หลักพันมีเครื่องหมายคั่นชัดเจน */
  function baht(amount) { return '฿' + Number(amount).toLocaleString('en-US'); }

  /* ดึงการตั้งค่าปัจจุบันของรุ่นที่เลือกพร้อมราคาที่คำนวณสดจากแคตตาล็อก */
  function currentPriceConfig() { return priceConfig(activeModel, modelStates[activeModel]); }

  /* ตั้งข้อความ live region ของราคา/การตั้งค่าให้โปรแกรมอ่านหน้าจอประกาศเมื่อเปลี่ยน */
  function announceConfig(message) {
    if (!els.configLive) { return; }
    els.configLive.textContent = '';
    window.setTimeout(function () { els.configLive.textContent = message; }, 30);
  }

  /* ประกาศข้อความสถานะของเวที 3D โดยไม่รบกวนการอ่านเนื้อหาอื่น */
  function announceStage(message) {
    if (!els.stageLive) { return; }
    els.stageLive.textContent = '';
    window.setTimeout(function () { els.stageLive.textContent = message; }, 30);
  }

  /* ตั้งข้อความ aria-label ของ canvas ให้ตรงกับรุ่น สี ผิว และมุมมองล่าสุด */
  function updateCanvasLabel() {
    if (!els.canvas) { return; }
    var p = currentPriceConfig();
    var s = configSummary(activeModel, modelStates[activeModel]);
    var viewText = activePreset ? 'มุมมอง' + VIEW_LABELS[activePreset] : 'มุมมองอิสระ';
    if (isFallback) {
      els.canvas.setAttribute('aria-label', 'โชว์รูม 3D ไม่พร้อมใช้งาน กำลังแสดงภาพสำรอง ' + p.model.name);
      return;
    }
    els.canvas.setAttribute('aria-label', 'แบบจำลอง 3D ของ ' + p.model.name + ' สี ' + s.colorPlain + ' ผิว ' + p.material.name + ' ' + viewText + ' หมุนได้ 360 องศา');
  }

  /* อัปเดตภาพสำรองและคำบรรยายเมื่อ WebGL ใช้ไม่ได้ หรือเมื่อเปลี่ยนรุ่นระหว่าง fallback */
  function updateFallbackMedia() {
    if (!els.fallbackImg) { return; }
    var p = currentPriceConfig();
    var s = configSummary(activeModel, modelStates[activeModel]);
    if (els.fallbackImg.getAttribute('src') !== p.model.fallbackImg) { els.fallbackImg.src = p.model.fallbackImg; }
    els.fallbackImg.alt = 'ภาพสำรอง ' + p.model.name + ' สี ' + s.colorPlain;
    if (els.fallbackConfig) { els.fallbackConfig.textContent = p.model.name + ' · ' + s.colorPlain + ' · ผิว ' + p.material.name; }
  }

  /* วาดข้อความสรุป สเปกเด่น ราคาแยกส่วน ป้ายบนเวที และแถบสรุปด้านล่างให้ตรงกับ state ปัจจุบัน; announce=true จะอัปเดต live region */
  function updateUI(announce) {
    var p = currentPriceConfig();
    var s = configSummary(activeModel, modelStates[activeModel]);
    var model = p.model;

    els.legendModel.textContent = model.name;
    els.legendColor.textContent = p.config.color.preset === 'custom' ? 'สีสั่งทำ ' + p.color.hex.toUpperCase() : p.color.name;
    els.legendMaterial.textContent = p.material.name;

    els.summaryModel.textContent = model.name;
    els.summaryColor.textContent = p.config.color.preset === 'custom' ? 'สีสั่งทำ · ' + p.color.hex.toUpperCase() : s.colorFull;
    els.summaryMaterial.textContent = s.materialFull;
    els.summaryPackages.textContent = s.packagesText;

    els.priceBase.textContent = baht(p.base);
    els.priceMaterialName.textContent = p.material.name;
    els.priceMaterial.textContent = '+' + baht(p.materialPrice);
    els.pricePackages.textContent = '+' + baht(p.packagesPrice);
    els.configTotal.textContent = baht(p.total);

    els.specModelName.textContent = model.name;
    els.specModelSub.textContent = model.th + ' · ' + model.tier;
    els.specFlight.textContent = model.highlights.flight;
    els.specCamera.textContent = model.highlights.camera;
    els.specWeight.textContent = model.highlights.weight;

    els.stage.dataset.model = activeModel;
    els.stageModelName.textContent = model.name;
    els.stageFinish.textContent = p.material.name + ' · ' + s.colorPlain;

    els.barModelName.textContent = model.name;
    els.barModelTh.textContent = model.th;
    els.barSummaryText.textContent = s.colorPlain + ' · ' + p.material.name + ' · ' + s.packagesText;
    els.barTotal.textContent = baht(p.total);

    els.customRow.classList.toggle('is-active', p.config.color.preset === 'custom');
    var customHex = normalizeHex(els.colorInput.value) || DEFAULT_CUSTOM_HEX;
    els.customOutput.textContent = customHex.toUpperCase();

    updateHotspotContent();
    if (isFallback) { updateFallbackMedia(); }
    updateCanvasLabel();

    if (announce) {
      var pkgText = s.packages.length ? 'แพ็กเกจ ' + s.packagesText : 'ไม่เลือกแพ็กเกจเสริม';
      announceConfig('อัปเดตการตั้งค่า ' + model.name + ' สี ' + s.colorPlain + ' ผิว ' + p.material.name + ' ' + pkgText + ' ราคารวม ' + baht(p.total) + ' บาท');
    }
  }

  /* ซิงก์ค่าจาก state ของรุ่นที่เลือกกลับไปยัง radio, checkbox และช่องเลือกสีบนฟอร์ม */
  function syncFormControls() {
    var config = modelStates[activeModel];
    $$('input[name="config-model"]', els.form).forEach(function (input) { input.checked = input.value === activeModel; });
    $$('input[name="config-color"]', els.form).forEach(function (input) { input.checked = config.color.preset === input.value; });
    $$('input[name="config-material"]', els.form).forEach(function (input) { input.checked = input.value === config.material; });
    $$('input[name="config-package"]', els.form).forEach(function (input) { input.checked = config.packages.indexOf(input.value) !== -1; });
    if (config.color.preset === 'custom') {
      els.colorInput.value = config.color.hex;
    } else if (!normalizeHex(els.colorInput.value)) {
      els.colorInput.value = DEFAULT_CUSTOM_HEX;
    }
  }

  /* เปลี่ยนรุ่นที่กำลังจัดสเปก: โหลดตัวเลือกที่จำไว้ของรุ่นนั้น ซิงก์ฟอร์ม วัสดุ 3D และกลับไปมุม 3/4 หน้า */
  function chooseModel(modelId) {
    if (!hasOwn(MODELS, modelId) || modelId === activeModel) { return; }
    activeModel = modelId;
    syncFormControls();
    applyAppearance();
    goPreset('hero');
    updateUI(true);
    announceStage('สลับไปที่รุ่น ' + MODELS[activeModel].name + ' แล้ว กำลังแสดงมุมมอง 3/4 หน้า');
  }

  /* รับการเปลี่ยนสี วัสดุ หรือแพ็กเกจจาก event แล้วอัปเดต UI กับตัวแบบทันที */
  function handleFormChange(event) {
    var target = event.target;
    if (!target || !target.name) { return; }

    if (target.name === 'config-model') {
      chooseModel(target.value);
      return;
    }

    if (target.name === 'config-color') {
      if (hasOwn(COLORS, target.value)) {
        modelStates[activeModel].color = { preset: target.value, hex: COLORS[target.value].hex };
        commitConfigChange();
      }
      return;
    }

    if (target.name === 'config-material') {
      if (hasOwn(MATERIALS, target.value)) {
        modelStates[activeModel].material = target.value;
        commitConfigChange();
      }
      return;
    }

    if (target.name === 'config-package') {
      var checked = $$('input[name="config-package"]', els.form).filter(function (input) { return input.checked; }).map(function (input) { return input.value; });
      var chosen = {};
      checked.forEach(function (id) { if (hasOwn(PACKAGES, id)) { chosen[id] = true; } });
      modelStates[activeModel].packages = PACKAGE_ORDER.filter(function (id) { return chosen[id] === true; });
      commitConfigChange();
    }
  }

  /* บันทึกการเปลี่ยนสี/วัสดุ/แพ็กเกจแล้วสะท้อนผลบน UI วัสดุ 3D และ live region */
  function commitConfigChange() {
    modelStates[activeModel] = normalizeConfig(activeModel, modelStates[activeModel]);
    updateUI(true);
    applyAppearance();
    requestRender();
  }

  /* เปลี่ยนไปใช้สีสั่งทำจาก input type=color โดยตรวจ hex ก่อนใช้ทุกครั้ง */
  function applyCustomColor(value, announce) {
    var hex = normalizeHex(value);
    if (!hex) { return; }
    els.customOutput.textContent = hex.toUpperCase();
    var config = modelStates[activeModel];
    if (config.color.preset === 'custom' && config.color.hex === hex) {
      els.customRow.classList.add('is-active');
      return;
    }
    config.color = { preset: 'custom', hex: hex };
    $$('input[name="config-color"]', els.form).forEach(function (input) { input.checked = false; });
    modelStates[activeModel] = normalizeConfig(activeModel, config);
    updateUI(announce !== false);
    applyAppearance();
    requestRender();
  }

  /* เมื่อผู้ใช้แตะช่องเลือกสี ให้สลับมาใช้สีสั่งทำแม้ยังไม่เปลี่ยนเฉดสี */
  function handleCustomColorClick() {
    applyCustomColor(els.colorInput.value, true);
  }

  /* เมื่อเลือกเฉดใหม่ในช่องสี ให้ใช้สีนั้นเป็นสีตัวเครื่องทันที */
  function handleCustomColorInput() {
    applyCustomColor(els.colorInput.value, true);
  }

  /* รีเซ็ตเฉพาะการตั้งค่าของรุ่นปัจจุบันกลับเป็นค่าเริ่มต้น (ไม่รีเซ็ตมุมกล้อง) */
  function resetCurrentConfig() {
    modelStates[activeModel] = defaultConfig(activeModel);
    syncFormControls();
    updateUI(false);
    applyAppearance();
    requestRender();
    var p = currentPriceConfig();
    announceConfig('รีเซ็ตการตั้งค่า ' + p.model.name + ' กลับเป็นค่าเริ่มต้นแล้ว ราคารวม ' + baht(p.total) + ' บาท');
  }

  /* ส่งสแนปช็อตการตั้งค่าที่ normalize แล้วไปให้ script.js เพิ่มลงตะกร้าและเปิดลิ้นชัก */
  function submitCurrentConfig() {
    var config = normalizeConfig(activeModel, modelStates[activeModel]);
    modelStates[activeModel] = config;
    var detail = { modelId: activeModel, config: cloneConfig(config) };
    doc.dispatchEvent(new CustomEvent('weha:add-configured', { detail: detail }));
    announceConfig('เพิ่มการตั้งค่าลงตะกร้าแล้ว: ' + MODELS[activeModel].name + ' ' + configSummary(activeModel, config).text);
  }

  /* ============================================================
     3) กล้องเชิงมุม: preset, tween, ลากหมุน, ซูม, คีย์บอร์ด
     ============================================================ */

  /* จำกัดมุมเงยไม่ให้กล้องพลิกข้ามขั้วหรือหลุดใต้แท่นแสดง */
  function clampPhi(value) { return Math.max(0.22, Math.min(1.5, value)); }

  /* ระยะซูมต่ำสุด/สูงสุดอิงสัดส่วนกับระยะพอดีของแต่ละรุ่น */
  function radiusBounds() {
    var base = MODELS[activeModel].camera.radius;
    return { min: base * 0.42, max: base * 1.65, base: base };
  }

  /* จำกัดระยะกล้องให้อยู่ในช่วงที่มองเห็นโดรนและไม่ทะลุตัวแบบ */
  function clampRadius(value) {
    var b = radiusBounds();
    return Math.max(b.min, Math.min(b.max, value));
  }

  /* คำนวณมุมกล้องของ preset แต่ละแบบจากข้อมูลรุ่น ได้แก่ 3/4 หน้า, ด้านข้าง, ด้านบน และโชว์กล้อง */
  function getPreset(mode, modelId) {
    var m = MODELS[modelId];
    var c = m.camera;
    var r = c.radius;
    if (mode === 'side') { return { theta: Math.PI / 2, phi: 1.42, radius: r * 0.92, tx: 0, ty: c.target[1], tz: 0 }; }
    if (mode === 'top') { return { theta: -0.52, phi: 0.4, radius: r * 1.03, tx: 0, ty: c.target[1], tz: 0 }; }
    if (mode === 'camera') { return { theta: 0.34, phi: 1.33, radius: r * 0.42, tx: c.lens[0], ty: c.lens[1], tz: c.lens[2] }; }
    return { theta: 0.64, phi: 1.12, radius: r, tx: c.target[0], ty: c.target[1], tz: c.target[2] };
  }

  /* เลือกค่า theta เป้าหมายที่ใกล้กับมุมปัจจุบันที่สุด เพื่อให้ preset หมุนไปทางสั้นและไม่วนหลายรอบ */
  function nearestTheta(targetTheta, fromTheta) {
    return targetTheta + Math.round((fromTheta - targetTheta) / TAU) * TAU;
  }

  /* อัปเดตจุดบอกมุมมองใน carousel ให้เหลือเพียงจุดที่ตรงกับมุมปัจจุบัน และอัปเดตข้อความcaption */
  function updatePresetButtons(mode) {
    $$('.view-dot', els.stage).forEach(function (button) {
      button.setAttribute('aria-pressed', button.dataset.view === mode ? 'true' : 'false');
    });
    if (els.viewCaption) { els.viewCaption.textContent = mode ? VIEW_LABELS[mode] : 'มุมมองอิสระ'; }
  }

  /* เลื่อนไปมุมมองก่อนหน้า/ถัดไปตามลำดับ VIEW_ORDER โดยหมุนวนกลับต้นเมื่อสุดรายการ */
  function goPresetAdjacent(step) {
    if (isFallback) { return; }
    var index = VIEW_ORDER.indexOf(activePreset);
    var next = index < 0 ? (step > 0 ? 0 : VIEW_ORDER.length - 1) : (index + step + VIEW_ORDER.length) % VIEW_ORDER.length;
    goPreset(VIEW_ORDER[next]);
  }

  /* ตั้งค่าเป้าหมายการเคลื่อนกล้องชั่วคราว: เคารพ reduced-motion โดยกระโดดทันทีและไม่ค้าง tween */
  function startTween(destination, duration) {
    var dest = {
      theta: destination.theta,
      phi: clampPhi(destination.phi),
      radius: clampRadius(destination.radius),
      tx: destination.tx,
      ty: destination.ty,
      tz: destination.tz
    };
    if (prefersReduced || !duration) {
      cam.theta = dest.theta;
      cam.phi = dest.phi;
      cam.radius = dest.radius;
      cam.tx = dest.tx;
      cam.ty = dest.ty;
      cam.tz = dest.tz;
      velTheta = 0;
      velPhi = 0;
      tween = null;
      applyCameraToScene();
      requestRender();
      return;
    }
    tween = {
      from: { theta: cam.theta, phi: cam.phi, radius: cam.radius, tx: cam.tx, ty: cam.ty, tz: cam.tz },
      to: dest,
      start: performance.now(),
      duration: duration
    };
  }

  /* ค่าปลายทางที่สมบูรณ์ของการเคลื่อนไหวปัจจุบัน ใช้สะสมการกดปุ่มหมุน/ซูมซ้ำระหว่าง tween ยังไม่จบ */
  function tweenBase() {
    if (tween) {
      return { theta: tween.to.theta, phi: tween.to.phi, radius: tween.to.radius, tx: tween.to.tx, ty: tween.to.ty, tz: tween.to.tz };
    }
    return { theta: cam.theta, phi: cam.phi, radius: cam.radius, tx: cam.tx, ty: cam.ty, tz: cam.tz };
  }

  /* หมุนด้วยปุ่มหรือคีย์บอร์ดเป็นมุม delta เรเดียน โดยสะสมต่อจากปลายทางเดิมถ้ามี tween อยู่ */
  function nudgeYaw(delta, announceText) {
    if (isFallback) { return; }
    activePreset = null;
    updatePresetButtons(null);
    updateCanvasLabel();
    var base = tweenBase();
    startTween({ theta: base.theta + delta, phi: base.phi, radius: base.radius, tx: base.tx, ty: base.ty, tz: base.tz }, 0.32);
    if (announceText) { announceStage(announceText); }
  }

  /* ปรับมุมเงยขึ้นหรือลงด้วยคีย์บอร์ด โดยสะสมจากปลายทางของ tween ปัจจุบัน */
  function nudgePhi(delta) {
    if (isFallback) { return; }
    activePreset = null;
    updatePresetButtons(null);
    updateCanvasLabel();
    var base = tweenBase();
    startTween({ theta: base.theta, phi: clampPhi(base.phi + delta), radius: base.radius, tx: base.tx, ty: base.ty, tz: base.tz }, 0.28);
  }

  /* ซูมเข้าหรือออกด้วยตัวคูณระยะ โดยสะสมจากปลายทางของ tween ปัจจุบัน */
  function zoomBy(factor) {
    if (isFallback) { return; }
    var base = tweenBase();
    startTween({ theta: base.theta, phi: base.phi, radius: clampRadius(base.radius * factor), tx: base.tx, ty: base.ty, tz: base.tz }, 0.3);
  }

  /* เปลี่ยนไปยังมุมมองสำเร็จรูปที่ระบุ หมุนไปทางสั้น ใช้เวลา 0.36 วินาที และเคลียร์ hotspot ที่ปักหมุดไว้ */
  function goPreset(mode) {
    if (!hasOwn(VIEW_LABELS, mode)) { mode = 'hero'; }
    if (isFallback) { return; }
    clearHotspotSelection();
    activePreset = mode;
    updatePresetButtons(mode);
    var p = getPreset(mode, activeModel);
    p.theta = nearestTheta(p.theta, cam.theta);
    startTween(p, 0.36);
    updateCanvasLabel();
    announceStage('เปลี่ยนเป็นมุมมอง' + VIEW_LABELS[mode]);
  }

  /* เปิดหรือปิดการหมุนอัตโนมัติ ปรับ aria-pressed และสถานะปุ่มให้ตรง */
  function toggleAutoRotate() {
    if (isFallback) { return; }
    autoRotate = !autoRotate;
    els.autoBtn.setAttribute('aria-pressed', autoRotate ? 'true' : 'false');
    announceStage(autoRotate ? 'เปิดการหมุนอัตโนมัติ' : 'ปิดการหมุนอัตโนมัติ');
    requestRender();
  }

  /* วางตำแหน่งและทิศทางกล้องจากค่า spherical ปัจจุบัน (มือถือขยับเข้า 10% ให้โดรนเด่นขึ้น) แล้วเตรียมเรนเดอร์ */
  function applyCameraToScene() {
    if (!camera) { return; }
    var sinPhi = Math.sin(cam.phi);
    var viewRadius = cam.radius * (isCompact ? 0.76 : 1);
    camera.position.set(
      cam.tx + viewRadius * sinPhi * Math.sin(cam.theta),
      cam.ty + viewRadius * Math.cos(cam.phi),
      cam.tz + viewRadius * sinPhi * Math.cos(cam.theta)
    );
    camera.lookAt(cam.tx, cam.ty, cam.tz);
  }

  /* รีเซ็ตกล้องทันทีไปยังมุม 3/4 หน้า ใช้ตอนสร้างฉากครั้งแรกหรือเมื่อเปลี่ยนรุ่นก่อน Three พร้อม */
  function resetCameraImmediate() {
    var p = getPreset(activePreset || 'hero', activeModel);
    cam.theta = p.theta;
    cam.phi = p.phi;
    cam.radius = p.radius;
    cam.tx = p.tx;
    cam.ty = p.ty;
    cam.tz = p.tz;
    tween = null;
    velTheta = 0;
    velPhi = 0;
  }

  /* เริ่มลากหมุน: ยกเลิก tween จับ pointer และโฟกัสเวทีเพื่อให้ล้อเมาส์/คีย์บอร์ดทำงานต่อเนื่อง */
  function onPointerDown(event) {
    if (!isReady || isFallback) { return; }
    if (event.pointerType === 'mouse' && event.button !== 0) { return; }
    if (isPinching) { return; }
    if (event.pointerType === 'touch') { focusStage(); }
    try { els.canvas.setPointerCapture(event.pointerId); } catch (error) { /* บางเบราว์เซอร์ไม่รองรับ pointer capture */ }
    isDragging = true;
    activePointerId = event.pointerId;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    lastPointerTime = performance.now();
    tween = null;
    velTheta = 0;
    velPhi = 0;
    activePreset = null;
    updatePresetButtons(null);
    updateCanvasLabel();
    els.canvas.classList.add('is-dragging');
    if (event.pointerType === 'mouse') { event.preventDefault(); }
  }

  /* ระหว่างลาก: หมุนกล้องตามระยะการขยับและสะสมความเร็วไว้สร้าง inertia ตอนปล่อย */
  function onPointerMove(event) {
    if (!isDragging || event.pointerId !== activePointerId || isPinching) { return; }
    var now = performance.now();
    var dt = Math.max(8, now - lastPointerTime) / 1000;
    var dx = event.clientX - lastPointerX;
    var dy = event.clientY - lastPointerY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    lastPointerTime = now;
    if (!dx && !dy) { return; }

    var deltaTheta = -dx * ROTATE_SPEED;
    var deltaPhi = -dy * TILT_SPEED;
    cam.theta += deltaTheta;
    cam.phi = clampPhi(cam.phi + deltaPhi);
    if (Math.abs(dx) > 0) { velTheta = velTheta * 0.45 + (deltaTheta / dt) * 0.55; }
    if (Math.abs(dy) > 0) { velPhi = velPhi * 0.45 + (deltaPhi / dt) * 0.55; }
    requestRender();
  }

  /* จบการลาก: ปล่อย pointer capture และส่งต่อความเร็วให้ inertia ถ้าไม่ได้เปิด reduced-motion */
  function onPointerUp(event) {
    if (!isDragging || event.pointerId !== activePointerId) { return; }
    isDragging = false;
    activePointerId = null;
    els.canvas.classList.remove('is-dragging');
    try { els.canvas.releasePointerCapture(event.pointerId); } catch (error) { /* ไม่มี capture ค้าง */ }
    if (prefersReduced) { velTheta = 0; velPhi = 0; }
    var speed = Math.sqrt(velTheta * velTheta + velPhi * velPhi);
    if (speed > 5) { velTheta *= 5 / speed; velPhi *= 5 / speed; }
    if (speed < 0.04) { velTheta = 0; velPhi = 0; }
    requestRender();
  }

  /* จัดการ pointercancel ระหว่างลากบน canvas เพื่อหยุด inertia และคืนสถานะการลากให้เรียบร้อย */
  function onPointerCancel(event) {
    if (!isDragging || event.pointerId !== activePointerId) { return; }
    onPointerUp(event);
    velTheta = 0;
    velPhi = 0;
  }

  /* โฟกัส canvas โดยไม่เลื่อนหน้า เพื่อให้ล้อเมาส์และปุ่มลูกศรควบคุมเวทีได้ */
  function focusStage() {
    if (els.canvas && doc.activeElement !== els.canvas) {
      try { els.canvas.focus({ preventScroll: true }); } catch (error) { els.canvas.focus(); }
    }
  }

  /* ล้อเมาส์: ซูมเฉพาะเมื่อโฟกัสอยู่บนเวที เพื่อไม่แย่งการเลื่อนหน้าของผู้ใช้ที่เพียงเลื่อนผ่าน */
  function onCanvasWheel(event) {
    if (!isReady || isFallback) { return; }
    var isFocused = doc.activeElement === els.canvas || els.stage.contains(doc.activeElement);
    if (!isFocused) { return; }
    event.preventDefault();
    tween = null;
    velTheta = 0;
    velPhi = 0;
    var delta = event.deltaY;
    if (event.deltaMode === 1) { delta *= 16; } else if (event.deltaMode === 2) { delta *= 320; }
    delta = Math.max(-120, Math.min(120, delta));
    cam.radius = clampRadius(cam.radius * Math.exp(delta * 0.0012));
    activePreset = null;
    updatePresetButtons(null);
    updateCanvasLabel();
    requestRender();
  }

  /* แตะสองนิ้วเพื่อซูมบนมือถือ โดยไม่แตะ single-finger pan-y ที่ปล่อยให้หน้าเลื่อนขึ้นลงได้ตามปกติ */
  function touchDistance(touches) {
    var dx = touches[0].clientX - touches[1].clientX;
    var dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  /* เริ่มจับระยะห่างสองนิ้วเพื่อเตรียมซูม และหยุดการลากหมุนชั่วคราว */
  function onTouchStart(event) {
    if (!isReady || isFallback || event.touches.length !== 2) { return; }
    isPinching = true;
    isDragging = false;
    activePointerId = null;
    els.canvas.classList.remove('is-dragging');
    pinchStartDistance = Math.max(20, touchDistance(event.touches));
    pinchStartRadius = cam.radius;
    tween = null;
    velTheta = 0;
    velPhi = 0;
    els.canvas.classList.add('is-pinching');
  }

  /* ระหว่างบิดสองนิ้ว: ย่อ/ขยายระยะกล้องตามสัดส่วนและ.preventDefault เฉพาะเมื่อมีสองนิ้ว */
  function onTouchMove(event) {
    if (!isPinching || event.touches.length !== 2) { return; }
    event.preventDefault();
    var dist = Math.max(20, touchDistance(event.touches));
    cam.radius = clampRadius(pinchStartRadius * (pinchStartDistance / dist));
    activePreset = null;
    updatePresetButtons(null);
    updateCanvasLabel();
    requestRender();
  }

  /* จบการบิดสองนิ้วแล้วกลับไปให้การลากหนึ่งนิ้วและการเลื่อนหน้าทำงานตามเดิม */
  function onTouchEnd(event) {
    if (!isPinching) { return; }
    if (event.touches.length < 2) {
      isPinching = false;
      els.canvas.classList.remove('is-pinching');
    }
  }

  /* ดับเบิลคลิกบนเวทีเพื่อรีเซ็ตกลับมุม 3/4 หน้า */
  function onCanvasDoubleClick(event) {
    if (!isReady || isFallback) { return; }
    event.preventDefault();
    focusStage();
    goPreset('hero');
  }

  /* คีย์บอร์ดบน canvas: ลูกศรหมุน/เงย, + หรือ = ซูมเข้า, - ซูมออก, 0 รีเซ็ต, Home กลับมุมเริ่มต้น */
  function onCanvasKeyDown(event) {
    if (!isReady || isFallback) { return; }
    if (event.ctrlKey || event.metaKey || event.altKey) { return; }
    var key = event.key;
    if (key === 'ArrowLeft') { event.preventDefault(); nudgeYaw(-Math.PI / 8, 'หมุนไปทางซ้าย'); }
    else if (key === 'ArrowRight') { event.preventDefault(); nudgeYaw(Math.PI / 8, 'หมุนไปทางขวา'); }
    else if (key === 'ArrowUp') { event.preventDefault(); nudgePhi(-0.12); }
    else if (key === 'ArrowDown') { event.preventDefault(); nudgePhi(0.12); }
    else if (key === '+' || key === '=') { event.preventDefault(); zoomBy(0.88); }
    else if (key === '-' || key === '_') { event.preventDefault(); zoomBy(1.14); }
    else if (key === '0' || key === 'Home') { event.preventDefault(); goPreset('hero'); }
  }

  /* ============================================================
     4) สถานะโหลด/fallback/เต็มจอ และ observers
     ============================================================ */

  /* ตรวจแบบไม่สร้าง dependency ว่าเบราว์เซอร์สร้าง WebGL context ได้หรือไม่ ก่อนดาวน์โหลด Three.js */
  function webglAvailable() {
    try {
      var probe = doc.createElement('canvas');
      var gl = probe.getContext('webgl2') || probe.getContext('webgl') || probe.getContext('experimental-webgl');
      return Boolean(gl && typeof gl.getParameter === 'function');
    } catch (error) {
      return false;
    }
  }

  /* ข้อความอธิบาย fallback ตามสาเหตุที่โชว์รูม 3D ใช้งานไม่ได้ */
  function fallbackCopy(reason) {
    if (reason === 'no-webgl') {
      return { title: 'เบราว์เซอร์นี้ยังเปิดโชว์รูม 3D ไม่ได้', text: 'กำลังแสดงภาพสำรองของรุ่นที่เลือก คุณยังเลือกสี วัสดุ แพ็กเกจ และเพิ่มการตั้งค่าลงตะกร้าได้ตามปกติ' };
    }
    if (reason === 'load-error') {
      return { title: 'โหลดโชว์รูม 3D ไม่สำเร็จ', text: 'กำลังแสดงภาพสำรองของรุ่นที่เลือก คุณยังเลือกสี วัสดุ แพ็กเกจ และเพิ่มการตั้งค่าลงตะกร้าได้ตามปกติ' };
    }
    if (reason === 'context-lost') {
      return { title: 'เซสชัน 3D หยุดชั่วคราว', text: 'กำลังแสดงภาพสำรองของรุ่นที่เลือก คุณยังจัดสเปกและเพิ่มลงตะกร้าได้ตามปกติ หากต้องการดู 3D อีกครั้งให้โหลดหน้าอีกครั้ง' };
    }
    return { title: 'โชว์รูม 3D ขัดข้องชั่วคราว', text: 'กำลังแสดงภาพสำรองของรุ่นที่เลือก คุณยังเลือกสี วัสดุ แพ็กเกจ และเพิ่มการตั้งค่าลงตะกร้าได้ตามปกติ' };
  }

  /* สลับเวทีเป็นโหมดภาพสำรอง: ปิด loop/ปิดปุ่มกล้อง แต่คงปุ่มเลือกสินค้า ราคา และปุ่มเต็มจอ */
  function activateFallback(reason) {
    isFallback = true;
    isReady = false;
    autoRotate = false;
    tween = null;
    if (frameId !== null) { window.cancelAnimationFrame(frameId); frameId = null; }
    if (renderer) {
      try {
        var gl = renderer.getContext();
        if (gl && gl.isContextLost && gl.isContextLost()) {
          // context lost: ปล่อยให้เบราว์เซอร์เก็บกวาดเอง ไม่เรียก forceContextLoss ซ้ำ
        } else {
          renderer.dispose();
        }
      } catch (error) { /* renderer อาจถูกทำลายไปแล้ว */ }
      renderer = null;
    }
    var copy = fallbackCopy(reason);
    els.stage.classList.remove('is-ready', 'is-theater');
    els.stage.classList.add('is-fallback');
    els.stage.setAttribute('aria-busy', 'false');
    els.loading.hidden = true;
    els.canvas.hidden = true;
    els.fallback.hidden = false;
    els.fallbackTitle.textContent = copy.title;
    els.fallbackText.textContent = copy.text;
    if (els.autoBtn) { els.autoBtn.setAttribute('aria-pressed', 'false'); }
    clearHotspotSelection();
    syncHotspotVisibility();
    $$('.view-dot, #view-prev, #view-next, #stage-rotate-left, #stage-rotate-right, #stage-zoom-in, #stage-zoom-out, #stage-auto, #stage-reset-view, #hotspot-toggle', els.stage).forEach(function (button) { button.disabled = true; });
    updateFallbackMedia();
    updateCanvasLabel();
    announceStage(copy.title + ' ' + copy.text);
  }

  /* เริ่มโหลด Three.js แบบ dynamic import ครั้งเดียวเมื่อใกล้ถึงส่วน 3D หรือเมื่อไม่มี IntersectionObserver */
  function startLoadThree() {
    if (threeStarted || isFallback) { return; }
    threeStarted = true;
    els.stage.setAttribute('aria-busy', 'true');
    if (!webglAvailable()) { activateFallback('no-webgl'); return; }
    import('./assets/vendor/three.module.min.js').then(function (namespace) {
      try {
        initShowroom(namespace);
      } catch (error) {
        if (window.console && console.warn) { console.warn('Weha showroom fallback:', error); }
        activateFallback('webgl-error');
      }
    }).catch(function (error) {
      if (window.console && console.warn) { console.warn('Weha Three.js load failed:', error); }
      activateFallback('load-error');
    });
  }

  /* ตรวจ prefers-reduced-motion แบบสด เพื่อหยุด inertia/tween/propeller และ loop ที่ไม่จำเป็น */
  function handleMotionPreference() {
    prefersReduced = motionQuery ? motionQuery.matches : false;
    if (prefersReduced) {
      velTheta = 0;
      velPhi = 0;
      if (tween) {
        cam.theta = tween.to.theta;
        cam.phi = tween.to.phi;
        cam.radius = tween.to.radius;
        cam.tx = tween.to.tx;
        cam.ty = tween.to.ty;
        cam.tz = tween.to.tz;
        tween = null;
        applyCameraToScene();
      }
    }
    requestRender();
  }

  /* ตัดสินว่าควรวน requestAnimationFrame ต่อหรือไม่: เฉพาะเมื่อมองเห็นเวที แท็บเปิดอยู่ และยังมีแอนิเมชัน */
  function shouldLoop() {
    if (!isReady || isFallback || !stageInView || doc.hidden) { return false; }
    return !prefersReduced || autoRotate;
  }

  /* ขอเฟรมถัดไปแบบรวมศูนย์: กัน requestAnimationFrame ซ้อนกันและไม่ทำงานเมื่อพ้นจอ/แท็บซ่อน */
  function requestRender() {
    if (!isReady || isFallback || !stageInView || doc.hidden) { return; }
    if (frameId === null) { frameId = window.requestAnimationFrame(renderFrame); }
  }

  /* อัปเดตการเคลื่อนไหวกล้องต่อเฟรม: tween ก่อน แล้วจึง inertia และ auto-rotate; ระหว่างลากไม่ทับค่าผู้ใช้ */
  function updateCameraMotion(now, dt) {
    if (tween) {
      var t = Math.min(1, (now - tween.start) / tween.duration);
      var ease = 1 - Math.pow(1 - t, 3);
      cam.theta = tween.from.theta + (tween.to.theta - tween.from.theta) * ease;
      cam.phi = tween.from.phi + (tween.to.phi - tween.from.phi) * ease;
      cam.radius = tween.from.radius + (tween.to.radius - tween.from.radius) * ease;
      cam.tx = tween.from.tx + (tween.to.tx - tween.from.tx) * ease;
      cam.ty = tween.from.ty + (tween.to.ty - tween.from.ty) * ease;
      cam.tz = tween.from.tz + (tween.to.tz - tween.from.tz) * ease;
      if (t >= 1) {
        cam.theta = tween.to.theta;
        cam.phi = tween.to.phi;
        cam.radius = tween.to.radius;
        cam.tx = tween.to.tx;
        cam.ty = tween.to.ty;
        cam.tz = tween.to.tz;
        tween = null;
      }
      return;
    }
    if (isDragging) { return; }

    if (!prefersReduced && (Math.abs(velTheta) > 0.001 || Math.abs(velPhi) > 0.001)) {
      cam.theta += velTheta * dt;
      cam.phi = clampPhi(cam.phi + velPhi * dt);
      var damping = Math.exp(-dt * 3.1);
      velTheta *= damping;
      velPhi *= damping;
      if (Math.abs(velTheta) < 0.002) { velTheta = 0; }
      if (Math.abs(velPhi) < 0.002) { velPhi = 0; }
    }
    if (autoRotate) {
      cam.theta += AUTO_SPEED * dt;
    }
  }

  /* หมุนใบพัดทุกตัวต่อเฟรม โดยคู่ทแยงหมุนสวนทางกันและหยุดเมื่อผู้ใช้ขอลดการเคลื่อนไหว */
  function updatePropellers(dt) {
    if (prefersReduced || !propRotors.length) { return; }
    propAngle += dt;
    if (propAngle > 100000) { propAngle = 0; }
    for (var i = 0; i < propRotors.length; i++) {
      var rotor = propRotors[i];
      rotor.spin.rotation.y = rotor.phase + propAngle * rotor.speed * rotor.dir;
    }
  }

  /* ลูปเรนเดอร์หลัก: อัปเดตกล้อง ใบพัด วาดฉาก proj hotspot แล้ววนต่อตามเงื่อนไข shouldLoop */
  function renderFrame(now) {
    frameId = null;
    if (!isReady || isFallback || !stageInView || doc.hidden) { return; }
    if (!lastFrameTime) { lastFrameTime = now; }
    var dt = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    updateCameraMotion(now, dt);
    updatePropellers(dt);
    applyCameraToScene();
    if (renderer && scene && camera) { renderer.render(scene, camera); }
    updateHotspotPositions();

    if (shouldLoop()) { frameId = window.requestAnimationFrame(renderFrame); }
  }

  /* ตั้งค่า IntersectionObserver สำหรับ lazy load, หยุด loop เมื่อพ้นจอ และ observer สำหรับ resize/แท็บซ่อน */
  function initStageObservers() {
    if ('IntersectionObserver' in window) {
      var loadObserver = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            loadObserver.disconnect();
            startLoadThree();
            break;
          }
        }
      }, { rootMargin: '520px 0px', threshold: 0 });
      loadObserver.observe(els.section);

      var viewObserver = new IntersectionObserver(function (entries) {
        var entry = entries[0];
        stageInView = Boolean(entry && entry.isIntersecting);
        if (!stageInView) {
          if (frameId !== null) { window.cancelAnimationFrame(frameId); frameId = null; }
          lastFrameTime = 0;
        } else {
          requestRender();
        }
      }, { threshold: 0.04 });
      viewObserver.observe(els.viewport);
    } else {
      stageInView = true;
      startLoadThree();
    }

    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) {
        if (frameId !== null) { window.cancelAnimationFrame(frameId); frameId = null; }
        lastFrameTime = 0;
      } else {
        requestRender();
      }
    });

    if (motionQuery) {
      if (typeof motionQuery.addEventListener === 'function') { motionQuery.addEventListener('change', handleMotionPreference); }
      else if (typeof motionQuery.addListener === 'function') { motionQuery.addListener(handleMotionPreference); }
    }
  }

  /* ============================================================
     5) วัสดุและภาพแวดล้อมเชิงขั้นตอน (ไม่ใช้ภาพภายนอก)
     ============================================================ */

  /* สร้างลายทอคาร์บอนแบบ canvas texture ใช้เป็น map ของผิว Carbon Signature */
  function createCarbonTexture() {
    var canvas = doc.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    var ctx = canvas.getContext('2d');
    if (!ctx) { return null; }
    var cells = 8;
    var size = 64 / cells;
    for (var y = 0; y < cells; y++) {
      for (var x = 0; x < cells; x++) {
        var warp = ((x + y) % 4) < 2;
        var value = warp ? 200 + ((x * 17 + y * 7) % 12) : 164 + ((x * 11 + y * 13) % 12);
        ctx.fillStyle = 'rgb(' + value + ',' + value + ',' + value + ')';
        ctx.fillRect(x * size, y * size, size, size);
        ctx.strokeStyle = warp ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (warp) { ctx.moveTo(x * size + 1, y * size + size - 1); ctx.lineTo(x * size + size - 1, y * size + 1); }
        else { ctx.moveTo(x * size + 1, y * size + 1); ctx.lineTo(x * size + size - 1, y * size + size - 1); }
        ctx.stroke();
      }
    }
    var texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(9, 9);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return texture;
  }

  /* สร้าง texture เงาจางรูปวงรีใต้โดรน ช่วยให้ตัวแบบดูเกาะพื้นแม้แสงเงาจริงนุ่มเกินไป */
  function createContactShadowTexture() {
    var canvas = doc.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    var ctx = canvas.getContext('2d');
    if (!ctx) { return null; }
    var gradient = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
    gradient.addColorStop(0, 'rgba(0,0,0,.9)');
    gradient.addColorStop(0.45, 'rgba(0,0,0,.55)');
    gradient.addColorStop(0.78, 'rgba(0,0,0,.16)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(canvas);
  }

  /* สร้าง environment map เชิงขั้นตอนจากแผงไฟจำลองรอบสตูดิโอ เพื่อให้โลหะมีแสงสะท้อนที่นุ่มลึก */
  function createStudioEnvironment() {
    var envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x9299a1);
    var plane = new THREE.PlaneGeometry(1, 1);
    var disposables = [plane];

    /* เพิ่มแผงไฟเรืองแสงใน environment scene โดย color คูณความสว่างได้เกิน 1 */
    function addPanel(hex, boost, w, h, pos, rot) {
      var mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false });
      mat.color.set(hex).multiplyScalar(boost);
      var mesh = new THREE.Mesh(plane, mat);
      mesh.scale.set(w, h, 1);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.rotation.set(rot[0], rot[1], rot[2]);
      envScene.add(mesh);
      disposables.push(mat);
    }

    addPanel(0xf7f9fc, 2.45, 10, 6, [0, 7.5, 1], [Math.PI / 2, 0, 0]);
    addPanel(0xdde7f7, 1.1, 2.2, 7, [-6.4, 2.8, 1.6], [0, Math.PI / 2, 0]);
    addPanel(0xffe6d6, 0.9, 2.2, 7, [6.4, 2.6, 0.6], [0, -Math.PI / 2, 0]);
    addPanel(0xffffff, 1.65, 6, 4.5, [0, 2.4, 7.4], [0, 0, 0]);
    addPanel(0xffffff, 1.85, 2.6, 3.2, [1.6, 4.8, -6.6], [0.18, Math.PI, 0]);

    var pmrem = new THREE.PMREMGenerator(renderer);
    var target = pmrem.fromScene(envScene, 0.03);
    scene.environment = target.texture;
    envRenderTarget = target;
    pmrem.dispose();
    disposables.forEach(function (item) { if (item && item.dispose) { item.dispose(); } });
  }

  /* สร้างพาเลตต์วัสดุที่ใช้ร่วมกันทุกชิ้นส่วนของโดรน: ตัวเครื่อง โลหะ กระจกเลนส์ และไฟ accent */
  function createMaterials() {
    carbonTexture = createCarbonTexture();
    bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1b1e24, metalness: 0.42, roughness: 0.46, clearcoat: 0.28, clearcoatRoughness: 0.52,
      envMapIntensity: 1.15
    });
    return {
      body: bodyMaterial,
      dark: new THREE.MeshPhysicalMaterial({ color: 0x1a1b1f, metalness: 0.52, roughness: 0.36, clearcoat: 0.32, clearcoatRoughness: 0.42, envMapIntensity: 0.8 }),
      gunmetal: new THREE.MeshStandardMaterial({ color: 0x4b4f56, metalness: 0.9, roughness: 0.26, envMapIntensity: 1.0 }),
      metal: new THREE.MeshStandardMaterial({ color: 0xc7cace, metalness: 1, roughness: 0.19, envMapIntensity: 1.25 }),
      lens: new THREE.MeshPhysicalMaterial({ color: 0x06111d, metalness: 0.72, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.3 }),
      lensBlue: new THREE.MeshPhysicalMaterial({ color: 0x173a57, metalness: 0.55, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, emissive: 0x071a2c, emissiveIntensity: 0.5, envMapIntensity: 2.0 }),
      accent: new THREE.MeshStandardMaterial({ color: 0xff6a2a, emissive: 0xff5a19, emissiveIntensity: 1.8, metalness: 0.25, roughness: 0.35, toneMapped: false }),
      blade: new THREE.MeshPhysicalMaterial({ color: 0x1b1c21, metalness: 0.4, roughness: 0.3, clearcoat: 0.55, clearcoatRoughness: 0.26, envMapIntensity: 0.95 }),
      rubber: new THREE.MeshStandardMaterial({ color: 0x0d0d0f, metalness: 0.05, roughness: 0.92, envMapIntensity: 0.3 }),
      pedestal: new THREE.MeshPhysicalMaterial({ color: 0xd8ccbb, metalness: 0.16, roughness: 0.54, clearcoat: 0.32, clearcoatRoughness: 0.4, envMapIntensity: 0.62 }),
      plinthTop: new THREE.MeshStandardMaterial({ color: 0xe8dfd2, metalness: 0.06, roughness: 0.7, envMapIntensity: 0.42 })
    };
  }

  /* นำสี/ค่าผิวจากตัวเลือกปัจจุบันไปใช้กับ bodyMaterial ทันที รองรับลายคาร์บอนด้วย map ที่สร้างไว้ */
  function applyAppearance() {
    if (!isReady || !bodyMaterial) { return; }
    var p = currentPriceConfig();
    bodyMaterial.color.set(p.color.hex);
    bodyMaterial.metalness = p.material.metalness;
    bodyMaterial.roughness = p.material.roughness;
    bodyMaterial.clearcoat = p.material.clearcoat;
    bodyMaterial.clearcoatRoughness = p.material.clearcoatRoughness;
    var useCarbonMap = p.material.map === 'carbon' && carbonTexture;
    if (bodyMaterial.map !== (useCarbonMap ? carbonTexture : null)) {
      bodyMaterial.map = useCarbonMap ? carbonTexture : null;
      bodyMaterial.needsUpdate = true;
    }
    bodyMaterial.envMapIntensity = typeof p.material.envIntensity === 'number' ? p.material.envIntensity : 0.7;
  }

  /* ============================================================
     6) เรขาคณิตเชิงขั้นตอน: ตัวช่วยสร้างชิ้นส่วน
     ============================================================ */

  /* สร้างรูปทรงสี่เหลี่ยมมุมมน 2D สำหรับ ExtrudeGeometry */
  function roundedRectShape(width, length, radius) {
    var x = -width / 2;
    var y = -length / 2;
    var r = Math.min(radius, width / 2, length / 2);
    var shape = new THREE.Shape();
    shape.moveTo(x + r, y);
    shape.lineTo(x + width - r, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + r);
    shape.lineTo(x + width, y + length - r);
    shape.quadraticCurveTo(x + width, y + length, x + width - r, y + length);
    shape.lineTo(x + r, y + length);
    shape.quadraticCurveTo(x, y + length, x, y + length - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);
    return shape;
  }

  /* สร้างแผ่นสี่เหลี่ยมมุมมนหนาแน่นแบบ 3D: width=X, length=Z, height=Y โดย bevel ทำให้ขอบนุ่ม */
  function roundedSlabGeometry(width, length, height, radius, bevel, curveSegments) {
    var shape = roundedRectShape(width, length, radius);
    var depth = Math.max(0.012, height - bevel * 2);
    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: depth,
      steps: 1,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 3,
      curveSegments: curveSegments || 16
    });
    geo.center();
    geo.rotateX(Math.PI / 2);
    return geo;
  }

  /* สร้าง geometry ใบพัดรูปทรงแอร์ฟอยล์จาก Shape แล้วอัดเป็นแผ่นบางแนวนอน (แกนยาว +X) */
  function createBladeGeometry(length, chord, thickness) {
    var shape = new THREE.Shape();
    shape.moveTo(0.03, -chord * 0.16);
    shape.bezierCurveTo(length * 0.22, -chord * 0.95, length * 0.72, -chord * 0.82, length, -chord * 0.1);
    shape.bezierCurveTo(length * 0.74, chord * 0.42, length * 0.3, chord * 0.84, 0.03, chord * 0.22);
    shape.closePath();
    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      steps: 1,
      bevelEnabled: true,
      bevelThickness: thickness * 0.28,
      bevelSize: thickness * 0.28,
      bevelSegments: 2,
      curveSegments: 12
    });
    geo.rotateX(-Math.PI / 2);
    geo.computeBoundingBox();
    var centerY = (geo.boundingBox.min.y + geo.boundingBox.max.y) / 2;
    geo.translate(0, -centerY, 0);
    return geo;
  }

  /* สร้าง mesh แล้วเพิ่มเข้า group พร้อมตั้งค่าตำแหน่งและ castShadow เริ่มต้น */
  function addPart(parent, geometry, material, x, y, z, castShadow) {
    var mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x || 0, y || 0, z || 0);
    mesh.castShadow = castShadow !== false;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  }

  /* สร้าง capsule ระหว่างจุดสองจุด (total length=N) แล้ววางแนวแกน Y ให้ชี้จาก a ไป b */
  function addCapsuleBetween(parent, a, b, radius, material, castShadow) {
    var length = a.distanceTo(b);
    var middle = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    var direction = new THREE.Vector3().subVectors(b, a).normalize();
    var geo = new THREE.CapsuleGeometry(radius, Math.max(0.012, length - radius * 2), 8, 18);
    var mesh = new THREE.Mesh(geo, material);
    mesh.position.copy(middle);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
    mesh.castShadow = castShadow !== false;
    parent.add(mesh);
    return mesh;
  }

  /* สร้างกระบอกกลมระหว่างจุดสองจุดโดยกำหนดรัศมีที่ปลาย a และปลาย b แยกกันได้ */
  function addCylinderBetween(parent, a, b, radiusAtA, radiusAtB, material, segments, castShadow) {
    var length = a.distanceTo(b);
    var middle = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    var direction = new THREE.Vector3().subVectors(b, a).normalize();
    var geo = new THREE.CylinderGeometry(radiusAtB, radiusAtA, length, segments || 20, 1, false);
    var mesh = new THREE.Mesh(geo, material);
    mesh.position.copy(middle);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
    mesh.castShadow = castShadow !== false;
    parent.add(mesh);
    return mesh;
  }

  /* สร้างวงแหวน torus แนวนอนรอบแกน Y ที่ตำแหน่งและรัศมีที่กำหนด ใช้ทำขอบมอเตอร์/ขอบเลนส์ */
  function addHorizontalRing(parent, radius, tube, material, x, y, z, castShadow) {
    var mesh = addPart(parent, new THREE.TorusGeometry(radius, tube, 10, 48), material, x, y, z, castShadow);
    mesh.rotation.x = Math.PI / 2;
    return mesh;
  }

  /* เพิ่มมอเตอร์ + ใบพัด 1 ชุด ที่ตำแหน่ง x,z ตามข้อกำหนดของรุ่น และลงทะเบียนใบพัดไว้หมุนต่อเฟรม */
  function addRotor(group, x, z, spec, index, mats) {
    var motor = addPart(group, new THREE.CylinderGeometry(spec.motorR * 0.9, spec.motorR, spec.motorH, 36, 1), mats.gunmetal, x, spec.motorY, z);
    var bell = addPart(group, new THREE.CylinderGeometry(spec.motorR * 0.78, spec.motorR * 0.92, spec.motorH * 0.36, 36, 1), mats.metal, x, spec.motorY + spec.motorH * 0.5, z);
    addHorizontalRing(group, spec.motorR * 0.93, spec.motorR * 0.085, mats.accent, x, spec.motorY + spec.motorH * 0.2, z, false);
    addHorizontalRing(group, spec.motorR * 1.03, spec.motorR * 0.13, mats.dark, x, spec.motorY - spec.motorH * 0.32, z, false);

    var propY = spec.motorY + spec.motorH * 0.5 + 0.065;
    addPart(group, new THREE.CylinderGeometry(spec.motorR * 0.3, spec.motorR * 0.44, 0.06, 24, 1), mats.metal, x, propY - 0.025, z, false);

    var spin = new THREE.Group();
    spin.position.set(x, propY + 0.015, z);
    group.add(spin);
    for (var i = 0; i < spec.blades; i++) {
      var blade = addPart(spin, spec.bladeGeo, mats.blade, 0, 0, 0, !isCompact);
      blade.rotation.y = (i * Math.PI * 2) / spec.blades + (spec.bladePhase || 0);
    }
    addPart(spin, new THREE.CylinderGeometry(spec.motorR * 0.3, spec.motorR * 0.38, 0.075, 24, 1), mats.metal, 0, 0.006, 0, false);
    var cap = addPart(spin, new THREE.ConeGeometry(spec.motorR * 0.28, 0.105, 24, 1), mats.gunmetal, 0, 0.095, 0, false);
    cap.castShadow = false;

    propRotors.push({ spin: spin, dir: (index === 0 || index === 3) ? 1 : -1, speed: spec.speed, phase: index * 1.37 });
    return motor;
  }

  /* สร้างข้อต่อทรงกลม/ฝาครอบสั้น ๆ ไว้ปิดรอยต่อระหว่างแขนกับตัวเครื่อง */
  function addJointSphere(parent, x, y, z, radius, material, sx, sy, sz) {
    var mesh = addPart(parent, new THREE.SphereGeometry(radius, 24, 16), material, x, y, z, false);
    mesh.scale.set(sx || 1, sy || 1, sz || 1);
    return mesh;
  }

  /* เพิ่มชุดไฟ LED เล็ก accent ไว้เป็นรายละเอียดบนตัวเครื่อง */
  function addAccentDot(parent, x, y, z, radius, mats) {
    return addPart(parent, new THREE.SphereGeometry(radius, 16, 10), mats.accent, x, y, z, false);
  }

  /* ============================================================
     7) ตัวแบบโดรนทั้งสามรุ่น: รูปร่าง สัดส่วน และรายละเอียดต่างกัน
     ============================================================ */

  /* สร้าง Halcyon H1: เรือธงลำใหญ่ เปลือกโค้งนุ่ม แขนดำคาร์บอนมีฝาครอบสี แท่นสกีคู่ และกิมบอลกลม (คืนเฉพาะ mesh/group ไม่แตะ DOM) */
  function buildHalcyon(mats) {
    var group = new THREE.Group();
    var cy = 0.9;
    var topY = cy + 0.29;

    /* ท้องเครื่องและเปลือกบนสองโทน */
    addPart(group, roundedSlabGeometry(1.08, 1.84, 0.34, 0.42, 0.12, 22), mats.dark, 0, cy - 0.14, -0.02);
    addPart(group, roundedSlabGeometry(1.2, 2.02, 0.42, 0.44, 0.155, 26), mats.body, 0, cy + 0.08, 0);

    /* เส้นคาดเอวโทนเข้มระหว่างเปลือกบนกับท้องเครื่อง */
    addPart(group, roundedSlabGeometry(1.215, 1.76, 0.055, 0.44, 0.02, 22), mats.dark, 0, cy - 0.005, -0.01, false);

    /* ตาปัจจัยหน้าเครื่องสองข้างและไฟ accent ตรงจมูก */
    [-0.33, 0.33].forEach(function (x) {
      addJointSphere(group, x, cy + 0.13, 0.955, 0.052, mats.lens, 1, 1, 0.52);
      var rim = addPart(group, new THREE.TorusGeometry(0.055, 0.011, 8, 28), mats.gunmetal, x, cy + 0.13, 0.975, false);
      rim.castShadow = false;
    });
    var noseLed = addPart(group, new THREE.CapsuleGeometry(0.014, 0.1, 4, 8), mats.accent, 0, cy + 0.045, 0.998, false);
    noseLed.rotation.z = Math.PI / 2;

    /* ฝาช่องแบตเตอรี่ด้านหลังส่วนบน พร้อมไฟสถานะและสกรู */
    addPart(group, roundedSlabGeometry(0.64, 0.74, 0.04, 0.16, 0.015, 14), mats.dark, 0, topY + 0.006, -0.24, false);
    [-0.2, 0.2].forEach(function (x) {
      [-0.52, 0.04].forEach(function (z) {
        addJointSphere(group, x, topY + 0.032, z, 0.018, mats.metal, 1, 0.55, 1);
      });
    });
    addAccentDot(group, 0, topY + 0.032, -0.53, 0.021, mats);
    addPart(group, new THREE.CapsuleGeometry(0.012, 0.2, 4, 8), mats.gunmetal, 0, topY + 0.03, -0.4, false).rotation.z = Math.PI / 2;

    /* แท่นลงจอดแบบสกีคู่พร้อมขาเฉียงสี่ขา */
    [-1, 1].forEach(function (side) {
      [-1, 1].forEach(function (front) {
        var a = new THREE.Vector3(side * 0.52, cy - 0.21, front * 0.4);
        var b = new THREE.Vector3(side * 0.88, 0.1, front * 0.44);
        addCylinderBetween(group, a, b, 0.058, 0.045, mats.gunmetal, 20, true);
        addJointSphere(group, a.x, a.y, a.z, 0.075, mats.dark, 1, 1, 1);
      });
      var skid = addPart(group, new THREE.CapsuleGeometry(0.055, 1.9, 8, 18), mats.dark, side * 0.88, 0.1, 0);
      skid.rotation.x = Math.PI / 2;
    });

    /* แขนคาร์บอนสี่ข้าง ฝาครอบสีตัวเครื่อง และมอเตอร์/ใบพัดสองใบกว้าง */
    var rotorSpec = { motorY: cy + 0.1, motorR: 0.235, motorH: 0.26, blades: 2, bladeGeo: createBladeGeometry(0.98, 0.178, 0.034), speed: 11.5, bladePhase: 0.2 };
    var motorPositions = [{ x: 1.82, z: 1.5 }, { x: -1.82, z: 1.5 }, { x: 1.82, z: -1.5 }, { x: -1.82, z: -1.5 }];
    motorPositions.forEach(function (pos, index) {
      var sx = pos.x > 0 ? 1 : -1;
      var sz = pos.z > 0 ? 1 : -1;
      var inner = new THREE.Vector3(sx * 0.42, cy - 0.035, sz * 0.34);
      var outer = new THREE.Vector3(pos.x, cy + 0.085, pos.z);
      addCylinderBetween(group, inner, outer, 0.15, 0.088, mats.dark, 24, true);
      addJointSphere(group, inner.x, inner.y, inner.z, 0.175, mats.dark, 1, 0.9, 1);
      var f0 = inner.clone().lerp(outer, 0.2).add(new THREE.Vector3(0, 0.078, 0));
      var f1 = inner.clone().lerp(outer, 0.72).add(new THREE.Vector3(0, 0.078, 0));
      addCapsuleBetween(group, f0, f1, 0.094, mats.body, true);
      addRotor(group, pos.x, pos.z, rotorSpec, index, mats);
    });

    /* กิมบอลหน้ากล้องหลักขนาดใหญ่ พร้อมเซ็นเซอร์รองและวงแหวน accent */
    addPart(group, new THREE.CylinderGeometry(0.085, 0.11, 0.2, 24, 1), mats.dark, 0, cy - 0.24, 0.88, true);
    addPart(group, roundedSlabGeometry(0.64, 0.26, 0.09, 0.11, 0.032, 12), mats.dark, 0, cy - 0.33, 0.985, true);
    [-1, 1].forEach(function (side) {
      addPart(group, roundedSlabGeometry(0.068, 0.27, 0.22, 0.09, 0.028, 12), mats.dark, side * 0.29, 0.655, 0.99, true);
      addJointSphere(group, side * 0.29, 0.655, 0.99, 0.12, mats.gunmetal, 0.48, 1.04, 0.86);
    });
    var camBall = addJointSphere(group, 0, 0.62, 1.03, 0.245, mats.dark, 1.02, 0.96, 1.0);
    camBall.receiveShadow = false;
    var barrel = addPart(group, new THREE.CylinderGeometry(0.156, 0.17, 0.19, 36, 1), mats.gunmetal, -0.025, 0.62, 1.235, true);
    barrel.rotation.x = Math.PI / 2;
    var lensHalo = addPart(group, new THREE.TorusGeometry(0.16, 0.014, 10, 44), mats.accent, -0.025, 0.62, 1.332, false);
    lensHalo.castShadow = false;
    addJointSphere(group, -0.025, 0.62, 1.335, 0.128, mats.lens, 1, 1, 0.46);
    var second = addPart(group, new THREE.CylinderGeometry(0.052, 0.06, 0.085, 24, 1), mats.gunmetal, 0.165, 0.655, 1.235, false);
    second.rotation.x = Math.PI / 2;
    addJointSphere(group, 0.165, 0.655, 1.283, 0.044, mats.lensBlue, 1, 1, 0.5);

    return group;
  }

  /* สร้าง Atelier A5: ตัวเครื่องเหลี่ยมขอบมนสไตล์กล้องภาพยนตร์ แขนสี่ท่อสีเดียวกับตัวเครื่อง ขาตั้งสี่ขา และกล่องเลนส์หนา */
  function buildAtelier(mats) {
    var group = new THREE.Group();
    var cy = 0.92;
    var topY = cy + 0.295;

    /* โครงท้องเครื่องโลหะเข้มและเปลือกบนขอบคมชัด */
    addPart(group, roundedSlabGeometry(0.96, 1.72, 0.34, 0.22, 0.065, 14), mats.gunmetal, 0, cy - 0.13, 0);
    addPart(group, roundedSlabGeometry(1.03, 1.84, 0.36, 0.24, 0.078, 16), mats.body, 0, cy + 0.11, -0.02);
    addPart(group, roundedSlabGeometry(1.045, 1.62, 0.05, 0.24, 0.02, 14), mats.dark, 0, cy + 0.006, -0.02, false);

    /* ช่องระบายความร้อนสามช่องทั้งสองข้างของตัวเครื่อง */
    [-1, 1].forEach(function (side) {
      [-0.075, 0, 0.075].forEach(function (offsetY) {
        var vent = addPart(group, new THREE.CapsuleGeometry(0.011, 0.32, 4, 8), mats.dark, side * 0.516, cy + 0.09 + offsetY, 0.25, false);
        vent.rotation.x = Math.PI / 2;
      });
    });

    /* ตาเซ็นเซอร์คู่หน้าและแถบ intake เข้ม */
    [-0.29, 0.29].forEach(function (x) {
      addJointSphere(group, x, cy + 0.15, 0.865, 0.05, mats.lens, 1, 1, 0.5);
      var rim = addPart(group, new THREE.TorusGeometry(0.053, 0.01, 8, 26), mats.metal, x, cy + 0.15, 0.885, false);
      rim.castShadow = false;
    });
    addPart(group, roundedSlabGeometry(0.5, 0.16, 0.09, 0.055, 0.022, 10), mats.dark, 0, cy + 0.01, 0.865, false);

    /* ฝาแบตเตอรี่ด้านบนพร้อมฟินระบายความร้อนแบบภาพยนตร์ */
    addPart(group, roundedSlabGeometry(0.54, 0.62, 0.036, 0.11, 0.014, 12), mats.dark, 0, topY + 0.004, -0.29, false);
    addPart(group, new THREE.CapsuleGeometry(0.013, 0.22, 4, 8), mats.metal, -0.18, topY + 0.033, -0.29, false).rotation.z = Math.PI / 2;
    addAccentDot(group, 0.17, topY + 0.032, -0.48, 0.02, mats);
    [-0.22, 0.22].forEach(function (x) {
      [-0.58, 0.0].forEach(function (z) {
        addJointSphere(group, x, topY + 0.026, z, 0.017, mats.metal, 1, 0.55, 1);
      });
    });

    /* ขาตั้งสี่ขาแบบ articulated พร้อมแผ่นเท้ารูปแคปซูล */
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        var root = new THREE.Vector3(sx * 1.12, cy - 0.025, sz * 0.94);
        var foot = new THREE.Vector3(sx * 1.3, 0.075, sz * 1.08);
        addCylinderBetween(group, root, foot, 0.05, 0.038, mats.gunmetal, 18, true);
        addJointSphere(group, root.x, root.y, root.z, 0.07, mats.dark, 1, 0.9, 1);
        var pad = addPart(group, new THREE.CapsuleGeometry(0.05, 0.24, 6, 14), mats.dark, foot.x, 0.06, foot.z + sz * 0.015, true);
        pad.rotation.x = Math.PI / 2;
      });
    });

    /* แขนสี่ท่อหุ้มวัสดุเดียวกับตัวเครื่อง คอต่อโลหะ และใบพัดสามใบเรียว */
    var rotorSpec = { motorY: cy + 0.105, motorR: 0.215, motorH: 0.25, blades: 3, bladeGeo: createBladeGeometry(0.92, 0.15, 0.03), speed: 12.5, bladePhase: 0.45 };
    var motorPositions = [{ x: 1.68, z: 1.38 }, { x: -1.68, z: 1.38 }, { x: 1.68, z: -1.38 }, { x: -1.68, z: -1.38 }];
    motorPositions.forEach(function (pos, index) {
      var sx = pos.x > 0 ? 1 : -1;
      var sz = pos.z > 0 ? 1 : -1;
      var inner = new THREE.Vector3(sx * 0.38, cy - 0.02, sz * 0.28);
      var outer = new THREE.Vector3(pos.x, cy + 0.085, pos.z);
      addCylinderBetween(group, inner, outer, 0.13, 0.09, mats.body, 24, true);
      addJointSphere(group, inner.x, inner.y, inner.z, 0.155, mats.dark, 1, 0.92, 1);
      var collarA = inner.clone().lerp(outer, 0.82);
      var collarB = inner.clone().lerp(outer, 0.93);
      addCylinderBetween(group, collarA, collarB, 0.108, 0.1, mats.gunmetal, 24, true);
      addRotor(group, pos.x, pos.z, rotorSpec, index, mats);
    });

    /* กิมบอลหน้ากล้องภาพยนตร์กล่องหนา เลนส์หลัก+เลนส์รอง และวงแหวน accent */
    addPart(group, roundedSlabGeometry(0.34, 0.3, 0.11, 0.09, 0.035, 12), mats.dark, 0, cy - 0.255, 0.88, true);
    addPart(group, new THREE.CylinderGeometry(0.06, 0.075, 0.15, 20, 1), mats.gunmetal, 0, cy - 0.17, 0.9, true);
    addPart(group, roundedSlabGeometry(0.64, 0.24, 0.09, 0.11, 0.03, 12), mats.dark, 0, cy - 0.34, 1.04, true);
    [-1, 1].forEach(function (side) {
      addPart(group, roundedSlabGeometry(0.072, 0.28, 0.23, 0.09, 0.028, 12), mats.gunmetal, side * 0.3, 0.65, 1.04, true);
      addJointSphere(group, side * 0.3, 0.65, 1.04, 0.118, mats.gunmetal, 0.45, 1.04, 0.86);
    });
    addPart(group, roundedSlabGeometry(0.46, 0.48, 0.3, 0.13, 0.06, 16), mats.dark, 0, 0.62, 1.06, true);
    addPart(group, roundedSlabGeometry(0.42, 0.4, 0.045, 0.11, 0.018, 14), mats.body, 0, 0.79, 1.04, false);
    var barrel = addPart(group, new THREE.CylinderGeometry(0.153, 0.17, 0.2, 36, 1), mats.gunmetal, -0.04, 0.62, 1.33, true);
    barrel.rotation.x = Math.PI / 2;
    var halo = addPart(group, new THREE.TorusGeometry(0.158, 0.014, 10, 44), mats.accent, -0.04, 0.62, 1.432, false);
    halo.castShadow = false;
    addJointSphere(group, -0.04, 0.62, 1.436, 0.125, mats.lens, 1, 1, 0.42);
    addPart(group, new THREE.TorusGeometry(0.083, 0.011, 8, 32), mats.gunmetal, -0.04, 0.62, 1.486, false);
    var second = addPart(group, new THREE.CylinderGeometry(0.052, 0.058, 0.085, 24, 1), mats.gunmetal, 0.15, 0.67, 1.3, false);
    second.rotation.x = Math.PI / 2;
    addJointSphere(group, 0.15, 0.67, 1.346, 0.043, mats.lensBlue, 1, 1, 0.5);

    return group;
  }

  /* สร้าง Nomad N2: โดรนพกพาลำป้อมน่ารัก เปลือกโค้งหนา แขนสั้นสีตัวเครื่อง ใบพัดเล็ก และกล้องมินิ */
  function buildNomad(mats) {
    var group = new THREE.Group();
    var cy = 0.74;
    var topY = cy + 0.27;

    /* ท้องเครื่องเล็กและเปลือกบนทรงแคปซูลอวบ */
    addPart(group, roundedSlabGeometry(0.77, 1.28, 0.27, 0.38, 0.1, 20), mats.dark, 0, cy - 0.115, -0.01);
    addPart(group, roundedSlabGeometry(0.9, 1.48, 0.42, 0.43, 0.165, 26), mats.body, 0, cy + 0.06, 0);

    /* ตาเซ็นเซอร์คู่น่ารักตรงจมูกและไฟสถานะจิ๋ว */
    [-0.255, 0.255].forEach(function (x) {
      addJointSphere(group, x, cy + 0.1, 0.68, 0.048, mats.lens, 1, 1, 0.52);
      var rim = addPart(group, new THREE.TorusGeometry(0.05, 0.01, 8, 26), mats.gunmetal, x, cy + 0.1, 0.698, false);
      rim.castShadow = false;
    });
    addAccentDot(group, 0, cy + 0.005, 0.727, 0.016, mats);

    /* ฝาแบตเตอรี่ด้านหลังส่วนบนขนาดจิ๋ว */
    addPart(group, roundedSlabGeometry(0.44, 0.46, 0.035, 0.13, 0.014, 12), mats.dark, 0, topY + 0.004, -0.22, false);
    addAccentDot(group, 0, topY + 0.028, -0.4, 0.017, mats);

    /* ขาพับสี่ขาเรียวเล็ก พร้อมแผ่นเท้ากลม */
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        var root = new THREE.Vector3(sx * 0.8, cy - 0.005, sz * 0.64);
        var foot = new THREE.Vector3(sx * 0.845, 0.06, sz * 0.68);
        addCylinderBetween(group, root, foot, 0.039, 0.03, mats.gunmetal, 16, true);
        var pad = addPart(group, new THREE.CapsuleGeometry(0.04, 0.17, 6, 12), mats.dark, foot.x, 0.051, foot.z + sz * 0.012, true);
        pad.rotation.x = Math.PI / 2;
      });
    });

    /* แขนสั้นสีเดียวกับตัวเครื่อง พร้อมปลอกโลหะก่อนถึงมอเตอร์และใบพัดสองใบกะทัดรัด */
    var rotorSpec = { motorY: cy + 0.1, motorR: 0.178, motorH: 0.185, blades: 2, bladeGeo: createBladeGeometry(0.74, 0.146, 0.027), speed: 14.5, bladePhase: 0.15 };
    var motorPositions = [{ x: 1.4, z: 1.12 }, { x: -1.4, z: 1.12 }, { x: 1.4, z: -1.12 }, { x: -1.4, z: -1.12 }];
    motorPositions.forEach(function (pos, index) {
      var sx = pos.x > 0 ? 1 : -1;
      var sz = pos.z > 0 ? 1 : -1;
      var inner = new THREE.Vector3(sx * 0.32, cy + 0.005, sz * 0.25);
      var outer = new THREE.Vector3(pos.x, cy + 0.075, pos.z);
      addCapsuleBetween(group, inner, outer, 0.095, mats.body, true);
      addJointSphere(group, inner.x, inner.y, inner.z, 0.132, mats.dark, 1, 0.9, 1);
      var collarA = inner.clone().lerp(outer, 0.8);
      var collarB = inner.clone().lerp(outer, 0.93);
      addCylinderBetween(group, collarA, collarB, 0.104, 0.094, mats.gunmetal, 22, true);
      addRotor(group, pos.x, pos.z, rotorSpec, index, mats);
    });

    /* กล้องมินิหน้ากลัก: แกนหมุน กระบอกเลนส์ กระจกนูน และแหวน accent */
    addPart(group, new THREE.CylinderGeometry(0.06, 0.075, 0.14, 20, 1), mats.dark, 0, cy - 0.075, 0.75, true);
    addJointSphere(group, 0, 0.62, 0.86, 0.18, mats.dark, 1.04, 0.95, 1.0);
    var barrel = addPart(group, new THREE.CylinderGeometry(0.102, 0.112, 0.14, 32, 1), mats.gunmetal, 0, 0.62, 1.045, true);
    barrel.rotation.x = Math.PI / 2;
    var halo = addPart(group, new THREE.TorusGeometry(0.108, 0.011, 10, 40), mats.accent, 0, 0.62, 1.114, false);
    halo.castShadow = false;
    addJointSphere(group, 0, 0.62, 1.118, 0.09, mats.lens, 1, 1, 0.46);

    return group;
  }

  /* เลือกฟังก์ชันสร้างแบบจำลองตามรุ่น และเก็บ anchors ของ hotspot จาก metadata กลาง */
  function rebuildModel(modelId) {
    if (!scene || !THREE) { return; }
    if (droneRoot) {
      scene.remove(droneRoot);
      droneRoot.traverse(function (object) {
        if (object.isMesh && object.geometry && object.geometry.dispose) { object.geometry.dispose(); }
      });
    }
    propRotors = [];
    propAngle = 0;
    if (modelId === 'atelier') { droneRoot = buildAtelier(phase.materials); }
    else if (modelId === 'nomad') { droneRoot = buildNomad(phase.materials); }
    else { droneRoot = buildHalcyon(phase.materials); }
    scene.add(droneRoot);
  }

  /* ============================================================
     8) Hotspot: ฉายพิกัด 3D เป็นตำแหน่งบนจอและอัปเดตคำอธิบาย
     ============================================================ */

  /* เขียนป้าย hotspot สี่จุดและคำอธิบายตามรุ่นที่เลือก ให้ทั้ง hover/focus และ screen reader ได้ข้อมูลตรงกัน */
  function updateHotspotContent() {
    var model = MODELS[activeModel];
    if (!model || !els.hotspots) { return; }
    HOTSPOT_KEYS.forEach(function (key) {
      var data = model.hotspots[key];
      var button = $('.hotspot[data-hotspot="' + key + '"]', els.hotspots);
      if (!data || !button) { return; }
      var label = $('.hotspot__text', button);
      if (label) { label.textContent = data.label; }
      button.setAttribute('aria-label', 'ดู' + data.label + ' และเลื่อนมุมมองไปที่' + data.title);
      var desc = $('.hotspot__desc', button);
      if (desc) { desc.textContent = data.title + ' ' + data.text; }
    });
    if (shownHotspot) { renderHotspotInfo(shownHotspot); }
  }

  /* เขียนเนื้อหาการ์ดคำอธิบาย hotspot ด้านล่างซ้ายของเวทีให้ตรงกับจุดที่กำลัง hover/focus/ปักหมุด */
  function renderHotspotInfo(key) {
    var model = MODELS[activeModel];
    var data = model && model.hotspots[key];
    if (!data || !els.hotspotInfoTitle) { return; }
    els.hotspotInfoTitle.textContent = data.title;
    els.hotspotInfoText.textContent = data.text;
    els.hotspotInfo.classList.add('is-visible');
    requestRender();
  }

  /* ซ่อนการ์ด hotspot เมื่อไม่มีทั้งจุดที่ปักหมุดและจุดที่กำลัง hover อยู่ */
  function hideHotspotInfoIfIdle() {
    if (pinnedHotspot) { renderHotspotInfo(pinnedHotspot); return; }
    hoveredHotspot = null;
    shownHotspot = null;
    if (els.hotspotInfo) { els.hotspotInfo.classList.remove('is-visible'); }
    requestRender();
  }

  /* เคลียร์ hotspot ที่ปักหมุดทั้งหมด ใช้เมื่อเปลี่ยนมุมมองผ่าน carousel/ปุ่มรีเซ็ตหรือเปลี่ยนรุ่น */
  function clearHotspotSelection() {
    pinnedHotspot = null;
    hoveredHotspot = null;
    shownHotspot = null;
    if (els.hotspots) {
      $$('.hotspot', els.hotspots).forEach(function (button) { button.setAttribute('aria-expanded', 'false'); });
    }
    if (els.hotspotInfo) { els.hotspotInfo.classList.remove('is-visible'); }
    requestRender();
  }

  /* ซิงก์การแสดงป้าย hotspot และปุ่มสลับบนมือถือ: desktop แสดงเป็นค่าเริ่มต้น มือถือซ่อนไว้ก่อนจนกว่าจะกดแสดง */
  function syncHotspotVisibility() {
    var canShow = isReady && !isFallback && hotspotsVisible;
    if (els.hotspots) { els.hotspots.hidden = !canShow; }
    if (els.stage) { els.stage.classList.toggle('is-hotspots-on', canShow); }
    if (els.hotspotToggle) {
      els.hotspotToggle.setAttribute('aria-pressed', hotspotsVisible ? 'true' : 'false');
      els.hotspotToggle.setAttribute('aria-label', hotspotsVisible ? 'ซ่อนป้ายจุดสำคัญบนโดรน' : 'แสดงป้ายจุดสำคัญบนโดรน');
      var label = $('.hotspot-toggle__label', els.hotspotToggle);
      if (label) { label.textContent = hotspotsVisible ? 'ซ่อนจุดสำคัญ' : 'แสดงจุดสำคัญ'; }
    }
    if (!canShow && els.hotspotInfo) { els.hotspotInfo.classList.remove('is-visible'); }
    requestRender();
  }

  /* สลับแสดง/ซ่อนป้าย hotspot บนมือถือ (ใช้ได้กับทุกขนาดหน้าจอ) แล้วขอเรนเดอร์เพื่อวางตำแหน่งป้ายใหม่ */
  function toggleHotspotVisibility() {
    hotspotsVisible = !hotspotsVisible;
    if (!hotspotsVisible) {
      clearHotspotSelection();
    }
    syncHotspotVisibility();
    announceStage(hotspotsVisible ? 'แสดงป้ายจุดสำคัญบนโดรนแล้ว' : 'ซ่อนป้ายจุดสำคัญบนโดรนแล้ว');
    requestRender();
  }

  /* คืนพิกัด hotspot ของจุดที่ระบุ: hotspot กล้องใช้ตำแหน่งเลนส์ (lens) ส่วนจุดอื่นอยู่ใน camera[key] ตรงกัน */
  function getHotspotAnchor(model, key) {
    if (!model || !model.camera) { return null; }
    return key === 'camera' ? model.camera.lens : model.camera[key];
  }

  /* เลื่อนกล้องไปโชว์จุดสำคัญที่เลือกด้วยเวลา 0.36 วินาที พร้อมอัปเดตสถานะปุ่มและประกาศชื่อจุดสำคัญ */
  function focusHotspot(key) {
    if (!isReady || isFallback) { return; }
    var view = HOTSPOT_VIEWS[key];
    var model = MODELS[activeModel];
    var anchor = getHotspotAnchor(model, key);
    var data = model && model.hotspots[key];
    if (!view || !anchor || !data) { return; }
    activePreset = null;
    updatePresetButtons(null);
    updateCanvasLabel();
    startTween({
      theta: view.theta,
      phi: view.phi,
      radius: model.camera.radius * view.radiusFactor,
      tx: anchor[0], ty: anchor[1], tz: anchor[2]
    }, 0.36);
    announceStage('โฟกัสที่ ' + data.title + ' ' + data.text);
  }

  /* จัดการเมื่อ hotspot ได้รับโฟกัสด้วยคีย์บอร์ด: แสดงคำอธิบายและเลื่อนมุมมองไปโชว์จุดนั้น */
  function handleHotspotFocus(key) {
    hoveredHotspot = key;
    renderHotspotInfo(key);
    focusHotspot(key);
  }

  /* จัดการเมื่อ hotspot สูญเสียโฟกัส: ซ่อนการ์ดถ้าไม่ได้ปักหมุดหรือไม่ได้ hover อยู่ */
  function handleHotspotBlur(key) {
    if (hoveredHotspot === key) { hoveredHotspot = null; }
    hideHotspotInfoIfIdle();
  }

  /* คลิก hotspot: เปิด/ปิดการปักหมุดคำอธิบาย และเลื่อนกล้องไปโชว์จุดนั้นเมื่อเริ่มปักหมุด */
  function activateHotspot(button) {
    var key = button.dataset.hotspot;
    var wasPinned = pinnedHotspot === key;
    HOTSPOT_KEYS.forEach(function (otherKey) {
      var other = $('.hotspot[data-hotspot="' + otherKey + '"]', els.hotspots);
      if (other) { other.setAttribute('aria-expanded', otherKey === key && !wasPinned ? 'true' : 'false'); }
    });
    if (wasPinned) {
      pinnedHotspot = null;
      hideHotspotInfoIfIdle();
      return;
    }
    pinnedHotspot = key;
    hoveredHotspot = key;
    renderHotspotInfo(key);
    focusHotspot(key);
  }

  /* กำหนดตำแหน่งป้าย hotspot หนึ่งจุด แล้วอัปเดตเส้น SVG จากจุดยึด 3D ไปยังกึ่งกลางป้าย */
  function drawHotspot(key, button, labelX, labelY, ax, ay) {
    button.hidden = false;
    button.style.left = labelX.toFixed(1) + 'px';
    button.style.top = labelY.toFixed(1) + 'px';
    var line = els.hotspotLines ? els.hotspotLines.querySelector('[data-line="' + key + '"]') : null;
    var circle = els.hotspotLines ? els.hotspotLines.querySelector('[data-anchor="' + key + '"]') : null;
    if (line) {
      line.setAttribute('x1', ax.toFixed(1));
      line.setAttribute('y1', ay.toFixed(1));
      line.setAttribute('x2', labelX.toFixed(1));
      line.setAttribute('y2', labelY.toFixed(1));
      line.style.opacity = '1';
    }
    if (circle) {
      circle.setAttribute('cx', ax.toFixed(1));
      circle.setAttribute('cy', ay.toFixed(1));
      circle.style.opacity = '1';
    }
  }

  /* ซ่อนทั้งป้ายและเส้นชี้ของ hotspot จุดที่ไม่ได้แสดงผล (ใช้บนเดสก์ท็อปเมื่อจุดยึดหลุดเฟรม) */
  function hideHotspotDrawing(key, button) {
    if (button) { button.hidden = true; }
    var line = els.hotspotLines ? els.hotspotLines.querySelector('[data-line="' + key + '"]') : null;
    var circle = els.hotspotLines ? els.hotspotLines.querySelector('[data-anchor="' + key + '"]') : null;
    if (line) { line.style.opacity = '0'; }
    if (circle) { circle.style.opacity = '0'; }
  }

  /* วางป้าย hotspot บนมือถือเป็นผัง 2×2 ในโซนปลอดภัย เหนือการ์ดคำอธิบาย ไม่ทับแถบหัวเวที (ซึ่งซ่อนขณะแสดง hotspot) และไม่ทับกันเอง */
  function placeCompactHotspots(items, width, height, infoVisible) {
    if (!items.length) { return; }
    var edge = 8;
    var gapY = 8;
    var top = edge;
    var bottom = height - edge;
    if (infoVisible && els.hotspotInfo) {
      var viewRect = els.viewport.getBoundingClientRect();
      var infoRect = els.hotspotInfo.getBoundingClientRect();
      var infoTop = infoRect.top - viewRect.top;
      if (infoTop > top + 24) { bottom = Math.min(bottom, infoTop - 6); }
    }
    /* วัดขนาดป้ายจริงหลัง unhide เพื่อจัดคอลัมน์ซ้าย/ขวาและแถวบน/ล่างให้พอดีจอ 390 และ 320 */
    items.forEach(function (item) {
      item.button.hidden = false;
      item.w = item.button.offsetWidth || 90;
      item.h = item.button.offsetHeight || 36;
    });
    /* เรียงป้ายตามตำแหน่งจริงบนจอ: สองอันบนสุดอยู่แถวบน สองอันล่างสุดอยู่แถวล่าง แล้วซ้าย/ขวาตามแนวนอน */
    var sorted = items.slice().sort(function (a, b) { return a.rawY - b.rawY || a.rawX - b.rawX; });
    var topRow = sorted.slice(0, 2).sort(function (a, b) { return a.rawX - b.rawX; });
    var bottomRow = sorted.slice(2, 4).sort(function (a, b) { return a.rawX - b.rawX; });
    var colGap = 8;
    var leftHalf = Math.max(topRow[0] ? topRow[0].w / 2 : 40, bottomRow[0] ? bottomRow[0].w / 2 : 40);
    var rightHalf = Math.max(topRow[1] ? topRow[1].w / 2 : 40, bottomRow[1] ? bottomRow[1].w / 2 : 40);
    var leftX = edge + leftHalf;
    var rightX = width - edge - rightHalf;
    if (rightX - rightHalf < leftX + leftHalf + colGap) {
      rightX = Math.max(leftX + leftHalf + colGap + rightHalf, width - edge - rightHalf);
    }
    var topHalf = Math.max(topRow[0] ? topRow[0].h / 2 : 18, topRow[1] ? topRow[1].h / 2 : 18);
    var bottomHalf = Math.max(bottomRow[0] ? bottomRow[0].h / 2 : 18, bottomRow[1] ? bottomRow[1].h / 2 : 18);
    var topY = top + topHalf;
    var bottomY = bottom - bottomHalf;
    if (bottomY - bottomHalf < topY + topHalf + gapY) {
      bottomY = topY + topHalf + gapY + bottomHalf;
    }
    var slots = [
      { item: topRow[0], x: leftX, y: topY },
      { item: topRow[1], x: rightX, y: topY },
      { item: bottomRow[0], x: leftX, y: bottomY },
      { item: bottomRow[1], x: rightX, y: bottomY }
    ];
    slots.forEach(function (slot) {
      var item = slot.item;
      if (!item) { return; }
      /* ถ้าจุดยึดอยู่ริมหรือหลุดเฟรม ให้ลากเส้นจากขอบเวทีที่ใกล้ที่สุดเพื่อให้ป้ายทั้งสี่กดใช้ได้เสมอ */
      var ax = Math.max(6, Math.min(width - 6, item.rawX));
      var ay = Math.max(6, Math.min(height - 6, item.rawY));
      drawHotspot(item.key, item.button, slot.x, slot.y, ax, ay);
    });
  }

  /* วางป้าย hotspot บนเดสก์ท็อปตามระยะเยื้องรอบโดรน โดยกันไม่ให้ทับแถบหัวเวทีและการ์ดคำอธิบาย */
  function placeDesktopHotspots(items, width, height, infoVisible) {
    var topEdge = 12;
    var topbar = $('.stage__topbar', els.viewport);
    if (topbar) {
      var barRect = topbar.getBoundingClientRect();
      var viewRect = els.viewport.getBoundingClientRect();
      topEdge = Math.max(12, barRect.bottom - viewRect.top + 8);
    }
    var obstacle = null;
    if (infoVisible && els.hotspotInfo) {
      var vr = els.viewport.getBoundingClientRect();
      var ir = els.hotspotInfo.getBoundingClientRect();
      obstacle = { left: ir.left - vr.left, top: ir.top - vr.top, right: ir.right - vr.left, bottom: ir.bottom - vr.top };
    }
    items.forEach(function (item) {
      if (!item.onScreen) { hideHotspotDrawing(item.key, item.button); return; }
      item.button.hidden = false;
      var w = item.button.offsetWidth || 124;
      var h = item.button.offsetHeight || 38;
      var halfW = w / 2;
      var halfH = h / 2;
      var offset = HOTSPOT_OFFSETS[item.key];
      var minX = halfW + 10;
      var maxX = width - halfW - 10;
      var minY = topEdge + halfH;
      var maxY = height - halfH - 10;
      var labelX = Math.max(minX, Math.min(maxX, item.rawX + offset.x * width));
      var labelY = Math.max(minY, Math.min(maxY, item.rawY + offset.y * height));
      /* ถ้าป้ายไปทับการ์ดคำอธิบาย ให้ขยับขึ้นเหนือการ์ดก่อน ถ้าที่ไม่พอจึงขยับไปด้านขวาของการ์ด */
      if (obstacle) {
        var gap = 8;
        var overlaps = labelX + halfW + gap > obstacle.left && labelX - halfW - gap < obstacle.right && labelY + halfH + gap > obstacle.top && labelY - halfH - gap < obstacle.bottom;
        if (overlaps) {
          var upY = obstacle.top - gap - halfH;
          if (upY >= minY) { labelY = upY; }
          else {
            var rightX = obstacle.right + gap + halfW;
            labelX = rightX <= maxX ? rightX : Math.max(minX, Math.min(maxX, rightX));
            if (labelY + halfH + gap > obstacle.top && labelY - halfH - gap < obstacle.bottom) {
              labelY = Math.max(minY, Math.min(maxY, obstacle.top - gap - halfH));
            }
          }
        }
      }
      var ax = Math.max(4, Math.min(width - 4, item.rawX));
      var ay = Math.max(4, Math.min(height - 4, item.rawY));
      drawHotspot(item.key, item.button, labelX, labelY, ax, ay);
    });
  }

  /* ฉายจุดยึด hotspot ทั้งสี่ผ่านกล้อง วางป้ายเส้นบางรอบโดรน และลากเส้น SVG จากจุดยึดไปยังป้ายแต่ละป้าย */
  function updateHotspotPositions() {
    if (!camera || !isReady || isFallback) { return; }
    var width = els.viewport.clientWidth || 1;
    var height = els.viewport.clientHeight || 1;
    if (els.hotspotLines) {
      els.hotspotLines.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    }
    var infoVisible = Boolean(els.hotspotInfo && els.hotspotInfo.classList.contains('is-visible'));
    var items = [];
    HOTSPOT_KEYS.forEach(function (key) {
      var button = $('.hotspot[data-hotspot="' + key + '"]', els.hotspots);
      if (!button) { return; }
      var point = getHotspotAnchor(MODELS[activeModel], key);
      if (!point) { return; }
      var projected = new THREE.Vector3(point[0], point[1], point[2]).project(camera);
      items.push({
        key: key,
        button: button,
        rawX: (projected.x * 0.5 + 0.5) * width,
        rawY: (-projected.y * 0.5 + 0.5) * height,
        onScreen: projected.z > -1 && projected.z < 1 && projected.x > -1.08 && projected.x < 1.08 && projected.y > -1.1 && projected.y < 1.1
      });
    });
    if (isCompact) {
      placeCompactHotspots(items, width, height, infoVisible);
    } else {
      placeDesktopHotspots(items, width, height, infoVisible);
    }
  }

  /* ============================================================
     9) สร้างฉาก Three.js: renderer, แสง, แท่น, environment
     ============================================================ */

  /* ปรับขนาด renderer ตาม viewport จริง จำกัด devicePixelRatio ไม่เกิน 2 (มือถือ 1.5) และถ่วง FOV ให้กรอบโดรนกว้างใกล้เคียงเดิมบนจอแคบ */
  function resizeRenderer() {
    if (!renderer || !camera) { return; }
    var width = els.viewport.clientWidth;
    var height = els.viewport.clientHeight;
    if (!width || !height) { return; }
    isCompact = window.matchMedia ? window.matchMedia('(max-width: 720px)').matches : false;
    var pixelRatio = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2);
    if (Math.abs(renderer.getPixelRatio() - pixelRatio) > 0.001) { renderer.setPixelRatio(pixelRatio); }
    renderer.setSize(width, height, false);
    var aspect = width / height;
    camera.aspect = aspect;
    if (aspect < BASE_ASPECT) {
      var halfBaseRad = BASE_FOV * Math.PI / 360;
      camera.fov = 2 * Math.atan(Math.tan(halfBaseRad) * (BASE_ASPECT / aspect)) * 180 / Math.PI;
    } else {
      camera.fov = BASE_FOV;
    }
    camera.updateProjectionMatrix();
    requestRender();
  }

  /* ตั้งไฟสตูดิโออย่างน้อยสามจุด: key spotlight อบอุ่นพร้อมเงา, rim light ด้านหลัง และ fill light โทนกลางด้านหน้า */
  function setupLights() {
    scene.add(new THREE.HemisphereLight(0xffffff, 0xdedad5, 1.05));

    var key = new THREE.SpotLight(0xfff8f1, 820, 36, 0.68, 0.86, 2);
    key.position.set(4.6, 8.8, 6.4);
    key.target.position.set(0, 0.62, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(isCompact ? 512 : 1536, isCompact ? 512 : 1536);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 28;
    key.shadow.bias = -0.00028;
    key.shadow.normalBias = 0.032;
    key.shadow.radius = 5;
    scene.add(key);
    scene.add(key.target);

    var rim = new THREE.PointLight(0xffd6b8, 26, 24, 2);
    rim.position.set(-4.8, 3.8, -4.8);
    scene.add(rim);

    var fill = new THREE.DirectionalLight(0xeaf1fb, 1.2);
    fill.position.set(-4.4, 4.4, 5.8);
    scene.add(fill);

    var back = new THREE.PointLight(0xffffff, 30, 20, 2);
    back.position.set(3.4, 4.8, -5.2);
    scene.add(back);
  }

  /* สร้างแท่นแสดงหินอุ่นโทนกระดาษสำหรับสตูดิโอสว่าง พร้อมขอบบาง วงแหวน accent จาง และเงาสัมผัสนุ่มใต้ตัวแบบ */
  function setupPedestal(mats) {
    var pedestal = new THREE.Group();
    scene.add(pedestal);

    var disc = addPart(pedestal, new THREE.CylinderGeometry(3.45, 3.58, 0.18, 96, 1), mats.pedestal, 0, -0.09, 0, false);
    disc.receiveShadow = true;

    var topInset = addPart(pedestal, new THREE.CylinderGeometry(3.3, 3.37, 0.03, 96, 1), mats.plinthTop, 0, -0.002, 0, false);
    topInset.receiveShadow = true;

    var outerRing = addHorizontalRing(pedestal, 3.44, 0.02, mats.gunmetal, 0, 0.014, 0, false);
    outerRing.castShadow = false;
    var glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.0, 0.01, 8, 128),
      new THREE.MeshBasicMaterial({ color: 0xe4571b, transparent: true, opacity: 0.42, toneMapped: false })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.02;
    pedestal.add(glowRing);

    var innerGroove = new THREE.Mesh(
      new THREE.TorusGeometry(1.58, 0.007, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0x9b8b78, transparent: true, opacity: 0.55, toneMapped: false })
    );
    innerGroove.rotation.x = Math.PI / 2;
    innerGroove.position.y = 0.019;
    pedestal.add(innerGroove);

    var shadowTexture = createContactShadowTexture();
    if (shadowTexture) {
      var blob = new THREE.Mesh(
        new THREE.PlaneGeometry(5.9, 5.0),
        new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false, opacity: 0.42, toneMapped: false })
      );
      blob.rotation.x = -Math.PI / 2;
      blob.position.set(0, 0.022, -0.05);
      pedestal.add(blob);
    }
  }

  /* สร้าง renderer/ฉาก/กล้อง/แสง/แท่น แล้วเริ่มต้นตัวแบบจริงพร้อมเปิดโหมดพร้อมใช้งาน */
  function initShowroom(namespace) {
    THREE = namespace;
    var compactNow = window.matchMedia ? window.matchMedia('(max-width: 720px)').matches : false;
    isCompact = compactNow;

    renderer = new THREE.WebGLRenderer({ canvas: els.canvas, antialias: !compactNow, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf1ebe1, 14, 32);
    camera = new THREE.PerspectiveCamera(31, 16 / 10, 0.08, 60);

    var mats = createMaterials();
    phase = { materials: mats };
    createStudioEnvironment();
    setupLights();
    setupPedestal(mats);

    resetCameraImmediate();
    applyCameraToScene();
    rebuildModel(activeModel);
    applyAppearance();

    /* ฟังการเปลี่ยนแปลงขนาด/โหมดเต็มจอ และเหตุการณ์ context lost ของ WebGL */
    if ('ResizeObserver' in window) {
      var resizeObserver = new ResizeObserver(function () { resizeRenderer(); });
      resizeObserver.observe(els.viewport);
    }
    window.addEventListener('resize', resizeRenderer);
    window.addEventListener('orientationchange', resizeRenderer);
    els.canvas.addEventListener('webglcontextlost', function (event) {
      event.preventDefault();
      activateFallback('context-lost');
    }, false);

    isReady = true;
    isFallback = false;
    els.stage.classList.remove('is-fallback');
    els.stage.classList.add('is-ready');
    els.stage.setAttribute('aria-busy', 'false');
    els.loading.hidden = true;
    els.fallback.hidden = true;
    els.canvas.hidden = false;

    updateHotspotContent();
    updateUI(false);
    syncHotspotVisibility();
    resizeRenderer();
    applyCameraToScene();
    requestRender();
  }

  /* ============================================================
     10) โหมดเต็มจอ: Fullscreen API + fallback แบบ fixed overlay
     ============================================================ */

  /* อัปเดตปุ่ม/สถานะเต็มจอให้ตรงกับว่าเบราว์เซอร์กำลังแสดงแบบ native หรือ fallback อยู่หรือไม่ */
  function syncFullscreenButton() {
    var nativeFull = doc.fullscreenElement === els.stage || doc.webkitFullscreenElement === els.stage;
    var fallbackFull = els.stage.classList.contains('is-theater');
    var active = nativeFull || fallbackFull;
    els.fullscreenBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    els.fullscreenBtn.setAttribute('aria-label', active ? 'ออกจากโหมดเต็มจอ' : 'เปิดโหมดเต็มจอ');
    els.fullscreenLabel.textContent = active ? 'ออกจากเต็มจอ' : 'เต็มจอ';
  }

  /* เปิดโหมดเต็มจอแบบ fixed overlay สำหรับเบราว์เซอร์ที่ไม่มี Fullscreen API หรือถูกปฏิเสธ */
  function enterPseudoFullscreen() {
    els.stage.classList.add('is-theater');
    doc.body.classList.add('config-theater');
    syncFullscreenButton();
    announceStage('เปิดโหมดเต็มจอแล้ว กด Escape หรือปุ่มออกจากเต็มจอเพื่อกลับ');
    window.setTimeout(resizeRenderer, 60);
  }

  /* ออกจากโหมดเต็มจอแบบ fixed overlay และคืนการเลื่อนหน้า */
  function exitPseudoFullscreen() {
    els.stage.classList.remove('is-theater');
    doc.body.classList.remove('config-theater');
    syncFullscreenButton();
    announceStage('ออกจากโหมดเต็มจอแล้ว');
    window.setTimeout(resizeRenderer, 60);
  }

  /* สลับโหมดเต็มจอ: ใช้ Fullscreen API ก่อน แล้ว fallback เป็น overlay เมื่อ API ไม่มีหรือถูกปฏิเสธ */
  function toggleFullscreen() {
    var nativeFull = doc.fullscreenElement === els.stage || doc.webkitFullscreenElement === els.stage;
    var fallbackFull = els.stage.classList.contains('is-theater');
    if (nativeFull) {
      var exitNative = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (exitNative) { exitNative.call(doc).catch(function () { /* ไม่มีการเปลี่ยนแปลง */ }); }
      return;
    }
    if (fallbackFull) { exitPseudoFullscreen(); return; }
    var requestNative = els.stage.requestFullscreen || els.stage.webkitRequestFullscreen;
    if (typeof requestNative === 'function') {
      try {
        var result = requestNative.call(els.stage);
        if (result && typeof result.then === 'function') {
          result.catch(function () { enterPseudoFullscreen(); });
        }
      } catch (error) {
        enterPseudoFullscreen();
      }
    } else {
      enterPseudoFullscreen();
    }
  }

  /* ============================================================
     11) ผูกเหตุการณ์ทั้งหมดและเริ่มทำงาน
     ============================================================ */

  /* เปิด/ย่อแถบสรุปการตั้งค่า sticky ด้านล่าง และอัปเดต aria-expanded ของปุ่มราคา */
  function setBarExpanded(expanded, announce) {
    barExpanded = Boolean(expanded);
    if (els.configBar) { els.configBar.classList.toggle('is-expanded', barExpanded); }
    if (els.barToggle) { els.barToggle.setAttribute('aria-expanded', barExpanded ? 'true' : 'false'); }
    if (announce) { announceStage(barExpanded ? 'แสดงสรุปการตั้งค่าแล้ว' : 'ย่อสรุปการตั้งค่าแล้ว'); }
  }

  /* สลับขยาย/ย่อสรุปการตั้งค่าในแถบ sticky ด้านล่าง (สำคัญบนมือถือ) */
  function toggleBarExpanded() { setBarExpanded(!barExpanded, true); }

  /* จัดการเมื่อความกว้างผ่าน breakpoint มือถือ: ค่าเริ่มต้นของแถบสรุปและ hotspot จะปรับตามอุปกรณ์ */
  function handleCompactChange(event) {
    isCompact = Boolean(event.matches);
    hotspotsVisible = !isCompact;
    clearHotspotSelection();
    setBarExpanded(!isCompact, false);
    syncHotspotVisibility();
    requestRender();
  }

  /* ผูก event ของฟอร์มจัดสเปกและแถบสรุป: เปลี่ยนตัวเลือก คัสตอมสี รีเซ็ต ขยายสรุป และส่งการตั้งค่าไปตะกร้า */
  function bindConfiguratorControls() {
    els.form.addEventListener('change', handleFormChange);
    els.form.addEventListener('submit', function (event) {
      event.preventDefault();
      submitCurrentConfig();
    });
    els.colorInput.addEventListener('click', handleCustomColorClick);
    els.colorInput.addEventListener('input', handleCustomColorInput);
    els.resetBtn.addEventListener('click', resetCurrentConfig);
    if (els.barToggle) { els.barToggle.addEventListener('click', toggleBarExpanded); }

    /* ลิงก์ "จัดสเปก 3D" บนการ์ดสินค้า: เลือกรุ่นให้ตรงการ์ด อัปเดต hash และเลื่อนหน้าอย่างนุ่มนวลกลับมายังส่วนจัดสเปกเสมอ */
    $$('[data-configure]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) { return; }
        event.preventDefault();
        var id = link.dataset.configure;
        if (!hasOwn(MODELS, id)) { return; }
        if (id !== activeModel) {
          chooseModel(id);
        } else {
          goPreset('hero');
          updateUI(false);
        }
        try {
          window.history.pushState(null, '', '#configurator');
        } catch (error) {
          window.location.hash = 'configurator';
        }
        if (els.section) {
          els.section.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ผูก event ของเวที: carousel มุมมอง ปุ่มกล้อง ลาก/ซูม/แตะสองนิ้ว ดับเบิลคลิก คีย์บอร์ด เต็มจอ และ hotspot */
  function bindStageControls() {
    $$('.view-dot', els.stage).forEach(function (button) {
      button.addEventListener('click', function () { goPreset(button.dataset.view); });
    });
    var prevView = $('#view-prev', els.stage);
    var nextView = $('#view-next', els.stage);
    if (prevView) { prevView.addEventListener('click', function () { goPresetAdjacent(-1); }); }
    if (nextView) { nextView.addEventListener('click', function () { goPresetAdjacent(1); }); }
    $('#stage-rotate-left', els.stage).addEventListener('click', function () { nudgeYaw(Math.PI / 4, 'หมุนโดรนไปทางซ้าย 45 องศา'); });
    $('#stage-rotate-right', els.stage).addEventListener('click', function () { nudgeYaw(-Math.PI / 4, 'หมุนโดรนไปทางขวา 45 องศา'); });
    $('#stage-zoom-in', els.stage).addEventListener('click', function () { zoomBy(0.86); });
    $('#stage-zoom-out', els.stage).addEventListener('click', function () { zoomBy(1.16); });
    els.autoBtn.addEventListener('click', toggleAutoRotate);
    $('#stage-reset-view', els.stage).addEventListener('click', function () { goPreset('hero'); });
    els.fullscreenBtn.addEventListener('click', toggleFullscreen);
    if (els.hotspotToggle) { els.hotspotToggle.addEventListener('click', toggleHotspotVisibility); }

    els.canvas.addEventListener('pointerdown', onPointerDown);
    els.canvas.addEventListener('pointermove', onPointerMove);
    els.canvas.addEventListener('pointerup', onPointerUp);
    els.canvas.addEventListener('pointercancel', onPointerCancel);
    els.canvas.addEventListener('wheel', onCanvasWheel, { passive: false });
    els.canvas.addEventListener('dblclick', onCanvasDoubleClick);
    els.canvas.addEventListener('keydown', onCanvasKeyDown);
    els.canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    els.canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    els.canvas.addEventListener('touchend', onTouchEnd, { passive: true });
    els.canvas.addEventListener('touchcancel', onTouchEnd, { passive: true });

    $$('.hotspot', els.hotspots).forEach(function (button) {
      var key = button.dataset.hotspot;
      button.addEventListener('pointerenter', function (event) {
        if (event.pointerType === 'touch') { return; }
        hoveredHotspot = key;
        renderHotspotInfo(key);
      });
      button.addEventListener('pointerleave', function (event) {
        if (event.pointerType === 'touch') { return; }
        if (hoveredHotspot === key) { hoveredHotspot = null; }
        hideHotspotInfoIfIdle();
      });
      button.addEventListener('focus', function () { handleHotspotFocus(key); });
      button.addEventListener('blur', function () { handleHotspotBlur(key); });
      button.addEventListener('click', function () { activateHotspot(button); });
    });

    doc.addEventListener('fullscreenchange', function () { syncFullscreenButton(); window.setTimeout(resizeRenderer, 60); });
    doc.addEventListener('webkitfullscreenchange', function () { syncFullscreenButton(); window.setTimeout(resizeRenderer, 60); });
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && els.stage.classList.contains('is-theater')) {
        event.preventDefault();
        exitPseudoFullscreen();
        return;
      }
      if (event.key === 'Escape' && pinnedHotspot) {
        pinnedHotspot = null;
        hoveredHotspot = null;
        shownHotspot = null;
        $$('.hotspot', els.hotspots).forEach(function (button) { button.setAttribute('aria-expanded', 'false'); });
        if (els.hotspotInfo) { els.hotspotInfo.classList.remove('is-visible'); }
      }
    });
  }

  /* เริ่มต้นส่วนจัดสเปก: แคช DOM ผูก event ซิงก์ค่าเริ่มต้น และเปิด observer สำหรับ lazy load */
  function initConfiguratorUI() {
    els.section = $('#configurator');
    els.stage = $('#config-stage');
    els.viewport = $('#stage-viewport');
    els.canvas = $('#drone-canvas');
    els.loading = $('#stage-loading');
    els.fallback = $('#stage-fallback');
    els.fallbackImg = $('#stage-fallback-img');
    els.fallbackTitle = $('#stage-fallback-title');
    els.fallbackText = $('#stage-fallback-text');
    els.fallbackConfig = $('#stage-fallback-config');
    els.stageModelName = $('#stage-model-name');
    els.stageFinish = $('#stage-finish');
    els.hotspots = $('#stage-hotspots');
    els.hotspotLines = $('#hotspot-lines');
    els.hotspotToggle = $('#hotspot-toggle');
    els.hotspotInfo = $('#hotspot-info');
    els.hotspotInfoTitle = $('#hotspot-info-title');
    els.hotspotInfoText = $('#hotspot-info-text');
    els.specModelName = $('#spec-model-name');
    els.specModelSub = $('#spec-model-sub');
    els.specFlight = $('#spec-flight');
    els.specCamera = $('#spec-camera');
    els.specWeight = $('#spec-weight');
    els.configBar = $('#config-bar');
    els.barModelName = $('#bar-model-name');
    els.barModelTh = $('#bar-model-th');
    els.barSummaryText = $('#bar-summary-text');
    els.barTotal = $('#bar-total');
    els.barToggle = $('#config-bar-toggle');
    els.viewCaption = $('#view-caption');
    els.form = $('#config-form');
    els.customRow = $('#custom-color-row');
    els.colorInput = $('#config-custom-color');
    els.customOutput = $('#custom-color-value');
    els.resetBtn = $('#config-reset-btn');
    els.legendModel = $('#legend-model');
    els.legendColor = $('#legend-color');
    els.legendMaterial = $('#legend-material');
    els.summaryModel = $('#summary-model');
    els.summaryColor = $('#summary-color');
    els.summaryMaterial = $('#summary-material');
    els.summaryPackages = $('#summary-packages');
    els.priceBase = $('#price-base');
    els.priceMaterialName = $('#price-material-name');
    els.priceMaterial = $('#price-material');
    els.pricePackages = $('#price-packages');
    els.configTotal = $('#config-total');
    els.configLive = $('#config-live');
    els.stageLive = $('#stage-live');
    els.autoBtn = $('#stage-auto');
    els.fullscreenBtn = $('#stage-fullscreen');
    els.fullscreenLabel = $('#stage-fullscreen-label');

    if (!els.section || !els.stage || !els.form || !els.canvas) { return; }

    isCompact = window.matchMedia ? window.matchMedia('(max-width: 720px)').matches : isCompact;
    hotspotsVisible = !isCompact;
    setBarExpanded(!isCompact, false);

    bindConfiguratorControls();
    bindStageControls();
    syncFormControls();
    syncHotspotVisibility();
    updateUI(false);
    initStageObservers();

    if (window.matchMedia) {
      var compactQuery = window.matchMedia('(max-width: 720px)');
      if (typeof compactQuery.addEventListener === 'function') { compactQuery.addEventListener('change', handleCompactChange); }
      else if (typeof compactQuery.addListener === 'function') { compactQuery.addListener(handleCompactChange); }
    }
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', initConfiguratorUI);
  } else {
    initConfiguratorUI();
  }
})();
