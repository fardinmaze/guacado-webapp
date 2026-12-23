<script setup>
// 3 x 3 flavor grid. Every tile goes straight into the ordering flow (/order): the guest
// picks a restaurant (skipped if one is remembered) and lands on that dish. `go` is read by
// src/order/lib/go.js: build | item:<slug> | cat:<slug>. Hover (or focus) lifts the tile and
// swaps the description for an "Order now" button; touch screens always show the button.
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
    <h1 id="cats-title" class="sr-only">Menu</h1>
    <ul class="cats__list">
      <li v-for="c in cats" :key="c.id">
        <RouterLink :to="{ path: '/order', query: { go: c.go } }" class="cat" :aria-label="`Order ${c.name}. ${c.sub}`">
          <span class="cat__img" :class="{ 'is-photo': c.photo }"><img :src="c.img" alt="" loading="lazy" decoding="async" /></span>
          <span class="cat__text">
            <span v-if="c.badge" class="cat__badge">{{ c.badge }}</span>
            <span class="cat__name">{{ c.name }}</span>
            <span v-if="c.id === 'family'" class="cat__sub">Serves 4–6 people</span>
          </span>
        </RouterLink>
      </li>
      <li>
        <RouterLink to="/featured" class="cat">
          <span class="cat__img"><img :src="'/media/menu/burrito-bowl.webp'" alt="" loading="lazy" decoding="async" /></span>
          <span class="cat__text"><span class="cat__name">Featured</span></span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* Plain list: big cut-out photo on the left, name beside it. */
.cats { padding: calc(env(safe-area-inset-top, 0px) + 64px) var(--gut-r) 8px var(--gut-l); }
.cats__list { list-style: none; margin: 0 auto; padding: 0; max-width: 560px; }
.cat { display: grid; grid-template-columns: 42% minmax(0, 1fr); align-items: center; gap: 18px; min-height: 112px; padding: 6px 0; text-decoration: none; color: var(--deep); border-radius: 12px; }
.cat__img { display: grid; place-items: center; height: 100px; }
.cat__img img { width: 100%; height: 100px; object-fit: contain; filter: drop-shadow(0 8px 10px rgba(20, 35, 27, 0.16)); }
.cat__img.is-photo img { object-fit: cover; border-radius: 10px; filter: none; }
.cat__text { display: grid; justify-items: start; gap: 5px; min-width: 0; }
.cat__badge { background: var(--deep); color: #fff; font: 800 10px/1 var(--f-display); font-stretch: 85%; text-transform: uppercase; letter-spacing: 0.06em; padding: 4px 9px; border-radius: 999px; }
.cat__name { font: 900 22px/1.02 var(--f-display); font-stretch: 74%; text-transform: uppercase; }
.cat__sub { font-size: 12.5px; color: var(--ink-muted); }
.cat:active { background: var(--surface); }
</style>
