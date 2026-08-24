<template>
  <div class="bg-floating" aria-hidden="true">
    <div
      v-for="(item, i) in items"
      :key="i"
      class="bg-floating__item"
      :class="`bg-floating__item--${item.variant}`"
      :style="item.style"
    >
      <!-- Покерная фишка -->
      <svg
        v-if="item.type === 'chip'"
        viewBox="0 0 64 64"
        class="bg-floating__icon"
      >
        <circle
          cx="32"
          cy="32"
          r="29"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
        />
        <circle
          cx="32"
          cy="32"
          r="29"
          fill="none"
          stroke="currentColor"
          stroke-width="6"
          stroke-dasharray="6 9.5"
          opacity="0.7"
        />
        <circle
          cx="32"
          cy="32"
          r="19"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        />
        <circle cx="32" cy="32" r="9" fill="currentColor" opacity="0.16" />
      </svg>

      <!-- Купюра с символом валюты -->
      <svg
        v-else
        viewBox="0 0 72 44"
        class="bg-floating__icon bg-floating__icon--bill"
      >
        <rect
          x="2"
          y="2"
          width="68"
          height="40"
          rx="7"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
        />
        <circle
          cx="36"
          cy="22"
          r="11"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        />
        <text
          x="36"
          y="27"
          text-anchor="middle"
          font-size="13"
          font-family="'Space Grotesk', sans-serif"
          fill="currentColor"
        >
          $
        </text>
        <line
          x1="10"
          y1="10"
          x2="16"
          y2="10"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
        <line
          x1="56"
          y1="34"
          x2="62"
          y2="34"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

// Набор объектов: тип (фишка/купюра), позиция в %, размер, длительность
// и задержка анимации, поворот, цветовой вариант (primary | cyan), а также
// dx/dy — размах дрейфа по осям (свой у каждого элемента, чтобы движение
// не выглядело синхронным и однообразным).
// Значения намеренно "неровные", чтобы дрейф не выглядел синхронным.
const configs = [
  {
    type: 'chip',
    top: '10%',
    left: '6%',
    size: 72,
    duration: 12,
    delay: 0,
    rotate: -14,
    dx: 46,
    dy: -60,
    variant: 'primary',
  },
  {
    type: 'bill',
    top: '20%',
    left: '84%',
    size: 92,
    duration: 15,
    delay: 1.4,
    rotate: 9,
    dx: -52,
    dy: 54,
    variant: 'cyan',
  },
  {
    type: 'chip',
    top: '64%',
    left: '3%',
    size: 56,
    duration: 11,
    delay: 2.2,
    rotate: 22,
    dx: 58,
    dy: 44,
    variant: 'cyan',
  },
  {
    type: 'bill',
    top: '78%',
    left: '88%',
    size: 78,
    duration: 16,
    delay: 0.6,
    rotate: -8,
    dx: -44,
    dy: -58,
    variant: 'primary',
  },
  {
    type: 'chip',
    top: '42%',
    left: '93%',
    size: 50,
    duration: 13,
    delay: 3.1,
    rotate: 12,
    dx: -50,
    dy: 40,
    variant: 'primary',
  },
  {
    type: 'bill',
    top: '32%',
    left: '16%',
    size: 66,
    duration: 10,
    delay: 1.8,
    rotate: -17,
    dx: 40,
    dy: -50,
    variant: 'cyan',
  },
  {
    type: 'chip',
    top: '86%',
    left: '46%',
    size: 60,
    duration: 14,
    delay: 2.6,
    rotate: 6,
    dx: -48,
    dy: -36,
    variant: 'primary',
  },
  {
    type: 'bill',
    top: '6%',
    left: '46%',
    size: 54,
    duration: 9,
    delay: 0.9,
    rotate: 15,
    dx: 34,
    dy: 56,
    variant: 'cyan',
  },
  {
    type: 'chip',
    top: '52%',
    left: '55%',
    size: 46,
    duration: 17,
    delay: 3.6,
    rotate: -20,
    dx: 52,
    dy: -44,
    variant: 'cyan',
  },
  {
    type: 'bill',
    top: '15%',
    left: '32%',
    size: 58,
    duration: 12,
    delay: 2.9,
    rotate: 11,
    dx: -38,
    dy: 48,
    variant: 'primary',
  },
  {
    type: 'chip',
    top: '70%',
    left: '70%',
    size: 64,
    duration: 15,
    delay: 0.3,
    rotate: -9,
    dx: 44,
    dy: 50,
    variant: 'cyan',
  },
  {
    type: 'bill',
    top: '58%',
    left: '24%',
    size: 48,
    duration: 11,
    delay: 3.9,
    rotate: 18,
    dx: -56,
    dy: -34,
    variant: 'primary',
  },
  {
    type: 'chip',
    top: '8%',
    left: '70%',
    size: 40,
    duration: 13,
    delay: 1.1,
    rotate: -25,
    dx: 36,
    dy: 46,
    variant: 'primary',
  },
];

const items = computed(() =>
  configs.map((c) => ({
    type: c.type,
    variant: c.variant,
    style: {
      top: c.top,
      left: c.left,
      width: `${c.size}px`,
      '--duration': `${c.duration}s`,
      '--delay': `${c.delay}s`,
      '--rotate': `${c.rotate}deg`,
      '--dx': `${c.dx}px`,
      '--dy': `${c.dy}px`,
    },
  })),
);
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;

// Фиксируется к экрану и не участвует в скролле страницы —
// именно position: fixed делает фон "приклеенным" к вьюпорту.
.bg-floating {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.bg-floating__item {
  position: absolute;
  animation: bgFloatDrift var(--duration) ease-in-out infinite;
  animation-delay: var(--delay);
  will-change: transform;
}

.bg-floating__item--primary {
  color: $accent;
  filter: drop-shadow(0 0 16px rgba(139, 92, 246, 0.22));
}

.bg-floating__item--cyan {
  color: $accent-cyan;
  filter: drop-shadow(0 0 16px rgba(94, 230, 208, 0.18));
}

.bg-floating__icon {
  display: block;
  width: 100%;
  height: auto;
  opacity: 0.2;
}

// Более выраженный, "неровный" путь дрейфа: элемент проходит через
// несколько точек с разным размахом (--dx/--dy у каждого свой),
// а не просто туда-обратно по одной диагонали — читается как заметно
// более живое движение, а не лёгкое покачивание.
@keyframes bgFloatDrift {
  0% {
    transform: translate3d(0, 0, 0) rotate(var(--rotate));
  }
  25% {
    transform: translate3d(calc(var(--dx) * 0.6), calc(var(--dy) * -0.4), 0)
      rotate(calc(var(--rotate) * -1));
  }
  50% {
    transform: translate3d(var(--dx), var(--dy), 0)
      rotate(calc(var(--rotate) * 0.4));
  }
  75% {
    transform: translate3d(calc(var(--dx) * -0.3), calc(var(--dy) * 0.7), 0)
      rotate(var(--rotate));
  }
  100% {
    transform: translate3d(0, 0, 0) rotate(var(--rotate));
  }
}

// Уважаем настройку "уменьшить движение" в ОС/браузере
@media (prefers-reduced-motion: reduce) {
  .bg-floating__item {
    animation: none;
  }
}

// На мобильных отключаем — меньше нагрузки и не мешает читаемости текста
@media (max-width: 720px) {
  .bg-floating {
    display: none;
  }
}
</style>
