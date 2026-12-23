<script setup>
import ScreenHead from '@/components/app/ScreenHead.vue'
import badge from '@/assets/logos/guacado-badge.webp'
import { useToast } from '@/composables/useToast'
import { useLocationPicker } from '@/composables/useLocationPicker'
import { links, site } from '@/data/site'

const { toast } = useToast()
const picker = useLocationPicker()
const soon = () => toast('Accounts are not open yet. Your bag is saved on this device.')
</script>

<template>
  <ScreenHead />
  <div class="ac">
    <img :src="badge" alt="" width="84" />
    <p class="kick">Guacado Rewards</p>
    <h1>Earn points and<br />redeem rewards</h1>
    <button type="button" class="pill" @click="soon">Join now</button>
    <button type="button" class="pill pill--line" @click="soon">Sign in</button>
    <RouterLink :to="{ path: '/rewards', hash: '#how' }" class="more">How rewards works</RouterLink>
  </div>
  <ul class="rows">
    <li><button type="button" @click="picker.show()">Find a Guacado</button></li>
    <li><RouterLink to="/group">Group order</RouterLink></li>
    <li><a :href="links.franchise" target="_blank" rel="noopener">Franchise opportunities</a></li>
    <li><a :href="links.jobs" target="_blank" rel="noopener">Jobs</a></li>
    <li><a :href="site.accessibility" target="_blank" rel="noopener">Accessibility</a></li>
  </ul>
</template>

<style scoped>
.ac { display: grid; justify-items: center; gap: 12px; padding: 4px 24px 28px; text-align: center; color: var(--deep); }
h1 { font: 500 32px/1.04 var(--f-display); font-stretch: 74%; text-transform: uppercase; }
.pill { min-width: 180px; }
.more { padding: 8px; color: var(--pit); text-decoration: none; font: 600 12px/1 var(--f-display); text-transform: uppercase; letter-spacing: 0.08em; }
.rows { list-style: none; margin: 0; padding: 0 0 40px; background: #efeeec; }
.rows li { border-bottom: 1px solid #dcdad5; }
.rows a, .rows button { display: block; width: 100%; padding: 18px var(--gut-l); border: 0; background: none; color: var(--ink); text-align: left; text-decoration: none; font: inherit; font-size: 14px; cursor: pointer; }
</style>
