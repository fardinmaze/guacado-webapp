<script setup>
import { useToast } from '@/composables/useToast'

// Placeholder copy: Guacado has not published rewards rules yet. Owner to confirm.
const { toast } = useToast()
const soon = () => toast('Rewards sign-up is not open yet.')
const rows = [
  { title: 'Order to earn', text: 'Collect points with your orders, in store and online.', icon: 'M7 9h10v10H7zM10 9V7a2 2 0 0 1 4 0v2' },
  { title: 'Get rewards', text: 'Use your points on your favorite Guacado food.', icon: 'M8 5h8v5a4 4 0 0 1-8 0zM12 14v4M9 19h6M8 7H5a3 3 0 0 0 3 4M16 7h3a3 3 0 0 1-3 4' },
  { title: 'Member perks', text: 'Member-only offers and birthday treats.', icon: 'M12 4c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z' },
]
</script>

<template>
  <div class="rw">
    <h1>Join rewards.<br />Get rewarded.</h1>
    <p id="how" class="lede">Coming soon. Here is what we have planned.</p>
    <ul>
      <li v-for="r in rows" :key="r.title">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="r.icon" /></svg>
        <div><h2>{{ r.title }}</h2><p>{{ r.text }}</p></div>
      </li>
    </ul>
    <div class="act">
      <button type="button" class="pill pill--soft" @click="soon">Sign in</button>
      <button type="button" class="pill" @click="soon">Create account</button>
    </div>
  </div>
</template>

<style scoped>
.rw { display: flex; flex-direction: column; max-width: 520px; margin: 0 auto; min-height: calc(100svh - var(--app-nav-h)); padding: calc(env(safe-area-inset-top, 0px) + 44px) 24px 24px; }
h1 { font: 900 34px/1.04 var(--f-display); font-stretch: 74%; text-transform: uppercase; color: var(--deep); }
.lede { margin-top: 10px; font-size: 14px; color: var(--ink-muted); }
ul { list-style: none; margin: 28px 0; padding: 0; display: grid; gap: 30px; }
li { display: flex; gap: 18px; align-items: center; }
li svg { flex: none; width: 58px; height: 58px; padding: 13px; border-radius: 50%; border: 2px dotted var(--guac); fill: none; stroke: var(--guac); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
h2 { font-size: 15px; font-weight: 800; }
li p { font-size: 14px; line-height: 1.4; }
.act { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: auto; }
.act .pill { min-height: 52px; }
</style>
