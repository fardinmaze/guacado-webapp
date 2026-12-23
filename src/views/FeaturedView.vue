<script setup>
import ScreenHead from '@/components/app/ScreenHead.vue'
import FeaturedStrip from '@/components/sections/FeaturedStrip.vue'
import { advisory } from '@/order/lib/catalog'
</script>

<template>
  <ScreenHead title="Featured" />
  <FeaturedStrip />
  <p class="adv">{{ advisory }}</p>
</template>

<style scoped>
.adv { max-width: 560px; margin: 0 auto; padding: 8px var(--gut-r) 32px var(--gut-l); font-size: 12px; color: var(--ink-muted); }
</style>
