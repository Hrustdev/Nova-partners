<template>
  <Transition name="expand">
    <slot />
  </Transition>
</template>

<script setup></script>

<style>
.expand-enter-active,
.expand-leave-active {
  display: grid;
  grid-template-rows: 1fr;
  overflow: hidden;
  opacity: 1;
  transition:
    grid-template-rows 0.36s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.3s ease;
}

.expand-enter-from,
.expand-leave-to {
  grid-template-rows: 0fr;
  opacity: 0;
}

.expand-enter-active > *,
.expand-leave-active > * {
  min-height: 0;
  overflow: hidden;
}
</style>
