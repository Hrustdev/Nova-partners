// Директива v-reveal: плавное появление элемента при попадании во вьюпорт.
// Использование: v-reveal, v-reveal="'scale'", v-reveal="{ type: 'left', delay: 120 }"

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target
        const delay = Number(el.dataset.revealDelay || 0)
        window.setTimeout(() => el.classList.add('is-visible'), delay)
        observer.unobserve(el)
      }
    })
  },
  { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
)

function setup(el, binding) {
  const value = binding.value
  let type = 'up'
  let delay = 0

  if (typeof value === 'string') {
    type = value
  } else if (value && typeof value === 'object') {
    type = value.type || 'up'
    delay = value.delay || 0
  }

  el.setAttribute('data-reveal', type)
  if (delay) el.dataset.revealDelay = String(delay)
  observer.observe(el)
}

export const vReveal = {
  mounted(el, binding) {
    setup(el, binding)
  }
}
