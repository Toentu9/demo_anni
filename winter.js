/* =========================================================
   PHẦN MÙA ĐÔNG: tim băng → cực quang → hộp quà Giáng sinh
   ========================================================= */
window.Winter = (() => {
  'use strict';

  /* ✏️ 6 LỜI ƯỚC TRÊN BẦU TRỜI – sửa chữ ở đây (x, y là vị trí ngôi sao, tính theo %) */
  const WISHES = [
    { x: 16, y: 30, title: 'Ước mơ 1', text: 'Mùa đông nào cũng được nắm tay em đi dạo.' },
    { x: 38, y: 19, title: 'Ước mơ 2', text: 'Hai đứa cùng nhau đi Đà Lạt, sáng sớm uống cacao nóng.' },
    { x: 68, y: 25, title: 'Ước mơ 3', text: 'Mỗi lần giận nhau, không ai để người kia đi ngủ khi còn buồn.' },
    { x: 83, y: 46, title: 'Ước mơ 4', text: 'Cùng cố gắng học và làm, để sau này đều tự hào về nhau.' },
    { x: 27, y: 54, title: 'Ước mơ 5', text: 'Một ngày được ngắm cực quang thật, cạnh em.' },
    { x: 57, y: 63, title: 'Ước mơ 6', text: 'Có một căn nhà nhỏ, lúc nào về cũng thấy ấm.' },
  ];

  /* ✏️ LỜI NHẮN BAY LÊN TỪ HỘP QUÀ – mỗi ảnh lấy lần lượt một câu */
  const NOTES = [
    'Giáng sinh an lành nha vợ ♡', 'Lạnh thì qua đây anh ôm', 'Cười lên là anh tan chảy', 'Thương em nhiều hơn hôm qua',
    'Đi đâu cũng muốn đi cùng em', 'Cảm ơn em đã ở đây', 'Mùa nào cũng là mùa thương em', 'Mãi như vầy nha',
    'Em là món quà của anh', 'Nhớ em, dù mới gặp',
  ];
  const PHOTO_COUNT = 33;                       // ảnh: images/winter/01.jpg … 33.jpg

  const $ = (s) => document.querySelector(s);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);

  /* vòng lặp vẽ canvas dùng chung */
  function painter(cv, setup, draw) {
    const ctx = cv.getContext('2d');
    let raf = 0, W = 0, H = 0;
    function size() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      setup(W, H);
    }
    function loop(t) { ctx.clearRect(0, 0, W, H); draw(ctx, t / 1000, W, H); if (!still) raf = requestAnimationFrame(loop); }
    window.addEventListener('resize', () => { if (raf) size(); });
    return {
      start() { cancelAnimationFrame(raf); size(); raf = requestAnimationFrame(loop); },
      stop() { cancelAnimationFrame(raf); raf = 0; },
    };
  }

  function sprite(color, flake) {
    const c = document.createElement('canvas'); c.width = c.height = 48;
    const g = c.getContext('2d'); g.translate(24, 24);
    const glow = g.createRadialGradient(0, 0, 0, 0, 0, 22);
    glow.addColorStop(0, color); glow.addColorStop(.3, color + 'aa'); glow.addColorStop(1, color + '00');
    g.fillStyle = glow; g.beginPath(); g.arc(0, 0, flake ? 13 : 22, 0, 7); g.fill();
    if (flake) {
      g.strokeStyle = color; g.lineWidth = 2.4; g.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        g.rotate(Math.PI / 3); g.beginPath();
        g.moveTo(0, 0); g.lineTo(0, -21); g.moveTo(0, -12); g.lineTo(-6, -18); g.moveTo(0, -12); g.lineTo(6, -18); g.stroke();
      }
    }
    return c;
  }

  function makeSnow(W, H, n) {
    return Array.from({ length: n }, () => ({ x: rand(0, W), y: rand(0, H), r: rand(3, 11), v: rand(12, 38), p: rand(0, 7) }));
  }
  function drawSnow(g, list, img, t, W, H) {
    list.forEach((f) => {
      const y = (f.y + f.v * t) % (H + 20) - 10, x = f.x + Math.sin(t * .7 + f.p) * 14;
      g.drawImage(img, x - f.r, y - f.r, f.r * 2, f.r * 2);
    });
  }

  /* ---------- 1) TRÁI TIM BĂNG XOAY ---------- */
  const ice = ['#1d5fb8', '#2f86d6', '#55b4ee', '#8fd6fa'].map((c) => sprite(c, false));
  const crystals = ['#2a73c9', '#4aa8e8'].map((c) => sprite(c, true));
  const snowBlue = sprite('#8ec5ee', true);
  let pts = [], snowA = [];

  // bất phương trình trái tim: (x² + y² − 1)³ − x²y³ ≤ 0
  const inHeart = (x, y) => (x * x + y * y - 1) ** 3 - x * x * y * y * y <= 0;
  const RIM = Array.from({ length: 721 }, (_, i) => {       // bán kính mép tim theo từng góc
    const a = i / 720 * Math.PI * 2;
    let lo = 0, hi = 1.7;
    for (let n = 0; n < 18; n++) { const m = (lo + hi) / 2; if (inHeart(Math.cos(a) * m, Math.sin(a) * m)) lo = m; else hi = m; }
    return lo;
  });
  function buildHeart() {
    pts = Array.from({ length: 1700 }, (_, i) => {
      const edge = i < 750;
      const k = edge ? rand(.94, 1.03) : Math.sqrt(Math.random()) * .96;
      const thick = .34 * Math.sqrt(Math.max(0, 1 - k * k)) + .03;
      const big = Math.random() < .05;
      return {
        a: rand(0, Math.PI * 2), k, z: rand(-thick, thick), flow: edge ? rand(.12, .28) : rand(.02, .07),
        s: edge ? rand(3, 6.5) : rand(2, 5), p: rand(0, 7), big,
        img: big ? crystals[i % 2] : ice[edge ? (Math.random() * 2) | 0 : (Math.random() * 4) | 0],
      };
    });
  }
  function place(p, t) {                        // các hạt trôi vòng quanh bên trong dáng tim
    const a = (p.a + t * p.flow) % (Math.PI * 2);
    const r = RIM[Math.round(a / (Math.PI * 2) * 720)] * p.k;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r };
  }
  const heartPainter = painter($('#iceCanvas'),
    (W, H) => { if (!pts.length) buildHeart(); snowA = makeSnow(W, H, Math.round(W / 16)); },
    (g, t, W, H) => {
      drawSnow(g, snowA, snowBlue, t, W, H);
      const R = Math.min(W * .34, H * .23), cx = W / 2, cy = H * .53;
      const a = Math.sin(t * .7) * .7, ca = Math.cos(a), sa = Math.sin(a), beat = 1 + Math.sin(t * 2.2) * .018;
      pts.map((p) => { const q = place(p, t); return { p, y: q.y, x: q.x * ca + p.z * sa, z: -q.x * sa + p.z * ca }; })
        .sort((m, n) => m.z - n.z)
        .forEach(({ p, x, y, z }) => {
          const k = 3 / (3 - z), r = p.s * k * (p.big ? 2.1 : 1) * (R / 190 + .25);
          g.globalAlpha = Math.min(1, Math.max(.25, .72 + z * .35 + Math.sin(t * 3 + p.p) * .2));
          g.drawImage(p.img, cx + x * R * k * beat - r, cy - y * R * k * beat - r, r * 2, r * 2);
        });
      g.globalAlpha = .9;
      for (let i = 0; i < 14; i++) {            // vành tinh thể băng quay quanh tim
        const b = t * .45 + i * Math.PI * 2 / 14, z = Math.sin(b), r = 6 + z * 3;
        const x = cx + Math.cos(b) * R * 1.45, y = cy + R * .1 + z * R * .34;
        g.globalAlpha = .45 + (z + 1) * .27;
        g.drawImage(crystals[i % 2], x - r, y - r, r * 2, r * 2);
      }
      g.globalAlpha = 1;
    });

  /* ---------- 2) CỰC QUANG + NGÔI SAO ƯỚC ---------- */
  let stars = [], snowB = [];
  const snowWhite = sprite('#ffffff', false);
  const auroraPainter = painter($('#auroraCanvas'),
    (W, H) => {
      stars = Array.from({ length: Math.round(W * H / 5000) }, () => ({ x: rand(0, W), y: rand(0, H * .85), r: rand(.4, 1.5), p: rand(0, 7) }));
      snowB = makeSnow(W, H, Math.round(W / 28));
    },
    (g, t, W, H) => {
      g.fillStyle = '#fff';
      stars.forEach((s) => { g.globalAlpha = .45 + Math.sin(t * 1.6 + s.p) * .35; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); });
      g.globalAlpha = 1; g.globalCompositeOperation = 'lighter';
      [['95,255,190', .30, 0], ['90,200,255', .46, 2.1], ['185,135,255', .22, 4.2]].forEach(([rgb, base, ph]) => {
        for (let x = 0; x <= W; x += 6) {
          const u = x / W;
          const y = H * base + Math.sin(u * 6 + t * .35 + ph) * H * .08 + Math.sin(u * 13 - t * .5 + ph) * H * .03;
          const h = H * (.2 + .08 * Math.sin(u * 9 + t * .6 + ph));
          const a = .11 + .08 * Math.sin(u * 31 + t * 1.1 + ph) * Math.sin(u * 7 - t * .4);
          const gr = g.createLinearGradient(0, y - h, 0, y + h * .25);
          gr.addColorStop(0, `rgba(${rgb},0)`); gr.addColorStop(.78, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
          g.fillStyle = gr; g.fillRect(x, y - h, 6.6, h * 1.25);
        }
      });
      g.globalCompositeOperation = 'source-over';
      [['#122a4a', .86, 0], ['#d9ecfa', .92, 2]].forEach(([c, base, ph]) => {   // đồi tuyết
        g.fillStyle = c; g.beginPath(); g.moveTo(0, H);
        for (let x = 0; x <= W + 10; x += 10) g.lineTo(x, H * base + Math.sin(x / W * 7 + ph) * H * .025);
        g.lineTo(W, H); g.fill();
      });
      drawSnow(g, snowB, snowWhite, t, W, H);
    });

  const sky = $('#wishStars'), card = $('#wishCard'), count = $('#wishCount');
  const seen = new Set();
  WISHES.forEach((w, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'wstar'; b.textContent = '✦';
    b.style.cssText = `left:${w.x}%;top:${w.y}%;animation-delay:${i * .4}s`;
    b.setAttribute('aria-label', `Mở ${w.title}`);
    b.addEventListener('click', () => {
      seen.add(i); b.classList.add('seen');
      $('#wishTitle').textContent = w.title; $('#wishText').textContent = w.text;
      card.classList.add('show');
      count.textContent = seen.size === WISHES.length ? 'Mình cùng nhau biến từng điều thành thật nha ♡' : `Đã mở ${seen.size}/${WISHES.length} ngôi sao`;
    });
    sky.appendChild(b);
  });
  card.addEventListener('click', () => card.classList.remove('show'));

  /* ---------- 3) HỘP QUÀ GIÁNG SINH ---------- */
  const gift = $('#scene-gift'), box = $('#giftBox'), flyers = $('#flyers'), zoom = $('#zoom');
  let timer = 0, next = 0, snowC = [];
  const order = Array.from({ length: PHOTO_COUNT }, (_, i) => i + 1).sort(() => Math.random() - .5);
  const giftPainter = painter($('#giftCanvas'),
    (W, H) => { snowC = makeSnow(W, H, Math.round(W / 14)); },
    (g, t, W, H) => drawSnow(g, snowC, snowBlue, t, W, H));

  function launch() {
    if (document.hidden || zoom.classList.contains('show')) return;
    const i = next++, n = order[i % PHOTO_COUNT], note = NOTES[i % NOTES.length];
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'flyer';
    el.innerHTML = `<img src="images/winter/${String(n).padStart(2, '0')}.jpg" alt="Kỷ niệm mùa đông ${n}"><span></span>`;
    el.querySelector('span').textContent = note;
    flyers.appendChild(el);
    const W = gift.clientWidth, H = gift.clientHeight, w = el.offsetWidth;
    const lanes = [.14, .72, .38, .9, .04, .58];
    const x = lanes[i % lanes.length] * (W - w) - (W - w) / 2, r = rand(-9, 9);
    const a = el.animate([
      { transform: `translate(-50%, 0) scale(.15) rotate(0deg)`, opacity: 0 },
      { transform: `translate(calc(-50% + ${x * .8}px), ${-H * .22}px) scale(1) rotate(${r}deg)`, opacity: 1, offset: .25 },
      { transform: `translate(calc(-50% + ${x}px), ${-H * .66}px) scale(1) rotate(${-r}deg)`, opacity: 0 },
    ], { duration: 9500, easing: 'linear' });
    a.onfinish = () => el.remove();
    el.addEventListener('click', () => {
      $('#zoomImg').src = el.querySelector('img').src; $('#zoomNote').textContent = note;
      zoom.classList.add('show'); flyers.getAnimations({ subtree: true }).forEach((m) => m.pause());
    });
  }
  zoom.addEventListener('click', () => { zoom.classList.remove('show'); flyers.getAnimations({ subtree: true }).forEach((m) => m.play()); });

  box.addEventListener('click', () => {
    if (gift.classList.contains('open')) return;
    gift.classList.add('open');
    setTimeout(() => { if (!gift.classList.contains('open')) return; launch(); timer = setInterval(launch, 1700); }, 450);
  });

  /* ---------- giao tiếp với script.js ---------- */
  const showNav = (id, ms) => setTimeout(() => $(`#${id} .nav-heart`).classList.add('show'), ms);
  let winterT = 0, auroraT = 0;
  return {
    winter: {
      enter() { heartPainter.start(); winterT = showNav('scene-winter', 2500); },
      leave() { heartPainter.stop(); clearTimeout(winterT); $('#scene-winter .nav-heart').classList.remove('show'); },
    },
    aurora: {
      enter() { auroraPainter.start(); auroraT = showNav('scene-aurora', 4000); },
      leave() {
        auroraPainter.stop(); clearTimeout(auroraT); $('#scene-aurora .nav-heart').classList.remove('show');
        card.classList.remove('show'); seen.clear(); count.textContent = 'Chạm vào từng ngôi sao ✦';
        sky.querySelectorAll('.wstar').forEach((s) => s.classList.remove('seen'));
      },
    },
    gift: {
      enter() { giftPainter.start(); },
      leave() { giftPainter.stop(); clearInterval(timer); next = 0; flyers.textContent = ''; zoom.classList.remove('show'); gift.classList.remove('open'); },
    },
  };
})();
