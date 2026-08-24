<template>
  <section id="audience" class="section audience">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">{{ t('audience.title') }}</h2>
      </div>

      <div class="audience__grid">
        <div
          v-for="(item, i) in audience"
          :key="item.title"
          class="audience__item glass"
          v-reveal="{ type: 'up', delay: i * 80 }"
        >
          <div class="audience__icon"><IconBase :name="item.icon" /></div>
          <span>{{ item.title }}</span>
        </div>
      </div>

      <p class="audience__note" v-reveal="'fade'">{{ t('audience.note') }}</p>
    </div>

    <div class="divider divider--spaced" />

    <div class="container faq" id="faq">
      <div class="section-head">
        <h2 class="section-title faq__title">{{ t('faq.title') }}</h2>
      </div>

      <div class="faq__list">
        <div
          v-for="(item, i) in faq"
          :key="item.q"
          class="faq__item"
          :class="{ 'is-open': openFaq === i }"
        >
          <button
            class="faq__question"
            type="button"
            @click="toggleFaq(i)"
            :aria-expanded="openFaq === i"
          >
            <span>{{ item.q }}</span>
            <span class="faq__plus" aria-hidden="true"
              ><IconBase name="plus"
            /></span>
          </button>

          <ExpandTransition>
            <p v-if="openFaq === i" class="faq__answer">{{ item.a }}</p>
          </ExpandTransition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import IconBase from './IconBase.vue';
import ExpandTransition from './ExpandTransition.vue';

const { t, tm } = useI18n();

const audienceIcons = ['telegram', 'mic', 'cast', 'globe', 'users'];
const audience = computed(() =>
  tm('audience.items').map((item, i) => ({ ...item, icon: audienceIcons[i] })),
);
const faq = computed(() => tm('faq.items'));

const openFaq = ref(null);
function toggleFaq(i) {
  openFaq.value = openFaq.value === i ? null : i;
}
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;
@use '../assets/styles/mixins' as *;

.glass {
  @include glass;
}

.audience__grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;

  @include respond(lg) {
    grid-template-columns: repeat(3, 1fr);
  }
  @include respond(sm) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.audience__item {
  border-radius: $radius-md;
  padding: 28px 18px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
  transition:
    transform $dur-fast $ease-out-quad,
    border-color $dur-fast;

  &:hover {
    transform: translateY(-4px);
    border-color: $glass-fill-hi;
  }

  span {
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
    line-height: 1.35;
  }
}

.audience__icon {
  width: 34px;
  height: 34px;
  color: $accent-bright;
}

.audience__note {
  text-align: center;
  margin-top: 40px;
  font-family: $font-display;
  font-weight: 500;
  font-size: clamp(17px, 2vw, 21px);
  color: $text-primary;
}

.divider--spaced {
  margin-block: clamp(56px, 8vw, 96px);
}

.faq {
  padding-top: clamp(8px, 2vw, 16px);
}

.faq__title {
  font-size: clamp(24px, 3.2vw, 34px);
}

.faq__list {
  max-width: 720px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.faq__item {
  border-bottom: 1px solid $border-hairline;
}

.faq__question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-block: 20px;
  text-align: left;
  font-size: 15.5px;
  font-weight: 600;
  color: $text-primary;

  &:focus-visible {
    @include focus-ring;
  }
}

.faq__plus {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  color: $accent;
  transition:
    transform $dur-fast $ease-out-quad,
    color $dur-fast;
}

.is-open .faq__plus {
  transform: rotate(45deg);
  color: $accent-bright;
}

.faq__answer {
  font-size: 14.5px;
  padding-bottom: 20px;
}
</style>
