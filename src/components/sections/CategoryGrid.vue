<script setup>
import badge from '@/assets/logos/guacado-badge.webp'

// 3 x 3 flavor grid. Every tile goes straight into the ordering flow (/order): the guest
// picks a restaurant (skipped if one is remembered) and lands on that dish. `go` is read by
// src/order/lib/go.js: build | item:<slug> | cat:<slug>. Hover (or focus) lifts the tile and
// swaps the description for an "Order now" button; touch screens always show the button.
const props = defineProps({
  as: { type: String, default: 'h2' }, // use 'h1' when this grid is the page's main heading
  eyebrow: { type: String, default: '' },
  title: { type: String, default: 'Find your flavor.' },
  intro: { type: String, default: '' },
})

// Owner food photos (transparent cut-outs, trimmed + resized into public/media/menu).
// Tiles without `img` are placeholders and show the Guacado badge until a photo arrives.
const img = (name) => `/media/menu/${name}.webp`
// Order set by the owner: rows of three (… Salad Bowl, Crunchwrap, Family Kit / Kids Meal, Sides,
// Tostada Special), then Desserts and Drinks together, centred, on the last row.
const cats = [
  { id: 'burrito', name: 'Burrito', sub: 'Wrapped your way', img: img('burrito'), go: 'build:burrito' },
  { id: 'bowl', name: 'Burrito Bowl', sub: 'Your favorite flavors, all in one bowl', img: img('burrito-bowl'), badge: 'Fan favorite', go: 'build:bowl' },
  { id: 'birria', name: 'Birria Tacos', sub: 'Chicken or beef', img: img('birria-tacos'), badge: 'Signature', go: 'item:birria-tacos' },
  { id: 'taco-salad', name: 'Taco Salad Bowl', sub: 'Crispy shell, fresh toppings, your protein', img: img('taco-salad-bowl'), go: 'build:taco-salad' },
  { id: 'quesadilla', name: 'Quesadilla', sub: 'Golden, grilled and melty', img: img('quesadilla'), go: 'build:quesadilla' },
  { id: 'plates', name: 'Loaded Plates', sub: 'Piled high with your favorites', img: img('loaded-nachos'), go: 'build:nachos' },
  { id: 'salad', name: 'Salad Bowl', sub: 'Fresh greens, bold toppings', img: img('salad-bowl'), go: 'build:salad' },
  { id: 'crunchwrap', name: 'Crunchwrap', sub: 'Crispy, folded and loaded', img: img('crunchwrap'), go: 'build:crunch-wrap' },
  { id: 'family', name: 'Family Kit', sub: 'Tacos, nachos or fajitas for the whole table', img: '/media/family-kit.webp', photo: true, badge: 'Feeds 4–6', go: 'family' },
  { id: 'kids', name: 'Kids Meal', sub: 'Little appetites, big flavor', img: img('kids-meal'), go: 'kids' },
  { id: 'sides', name: 'Sides', sub: 'Fries, chips and dips to share', img: img('loaded-fries'), go: 'sides' },
  { id: 'tostada', name: 'Tostada Special', sub: 'Crunch into something good', img: img('tostada-special'), go: 'item:tostada' },
  { id: 'desserts', name: 'Desserts', sub: 'Churros, Oreo churros, tres leches and plantains', img: '/media/desserts/churros.webp', go: 'desserts' },
  { id: 'drinks', name: 'Drinks', sub: 'Jarritos, Mexican Coke, Tractor organics and more', img: '/media/build/drink-jarritos.webp', go: 'drinks' },
]
</script>

<template>
  <section id="menu" class="cats" aria-labelledby="cats-title">
    <header class="cats__head">
      <span v-if="props.eyebrow" class="cats__eyebrow">{{ props.eyebrow }}</span>
      <component :is="props.as" id="cats-title" class="cats__title">{{ props.title }}</component>
      <p v-if="props.intro" class="cats__intro">{{ props.intro }}</p>
    </header>
    <ul class="cats__grid">
      <li v-for="c in cats" :key="c.id">
        <RouterLink :to="{ path: '/order', query: { go: c.go } }" class="cat" :aria-label="`Order ${c.name}. ${c.sub}`">
          <span class="cat__img" :class="{ 'is-empty': !c.img, 'is-photo': c.photo }">
            <img :src="c.img || badge" alt="" loading="lazy" decoding="async" />
            <small v-if="!c.img" class="cat__soon">Photo coming soon</small>
          </span>
          <!-- Badge slot is always there so every name lines up across the row -->
          <span class="cat__text">
            <span v-if="c.badge" class="cat__badge">{{ c.badge }}</span>
            <span class="cat__name">{{ c.name }}</span>
            <span class="cat__sub">{{ c.sub }}</span>
          </span>
          <svg class="cat__go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.cats__head { display: grid; justify-items: center; gap: 12px; margin-bottom: clamp(20px, 3vw, 36px); text-align: center; }
.cats__eyebrow { font: 800 14px/1 var(--f-display); font-stretch: 80%; text-transform: uppercase; letter-spacing: 0.14em; color: var(--accent-text); }
.cats__intro { max-width: 58ch; color: var(--ink-muted); font-size: 15px; line-height: 1.5; }
.cats__title { margin: 0; text-align: center; font: 900 clamp(32px, 4vw, 48px)/1 var(--f-display); font-stretch: 72%; text-transform: uppercase; }
.cats { padding: clamp(24px, 4vw, 48px) 16px clamp(24px, 4vw, 48px); }
/* One menu item per row: photo on the left, name and description beside it. */
.cats__grid { list-style: none; margin: 0 auto; padding: 0; max-width: 720px; display: grid; gap: 10px; }

.cat {
  display: grid;
  grid-template-columns: clamp(96px, 30vw, 150px) minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  min-height: 92px;
  padding: 8px 14px 8px 8px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--ground);
  text-decoration: none;
  color: var(--ink);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.2s, border-color 0.2s;
}
/* Every photo shares one 4:3 box; the cut-outs sit inside it uncropped. */
.cat__img { position: relative; width: 100%; aspect-ratio: 4 / 3; display: grid; place-items: center; }
.cat__img:not(.is-empty) img { position: absolute; inset: 0; }
.cat__img img { width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 8px 10px rgba(20, 35, 27, 0.18)); }
/* Family Meal is a full photo, not a cut-out: rounded and cropped to the box. */
.cat__img.is-photo img { object-fit: cover; border-radius: 10px; filter: none; }
.cat__img.is-empty { background: var(--surface); border-radius: 10px; gap: 4px; align-content: center; }
.cat__img.is-empty img { width: 34%; height: auto; opacity: 0.55; filter: none; }
.cat__soon { font-size: 10px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink-muted); }
.cat__text { display: grid; justify-items: start; gap: 4px; min-width: 0; }
.cat__badge { background: var(--ink); color: #fff; font: 800 9px/1 var(--f-display); font-stretch: 80%; text-transform: uppercase; letter-spacing: 0.08em; padding: 4px 8px; border-radius: 999px; }
.cat__name { font: 900 clamp(20px, 5.4vw, 28px)/1 var(--f-display); font-stretch: 72%; text-transform: uppercase; overflow-wrap: anywhere; }
.cat__sub { font-size: 12.5px; line-height: 1.35; color: var(--ink-muted); }
.cat__go { width: 20px; height: 20px; color: var(--guac); flex: none; }
@media (hover: hover) {
  .cat:hover { transform: translateY(-2px); border-color: var(--guac); box-shadow: 0 10px 22px -14px rgba(20, 35, 27, 0.5); }
}
.cat:focus-visible { outline: 3px solid var(--guac); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .cat { transition: none; } .cat:hover { transform: none; } }
</style>
