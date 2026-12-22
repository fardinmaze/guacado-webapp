<script setup>
import CategoryGrid from '@/components/sections/CategoryGrid.vue'
import FeaturedStrip from '@/components/sections/FeaturedStrip.vue'
import GroupOrder from '@/components/sections/GroupOrder.vue'

// Menu page: the one-row-per-item menu list, then the Featured carousel, then the Group order
// planner. Dishes and options live in the ordering flow (/order); every row goes straight there.
</script>

<template>
  <CategoryGrid
    as="h1"
    eyebrow="Find your next favorite"
    title="Something delicious is waiting."
    intro="Explore bowls, tacos, burritos, sides and more. Tap your favorite to pick a location and start your pickup order."
  />
  <FeaturedStrip />
  <GroupOrder />
</template>
