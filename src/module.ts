import { defineNuxtModule, addComponent, createResolver } from '@nuxt/kit'

export interface ModuleOptions {
  /**
   * Add the Grades.com loader script (https://app.grades.com/embed/widget.js) once on pages that show a widget.
   * Set to false when your app already loads it.
   *
   * @default true
   */
  loader: boolean
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@gradescom/nuxt',
    configKey: 'grades',
    compatibility: {
      nuxt: '>=3.0.0',
    },
  },
  defaults: {
    loader: true,
  },
  setup(options, nuxt) {
    const resolver = createResolver(import.meta.url)

    nuxt.options.runtimeConfig.public.grades = {
      loader: options.loader !== false,
    }

    addComponent({
      name: 'GradesReviews',
      filePath: resolver.resolve('./runtime/components/GradesReviews'),
    })
  },
})

declare module '@nuxt/schema' {
  interface PublicRuntimeConfig {
    grades: { loader: boolean }
  }
}
