/* =========================================================
   OUR CUTE LOVE STORY  –  script.js
   1) Quản lý chuyển trang        4) Máy gõ chữ cho lá thư
   2) Hạt trái tim bay (nền)      5) Vòng ảnh xoay 3D
   3) Trang đếm thời gian + tặng hoa
   3) Cây trái tim mọc lên        6) Trang cuối (cây hoa phát sáng + bóng đôi + cánh hoa rơi)
   ========================================================= */
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const getDPR = () => Math.min(window.devicePixelRatio || 1, 2);

  /* Random có seed → cây luôn có hình dáng đẹp như nhau mỗi lần mở */
  function mulberry32(a) {
    return () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- Hình trái tim dùng chung ---------- */
  const HEART_D = 'M50 88C50 88 4 56 4 28C4 13 15 3 28 3C38 3 46 8 50 17C54 8 62 3 72 3C85 3 96 13 96 28C96 56 50 88 50 88Z';
  const HEART_PATH = new Path2D(HEART_D);

  function mix(hex, to, t) {
    const n = parseInt(hex.slice(1), 16);
    const m = parseInt(to.slice(1), 16);
    const c = (s) => Math.round(lerp((n >> s) & 255, (m >> s) & 255, t));
    return `rgb(${c(16)},${c(8)},${c(0)})`;
  }

  function makeHeartSprite(color, px = 64) {
    const c = document.createElement('canvas');
    c.width = px; c.height = Math.round(px * 0.9);
    const g = c.getContext('2d');
    g.scale(px / 100, px / 100);
    const grad = g.createLinearGradient(15, 0, 85, 90);
    grad.addColorStop(0, mix(color, '#ffffff', 0.38));
    grad.addColorStop(1, color);
    g.fillStyle = grad;
    g.fill(HEART_PATH);
