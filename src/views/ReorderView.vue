<script setup>
import { useOrder } from '@/order/useOrder'
import { useBagSheet } from '@/order/useBagSheet'

// Orders can't be placed from this build yet (no payment server), so there is no history to repeat.
const order = useOrder()
const bag = useBagSheet()
</script>

<template>
  <div class="center">
    <h1>You haven't ordered<br />from us before?</h1>
    <p>We can fix that</p>
    <RouterLink to="/menu" class="pill">Order now</RouterLink>
    <button v-if="order.count.value" type="button" class="pill pill--line" @click="bag.show()">View {{ order.bagTitle.value.toLowerCase() === 'your bag' ? 'your bag' : order.bagTitle.value }} ({{ order.count.value }})</button>
  </div>
</template>
