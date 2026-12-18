### 🔗 Linked issue

None.

### 📚 Description

Adds the `grades` module (`@gradescom/nuxt`, category Widgets & Embeds). It registers a `<GradesReviews>` component that shows Google reviews and reviews from other sites with a Grades.com review widget (rating badge, carousel, grid, list, floating badge). The component renders one empty element on the server and in the browser, and the module adds the widget's script with `useHead` once, only on pages that show a widget.

The widget has its own layouts and settings per element, so this is a component module rather than a Nuxt Scripts registry entry.

`modules/grades.yml` matches what `pnpm sync grades smart-sites/nuxt-grades-reviews` writes, and `icons/grades.svg` is the Grades.com mark.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
