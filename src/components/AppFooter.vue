<template>
  <footer class="footer">
    <div class="container footer__inner">
      <a href="#hero" class="footer__brand">
        <span class="footer__brand-main">{{ t('nav.brand') }}</span>
        <span class="footer__brand-accent">{{ t('nav.brandAccent') }}</span>
      </a>
      <a
        href="#hero"
        class="btn btn-primary btn-sm"
        >{{ t('footer.cta') }}</a
      >
    </div>
    <div class="container">
      <p class="footer__legal">© {{ year }} {{ t('footer.legal') }}</p>
    </div>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const year = new Date().getFullYear();
</script>

<style lang="scss" scoped>
@use '../assets/styles/variables' as *;
@use '../assets/styles/mixins' as *;

.footer {
  padding-block: 48px 32px;
  border-top: 1px solid $border-hairline;
}

.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  padding-bottom: 28px;
}

.footer__brand {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font-family: $font-display;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.footer__brand-main {
  color: $text-primary;
}

.footer__brand-accent {
  color: $accent-bright;
  font-weight: 500;
}

.btn-sm {
  padding: 11px 24px;
  font-size: 13.5px;
}

.footer__legal {
  font-size: 12.5px;
  color: $text-muted;
}
</style>
