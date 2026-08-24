<template>
  <canvas ref="canvasEl" class="bg-particles" aria-hidden="true" />
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const canvasEl = ref(null);

let ctx = null;
let raf = null;
let particles = [];
let width = 0;
let height = 0;
let dpr = 1;
let running = true;
let animating = false;

// Цвета частиц в формате "r, g, b" — золото / бирюза / тёплый белый,
// чтобы фон совпадал с общей палитрой сайта.
const COLORS = ['139, 92, 246', '94, 230, 208', '245, 242, 234'];
const COUNT_DESKTOP = 70;
const COUNT_MOBILE = 30;
const LINK_DIST = 130;

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function createParticles() {
  const count = width < 720 ? COUNT_MOBILE : COUNT_DESKTOP;
  particles = Array.from({ length: count }, () => ({
    x: rand(0, width),
    y: rand(0, height),
    vx: rand(-0.15, 0.15),
    vy: rand(-0.12, 0.12),
    r: rand(1, 2.6),
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: rand(0.25, 0.7),
  }));
}

function resize() {
  const canvas = canvasEl.value;
  if (!canvas) return;

  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  createParticles();
}

function drawFrame(move) {
  ctx.clearRect(0, 0, width, height);

  for (const p of particles) {
    if (move) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
    ctx.fill();
  }

  // Тонкие связующие линии между близкими частицами — эффект "сети"
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i];
      const b = particles[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < LINK_DIST) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(139, 92, 246, ${0.12 * (1 - dist / LINK_DIST)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
}

function step() {
  if (!running) return;
  drawFrame(true);
  raf = requestAnimationFrame(step);
}

function startAnimation() {
  if (animating) return;
  animating = true;
  running = true;
  raf = requestAnimationFrame(step);
}

function stopAnimation() {
  animating = false;
  running = false;
  if (raf) cancelAnimationFrame(raf);
}

function handleVisibility() {
  if (document.visibilityState === 'visible') {
    startAnimation();
  } else {
    stopAnimation();
  }
}

onMounted(() => {
  ctx = canvasEl.value.getContext('2d');
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', handleVisibility);

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    // Рисуем один статичный кадр и не запускаем цикл анимации
    drawFrame(false);
  } else {
    startAnimation();
  }
});

onUnmounted(() => {
  stopAnimation();
  window.removeEventListener('resize', resize);
  document.removeEventListener('visibilitychange', handleVisibility);
});
</script>

<style scoped>
/* position: fixed — канвас "приклеен" к вьюпорту и не скроллится вместе со страницей */
.bg-particles {
  position: fixed;
  inset: 0;
  z-index: -1;
  display: block;
  pointer-events: none;
}
</style>
