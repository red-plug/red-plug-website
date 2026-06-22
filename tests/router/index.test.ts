// Tests that the router module structure is correct by checking the file at import time.
// We mock the Vue components to avoid pulling in ESM-only packages.
jest.mock('../../src/pages/Home.vue', () => ({ default: { name: 'Home' } }))

describe('router routes', () => {
  it('defines a home route at /', async () => {
    const { routes } = await import('../../src/router/index')
    const home = routes.find((r) => r.path === '/')
    expect(home).toBeDefined()
    expect(routes).toHaveLength(1)
  })
})
