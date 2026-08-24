<template>
  <section id="hero" class="hero">
    <div class="hero__glow" aria-hidden="true" />
    <div class="container hero__inner">
      <div class="hero__text">
        <p class="hero__eyebrow" v-reveal="'fade'">{{ t('hero.eyebrow') }}</p>
        <h1 class="hero__title" v-reveal="{ type: 'up', delay: 80 }">
          {{ t('hero.title') }}
        </h1>
        <p class="hero__subtitle" v-reveal="{ type: 'up', delay: 160 }">
          {{ t('hero.subtitle') }}
        </p>
        <div class="hero__actions" v-reveal="{ type: 'up', delay: 240 }">
          <a href="#benefits" class="btn btn-primary">{{
            t('hero.ctaPrimary')
          }}</a>
          <a href="#how" class="btn btn-ghost">{{ t('hero.ctaSecondary') }}</a>
        </div>
      </div>

      <div class="hero__visual" v-reveal="{ type: 'scale', delay: 200 }">
        <IncomeCalculator />
      </div>
    </div>

    <div class="hero__scroll">
      <div class="hero__scroll-inner" v-reveal="{ type: 'fade', delay: 500 }">
        <span>{{ t('hero.scroll') }}</span>
        <div class="icon-sm"><IconBase name="arrowDown" /></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import IconBase from './IconBase.vue';
import IncomeCalculator from './IncomeCalculator.vue';

const { t } = useI18n();
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;
@use '../assets/styles/mixins' as *;

.hero {
  position: relative;
  min-height: 92svh;
  display: flex;
  align-items: center;
  padding-top: clamp(28px, 6vw, 56px);
  overflow: hidden;
}

.hero__glow {
  position: absolute;
  top: -20%;
  right: -10%;
  width: 60vw;
  height: 60vw;
  max-width: 700px;
  max-height: 700px;
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.16),
    transparent 65%
  );
  pointer-events: none;
  z-index: -1;
}

.hero__inner {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: clamp(32px, 6vw, 64px);

  @include respond(lg) {
    grid-template-columns: 1fr;
    text-align: center;
  }
}

.hero__eyebrow {
  @include eyebrow;
}

.hero__title {
  margin-top: 18px;
  font-size: clamp(36px, 5.4vw, 62px);
  line-height: 1.08;
}

.hero__subtitle {
  margin-top: 20px;
  font-size: clamp(16px, 1.8vw, 19px);
  color: $text-secondary;
  max-width: 480px;

  @include respond(lg) {
    margin-inline: auto;
  }
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 36px;

  @include respond(lg) {
    justify-content: center;
  }
}

.hero__visual {
  display: flex;
  justify-content: center;

  @include respond(lg) {
    order: -1;
  }
}

.hero__scroll {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);

  @include respond(md) {
    display: none;
  }
}

.hero__scroll-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: $text-muted;
  font-family: $font-mono;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  .icon-sm {
    width: 16px;
    height: 16px;
    animation: bob 2.2s ease-in-out infinite;
  }
}

@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(5px);
  }
}
</style>
