# Grades.com reviews for Nuxt

Show your Google reviews and reviews from other sites on a Nuxt site with a Grades.com review widget. Add the
module, put one component on a page, and new reviews appear on their own, with no rebuild.

The component renders one empty element on the server and in the browser, and the Grades.com script fills it. It
works with server rendering, static generation (`nuxt generate`) and client-side navigation, with no extra client
bundle beyond the component itself.

## Layouts

Choose the design in Grades.com; the component shows whichever one you pick:

- Rating badge
- Review button
- Carousel
- Grid
- List with replies
- Spotlight quote
- Floating badge

See them all at [grades.com/widgets](https://www.grades.com/widgets).

## Requirements

- Nuxt 3 or 4 (tested with Nuxt 4.7)
- A Grades.com plan with Review Widgets (Starter and up; new accounts get a 14-day free trial)

## Install

```sh
npm install @gradescom/nuxt
```

and add it to `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: ['@gradescom/nuxt'],
})
```

## Get your widget code

1. In Grades.com, open [my.grades.com > Review Widgets](https://my.grades.com/review-widgets).
2. Choose a design, adjust it and save it.
3. Copy the widget id from the embed code (`data-widget-id="..."`).

## Use it

The module registers a global `<GradesReviews>` component:

```vue
<template>
  <h2>What our customers say</h2>
  <GradesReviews widget="YOUR_WIDGET_ID" />
</template>
```

That renders one empty element for the widget and adds the Grades.com loader script
(`https://app.grades.com/embed/widget.js`) once, at the end of the page. Several widgets on one page share the one
script, and pages without a widget do not load it.

### A widget described by a layout and a key

If your embed code has a publishable key (`data-key="gk_pub_..."`) instead of a widget id, give the layout and the
key. Vue reserves the attribute name `key`, so the prop is `publishable-key` (a `gk_` value given as `widget` works
too). Any other setting in the embed code can be given as an attribute, without the `data-` prefix:

```vue
<GradesReviews type="carousel" publishable-key="gk_pub_..." theme="dark" />
<GradesReviews type="grid" publishable-key="gk_pub_..." show-rating-word />
```

`show-rating-word` becomes `data-show-rating-word="true"`; camelCase and snake_case work too. Settings you do not
give keep their value from Grades.com.

## Props

| Prop | What it does |
| --- | --- |
| `widget` | The saved widget id from Grades.com. Shows the widget with all its saved settings. |
| `publishable-key` | A publishable website key, for a widget described by `type` and settings. |
| `type` | The layout, such as `carousel`, `grid`, `list`, `badge` or `pill`. Defaults to `saved` with a widget id and `carousel` with a key. |
| `options` | An object of more settings, if you prefer it to separate attributes. |
| `class`, `style`, `id` | Go on the widget element as usual. |
| anything else | Becomes a `data-` setting of the widget, such as `theme="dark"`. |

A widget with neither `widget` nor `publishable-key` throws a clear error instead of rendering nothing.

## Module options

```ts
export default defineNuxtConfig({
  modules: ['@gradescom/nuxt'],
  grades: {
    // Set to false when your app already loads https://app.grades.com/embed/widget.js.
    loader: true,
  },
})
```

## Notes

- A floating badge sits in a corner of the window, so put it in a layout rather than a single page: it stays on
  screen after client-side navigation.
- Changing a prop renders a new element, which the script fills again.

## Privacy and security

The module needs no API key. A widget id or a publishable key only reads public reviews. Only `data-` attributes
are written, and Vue escapes their values. The visitor's browser loads the widget from app.grades.com; if your site
uses a Content-Security-Policy, allow `script-src https://app.grades.com` and `frame-src https://app.grades.com`.

## Tests

```sh
npm install
npm test
```

The tests check the exact markup for every case, build the module, and render three small Nuxt apps (the module
from source, the built module, and the module with `loader: false`) with `@nuxt/test-utils`.

## Support

- Integrations: [grades.com/integrations](https://www.grades.com/integrations)
- Help: support@grades.com
- Bugs: [GitHub issues](https://github.com/smart-sites/nuxt-grades-reviews/issues)

## License

MIT; see `LICENSE`. The widget loaded from app.grades.com is part of the Grades.com service and is covered by the
[Grades.com Terms](https://www.grades.com/terms), not by this license.
