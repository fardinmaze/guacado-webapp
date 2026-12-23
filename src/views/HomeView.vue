<script setup>
import { ref } from 'vue'
import { links } from '@/data/site'

// Home: headline, the catering photo, and a swipeable rail of two cards with page dots.
// Guacado has no rewards sign-up yet, so Join now / Sign up go to the Rewards and Account screens.
const rail = ref(null)
const page = ref(0)
function onScroll() {
  const el = rail.value
  page.value = el.scrollLeft > (el.scrollWidth - el.clientWidth) / 2 ? 1 : 0
}
const goTo = (i) => rail.value.children[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
</script>

<template>
  <div class="home">
    <img class="home__bg" :src="'/media/catering/group-order.webp'" alt="Friends sharing burritos, bowls and chips from a Fresh Guacado bag" />
    <h1>Fresh ingredients<br />bold flavor</h1>

    <div ref="rail" class="rail" @scroll.passive="onScroll">
      <section class="card card--rw" aria-labelledby="h-rw">
        <p class="kick">Guacado Rewards</p>
        <h2 id="h-rw">Eat. Earn.<br />Get rewarded.</h2>
        <RouterLink to="/account" class="pill pill--main">Sign up</RouterLink>
        <RouterLink to="/rewards" class="pill pill--ghost">Join now</RouterLink>
        <RouterLink :to="{ path: '/rewards', hash: '#how' }" class="more">Learn more</RouterLink>
      </section>

      <section class="card card--fr" aria-labelledby="h-fr">
        <img :src="'/media/catering/doorstep.webp'" alt="" />
        <p class="kick">Own a Guacado</p>
        <h2 id="h-fr">Explore <br />franchising</h2>
        <a :href="links.franchise" class="pill" target="_blank" rel="noopener">Learn more<span class="sr-only"> about franchising (opens in a new tab)</span></a>
      </section>
    </div>

    <div class="dots">
      <button v-for="i in [0, 1]" :key="i" type="button" :class="{ on: page === i }" :aria-label="`Card ${i + 1}`" @click="goTo(i)" />
    </div>
  </div>
</template>

<style scoped>
/* Pulled up under the floating top bar so the screen reads as one surface. */
.home { position: relative; display: flex; flex-direction: column; min-height: 100svh; margin-top: calc(-1 * (68px + env(safe-area-inset-top, 0px))); padding: calc(96px + env(safe-area-inset-top, 0px)) 0 calc(var(--app-nav-h) + env(safe-area-inset-bottom, 0px)); margin-bottom: calc(-1 * (var(--app-nav-h) + env(safe-area-inset-bottom, 0px))); background: #f4f3f1; isolation: isolate; overflow: hidden; }
.home__bg { position: absolute; z-index: -1; left: 0; right: 0; bottom: 0; width: 100%; height: 76%; object-fit: cover; object-position: 62% center; mask-image: linear-gradient(transparent, #000 18%); -webkit-mask-image: linear-gradient(transparent, #000 18%); }
h1 { text-align: center; padding: 0 12px; font: 900 clamp(32px, 10vw, 46px)/1 var(--f-display); font-stretch: 72%; text-transform: uppercase; color: var(--deep); }
.rail { display: flex; align-items: stretch; gap: 12px; margin-top: auto; padding: 120px 30px 4px; max-width: 560px; width: 100%; align-self: center; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.rail::-webkit-scrollbar { display: none; }
.card { flex: 0 0 100%; scroll-snap-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 18px 16px 14px; border-radius: 8px; background: #fff; box-shadow: var(--shadow-lift); text-align: center; color: var(--deep); }
.card img { align-self: stretch; height: 120px; margin: -10px -8px 0; width: calc(100% + 16px); max-width: none; object-fit: cover; border-radius: 4px; }
.kick { font: 800 13px/1 var(--f-display); font-stretch: 88%; text-transform: uppercase; letter-spacing: 0.14em; color: var(--guac); }
h2 { font: 900 30px/0.98 var(--f-display); font-stretch: 72%; text-transform: uppercase; }
.card .pill { min-width: 150px; }
/* Rewards: solid brand green, with Sign up as the primary (filled) button. */
.card--rw { background: var(--guac); color: #fff; }
.card--rw .kick { color: var(--lime); }
.card--rw .pill--main { border-color: #fff; background: #fff; color: var(--guac); }
.card--rw .pill--ghost { border-color: #fff; background: transparent; }
.card--rw .more { color: #fff; text-decoration: underline; text-underline-offset: 4px; }
.card--rw :focus-visible { outline-color: var(--lime); }
.more { display: inline-flex; align-items: center; min-height: 40px; color: var(--pit); text-decoration: none; font: 800 12px/1 var(--f-display); font-stretch: 88%; text-transform: uppercase; letter-spacing: 0.08em; }
.dots { display: flex; justify-content: center; margin: 6px 0; }
.dots button { width: 28px; height: 28px; border: 0; background: none; display: grid; place-items: center; cursor: pointer; }
.dots button::before { content: ''; width: 8px; height: 8px; border-radius: 4px; background: #fff; box-shadow: 0 0 3px rgba(0, 0, 0, 0.4); transition: width 0.2s; }
.dots button.on::before { width: 22px; background: var(--guac); }
@media (max-height: 720px) {
  h1 { font-size: 30px; }
  .rail { padding-top: 40px; }
  .card { gap: 7px; padding-block: 14px 8px; }
  .card img { height: 70px; }
  h2 { font-size: 26px; }
  .card .pill { min-height: 38px; }
}
</style>
