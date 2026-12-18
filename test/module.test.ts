import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'

const LOADER = '<script src="https://app.grades.com/embed/widget.js" defer'

function count(html: string, text: string) {
  return html.split(text).length - 1
}

function fixture(name: string) {
  return fileURLToPath(new URL(`./fixtures/${name}`, import.meta.url))
}

// "basic" uses the module from src/, "built" the published dist/.
describe.each(['basic', 'built'])('a Nuxt app with the module (%s)', async (name) => {
  await setup({ rootDir: fixture(name) })

  it('renders the saved widget and the keyed pill on the server', async () => {
    const html = await $fetch<string>('/')

    expect(html).toContain(
      '<div class="grades-widget" data-grades-widget="saved" data-widget-id="3f2b8c1e-9a47-4d6b-8e21-5c7a0d9b4f10"></div>',
    )
    expect(html).toContain(
      '<span class="grades-widget" data-grades-widget="pill" data-key="gk_pub_demo" data-theme="dark" data-show-rating-word="true"></span>',
    )
  })

  it('adds the loader once, at the end of the body', async () => {
    const html = await $fetch<string>('/')

    expect(count(html, LOADER)).toBe(1)
    expect(html.indexOf(LOADER)).toBeGreaterThan(html.indexOf('data-grades-widget="pill"'))
  })

  it('adds no loader to a page without a widget', async () => {
    const html = await $fetch<string>('/plain')

    expect(html).toContain('No widget here')
    expect(count(html, 'app.grades.com/embed/widget.js')).toBe(0)
  })
})

describe('loader: false', async () => {
  await setup({ rootDir: fixture('off') })

  it('renders the widget without the loader and keeps the class', async () => {
    const html = await $fetch<string>('/')

    expect(html).toContain('<div class="grades-widget reviews" data-grades-widget="carousel" data-key="gk_pub_demo"></div>')
    expect(count(html, 'app.grades.com/embed/widget.js')).toBe(0)
  })
})
