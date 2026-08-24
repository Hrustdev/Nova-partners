<template>
  <svg
    class="icon"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g v-html="paths[name] || paths.dot" />
  </svg>
</template>

<script setup>
defineProps({
  name: { type: String, required: true }
})

const stroke = 'stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"'

const paths = {
  tag: `<path d="M3 11.2V5a2 2 0 0 1 2-2h6.2a2 2 0 0 1 1.41.59l8.8 8.8a2 2 0 0 1 0 2.82l-6.2 6.2a2 2 0 0 1-2.82 0l-8.8-8.8A2 2 0 0 1 3 11.2Z" ${stroke}/><circle cx="8" cy="8" r="1.4" fill="currentColor"/>`,
  link: `<path d="M9.5 14.5 14.5 9.5" ${stroke}/><path d="M11.3 6.6 13 4.9a3.6 3.6 0 0 1 5.1 5.1l-1.7 1.7" ${stroke}/><path d="M12.7 17.4 11 19.1a3.6 3.6 0 0 1-5.1-5.1l1.7-1.7" ${stroke}/>`,
  grid: `<rect x="3.5" y="3.5" width="7" height="7" rx="1.5" ${stroke}/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" ${stroke}/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" ${stroke}/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" ${stroke}/>`,
  image: `<rect x="3" y="4" width="18" height="16" rx="2" ${stroke}/><circle cx="8.5" cy="9.5" r="1.5" ${stroke}/><path d="M21 16.5 15.5 11 5 20" ${stroke}/>`,
  headset: `<path d="M4 13v-1a8 8 0 0 1 16 0v1" ${stroke}/><rect x="3" y="13" width="4" height="6" rx="1.5" ${stroke}/><rect x="17" y="13" width="4" height="6" rx="1.5" ${stroke}/><path d="M20 19.5a3.5 3.5 0 0 1-3.5 3.5H13" ${stroke}/>`,
  coin: `<circle cx="12" cy="12" r="8.5" ${stroke}/><path d="M12 7.5v9M14.6 9.8c0-1.1-1.2-1.9-2.6-1.9-1.6 0-2.6.9-2.6 1.9 0 2.6 5.2 1.2 5.2 3.9 0 1.1-1.2 1.9-2.6 1.9-1.4 0-2.6-.8-2.6-1.9" ${stroke}/>`,
  telegram: `<path d="M21 4 3 11.3l5.3 1.8M21 4 17.7 20.2l-9.4-7.1M21 4 8.3 13.1m0 0v5.4l2.7-2.6" ${stroke}/>`,
  mic: `<rect x="9" y="3" width="6" height="11" rx="3" ${stroke}/><path d="M5.5 11a6.5 6.5 0 0 0 13 0" ${stroke}/><path d="M12 17.5V21M9 21h6" ${stroke}/>`,
  cast: `<rect x="3" y="5" width="18" height="13" rx="2" ${stroke}/><path d="M9.5 9.2v4.6l4-2.3-4-2.3Z" ${stroke}/><path d="M9 21h6" ${stroke}/>`,
  globe: `<circle cx="12" cy="12" r="8.5" ${stroke}/><path d="M3.5 12h17M12 3.5c2.2 2.3 3.4 5.3 3.4 8.5s-1.2 6.2-3.4 8.5c-2.2-2.3-3.4-5.3-3.4-8.5S9.8 5.8 12 3.5Z" ${stroke}/>`,
  users: `<circle cx="9" cy="8.5" r="3.2" ${stroke}/><path d="M3.5 19c.6-3.2 3-5 5.5-5s4.9 1.8 5.5 5" ${stroke}/><circle cx="17" cy="9.3" r="2.4" ${stroke}/><path d="M15.8 14.2c2 .2 4 1.7 4.5 4.3" ${stroke}/>`,
  form: `<rect x="4.5" y="3" width="15" height="18" rx="2" ${stroke}/><path d="M8.5 8h7M8.5 12h7M8.5 16h4" ${stroke}/>`,
  handshake: `<path d="M2.5 12.5 6 9l3.3 3-1.6 1.6a1.6 1.6 0 0 0 2.3 2.3l3.3-3.3 1.3 1.3a2 2 0 0 0 2.8 0l1.5-1.4-5.4-5.4a3 3 0 0 0-3.9-.3L7 8.5" ${stroke}/><path d="M15 6.3 18 9l3.5-3.4" ${stroke}/>`,
  key: `<circle cx="8" cy="15.5" r="4" ${stroke}/><path d="M11 12.5 18.5 5M16.5 7l2 2M13.7 9.8l2 2" ${stroke}/>`,
  rocket: `<path d="M13.5 3.5c3.8.6 6.8 3.6 7 7.4-2.7 0-5.6.9-8 3.3l-3.2-3.2c2.4-2.4 3.3-5.3 3.3-8Z" ${stroke}/><path d="M9.3 14.2 5 15.5l3.4-3.4M9.8 18.7 8.5 23l3.4-3.4" ${stroke}/><circle cx="15.3" cy="8.7" r="1.3" ${stroke}/>`,
  chart: `<path d="M4 20V10M12 20V4M20 20v-7" ${stroke}/><path d="M3 20h18" ${stroke}/>`,
  plus: `<path d="M12 5v14M5 12h14" ${stroke}/>`,
  arrowDown: `<path d="M12 4v15M6 13l6 6 6-6" ${stroke}/>`,
  check: `<path d="M5 12.5 9.5 17 19 6.5" ${stroke}/>`,
  dot: `<circle cx="12" cy="12" r="2" fill="currentColor"/>`
}
</script>

<style scoped>
.icon {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
