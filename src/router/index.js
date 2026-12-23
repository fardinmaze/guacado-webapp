import { createRouter, createWebHistory } from 'vue-router'
import { findStore, isOrderable } from '@/order/lib/catalog'
import { goPath } from '@/order/lib/go'
import { useOrder } from '@/order/useOrder'
import locationList from '@/data/locations.json'
import { locationStats } from '@/utils/locations'

const BRAND = 'Fresh Guacado Mexican Grill'
const stats = locationStats(locationList)

// Menu, Catering and Locations get their own routes; Order, Jobs and Franchise stay
// external (see src/data/site.js).
export const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { title: BRAND } },
  { path: '/reorder', name: 'reorder', component: () => import('@/views/ReorderView.vue'), meta: { title: `Reorder · ${BRAND}` } },
  { path: '/rewards', name: 'rewards', component: () => import('@/views/RewardsView.vue'), meta: { title: `Rewards · ${BRAND}` } },
  { path: '/scan', name: 'scan', component: () => import('@/views/ScanView.vue'), meta: { title: `Scan · ${BRAND}` } },
  { path: '/featured', name: 'featured', component: () => import('@/views/FeaturedView.vue'), meta: { title: `Featured · ${BRAND}` } },
  { path: '/group', name: 'group', component: () => import('@/views/GroupView.vue'), meta: { title: `Group order · ${BRAND}` } },
  { path: '/account', name: 'account', component: () => import('@/views/AccountView.vue'), meta: { title: `Your account · ${BRAND}` } },
  { path: '/menu', name: 'menu', component: () => import('@/views/MenuView.vue'), meta: { title: 'Fresh Guacado Menu · Bowls, Tacos, Burritos & More', description: `Explore Fresh Guacado's menu of bowls, tacos, burritos, family kits, sides and drinks. Build your own and order pickup.` } },
  {
    // Mobile-first pickup ordering. Own shell (no marketing header/footer): meta.order hides them in App.vue.
    path: '/order',
    component: () => import('@/order/views/OrderShell.vue'),
    meta: { order: true },
    children: [
      {
        path: '',
        name: 'order',
        component: () => import('@/order/views/OrderLocationView.vue'),
        meta: { title: `Order pickup · ${BRAND}` },
        // A remembered, orderable store skips the picker (LOC-03). "?change" forces it.
        beforeEnter: (to) => {
          const slug = useOrder().state.storeSlug
          // no replace: the redirect takes the place of /order?go=..., so Back returns to the page the guest came from
          if (slug && !to.query.change) return goPath(slug, to.query.go)
        },
      },
      { path: 'checkout', name: 'order-checkout', component: () => import('@/order/views/OrderCheckoutView.vue'), meta: { title: `Checkout · ${BRAND}` } },
      // A store link (e.g. "Order pickup" on the locations page) remembers the store, then shows the menu.
      { path: ':store', name: 'order-store', component: { render: () => null }, beforeEnter: () => ({ path: '/menu', replace: true }) },
      { path: ':store/build', name: 'order-build', component: () => import('@/order/views/OrderBuilderView.vue'), props: true, meta: { title: `Build your own · ${BRAND}`, wide: true } },
      { path: ':store/family', name: 'order-family', component: () => import('@/order/views/OrderFamilyView.vue'), props: true, meta: { title: `Family meals · ${BRAND}`, wide: true } },
      { path: ':store/family/:slug', name: 'order-family-kit', component: () => import('@/order/views/OrderFamilyView.vue'), props: true, meta: { title: `Build your family meal · ${BRAND}`, wide: true } },
      { path: ':store/kids', name: 'order-kids', component: () => import('@/order/views/OrderKidsView.vue'), props: true, meta: { title: `Kids meal · ${BRAND}`, wide: true } },
      { path: ':store/kids/:slug', name: 'order-kids-item', component: () => import('@/order/views/OrderKidsView.vue'), props: true, meta: { title: `Build your kids meal · ${BRAND}`, wide: true } },
      { path: ':store/drinks', name: 'order-drinks', component: () => import('@/order/views/OrderShelfView.vue'), props: (r) => ({ store: r.params.store, kind: 'drinks' }), meta: { title: `Drinks · ${BRAND}`, wide: true } },
      { path: ':store/sides', name: 'order-sides', component: () => import('@/order/views/OrderShelfView.vue'), props: (r) => ({ store: r.params.store, kind: 'sides' }), meta: { title: `Sides & dips · ${BRAND}`, wide: true } },
      { path: ':store/desserts', name: 'order-desserts', component: () => import('@/order/views/OrderShelfView.vue'), props: (r) => ({ store: r.params.store, kind: 'desserts' }), meta: { title: `Desserts · ${BRAND}`, wide: true } },
      { path: ':store/catering/:slug', name: 'order-catering', component: () => import('@/order/views/OrderCateringView.vue'), props: true, meta: { title: `Catering order · ${BRAND}`, wide: true } },
      { path: ':store/item/:slug', name: 'order-item', component: () => import('@/order/views/OrderItemView.vue'), props: true, meta: { title: `Order · ${BRAND}` } },
    ],
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue'), meta: { title: `Page not found · ${BRAND}` } },
]

export function createAppRouter(history = createWebHistory()) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      // Same page, only the query changed (e.g. the builder's ?step / ?base): stay where we are.
      if (from.matched.length && to.path === from.path && to.hash === from.hash) return false
      // The builder scrolls itself to ?step (e.g. after a refresh); don't jump back to the top.
      if (to.name === 'order-build' && to.query.step) return false
      // Clear the sticky top bar.
      if (to.hash) return { el: to.hash, top: 76, behavior: 'smooth' }
      return { top: 0, behavior: 'instant' }
    },
  })
  // Only OPEN stores are orderable; a stale or "coming soon" link goes back to the picker.
  router.beforeEach((to) => {
    if (!to.params.store) return
    if (!isOrderable(findStore(to.params.store))) return { path: '/order', query: { change: 1 } }
    useOrder().chooseStore(to.params.store)
  })
  router.afterEach((to) => {
    document.title = to.meta.title ?? BRAND
    const desc = to.meta.description
    const tag = document.querySelector('meta[name="description"]')
    if (desc && tag) tag.setAttribute('content', desc)
  })
  return router
}

export default createAppRouter()
