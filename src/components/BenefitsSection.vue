<template>
  <section id="benefits" class="section benefits">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">{{ t('benefits.title') }}</h2>
      </div>

      <div class="infographic glass" v-reveal="'scale'">
        <div
          class="infographic__row"
          v-for="(bar, i) in stats"
          :key="bar.label"
        >
          <span class="infographic__label">{{ bar.label }}</span>
          <div class="infographic__track">
            <div
              class="infographic__fill"
              :style="{ '--w': bar.value + '%', '--delay': i * 0.12 + 's' }"
            />
          </div>
          <span class="infographic__value">{{ bar.value }}%</span>
        </div>
      </div>

      <div class="cards">
        <article
          v-for="(card, i) in cards"
          :key="card.title"
          class="card glass"
          :class="{ 'card--accent': card.big }"
          v-reveal="{ type: 'up', delay: i * 100 }"
        >
          <span class="card__value" v-if="card.big">{{ card.big }}</span>
          <h3 class="card__title">{{ card.title }}</h3>
          <p class="card__text">{{ card.text }}</p>
        </article>
      </div>

      <div class="cta-row" v-reveal="'up'">
        <a href="#tools" class="btn btn-primary">{{ t('benefits.cta') }}</a>
      </div>
    </div>

    <div class="divider divider--spaced" />

    <div class="container payouts">
      <h3 class="payouts__title" v-reveal="'up'">
        {{ t('benefits.payoutsTitle') }}
      </h3>

      <div class="payouts__grid">
        <div
          v-for="(item, i) in payouts"
          :key="item.title"
          class="payout"
          v-reveal="{ type: 'up', delay: i * 90 }"
        >
          <div class="payout__icon"><IconBase :name="item.icon" /></div>
          <h4>{{ item.title }}</h4>
          <p>{{ item.text }}</p>
        </div>
      </div>

      <p class="footnote" v-reveal="'fade'">{{ t('benefits.footnote') }}</p>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import IconBase from './IconBase.vue';

const { t, tm } = useI18n();

const stats = computed(() => tm('benefits.stats'));
const cards = computed(() => tm('benefits.cards'));
const payouts = computed(() => tm('benefits.payouts'));
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;
@use '../assets/styles/mixins' as *;

.glass {
  @include glass;
  border-radius: $radius-lg;
}

.infographic {
  max-width: 560px;
  margin: 0 auto clamp(40px, 6vw, 64px);
  padding: 28px clamp(20px, 4vw, 36px);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.infographic__row {
  display: grid;
  grid-template-columns: 150px 1fr 40px;
  align-items: center;
  gap: 14px;

  @include respond(sm) {
    grid-template-columns: 90px 1fr 34px;
  }
}

.infographic__label {
  font-size: 13px;
  color: $text-secondary;
}

.infographic__track {
  height: 6px;
  border-radius: $radius-pill;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.infographic__fill {
  height: 100%;
  width: 0;
  border-radius: $radius-pill;
  background: linear-gradient(90deg, $accent, $accent-bright);
  animation: grow 1.1s $ease-out-soft forwards;
  animation-delay: var(--delay);
}

@keyframes grow {
  to {
    width: var(--w);
  }
}

.infographic__value {
  font-family: $font-mono;
  font-size: 13px;
  color: $accent-bright;
  text-align: right;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @include respond(md) {
    grid-template-columns: 1fr;
  }
}

.card {
  padding: 32px 28px;
  transition:
    transform $dur-fast $ease-out-quad,
    border-color $dur-fast;

  &:hover {
    transform: translateY(-4px);
    border-color: $glass-fill-hi;
  }
}

.card--accent {
  border-color: $accent-dim;
  background: linear-gradient(
    160deg,
    rgba(139, 92, 246, 0.1),
    rgba(255, 255, 255, 0.03)
  );
}

.card__value {
  display: block;
  font-family: $font-display;
  font-size: 46px;
  font-weight: 500;
  background: linear-gradient(160deg, $accent-bright, $accent 75%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 6px;
}

.card__title {
  font-size: 19px;
  font-family: $font-body;
  font-weight: 700;
  margin-bottom: 8px;
}

.card__text {
  font-size: 14.5px;
  line-height: 1.55;
}

.cta-row {
  display: flex;
  justify-content: center;
  margin-top: 44px;
}

.divider--spaced {
  margin-top: clamp(56px, 8vw, 96px);
}

.payouts {
  padding-top: clamp(56px, 8vw, 96px);
  text-align: center;
}

.payouts__title {
  font-size: clamp(22px, 3vw, 30px);
  margin-bottom: 40px;
}

.payouts__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  text-align: left;

  @include respond(md) {
    grid-template-columns: 1fr;
  }
}

.payout {
  padding: 24px;
  border-radius: $radius-md;
  border: 1px solid $border-hairline;

  h4 {
    font-size: 16px;
    font-weight: 700;
    margin: 14px 0 6px;
  }

  p {
    font-size: 14px;
  }
}

.payout__icon {
  width: 30px;
  height: 30px;
  color: $accent-bright;
}

.footnote {
  margin-top: 32px;
  font-size: 13px;
  color: $text-muted;
}
</style>
