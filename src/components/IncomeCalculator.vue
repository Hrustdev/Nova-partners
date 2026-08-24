<template>
  <div class="calc glass">
    <p class="calc__eyebrow">{{ t('calculator.eyebrow') }}</p>
    <h3 class="calc__title">{{ t('calculator.title') }}</h3>

    <div class="calc__field">
      <div class="calc__field-head">
        <span>{{ t('calculator.playersLabel') }}</span>
        <span class="calc__field-value">{{ players }}</span>
      </div>
      <input
        v-model.number="players"
        type="range"
        min="5"
        max="300"
        step="5"
        class="calc__slider"
        :style="sliderStyle(players, 5, 300)"
      />
    </div>

    <div class="calc__field">
      <div class="calc__field-head">
        <span>{{ t('calculator.revenueLabel') }}</span>
        <span class="calc__field-value"
          >{{ formatNumber(revenuePerPlayer) }} $</span
        >
      </div>
      <input
        v-model.number="revenuePerPlayer"
        type="range"
        min="20"
        max="600"
        step="10"
        class="calc__slider"
        :style="sliderStyle(revenuePerPlayer, 20, 600)"
      />
    </div>

    <div class="calc__field">
      <div class="calc__field-head">
        <span>{{ t('calculator.shareLabel') }}</span>
        <span class="calc__field-value">{{ sharePercent }}%</span>
      </div>
      <input
        v-model.number="sharePercent"
        type="range"
        min="20"
        max="50"
        step="1"
        class="calc__slider"
        :style="sliderStyle(sharePercent, 20, 50)"
      />
    </div>

    <div class="calc__result">
      <span class="calc__result-label">{{ t('calculator.resultLabel') }}</span>
      <span class="calc__result-value"
        >{{ formatNumber(monthlyIncome) }} $</span
      >
    </div>

    <p class="calc__note">{{ t('calculator.note') }}</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t, locale } = useI18n();

// --- Простой расчёт ориентировочного дохода партнёра -----------------
// monthlyIncome = кол-во игроков × средний доход с игрока × % RevShare
const players = ref(50);
const revenuePerPlayer = ref(200);
const sharePercent = ref(35);

const monthlyIncome = computed(() =>
  Math.round(
    (players.value * revenuePerPlayer.value * sharePercent.value) / 100,
  ),
);

function formatNumber(n) {
  const loc = locale.value === 'uk' ? 'uk-UA' : 'en-US';
  return new Intl.NumberFormat(loc).format(n);
}

function sliderStyle(value, min, max) {
  const pct = ((value - min) / (max - min)) * 100;
  return { '--fill': pct + '%' };
}
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;
@use '../assets/styles/mixins' as *;

.calc {
  @include glass(22px);
  width: 100%;
  max-width: 420px;
  padding: clamp(24px, 3vw, 34px);
  border-radius: $radius-lg;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-shadow:
    0 30px 60px -25px rgba(0, 0, 0, 0.6),
    0 0 60px -25px $accent-dim;
}

.calc__eyebrow {
  @include eyebrow;
}

.calc__title {
  font-family: $font-display;
  font-size: clamp(19px, 2.2vw, 23px);
  font-weight: 500;
  margin-top: 4px;
}

.calc__field {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.calc__field-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 13.5px;
  color: $text-secondary;
}

.calc__field-value {
  font-family: $font-mono;
  font-size: 13px;
  color: $accent-bright;
}

.calc__slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  border-radius: $radius-pill;
  background: linear-gradient(
    90deg,
    $accent-bright var(--fill, 50%),
    rgba(255, 255, 255, 0.1) var(--fill, 50%)
  );
  outline: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 17px;
    height: 17px;
    border-radius: 50%;
    background: $accent-bright;
    box-shadow:
      0 0 0 4px rgba(196, 181, 253, 0.18),
      0 2px 8px rgba(0, 0, 0, 0.4);
    cursor: pointer;
    transition: transform $dur-fast $ease-out-quad;
  }

  &::-webkit-slider-thumb:hover {
    transform: scale(1.12);
  }

  &::-moz-range-thumb {
    width: 17px;
    height: 17px;
    border: none;
    border-radius: 50%;
    background: $accent-bright;
    box-shadow:
      0 0 0 4px rgba(196, 181, 253, 0.18),
      0 2px 8px rgba(0, 0, 0, 0.4);
    cursor: pointer;
  }

  &::-moz-range-track {
    height: 4px;
    border-radius: $radius-pill;
    background: rgba(255, 255, 255, 0.1);
  }

  &::-moz-range-progress {
    height: 4px;
    border-radius: $radius-pill;
    background: $accent-bright;
  }

  &:focus-visible::-webkit-slider-thumb {
    outline: 2px solid $accent-bright;
    outline-offset: 3px;
  }
}

.calc__result {
  margin-top: 6px;
  padding-top: 18px;
  border-top: 1px solid $border-hairline;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.calc__result-label {
  @include eyebrow;
  color: $text-muted;

  &::before {
    display: none;
  }
}

.calc__result-value {
  font-family: $font-display;
  font-size: clamp(30px, 4vw, 40px);
  font-weight: 500;
  background: linear-gradient(160deg, $accent-bright, $accent 75%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.calc__note {
  font-size: 12px;
  color: $text-muted;
  line-height: 1.5;
}
</style>
