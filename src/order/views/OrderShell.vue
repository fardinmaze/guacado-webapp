<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { advisory } from '@/order/lib/catalog'
import OrderHeader from '@/order/components/OrderHeader.vue'

// Frame for every /order page: its own slim header (the marketing header and footer are hidden).
// Routes with meta.wide (the builder's card grid) get a wider column.
const route = useRoute()

// Scroll down: the top bar (address) slides away; the bottom bar (Add to bag) is there.
// Scroll up: the top bar comes back and the bottom bar slides away. At the top of the page the
// top bar shows and the bottom bar stays. State = classes on <html> (nav-down, nav-up) read by the CSS below.
const root = document.documentElement
let lastY = window.scrollY
let ticking = false
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    ticking = false
    const y = Math.max(0, window.scrollY)
    const dy = y - lastY
    if (y < 24) root.classList.remove('nav-down', 'nav-up')
    else if (dy > 6) {
      root.classList.add('nav-down')
      root.classList.remove('nav-up')
    } else if (dy < -6) {
      root.classList.remove('nav-down')
      root.classList.add('nav-up')
    }
    if (Math.abs(dy) > 6) lastY = y
  })
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  root.classList.remove('nav-down', 'nav-up')
})
</script>

<template>
  <div class="shell">
    <OrderHeader />
    <main id="main" class="shell__main" :class="{ wide: route.meta.wide }">
      <RouterView />
      <p class="shell__adv">{{ advisory }}</p>
    </main>
  </div>
</template>

<style scoped>
.shell { min-height: 100svh; background: var(--ground); }
.shell__main { max-width: 720px; margin: 0 auto; padding: 20px var(--gut-r) 140px var(--gut-l); }
.shell__main.wide { max-width: 1120px; }
.shell__adv { margin-top: 40px; font-size: 12px; line-height: 1.5; color: var(--ink-muted); }
</style>

<style>
.oh { transition: transform 0.25s ease; }
.mbar { transition: transform 0.25s ease; }
.tags { transition: top 0.25s ease; }
html.nav-down .oh { transform: translateY(-100%); }
html.nav-up .mbar { transform: translateY(100%); }
html.nav-down .tags { top: env(safe-area-inset-top, 0px) !important; }
@media (prefers-reduced-motion: reduce) { .oh, .mbar, .tags { transition: none; } }
</style>
