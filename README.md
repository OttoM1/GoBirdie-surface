# GoBirdie

<p align="center">
  <img src="readme/gb-logo.png" alt="GoBirdie" width="280" />
</p>

GoBirdie is a Calibrated Flight & Decision Engine running as a mobile application; built for golfers who want to make seamless and trustworthy decisions, not guess harder. GoBirdie will turn your real launch data into confident on-course executions, replacing generic yardage charts and gut feel with personalized physics.

### Features

Your True Anchor Profile: your actual club data - carry, spin, and launch metrics, to build a custom model of how the golf ball behaves with each club in your bag.

Calibrated Flight Engine: Powered by a custom 9-state ODE RK4 trajectory simulation and USGA/TrackMan-level aerodynamic research, GoBirdie's physics engine models real-time wind, temperature, rainfall, humidity, lie, and elevation.

Precision Caddie Recommendations: Instead of arbitrary rules of thumb, GoBirdie calculates your fractional physics deltas. Your 7-iron stays your 7-iron, tailored precisely to live conditions.

This repository is the user interface: the phone-native screens, motion, and design tokens, laid out so a piece can be read on its own or copied into an Expo app. The hosted backend, flight engine, course maps, deployment, and original media live outside this release. Screens that ask those systems for data are layout references. You bring the data.

+ Status: Active development. Things are still rough around the edges. The iOS bundle is currently closer to a production path than the native Android render. We will share updates once the Release 01 code drops.

## Screens

Simulator stills from [`readme/`](readme/).

### Login

Email and a magic link. The form settles down the screen one block at a time, and the next screen waits on the link with a resend cooldown.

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

### Sign in

Sign-in is an email and a magic link. The form arrives as a staircase: title, inputs, continue, divider, social row, mode switch, and the developer entry, each 260 ms after the one above it. Each block fades for four seconds. The scale settles in the first 12% of that fade, so the block is already at full size while it is still faint. Leaving for Home is a slower fade, about half a second.

Google, Apple, and Facebook are drawn and currently disabled. They are reserved for social sign-in. A developer control on the same screen can open the interface without a session.

After the link is requested, Verify Email waits with a 60-second resend cooldown and a control to open the mail app.

### First open

Onboarding is three beats on a shader background.

1. **Name.** Continue stays quiet until the name is valid.
2. **Intro.** A short line, a pulse, and a dismiss that waits until the line is allowed to leave.
3. **Preferences,** one screen at a time, with a progress bar and a back control that is inert on the first step:
   - Handicap, from 0 to 54, one decimal. A plus handicap is entered as 0
   - Yards or meters. That choice also sets Fahrenheit or Celsius on Home
   - Ball: hard, medium, or soft. Compression changes how the ball reacts
   - Left- or right-handed. Used for spin tilt and for which way the wind corrects your shape

The last step confirms the profile and points at the bag: full launch-monitor numbers, or carry distances. Both can be changed later in Settings.

The background is Wayglim, a WebGL2 shader inside a WebView. Touches pass through it. It reveals over 1.5 seconds, holds a studio aspect when asked, and pauses when the screen loses focus or the app is backgrounded.

### Home

Home is the landing screen after sign-in. The greeting is chosen once per visit and stays put while weather refreshes. From 10 pm to 6 am the late-night lines are weighted more heavily: “Still awake,” “Late-night practice,” “Grind doesn’t stop.” The rest of the day stays on the shorter set: “Ready when you are,” “Just tell me when,” “Map is set. You lead.”

Under the name: handicap when one is set, the distance unit, and the temperature unit that follows it.

Weather refreshes every time Home gains focus. The strip shows the local reading, or a loading and error state when the lookup fails. With permission, foreground location is sent to Open-Meteo for that single request. Manual Play still runs with location off.

Below the weather, a carousel of three cards:

Card & What it shows
+ Engine calibration: How much of the bag the engine can stand on, from your launch profile and carry numbers.
+ Bag analysis: Clubs logged against the bag, driver carry, ball speed, launch angle, and a gap note.
+ Playing conditions: At most two field notes from the live weather.

Those condition notes are a glance, separate from the per-shot model:

Air Note examples:
+ Under 10 °C = Dense cold air, carry down a little
+ Over 24 °C = Thin warm air, carry up a little
+ Humidity over 78% = Soft ground, less rollout
+ Humidity under 42% = Firm and fast, more rollout
+ Wind at 7 m/s or more = Aim and club both move

Home enters with a 700 ms fade and a spring from 24 px down. The lower cards follow, 120 ms apart. A fog layer sits in the background. Profile data is held behind a load boundary, so the cards paint only after the bag has loaded.

### Play

Play opens on a video plate. Content stays hidden until that plate has loaded, then reveals in the same staircase: wordmark, the manual-caddie note, then the direction module.

The direction module is a live compass. It shows degrees, a cardinal, and a pill that reads **LIVE** or **IDLE**. **Start Round** begins the manual round. The pill above it opens a short sheet on what the manual caddie is doing: your bag, wind and lie per club, and a ball-flight adjustment for that shot.

### The manual round

Four phases. Back steps within the round. Exit asks before it throws the shot away.

**Distance.** The number to the pin, in the unit from your profile. Continue waits for a valid distance.

**Details.** All optional.

- Lie: fairway, rough, or sand
- Elevation: level, +5 m, +10 m, and downhill at −5 m and −10 m
- Preferred miss: none, short, or long

**Weather.** Local conditions when the lookup succeeded. Otherwise the fields are already open: temperature from −90 to 60 °C, wind from 0 to 100 m/s, humidity from 0 to 100%. Wind direction, 0–360° with north at 0, appears only when wind speed is not zero. If local weather is present, a control swaps between that reading and a hand entry. If it is not, the same spot refreshes the lookup. The copy changes while the lookup is in flight: you can type conditions without waiting.

**Aim.** The compass again, with a quality reading and a true-north flag. Release the heading to re-aim. If you type a bearing instead, the compass step becomes a 0–360° field and stays editable until you confirm it.

**Result.** The headline is “Let it rip!” Three rows: **Plays like**, the club, and the raw distance. Plays-like is the number after lie, elevation, and air. Raw is the distance you entered.

### Club data

Two ways to build a bag. Settings chooses which one Play and Home treat as active. The in-app guide describes them as a launch-monitor bag and a GoBirdie bag of carry distances you enter yourself.

**Carry only.** You type how far the club carries. Ball speed, launch angle, and spin are filled in from that number. This is the path for a bag you already know by distance.

Club Data itself is the launch-monitor editor, on its own background, with the orange tab accent.

The bag is grouped:
+ woods
+ long/mid/short irons
+ wedges

An overview carousel sits above the cards: driver metrics, then carry charts for woods and hybrid, irons, and short clubs and wedges, then an inspector of the clubs currently in the bag. Each club card can be expanded, edited, saved, reset, or removed from the bag. Carry leads the field list. Side spin is last, as the field most people skip. Fields, in order: carry, ball speed, launch angle, launch direction, spin, apex, spin axis.

A club with an override is marked. Field-level issues show on the open card. The keyboard stays available while you scroll, and on iOS it dismisses interactively.

### Settings

Settings is a draft. Nothing is written until **Save changes**. **Back** drops the draft, even if you edited every row. If the saved profile changes underneath you, from a remote load, the draft re-seeds and the in-progress edits are replaced.

Rows: name, email, handicap, yards or meters, ball, handedness, preferred miss, and which bag is active. Handicap uses the same rule as onboarding: digits, a single decimal, 0 through 54.

### Menu, guide, and legal

The menu is a full-screen drawer. Rows slide in from the left, 90 ms apart, over 460 ms. The footer app version, from the Expo config, fades in only after the last row has started, and that fade lasts 800 ms. On phones shorter than 780 pt the rows tighten. A video layer and a field of floating particles sit behind the list.

### About sheets

Four short sheets, each a blur over the screen, dismissed by tapping the dimmed field or stepping back. If there is nothing to step back to, they return Home.

## Details worth keeping

These are the behaviors that make the interface feel considered. They are easy to drop when a component is copied alone.

**Press.** Buttons squash like a drop of water: slightly wider, slightly flatter (`scaleX` 0.98, `scaleY` 1.03), on a tight spring, then rebound with overshoot on a loose one. Haptics ride the same pressable. Either can be turned off per control. The Play compass button and several dismiss layers ship with the squash off, so the reading stays still while the finger is down.

**Type.** Sora, loaded through Expo Google Fonts. Each weight is its own font face. Section labels are 10 px, wide tracking, on the system face. Numbers that should feel instrumental use a monospace face.

**Color.** Near-black surfaces, white type at full and at half opacity, and a mint that runs from the tab icon through the live compass. Errors are a hard red. Trackman orange is reserved for the bag editor and anything nested on that route. Cards use a 24 px radius, inset shadows on pills, and hairline borders.

**Blur.** Translucent panels go through a safe blur wrapper, so a missing native blur leaves the panel readable. Intensities vary: a legal sheet is heavier, the Play compass is a light veil, some result panels request a blur and then paint over it.

**Motion between screens.** Screens cross-fade. Durations are shared: about 560 ms in, 420 ms out, slower on auth. The stack edge-swipe is off, so leaving a screen is a labeled control. Modals are transparent fades around 280 ms.

**Home fog, menu particles, laser hairlines.** Three background languages. Home is a still plate plus fog. The menu and several tools put video under the type, with particles on the menu. A few backgrounds draw a thin laser line as a horizon. Onboarding is the only full shader.

**Drafts and one-shot choices.** Settings stay a draft until Save. The Home greeting is fixed for that visit. Onboarding scrolls to the top on every continue and every back.

**Weather honesty.** The lookup, the manual fields, and the “you can type now” line can all be on screen together. A calm wind hides the direction field. Home’s two insight chips are weather thresholds. The shot model runs on the round.

**Compass honesty.** Idle is a visible state. Quality and true-north are on the aim step. A typed bearing takes the place of the dial.

**Empty and partial bags.** Calibration, gap notes, and the club inspector all render against whatever is actually in the bag. A group with no clubs is omitted. An override is visible before you open the card.

**Safety copy, in the product.** Recommendations stay estimates. The legal screen says so, and says to follow the course, the event, and whatever rule that event has about a phone in your hand.

## Design tokens

Shared from [`gobirdie/app/constants/theme.ts`](gobirdie/app/constants/theme.ts).

Feature folders keep a local theme next to their components.

## Source map

| Path | What it is |
| --- | --- |
| [`gobirdie/app/AuthScreen.tsx`](gobirdie/app/AuthScreen.tsx) | Magic-link sign-in and the staircase |
| [`gobirdie/app/VerifyEmailScreen.tsx`](gobirdie/app/VerifyEmailScreen.tsx) | Waiting on the link, resend cooldown |
| [`gobirdie/app/OnboardingScreen.tsx`](gobirdie/app/OnboardingScreen.tsx) | Name, intro, preferences, outro |
| [`gobirdie/app/screens/DashboardScreen.tsx`](gobirdie/app/screens/DashboardScreen.tsx) | Home |
| [`gobirdie/app/screens/Caddie/CaddieToastScreen.tsx`](gobirdie/app/screens/Caddie/CaddieToastScreen.tsx) | Play |
| [`gobirdie/app/screens/Caddie/manual_caddie/`](gobirdie/app/screens/Caddie/manual_caddie/) | The four-phase round |
| [`gobirdie/app/screens/TrackmanScreen.tsx`](gobirdie/app/screens/TrackmanScreen.tsx) | Launch-monitor bag |
| [`gobirdie/app/screens/GoBirdieClubProfile.tsx`](gobirdie/app/screens/GoBirdieClubProfile.tsx) | Carry and range profile editor |
| [`gobirdie/app/screens/EditProfileScreen.tsx`](gobirdie/app/screens/EditProfileScreen.tsx) | Settings draft |
| [`gobirdie/app/screens/MenuOverlay.tsx`](gobirdie/app/screens/MenuOverlay.tsx) | Drawer |
| [`gobirdie/app/screens/Guide.tsx`](gobirdie/app/screens/Guide.tsx) | Guide cards |
| [`gobirdie/app/screens/Legal.tsx`](gobirdie/app/screens/Legal.tsx) | Privacy, export, delete |
| [`gobirdie/app/screens/SimLabScreen.tsx`](gobirdie/app/screens/SimLabScreen.tsx) | Flight bench layout |
| [`gobirdie/components/`](gobirdie/components/) | Tab bar, haptics, water press, blur, headers, backgrounds, type |
| [`gobirdie/app/lib/screenTransitions.ts`](gobirdie/app/lib/screenTransitions.ts) | Shared fade timings |
| [`gobirdie/app/constants/profileOptions.ts`](gobirdie/app/constants/profileOptions.ts) | Units, ball, handedness |

Backgrounds live in [`gobirdie/components/backgrounds/`](gobirdie/components/backgrounds/): Home, menu, auth, Trackman, the club profile, the global tools, the video plate, floating particles, and Wayglim.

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

Screens are compositions. Where a screen imports a context, a feature hook, or a dev-only control, supply your own or delete that branch. Replace `app/ui_assets/` and the bundled WebView shader with assets you have rights to.

| If you want | Start here |
| --- | --- |
| A preference tile with the water press | [`ChoiceCard`](gobirdie/app/components/onboarding/ChoiceCard.tsx) |
| A numeric field with a unit | [`ConditionInput`](gobirdie/app/components/manualCaddie/ConditionInput.tsx) |
| A value and a caption | [`WeatherDatum`](gobirdie/app/components/dashboard/WeatherDatum.tsx) |
| Blur that fails soft | [`SafeBlur`](gobirdie/components/SafeBlur.tsx) |
| The sign-in layout | [`AuthForm`](gobirdie/app/components/auth/AuthForm.tsx) |
| The squash itself | [`water-press.ts`](gobirdie/components/water-press.ts) |
| The tab bar, including the orange shift | [`AppTabBar`](gobirdie/components/AppTabBar.tsx) |

Stack, as this package is pinned: Expo 58, React Native 0.88, React 19, TypeScript, Reanimated, `expo-router`, `expo-video`, `expo-location`, `expo-haptics`, `expo-blur`.

## What this release is

In the tree: the native interface above, its tokens, its motion, and the repository docs.

Outside the tree: the hosted backend, the flight engine, course data, deployment, private packages, and the original media. Sim Lab and any screen that recommends a club assume those pieces exist in the app you wire them into. A copied card still needs your own model and data behind it.

## Contributing

Component paths stay under `gobirdie/`. Pass your own state in through props. In a pull request, name the component, the dependencies a copy needs, and how you checked it on a device. Visual changes ship with a screenshot that uses data you can share.

From the repository root, after you stage:

```sh
node scripts/check-public-tree.mjs
```

Release checks also parse the TypeScript and TSX and scan the tree and history for secrets. Details in [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

Report a vulnerability in this UI source through the repository **Security** tab, **Report a vulnerability**. Include the commit, the component, and the impact. Use synthetic inputs. Public issues are for ordinary UI problems. Production incidents go through GoBirdie’s private support or security channel. Full note in [SECURITY.md](SECURITY.md).

## License

You may copy and adapt the React Native UI in `gobirdie/` into your own projects, and ship that code as part of those projects, if the copyright and permission notice stay in the source. The GoBirdie name, logo, and other marks are reserved. Dependencies keep their own licenses. The source is provided as is. See [LICENSE](LICENSE).
