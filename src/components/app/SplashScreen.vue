<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Launch screen: the best seller filling the screen with its name on top. Once per session; tap to skip.
const KEY = 'guacado.splash'
const seen = () => {
  try {
    return !!sessionStorage.getItem(KEY)
  } catch {
    return false
  }
}
const open = ref(!seen())
let timer
function close() {
  open.value = false
  clearTimeout(timer)
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    /* private mode: the splash just shows again next load */
  }
}
onMounted(() => {
  if (open.value) timer = setTimeout(close, 2600)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <Transition name="splash">
    <button v-if="open" type="button" class="splash" aria-label="Honey Chipotle, Best Seller. Continue" @click="close">
      <img class="splash__img splash__img--top" :src="'/media/build/protein-honey-chipotle.webp'" alt="" />
      <img class="splash__img splash__img--bot" :src="'/media/build/protein-honey-chipotle.webp'" alt="" />
      <span class="splash__txt">
        <span class="splash__tag">Best Seller</span>
        <span class="splash__title">Honey<br />Chipotle</span>
      </span>
    </button>
  </Transition>
</template>

<style scoped>
.splash { position: fixed; inset: 0; z-index: 110; width: 100%; overflow: hidden; border: 0; padding: 0; background: #fbf7ef; cursor: pointer; }
.splash__img { position: absolute; max-width: none; width: min(135vw, 620px); height: auto; animation: splash-in 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.splash__img--top { top: -12%; right: -42%; rotate: 24deg; }
.splash__img--bot { bottom: -10%; left: -30%; rotate: -16deg; }
.splash__txt { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
.splash__tag { padding: 7px 14px; background: var(--salsa); color: #fff; font: 900 20px/1 var(--f-display); font-stretch: 75%; text-transform: uppercase; letter-spacing: 0.04em; }
.splash__title { color: var(--deep); font: 900 clamp(64px, 21vw, 112px)/0.88 var(--f-display); font-stretch: 68%; text-transform: uppercase; text-align: center; text-shadow: 0 0 18px #fbf7ef, 0 0 6px #fbf7ef; }
@keyframes splash-in { from { opacity: 0; scale: 1.12; } }
.splash-leave-active { transition: opacity 0.35s; }
.splash-leave-to { opacity: 0; }
</style>
