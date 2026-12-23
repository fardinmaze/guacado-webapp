<script setup>
import { useLocationPicker } from '@/composables/useLocationPicker'
import { useOrder } from '@/order/useOrder'
import { useBagSheet } from '@/order/useBagSheet'

// Home top bar: account, one "Pickup or delivery" pill (shows the store once chosen), bag.
const picker = useLocationPicker()
const order = useOrder()
const bag = useBagSheet()
</script>

<template>
  <header class="tb">
    <RouterLink to="/account" class="ib ib--account" aria-label="Your account">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="4" /><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2z" /></svg>
    </RouterLink>
    <button type="button" class="loc" @click="picker.show(picker.tab.value)">
      <template v-if="order.store.value">
        <b>{{ picker.tab.value === 'delivery' ? 'Delivery' : 'Pickup' }} <span aria-hidden="true">⌄</span></b>
        <span>{{ order.store.value.address }}</span>
      </template>
      <b v-else>Pickup or delivery</b>
    </button>
    <button type="button" class="ib ib--bag" :aria-label="`Open bag, ${order.count.value} item${order.count.value === 1 ? '' : 's'}`" @click="bag.show()">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12v14H6z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></svg>
      <span v-if="order.count.value" class="n" aria-hidden="true">{{ order.count.value }}</span>
    </button>
  </header>
</template>

<style scoped>
.tb { position: sticky; top: 0; z-index: 50; display: flex; align-items: center; gap: 12px; max-width: 560px; margin: 0 auto; padding: calc(env(safe-area-inset-top, 0px) + 12px) var(--gut-r) 10px var(--gut-l); }
.ib, .loc { border: 0; background: rgba(255, 255, 255, 0.92); color: var(--deep); box-shadow: var(--shadow-float); cursor: pointer; }
.ib { position: relative; flex: none; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; }
.ib svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; }
.loc { flex: 1; min-width: 0; height: 46px; display: grid; place-content: center; justify-items: center; gap: 1px; padding: 0 14px; border: 1.5px solid var(--deep); border-radius: var(--r-pill); }
.loc b { font: 800 14px/1.1 var(--f-display); font-stretch: 88%; text-transform: uppercase; letter-spacing: 0.04em; }
.loc > span { max-width: 100%; font-size: 12px; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.n { position: absolute; top: -3px; right: -3px; min-width: 20px; height: 20px; padding: 0 5px; border-radius: 10px; background: var(--salsa); color: #fff; font: 800 12px/20px var(--f-body); text-align: center; }
</style>
