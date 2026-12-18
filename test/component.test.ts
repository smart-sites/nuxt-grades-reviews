// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import GradesReviews from '../src/runtime/components/GradesReviews'
import { heads } from './stubs/imports'

const App = {
  render: () => h('main', [h('h1', 'Reviews'), h(GradesReviews, { widget: 'abc', theme: 'dark' })]),
}

describe('GradesReviews', () => {
  it('renders one empty element and asks for the loader', async () => {
    heads.length = 0
    const html = await renderToString(createSSRApp(App))

    expect(html).toBe(
      '<main><h1>Reviews</h1><div class="grades-widget" data-grades-widget="saved" data-widget-id="abc" data-theme="dark"></div></main>',
    )
    expect(heads).toEqual([
      { script: [{ key: 'grades-widget-loader', src: 'https://app.grades.com/embed/widget.js', defer: true, tagPosition: 'bodyClose' }] },
    ])
  })

  it('hydration keeps the frame the loader already put in the element, without warnings', async () => {
    const root = document.createElement('div')
    root.innerHTML = await renderToString(createSSRApp(App))
    document.body.appendChild(root)

    // What https://app.grades.com/embed/widget.js does to the element before Vue hydrates the page.
    const element = root.querySelector('[data-grades-widget]')!
    const frame = document.createElement('iframe')
    element.appendChild(frame)
    element.setAttribute('data-grades-loaded', '1')
    element.setAttribute('data-grades-state', 'ready')

    const warnings: string[] = []
    const app = createSSRApp(App)
    app.config.warnHandler = (message) => warnings.push(message)
    const original = console.error
    console.error = (...args: unknown[]) => warnings.push(args.join(' '))

    try {
      app.mount(root)
      await nextTick()
    }
    finally {
      console.error = original
    }

    expect(warnings).toEqual([])
    expect(element.isConnected).toBe(true)
    expect(element.firstChild).toBe(frame)
    expect(element.getAttribute('data-grades-loaded')).toBe('1')
  })
})
