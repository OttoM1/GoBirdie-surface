# Contributing

Start with the setup in the [README](README.md). Open a pull request with the UI behavior you changed, the fixture state that demonstrates it and the checks you ran. For a visual change, include a screenshot of the public preview with synthetic data.

Keep scenario selection in `surface/src/App.tsx`, reusable presentation in `surface/src/components/` and sample display values in `surface/src/fixtures/`. Use the shared tokens in `surface/src/theme.ts` for colors, spacing and radii. Exercise keyboard navigation and a narrow viewport when changing interactive components.

From `surface/`, run `npm run lint`, `npm run typecheck` and `EXPO_NO_TELEMETRY=1 npm run build`. Include the updated lockfile when adding a dependency. Release paths and registry changes receive maintainer review. If you add a new documentation or configuration file, update the approved paths in `scripts/check-public-tree.mjs`.

Submit work you have permission to share. See the [security policy](SECURITY.md) for private vulnerability reporting.
