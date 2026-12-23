<script setup>
import CrewPlanner from '@/components/sections/CrewPlanner.vue'

// "Group order" card (Crowd pleasers, group half): photo, title and the "Feeding a crew?" planner.
const groupOrderImg = '/media/catering/group-order.webp'
</script>

<template>
  <section class="crowd" aria-labelledby="group-title">
    <article id="group" class="cc">
      <span class="cc__media"><img :src="groupOrderImg" alt="Friends sharing burritos, bowls and chips from a Fresh Guacado bag" width="1200" height="509" loading="lazy" decoding="async" /></span>
      <h2 id="group-title">Group order</h2>
      <CrewPlanner />
    </article>
  </section>
</template>

<style scoped>
.crowd { padding: clamp(32px, 5vw, 64px) 16px; display: grid; justify-items: center; }
.cc { scroll-margin-top: calc(var(--app-top-h) + 8px); --pad: clamp(22px, 3vw, 34px); width: 100%; max-width: 520px; padding: var(--pad); overflow: hidden; display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; background: var(--surface); color: var(--ink); }
/* Photo across the full card width, flush with the card's top and sides. */
.cc__media { position: relative; display: block; width: calc(100% + 2 * var(--pad)); margin: calc(-1 * var(--pad)) calc(-1 * var(--pad)) 6px; height: clamp(180px, 24vw, 250px); }
.cc__media img { display: block; width: 100%; height: 100%; object-fit: cover; }
.cc h2 { font: 900 clamp(26px, 3vw, 34px)/1 var(--f-display); font-stretch: 72%; text-transform: uppercase; }
</style>
