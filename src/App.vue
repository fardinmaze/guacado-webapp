<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppTopBar from '@/components/app/AppTopBar.vue'
import BottomNav from '@/components/app/BottomNav.vue'
import SplashScreen from '@/components/app/SplashScreen.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import ToastNotice from '@/components/layout/ToastNotice.vue'
import LocationPicker from '@/components/layout/LocationPicker.vue'
import BagSheet from '@/order/components/BagSheet.vue'

const route = useRoute()
const inOrder = computed(() => !!route.meta.order)
// Pushed screens (back button) have no tab bar.
const tabbed = computed(() => !['account', 'featured', 'group'].includes(route.name))
</script>

<template>
  <a class="skip-link" href="#main">Skip to main content</a>
  <!-- The ordering flow brings its own slim header, so the app top bar and tabs step aside. -->
  <RouterView v-if="inOrder" />
  <div v-else class="mk" :class="{ 'mk--bare': !tabbed }">
    <AppTopBar v-if="route.name === 'home'" />
    <main id="main">
      <RouterView />
    </main>
    <SiteFooter v-if="route.name === 'not-found'" />
    <BottomNav v-if="tabbed" />
    <LocationPicker />
  </div>
  <BagSheet />
  <ToastNotice />
  <SplashScreen />
</template>
