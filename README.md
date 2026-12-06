# GoBirdie UI Surface

GoBirdie’s actual React Native UI source, organized as a reference and copy-in template for Expo projects. Start with a component, keep the styles and interactions you want, then wire it into your own app.

## Quick start

1. Open a component below and copy it and its local imports into your Expo project.
2. Copy the shared tokens from [theme.ts](gobirdie/app/constants/theme.ts). Keep the original paths to use `@/*`, or update the imports to match your layout. For the original Sora typography, install `expo-font` and `@expo-google-fonts/sora` and use the [font provider](gobirdie/components/ui/Font.tsx).
3. Install the Expo or React Native dependencies imported by your selection. For example, [ChoiceCard](gobirdie/app/components/onboarding/ChoiceCard.tsx) uses the [haptic pressable](gobirdie/components/haptic-tab.tsx) and [press animation](gobirdie/components/water-press.ts), with `npx expo install expo-haptics`. Render the component in your app and pass your own values and callbacks.

| Start here | Source |
| --- | --- |
| An interactive preference tile | [ChoiceCard](gobirdie/app/components/onboarding/ChoiceCard.tsx) |
| A numeric field with a unit label | [ConditionInput](gobirdie/app/components/manualCaddie/ConditionInput.tsx) |
| A weather value and caption | [WeatherDatum](gobirdie/app/components/dashboard/WeatherDatum.tsx) |
| Blur and translucent UI | [SafeBlur](gobirdie/components/SafeBlur.tsx), using `expo-blur` |
| A sign-in form layout | [AuthForm](gobirdie/app/components/auth/AuthForm.tsx) |

## Layout

| Path | What you’ll find |
| --- | --- |
| [gobirdie/components/](gobirdie/components/) | Shared inputs, buttons, haptics, effects, backgrounds and fonts |
| [gobirdie/app/components/](gobirdie/app/components/) | Components for onboarding, auth, dashboard, caddie, club profiles and menus |
| [gobirdie/app/screens/](gobirdie/app/screens/) | How the production UI composes those components into screens |
| [gobirdie/app/constants/](gobirdie/app/constants/) | Shared design tokens and presentation options |
| [gobirdie/app/hooks/](gobirdie/app/hooks/) and [gobirdie/app/lib/](gobirdie/app/lib/) | Selected helpers for transitions, visibility and heading labels |

## Integrate a screen

The screen files are layout references. Bring your own Expo entry point, routes, authentication, data providers and production logic. When a screen imports a GoBirdie context, feature hook, internal package or dev-only component, supply your own implementation or remove that part of the screen. Replace references to `app/ui_assets/` and the bundled WebView effect with your own assets or background. The hosted backend, caddie engine, course data, deployment files and original media are outside the release scope.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for source checks, [SECURITY.md](SECURITY.md) for private reporting and [PRE-PUBLISH.md](PRE-PUBLISH.md) for release review.

## License

See [LICENSE](LICENSE) for permission to copy and adapt the UI components.
