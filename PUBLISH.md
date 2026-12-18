# Publishing @gradescom/nuxt

npm trusted publishing (no stored token, with provenance) can only be attached to a package that already exists,
so the first release is manual. Everything after that is a tag push.

The package is scoped to the `@gradescom` npm organization (the same scope as `@gradescom/piece-grades`); the
repository is `smart-sites/nuxt-grades-reviews`.

## One time

1. Check out the repo at the commit to release and run the tests:
   ```sh
   npm ci && npm test
   npm pack --dry-run        # builds dist/ (prepack) and should list only dist/, README.md, LICENSE, package.json
   ```
2. Sign in and publish the first version by hand (security key):
   ```sh
   npm publish --access public --provenance=false --auth-type=web
   ```
   (`prepack` builds `dist/` first. `--provenance=false` because provenance needs a CI runner; the later releases
   from GitHub Actions carry it.)
3. On npmjs.com open the package > Settings > Trusted Publisher > GitHub Actions, and enter:
   - Organization or user: `smart-sites`
   - Repository: `nuxt-grades-reviews`
   - Workflow filename: `publish.yml`
   - Environment name: `npm`
4. The GitHub environment `npm` already exists in the repo (Settings > Environments). No secrets are needed.
5. Optional but recommended: in the package's Settings > Publishing access choose "Require two-factor
   authentication and disallow tokens".

## Every later release

```sh
npm version patch        # or minor / major; this commits and creates the vX.Y.Z tag
git push --follow-tags
```

The `Publish` workflow checks the tag matches `package.json`, runs the tests (which build `dist/`) and publishes
with provenance.

## Nuxt modules directory (nuxt.com/modules), only after the package is on npm

The listing comes from the nuxt/modules repository. The branch is already pushed to the mikemelen fork: it adds
`modules/grades.yml` (a copy is in `docs/grades.yml`) and `icons/grades.svg`. The repository's checks read the
package from npm, so open the pull request only after the first publish:

```sh
gh pr create --repo nuxt/modules --head mikemelen:add-grades --base main --title "feat: add grades module" --body-file docs/nuxt-modules-pr.md
```

If a reviewer asks for it, refresh the file on the branch with `pnpm install && pnpm sync grades smart-sites/nuxt-grades-reviews`
(it fills the same fields from the GitHub repository and npm).
