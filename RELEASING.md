# Releasing

## Release flow

1. Update `version` in `package.json` (e.g. `"version": "1.1.0"`).
2. Commit the version bump:
   ```bash
   git add package.json
   git commit -m "chore: release v<version>"
   ```
3. Create and push the tag:
   ```bash
   git tag v<version>
   git push --tags
   ```
4. Watch the **publish** workflow in the [Actions tab](https://github.com/RediAdAstra/powertranz-sdk/actions). It will run `typecheck`, `test`, `build`, verify the tag matches the package version, and then `npm publish` to GitHub Packages.

## Notes

- Keep the GitHub repository public so the source is open and the package can be associated with the public repository.
- The publish workflow uses the built-in `GITHUB_TOKEN` — no PAT or external secret is needed for publishing.
- Consumers installing the package need a separate GitHub PAT with `read:packages` scope. See the [Installation section in README.md](./README.md#installation) for details.
- Publishing is only triggered by `v*` tags. CI runs on every push and pull request.
