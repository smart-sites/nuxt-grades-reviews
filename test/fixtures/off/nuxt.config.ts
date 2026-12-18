// The module with the loader turned off (the app loads it itself).
import GradesModule from '../../../src/module'

export default defineNuxtConfig({
  modules: [[GradesModule, { loader: false }]],
})
