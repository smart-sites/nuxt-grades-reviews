// Stands in for Nuxt's #imports in the component test (no Nuxt app there).
export const heads: unknown[] = []

export function useHead(input: unknown) {
  heads.push(input)
}

export function useRuntimeConfig() {
  return { public: { grades: { loader: true } } }
}
