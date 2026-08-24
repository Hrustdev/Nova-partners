<template>
  <!-- <BackgroundParticles /> -->
  <BackgroundFloating />
  <AppHeader />
  <main>
    <HeroSection />
    <BenefitsSection />
    <div class="divider container-divider"></div>
    <HowItWorksSection />
    <div class="divider container-divider"></div>
    <AudienceSection />
    <AppFooter />
  </main>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import BenefitsSection from './components/BenefitsSection.vue'
import HowItWorksSection from './components/HowItWorksSection.vue'
import AudienceSection from './components/AudienceSection.vue'
import AppFooter from './components/AppFooter.vue'
import BackgroundFloating from './components/BackgroundFloating.vue'
import BackgroundParticles from './components/BackgroundParticles.vue'
</script>

<style scoped>
.container-divider {
  max-width: 1180px;
  margin-inline: auto;
}
</style>
