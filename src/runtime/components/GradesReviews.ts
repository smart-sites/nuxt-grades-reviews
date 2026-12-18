import { defineComponent, h } from 'vue'
import type { PropType } from 'vue'
import { useHead, useRuntimeConfig } from '#imports'
import { widgetAttributes, LOADER_URL } from '../widget.js'

/**
 * Shows a Grades.com review widget.
 *
 *   <GradesReviews widget="SAVED_WIDGET_ID" />
 *   <GradesReviews type="carousel" publishable-key="gk_pub_..." theme="dark" />
 *
 * Renders one empty element on the server and in the browser; the Grades.com loader fills it. Attributes other than
 * the props below become data- settings of the widget.
 */
export default defineComponent({
  name: 'GradesReviews',
  inheritAttrs: false,
  props: {
    /** A saved widget id from my.grades.com > Review Widgets, or a publishable key starting with gk_. */
    widget: { type: String, default: undefined },
    /** A publishable website key, for a widget described by its type and settings. */
    publishableKey: { type: String, default: undefined },
    /** The layout, such as "carousel", "grid", "list", "badge" or "pill". */
    type: { type: String, default: undefined },
    /** More widget settings, written as data attributes. */
    options: { type: Object as PropType<Record<string, string | number | boolean>>, default: undefined },
  },
  setup(props, { attrs }) {
    const config = useRuntimeConfig().public.grades

    if (!config || config.loader !== false) {
      useHead({
        script: [{ key: 'grades-widget-loader', src: LOADER_URL, defer: true, tagPosition: 'bodyClose' }],
      })
    }

    return () => {
      // class, style and id go on the element; every other attribute is a widget setting
      // (an attribute written without a value, such as show-rating-word, means true).
      const { class: className, style, id, ...rest } = attrs as Record<string, unknown>
      const settings = Object.fromEntries(Object.entries(rest).map(([name, value]) => [name, value === '' ? true : value]))

      const { tag, attributes } = widgetAttributes({ ...settings, ...props })

      // A new element when the widget changes: the loader fills each element once.
      return h(tag, {
        key: JSON.stringify(attributes),
        class: ['grades-widget', className],
        ...(id === undefined ? {} : { id }),
        ...(style === undefined ? {} : { style }),
        ...Object.fromEntries(attributes),
      })
    }
  },
})
