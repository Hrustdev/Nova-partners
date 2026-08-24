<template>
  <div class="coin" :class="size">
    <div class="coin__sheen" aria-hidden="true" />
    <div class="coin__ring" aria-hidden="true" />
    <div class="coin__content">
      <span class="coin__value">{{ value }}</span>
      <span class="coin__label">{{ label }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true },
  size: { type: String, default: 'lg' } // lg | md
})
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;

.coin {
  position: relative;
  border-radius: 50%;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 32% 28%, rgba(255,255,255,0.10), rgba(255,255,255,0.02) 55%),
              rgba(255, 255, 255, 0.035);
  backdrop-filter: blur(22px) saturate(150%);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  box-shadow:
    0 0 0 1px rgba(255,255,255,0.09) inset,
    0 30px 60px -20px rgba(0,0,0,0.6),
    0 0 80px -20px $accent-dim;
  isolation: isolate;

  &.lg { width: clamp(220px, 26vw, 300px); }
  &.md { width: clamp(140px, 18vw, 180px); }
}

.coin__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid transparent;
  background: linear-gradient(155deg, rgba(196,181,253,0.55), rgba(255,255,255,0.04) 40%, rgba(139,92,246,0.35) 75%, rgba(255,255,255,0.06)) border-box;
  -webkit-mask: linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  padding: 1px;
}

.coin__sheen {
  position: absolute;
  inset: -20%;
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent 0deg, rgba(196,181,253,0.28) 60deg, transparent 140deg, transparent 260deg, rgba(255,255,255,0.14) 320deg, transparent 360deg);
  animation: spin 14s linear infinite;
  z-index: -1;
  opacity: 0.8;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
}

.coin__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}

.coin__value {
  font-family: $font-display;
  font-weight: 500;
  font-size: clamp(38px, 5.2vw, 56px);
  line-height: 1;
  background: linear-gradient(160deg, $accent-bright, $accent 70%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.coin__label {
  font-family: $font-mono;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: $text-secondary;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
