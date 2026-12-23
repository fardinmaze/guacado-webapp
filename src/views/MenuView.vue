<script setup>
import CategoryGrid from '@/components/sections/CategoryGrid.vue'
import { useLocationPicker } from '@/composables/useLocationPicker'
import { useOrder } from '@/order/useOrder'
import { useBagSheet } from '@/order/useBagSheet'
import { advisory } from '@/order/lib/catalog'

// Menu screen: floating Group button, the photo list, and a find-a-store button until one is chosen.
const picker = useLocationPicker()
const order = useOrder()
const bag = useBagSheet()
</script>

<template>
  <RouterLink to="/group" class="float float--tl ib--group">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M19 5v6M16 8h6" /></svg>
    Group
  </RouterLink>
  <button v-if="order.count.value" type="button" class="float float--tr" :aria-label="`Open bag, ${order.count.value} item${order.count.value === 1 ? '' : 's'}`" @click="bag.show()">Bag · {{ order.count.value }}</button>

  <CategoryGrid />
  <p class="adv">{{ advisory }}</p>

  <button v-if="!order.store.value" type="button" class="find" @click="picker.show()">Find a Guacado for pickup</button>
</template>

<style scoped>
.adv { max-width: 560px; margin: 0 auto; padding: 8px var(--gut-r) 80px var(--gut-l); font-size: 12px; color: var(--ink-muted); }
.find { position: fixed; z-index: 44; left: 50%; translate: -50% 0; bottom: calc(env(safe-area-inset-bottom, 0px) + 74px); width: min(calc(100% - 32px), 420px); min-height: 46px; border: 0; border-radius: var(--r-pill); background: var(--deep); color: #fff; box-shadow: var(--shadow-lift); font: 600 14px/1 var(--f-display); font-stretch: 88%; text-transform: uppercase; letter-spacing: 0.06em; cursor: pointer; }
</style>
