# GoBirdie UI Surface

This repository is a small Expo and React Native preview of GoBirdie’s playing conditions UI. It demonstrates the component and styling layer with two synthetic weather scenarios. Contributors can run it locally and inspect how a selected scenario flows into the UI through props.

The production application provides the live conditions and uses them in the caddie experience. This preview uses in-memory fixtures. Production calculations, accounts, service integrations, course datasets, deployment configuration and media are outside this repository’s public scope.

## Start locally

Use Node.js 24 and npm. The initial install uses the public npm registry. The preview requires zero credentials, environment variables or backend setup.

```sh
cd surface
npm ci --ignore-scripts --registry=https://registry.npmjs.org
EXPO_NO_TELEMETRY=1 npm start
```

Open the localhost URL printed by Expo and switch between the two scenarios to see the conditions card update. In PowerShell, set `$env:EXPO_NO_TELEMETRY = '1'` before running `npm start`.

## Code map

| Path | Purpose |
| --- | --- |
| `surface/index.ts` | Registers the public Expo entry point |
| `surface/src/App.tsx` | Composes the preview and owns the selected scenario |
| `surface/src/components/` | Choice card, weather labels and conditions summary |
| `surface/src/theme.ts` | Shared colors, spacing and corner radii |
| `surface/src/fixtures/conditions.ts` | Synthetic display values passed into the components |
| `surface/.env.example` | Documents the zero-configuration setup |

Start with `App.tsx` to see component composition. To exercise another state, add a synthetic scenario with the same display fields. Components are exposed as source for inspection in this repository. Any reuse is subject to the [license terms](LICENSE).

## Checks

From `surface/`, run `npm run lint`, `npm run typecheck` and `EXPO_NO_TELEMETRY=1 npm run build`. The web export is written to `surface/dist/`.

See [Contributing](CONTRIBUTING.md), the [security reporting policy](SECURITY.md) and the [pre-publish checklist](PRE-PUBLISH.md).
