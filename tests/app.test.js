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
  it('the root is the landing screen with the two cards and five tabs', async () => {
    const { wrapper } = await mountAt('/')
    expect(wrapper.text()).toContain('Guacado Rewards')
    expect(wrapper.text()).toContain('Explore franchising')
    expect(wrapper.findAll('.bn__a').map((a) => a.text())).toEqual(['Home', 'Menu', 'Reorder', 'Rewards', 'Scan'])
    expect(wrapper.find('.ib--account').exists()).toBe(true)
    expect(wrapper.find('.loc').text()).toContain('Pickup or delivery')
    wrapper.unmount()
  })

  it('location picker: the menu find button opens it; searching by city or ZIP lists restaurants; choosing starts the order', async () => {
    const { wrapper, router } = await mountAt('/menu')
    await wrapper.find('.find').trigger('click')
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

  it('menu screen: Group button, one row per item, Featured last', async () => {
    const { wrapper, router } = await mountAt('/menu')
    const rows = wrapper.findAll('a.cat')
    expect(rows).toHaveLength(15)
    rows.slice(0, 14).forEach((r) => expect(r.attributes('href')).toMatch(/^\/order\?go=/))
    expect(rows.at(-1).attributes('href')).toBe('/featured')
    expect(wrapper.find('a.ib--group').attributes('href')).toBe('/group')
    await router.push('/featured')
    await flushPromises()
    await vi.waitFor(() => expect(wrapper.find('h1').text()).toBe('Featured'))
    expect(wrapper.find('.bn').exists()).toBe(false)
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
