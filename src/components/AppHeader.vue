<template>
  <header class="header" :class="{ 'is-scrolled': scrolled }">
    <div class="container header__inner">
      <a href="#hero" class="header__brand">
        <span class="header__brand-main">{{ t('nav.brand') }}</span>
        <span class="header__brand-accent">{{ t('nav.brandAccent') }}</span>
      </a>

      <nav class="header__nav">
        <a href="#benefits">{{ t('nav.links.benefits') }}</a>
        <!-- <a href="#tools">{{ t('nav.links.tools') }}</a> -->
        <a href="#how">{{ t('nav.links.how') }}</a>
        <a href="#faq">{{ t('nav.links.faq') }}</a>
      </nav>

      <div class="header__right">
        <div class="lang-switch" role="group" aria-label="Language">
          <button
            v-for="l in locales"
            :key="l"
            type="button"
            class="lang-switch__btn"
            :class="{ active: locale === l }"
            @click="setLocale(l)"
          >
            {{ l.toUpperCase() }}
          </button>
        </div>
        <a href="#hero" class="btn btn-primary btn-sm header__cta">{{
          t('nav.cta')
        }}</a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { persistLocale } from '../i18n'

const { t, locale } = useI18n()
const locales = ['en', 'ua']

function setLocale(l) {
  locale.value = l
  persistLocale(l)
}

const scrolled = ref(false)
function onScroll() {
  scrolled.value = window.scrollY > 12
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;
@use '../assets/styles/mixins' as *;

.header {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid transparent;
  transition:
    border-color $dur-fast,
    background $dur-fast;
}

.header.is-scrolled {
  @include glass(18px, rgba(10, 12, 15, 0.72), $border-hairline);
  border-bottom-color: $border-hairline;
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-block: 18px;
}

.header__brand {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font-family: $font-display;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.header__brand-main {
  color: $text-primary;
}

.header__brand-accent {
  color: $accent-bright;
  font-weight: 500;
}

.header__nav {
  display: flex;
  gap: 28px;
  font-size: 14px;
  color: $text-secondary;

  a:hover {
    color: $text-primary;
  }

  @include respond(lg) {
    display: none;
  }
}

.header__right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.lang-switch {
  display: flex;
  border: 1px solid $border-hairline;
  border-radius: $radius-pill;
  padding: 3px;
  gap: 2px;
}

.lang-switch__btn {
  padding: 5px 11px;
  border-radius: $radius-pill;
  font-family: $font-mono;
  font-size: 11.5px;
  letter-spacing: 0.04em;
  color: $text-muted;
  transition:
    background $dur-fast,
    color $dur-fast;

  &:hover {
    color: $text-primary;
  }

  &.active {
    background: $accent;
    color: #150f24;
    font-weight: 600;
  }

  &:focus-visible {
    @include focus-ring;
  }
}

.btn-sm {
  padding: 10px 20px;
  font-size: 13px;
}

.header__cta {
  @include respond(sm) {
    display: none;
  }
}
</style>
