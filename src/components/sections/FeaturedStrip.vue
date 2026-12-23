<script setup>
import { calLabel, findItem } from '@/order/lib/catalog'
import { cents, fromCents } from '@/order/lib/pricing'

// "Featured", laid out like chipotle.com/#menu: wax-paper band, centred title, then a carousel of
// tall cards (photo, NAME, "cal | price", what's in it, Order now, Build Your Own) with round
// arrows and page dots. Photos: owner's shots (Contents/Favorites + edited files), cropped 4:3 in
// public/media/favorites. Prices and calories come from the order menu data, so they never drift
// from the boards; builder dishes show the starting price.
const order = (go) => ({ path: '/order', query: { go } })
const img = (slug) => `/media/favorites/${slug}.webp`
const byo = findItem('build-your-own')
const optionCents = (slug, group, name) => findItem(slug).groups.find((g) => g.key === group).options.find((o) => o.name === name).priceCents
const BUILD = order('build')

const favorites = [
  {
    id: 'birria-pie', name: 'Birria Pie', image: img('birria-pie'), alt: 'Birria pie cut into slices, topped with cilantro, onion and lime',
    cal: calLabel(findItem('birria-tacos')), price: cents(optionCents('birria-tacos', 'size', 'Pie')),
    text: 'A whole birria pie griddled with cheese and topped with onion, cilantro and lime. Chicken or beef.',
    to: order('item:birria-tacos'), badge: 'Signature',
  },
  {
    id: 'steak-bowl', name: 'Steak Burrito Bowl', image: img('steak-bowl'), alt: 'Grilled steak bowl with rice, corn, guac and a drizzle of sauce',
    cal: calLabel(byo), price: cents(optionCents('build-your-own', 'protein', 'Grilled Steak')),
    text: 'Grilled steak over rice with corn, fresh toppings and a homemade sauce.',
    to: order('build:bowl'),
  },
  {
    id: 'birria-tacos', name: 'Birria Tacos', image: img('birria-tacos'), alt: 'Birria tacos with lime, pickled onion and a cup of consommé',
    cal: calLabel(findItem('birria-tacos')), price: `From ${cents(optionCents('birria-tacos', 'size', '2 pc'))}`,
    text: 'Slow-braised, griddled with cheese and served with consommé for dipping. Chicken or beef.',
    to: order('item:birria-tacos'),
  },
  {
    id: 'crunchwrap', name: 'Crunchwrap', image: img('crunchwrap'), alt: 'Crunchwrap cut in half with a side of queso',
    cal: calLabel(byo), price: `From ${cents(fromCents(byo))}`,
    text: 'Your protein and toppings, folded and grilled until crispy.',
    to: order('build:crunch-wrap'),
  },
  {
    id: 'tacos', name: 'Tacos', image: img('tacos'), alt: 'Three loaded tacos in a takeout box',
    cal: calLabel(findItem('tacos')), price: `From ${cents(fromCents(findItem('tacos')))}`,
    text: 'Soft or crispy, with one meat and your choice of toppings.',
    to: order('item:tacos'),
  },
  {
    id: 'taco-salad', name: 'Taco Salad', image: img('taco-salad'), alt: 'Taco salad in a crispy tortilla bowl',
    cal: calLabel(byo), price: `From ${cents(fromCents(byo))}`,
    text: 'Fresh greens and your protein in a crispy tortilla bowl.',
    to: order('build:taco-salad'),
  },
  {
    id: 'churros', name: 'Churros', image: img('churros'), alt: 'Churros dusted with cookie crumbs',
    cal: '', price: cents(findItem('churros').basePriceCents),
    text: 'Crispy fried churros, dusted and ready for dessert.',
    to: order('item:churros'),
  },
]

</script>

<template>
  <ul class="feat">
    <li v-for="t in favorites" :key="t.id" class="fc">
      <img class="fc__img" :src="t.image" :alt="t.alt" width="900" height="675" loading="lazy" decoding="async" />
      <span v-if="t.badge" class="fc__badge">{{ t.badge }}</span>
      <h2 class="fc__name">{{ t.name }}</h2>
      <p class="fc__meta"><b>{{ t.price }}</b> <span v-if="t.cal">{{ t.cal }}</span></p>
      <p class="fc__text">{{ t.text }}</p>
      <RouterLink :to="t.to" class="pill">Order now<span class="sr-only">: {{ t.name }}</span></RouterLink>
      <RouterLink :to="BUILD" class="pill pill--line">Make it my own</RouterLink>
    </li>
  </ul>
</template>

<style scoped>
.feat { list-style: none; margin: 0 auto; padding: 6px var(--gut-r) 16px var(--gut-l); max-width: 560px; display: grid; gap: 34px; }
.fc { display: grid; gap: 8px; color: var(--deep); }
.fc__img { width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 14px; margin-bottom: 8px; }
.fc__badge { justify-self: start; padding: 4px 10px; border-radius: 999px; background: var(--deep); color: #fff; font: 600 11px/1 var(--f-display); text-transform: uppercase; letter-spacing: 0.06em; }
.fc__name { font: 600 24px/1.02 var(--f-display); font-stretch: 74%; text-transform: uppercase; }
.fc__meta { display: flex; gap: 12px; font-size: 14px; color: var(--ink-muted); }
.fc__text { font-size: 13.5px; line-height: 1.45; margin-bottom: 8px; color: var(--ink); }
.fc .pill { width: 100%; }
</style>
