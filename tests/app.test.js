import { beforeAll, describe, expect, it, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '@/App.vue'
import { createAppRouter } from '@/router'

beforeAll(() => {
  // jsdom has no matchMedia: report reduced motion so GSAP tweens are skipped.
  window.matchMedia = (q) => ({
    matches: q.includes('reduce'),
    media: q,
    addEventListener() {},
    removeEventListener() {},
  })
  window.scrollTo = () => {}
})

async function mountAt(path) {
  const router = createAppRouter(createMemoryHistory())
  router.push(path)
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return { wrapper, router }
}


describe('App smoke test', () => {
  it('the root opens the order flow (store picker when no store is remembered)', async () => {
    const { wrapper, router } = await mountAt('/')
    expect(router.currentRoute.value.path).toBe('/order')
    wrapper.unmount()
  })

  it('location picker: Pickup from opens it; searching by city or ZIP lists restaurants; choosing starts the order', async () => {
    const { wrapper, router } = await mountAt('/menu')
    expect(wrapper.find('.act--find').text()).toContain('Choose a location')
    await wrapper.find('.act--order').trigger('click')
    await flushPromises()
    const box = () => document.querySelector('.lp__box')
    expect(box().querySelector('.lp__tab[aria-selected=true]').textContent).toContain('Pickup')
    expect(box().querySelector('iframe').getAttribute('src')).toContain('maps.google.com')
    const input = box().querySelector('input')
    input.value = 'bronx'
    input.dispatchEvent(new Event('input'))
    await flushPromises()
    expect([...box().querySelectorAll('.lp__addr span')].every((s) => s.textContent.includes('Bronx'))).toBe(true)
    input.value = '11234'
    input.dispatchEvent(new Event('input'))
    await flushPromises()
    expect(box().querySelector('.lp__addr b').textContent).toBe('5119-A Avenue U') // nearest ZIP first
    box().querySelector('.lp__go').click()
    await flushPromises()
    await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/menu'))
    expect(document.querySelector('.lp__box')).toBeNull()
    wrapper.unmount()
  })

  it('menu page: one row per item (no Order now buttons), then Featured, then Group order', async () => {
    const { wrapper } = await mountAt('/menu')
    expect(wrapper.find('h1').text()).toContain('Something delicious')
    const rows = wrapper.findAll('.cat')
    expect(rows).toHaveLength(14)
    rows.forEach((r) => expect(r.attributes('href')).toMatch(/^\/order\?go=/))
    expect(wrapper.find('.cat__cta').exists()).toBe(false)
    expect(wrapper.find('video').exists()).toBe(false)
    const html = wrapper.html()
    expect(html.indexOf('class="cats"')).toBeLessThan(html.indexOf('Featured'))
    expect(html.indexOf('Featured')).toBeLessThan(html.indexOf('id="group"'))
    expect(wrapper.find('#group h2').text()).toBe('Group order')
    wrapper.unmount()
  })

  it('sets the document title per route', async () => {
    const { wrapper, router } = await mountAt('/menu')
    expect(document.title).toBe('Fresh Guacado Menu · Bowls, Tacos, Burritos & More')
    await router.push('/order?change=1')
    expect(document.title).toContain('Order pickup')
    wrapper.unmount()
  })
})
