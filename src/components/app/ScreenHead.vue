<script setup>
import { useRouter } from 'vue-router'

// Pushed screens: round back button and a centred title.
defineProps({ title: { type: String, default: '' } })
const router = useRouter()
const back = () => (window.history.state?.back ? router.back() : router.push('/menu'))
</script>

<template>
  <header class="sh">
    <button type="button" class="sh__back" aria-label="Back" @click="back">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
    </button>
    <h1 v-if="title">{{ title }}</h1>
  </header>
</template>

<style scoped>
.sh { position: sticky; top: 0; z-index: 40; display: grid; grid-template-columns: 46px 1fr 46px; align-items: center; padding: calc(env(safe-area-inset-top, 0px) + 10px) var(--gut-r) 10px var(--gut-l); background: rgba(255, 255, 255, 0.92); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.sh__back { width: 46px; height: 46px; border: 0; border-radius: 50%; background: #fff; color: var(--deep); box-shadow: var(--shadow-float); display: grid; place-items: center; cursor: pointer; }
.sh__back svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
h1 { text-align: center; font: 900 22px/1 var(--f-display); font-stretch: 75%; text-transform: uppercase; color: var(--deep); }
</style>
