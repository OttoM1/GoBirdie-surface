<p align="center">
  <img src="readme/gb-logo.png" alt="GoBirdie" width="280" />
</p>

GoBirdie is a Calibrated Flight & Decision Engine running as a mobile application; built for golfers who want to make seamless and trustworthy decisions, not guess harder. GoBirdie will turn your real launch data into confident on-course executions, replacing generic yardage charts and gut feel with personalized physics.

[gobirdieapp.com](https://gobirdieapp.com)

### Features

Your True Anchor Profile: your actual club data - carry, spin, and launch metrics, to build a custom model of how the golf ball behaves with each club in your bag.

Calibrated Flight Engine: Powered by a custom 9-state ODE RK4 trajectory simulation and USGA/TrackMan-level aerodynamic research, GoBirdie's physics engine models real-time wind, temperature, rainfall, humidity, lie, and elevation.

Precision Caddie Recommendations: Instead of arbitrary rules of thumb, GoBirdie calculates your fractional physics deltas. Your 7-iron stays your 7-iron, tailored precisely to live conditions.

This repository is the user interface: the phone-native screens, motion, and design tokens, laid out so a piece can be read on its own or copied into an Expo app. The hosted backend, flight engine, course maps, deployment, and original media live outside this release. Screens that ask those systems for data are layout references. You bring the data.

- Status: Active development. Things are still rough around the edges. The iOS bundle is currently closer to a production path than the native Android render. We will share updates once the Release 01 code drops.

<p align="right">
  <img alt="iOS, closer path" src="https://img.shields.io/badge/iOS-closer_path-000020?labelColor=2B2D42&logo=apple&logoColor=white" />
</p>

## Screens

Simulator stills from [`readme/`](readme/).

### Login

Email and a magic link. The form settles down the screen one block at a time.

<p align="center">
  <img src="readme/auth.png" alt="Login, send sign-up link" width="280" />
</p>

### Onboarding

The first run. A name, a short intro on the shader background, then handicap, units, ball, and handedness. The last step sends you to build the bag from carry distances or from launch-monitor numbers.

<p align="center">
  <img src="readme/onboarding.png" alt="Onboarding, yards or meters" width="280" />
</p>

### Dashboard

Home after sign-in. A greeting, the local weather, and a carousel for engine calibration, the bag, and how today's air plays.

<p align="center">
  <img src="readme/home.png" alt="Dashboard, weather and engine calibration" width="280" />
</p>

### Club profile

The bag, club by club. Switch between carry-only and launch-monitor bags, then edit, save, or pull a club from the bag. Woods through wedges.

<p align="center">
  <img src="readme/bag.png" alt="Club profile, woods with carry distances" width="280" />
</p>

### Manual caddie - R01

The shot, entered by hand. Distance to the pin, then lie, elevation, and preferred miss, then weather and aim. The result is the plays-like number, the club, and the raw distance.

<p align="center">
  <img src="readme/caddie.png" alt="Caddie, distance input" width="280" />
</p>

<p align="right">
  <img alt="Reanimated" src="https://img.shields.io/badge/motion-Reanimated-000020?labelColor=2B2D42" />
</p>

**Motion between screens.** Screens cross-fade. Durations are shared: about 560 ms in, 420 ms out, slower on auth. The stack edge-swipe is off, so leaving a screen is a labeled control. Modals are transparent fades around 280 ms.

**Home fog, menu particles, laser hairlines.** Three background languages. Home is a still plate plus fog. The menu and several tools put video under the type, with particles on the menu. A few backgrounds draw a thin laser line as a horizon. Onboarding is the only full shader.

**Drafts and one-shot choices.** Settings stay a draft until Save. The Home greeting is fixed for that visit. Onboarding scrolls to the top on every continue and every back.

**Weather honesty.** The lookup, the manual fields, and the “you can type now” line can all be on screen together. A calm wind hides the direction field. Home’s two insight chips are weather thresholds. The shot model runs on the round.

**Compass honesty.** Idle is a visible state. Quality and true-north are on the aim step. A typed bearing takes the place of the dial.

**Empty and partial bags.** Calibration, gap notes, and the club inspector all render against whatever is actually in the bag. A group with no clubs is omitted. An override is visible before you open the card.

**Safety copy, in the product.** Recommendations stay estimates. The screen that says to follow the course, the event, and that event's phone rule is not in this release.

<p align="right">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-source-000020?labelColor=2B2D42&logo=typescript&logoColor=white" />
</p>

## Design tokens

Shared from [`gobirdie/app/constants/theme.ts`](gobirdie/app/constants/theme.ts).

Feature folders keep a local theme next to their components.

## Use a piece of it

Copy the component and the files it imports into your Expo project. Keep the component's folder structure if you want to use its original imports. In your project's `tsconfig.json`, merge this alias if `app/` and `components/` sit at the project root. Use `./src/*` if both live under `src/`.

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

Restart Expo after changing the alias. Use your own `package.json`, lockfile and Expo app config. Install the dependencies imported by the files you copy. For Sora, install `expo-font` and `@expo-google-fonts/sora` and mount the [font provider](gobirdie/components/ui/Font.tsx).

<p align="right">
  <a href="https://expo.dev"><img alt="Expo 58" src="https://img.shields.io/badge/Expo-58-000020?labelColor=2B2D42&logo=expo&logoColor=white" /></a>
</p>

<p align="right">
  <img alt="React Native 0.88" src="https://img.shields.io/badge/React_Native-0.88-000020?labelColor=2B2D42&logo=react&logoColor=white" />
</p>

Stack, as this package is pinned: Expo 58, React Native 0.88, React 19, TypeScript, Reanimated, `expo-router`, `expo-video`, `expo-location`, `expo-haptics`, `expo-blur`.

## What this release is

In the tree: the native interface above, its tokens, its motion, and the repository docs.

Outside the tree: the hosted backend, the flight engine, course data, deployment, private packages, and the original media. Also absent: the verify-email screen, guide copy, legal screens, the launch-monitor range sheet, Wayglim's shader HTML, and the inset-shadow helpers the tab bar and some inputs import. Sim Lab and any screen that recommends a club assume those pieces exist in the app you wire them into. A copied card still needs your own model and data behind it.

## Contributing

GoBirdie does not review pull requests from outside contributors. Copy the UI under the [license](LICENSE). Maintainer checks are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

Report a vulnerability in this UI source through the repository **Security** tab, **Report a vulnerability**. Include the commit, the component, and the impact. Use synthetic inputs. Public issues are for ordinary UI problems. Production incidents go through GoBirdie’s private support or security channel. Full note in [SECURITY.md](SECURITY.md).

## License

You may copy and adapt the React Native UI in `gobirdie/` into your own projects, and ship that code as part of those projects, if this copyright and permission notice is included with the copied source. The GoBirdie name, logo, and other marks are reserved. Dependencies keep their own licenses. The source is provided as is. See [LICENSE](LICENSE).
