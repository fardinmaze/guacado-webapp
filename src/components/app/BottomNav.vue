<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

// Floating, text-only tab bar in Apple's "Liquid Glass" style: a clear, saturated blur with a
// bright rim, and a glass lens that slides (and stretches) to the current tab.
const tabs = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/reorder', label: 'Reorder' },
  { to: '/rewards', label: 'Rewards' },
  { to: '/scan', label: 'Scan' },
]
const route = useRoute()
const at = computed(() => tabs.findIndex((t) => t.to === route.path))
</script>

<template>
  <nav class="bn" aria-label="Main">
    <span v-if="at >= 0" class="bn__lens" :style="{ '--at': at }" aria-hidden="true"><span :key="at" class="bn__drop" /></span>
    <RouterLink v-for="t in tabs" :key="t.to" :to="t.to" class="bn__a" exact-active-class="on">{{ t.label }}</RouterLink>
  </nav>
</template>

<style scoped>
.bn { position: fixed; z-index: 45; left: 50%; transform: translateX(-50%); bottom: calc(env(safe-area-inset-bottom, 0px) + 10px); display: grid; grid-template-columns: repeat(5, 1fr); width: min(calc(100% - 24px), 440px); padding: 5px; border-radius: var(--r-pill); isolation: isolate;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.26) 55%, rgba(255, 255, 255, 0.42));
  -webkit-backdrop-filter: blur(14px) saturate(190%) brightness(1.06);
  backdrop-filter: blur(14px) saturate(190%) brightness(1.06);
  box-shadow: 0 10px 30px -10px rgba(10, 25, 18, 0.38), 0 2px 6px rgba(10, 25, 18, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.95), inset 0 -1px 1px rgba(255, 255, 255, 0.6), inset 0 0 14px rgba(255, 255, 255, 0.45); }
/* Specular rim: light catches the top-left and bottom-right edges. */
.bn::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: inherit; padding: 1px; pointer-events: none;
  background: linear-gradient(135deg, #fff, rgba(255, 255, 255, 0.15) 30%, rgba(20, 35, 27, 0.12) 55%, rgba(255, 255, 255, 0.2) 75%, #fff);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }

.bn__lens { position: absolute; z-index: -1; top: 5px; bottom: 5px; left: 5px; width: calc((100% - 10px) / 5); transform: translateX(calc(var(--at) * 100%)); transition: transform 0.45s cubic-bezier(0.3, 1.35, 0.5, 1); }
.bn__drop { display: block; height: 100%; border-radius: var(--r-pill); background: linear-gradient(180deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.45)); box-shadow: 0 3px 10px -3px rgba(10, 25, 18, 0.28), inset 0 1px 1px #fff, inset 0 -2px 5px rgba(0, 109, 68, 0.14), 0 0 0 0.5px rgba(20, 35, 27, 0.08); animation: drop 0.45s ease-out; }
@keyframes drop { 35% { transform: scale(1.18, 0.9); } 70% { transform: scale(0.96, 1.03); } }

.bn__a { display: grid; place-items: center; min-width: 0; min-height: 48px; border-radius: var(--r-pill); text-decoration: none; color: var(--ink); font: 600 13.5px/1 var(--f-display); font-stretch: 70%; text-transform: uppercase; letter-spacing: 0.01em; text-shadow: 0 0 8px rgba(255, 255, 255, 0.95); transition: color 0.2s, transform 0.15s; }
.bn__a:active { transform: scale(0.92); }
.bn__a.on { color: var(--guac); }

/* Guests who ask for less transparency (or old browsers) get a solid bar. */
@media (prefers-reduced-transparency: reduce) { .bn { background: #fff; -webkit-backdrop-filter: none; backdrop-filter: none; } }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .bn { background: rgba(255, 255, 255, 0.96); } }
</style>
