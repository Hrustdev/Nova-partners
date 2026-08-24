<template>
  <section id="how" class="section how">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">{{ t('how.title') }}</h2>
        <p class="section-lede">{{ t('how.lede') }}</p>
      </div>

      <ol class="steps">
        <li
          v-for="(step, i) in steps"
          :key="step.title"
          class="step"
          v-reveal="{ type: i % 2 === 0 ? 'right' : 'left', delay: i * 90 }"
        >
          <div class="step__marker">
            <span class="step__num">{{ String(i + 1) }}</span>
            <div class="step__icon"><IconBase :name="step.icon" /></div>
          </div>
          <div class="step__body glass">
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import IconBase from './IconBase.vue';

const { t, tm } = useI18n();

const icons = ['form', 'handshake', 'key', 'rocket', 'chart'];
const steps = computed(() =>
  tm('how.steps').map((s, i) => ({ ...s, icon: icons[i] })),
);
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;
@use '../assets/styles/mixins' as *;

.glass {
  @include glass;
}

.steps {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 760px;
  margin-inline: auto;

  &::before {
    content: '';
    position: absolute;
    left: 34px;
    top: 8px;
    bottom: 8px;
    width: 1px;
    background: linear-gradient(
      180deg,
      transparent,
      $border-hairline 8%,
      $border-hairline 92%,
      transparent
    );

    @include respond(sm) {
      left: 26px;
    }
  }
}

.step {
  display: grid;
  grid-template-columns: 68px 1fr;
  gap: 24px;
  align-items: center;
  padding-block: 18px;

  @include respond(sm) {
    grid-template-columns: 52px 1fr;
    gap: 16px;
  }
}

.step__marker {
  position: relative;
  z-index: 1;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: $bg-elevated;
  border: 1px solid $border-hairline;

  @include respond(sm) {
    width: 52px;
    height: 52px;
  }
}

.step__num {
  position: absolute;
  top: -8px;
  right: -6px;
  font-family: $font-mono;
  font-size: 11px;
  color: $bg-deep;
  background: $accent-bright;
  border-radius: $radius-pill;
  padding: 2px 6px;
  font-weight: 600;
}

.step__icon {
  width: 26px;
  height: 26px;
  color: $accent-bright;

  @include respond(sm) {
    width: 20px;
    height: 20px;
  }
}

.step__body {
  border-radius: $radius-md;
  padding: 20px 24px;

  h3 {
    font-family: $font-body;
    font-size: 17px;
    font-weight: 700;
    margin-bottom: 6px;
  }

  p {
    font-size: 14px;
  }
}
</style>
