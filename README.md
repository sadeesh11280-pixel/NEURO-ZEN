# NeuroZen

A gamified Android app that trains your mind through a 30-day journey, in English and Tamil. Built with Expo (SDK 58), TypeScript and Expo Router.

> NeuroZen is a self-improvement app. It is not medical care, therapy or addiction treatment.

## How the game works

- Pick 2 goals: Focus, Calm, Habits or Urges.
- Each day has 3 missions: one breathing or meditation session and one challenge card for each goal.
- Finishing all 3 completes the level and earns 50 XP. One level can be completed per calendar date.
- You have 3 hearts. Each full date missed after the start date costs one. A partly finished day counts as missed.
- Completing 3 days in a row earns back a heart.
- At zero hearts you return to the first day of the current week, hearts refill and XP is kept. One long absence causes at most one restart.
- The four weeks are Seed, Sprout, Bloom and Zen Tree. The last one has 9 days.

Progress is saved only on the phone. There is no account or server.

## Run it on an Android phone

1. Install Node.js, then run `npm install`.
2. On the phone, enable **Developer options > USB debugging** and connect it with a data cable.
3. Run `npx expo start --android`. This opens the app in Expo Go.

Without a cable, run `npx expo start` and scan the QR code with Expo Go while the phone and computer share a Wi-Fi network.

Development builds show testing tools: **Settings > Move forward 1 day**, and a button that skips the breathing timer.

## Build an installable APK

```bash
npx eas-cli@latest build --platform android --profile preview
```

This uploads the code to Expo and needs access to the Expo project set in `app.json`. The APK runs without Expo Go or a computer. The testing tools are hidden in it.

## Checks

```bash
npm run typecheck
npm run lint
npm test
npx expo-doctor
```

## Project layout

| Folder | Contents |
|---|---|
| `src/app/` | Screens (Expo Router) |
| `src/game/` | Game rules as pure functions, with tests |
| `src/store/` | Saved progress (Zustand and AsyncStorage) |
| `src/content/` | Challenge cards and breathing sessions |
| `src/i18n/` | English and Tamil interface text |
| `src/theme/` | Design tokens for the Black Zen (default) and light themes, and fonts |
| `src/components/` | Reusable interface components |

## Status

- [x] Design system, language switch and game rules
- [x] Black Zen and light themes
- [x] Onboarding, 30-day level grid, daily missions, breathing player, progress and settings
- [x] Challenge cards for all 30 days (120 cards in English and Tamil)
- [ ] Test on a physical phone
- [ ] Review of the Tamil text by a fluent reader
- [ ] Professional review of the safety wording, especially the Urges cards
- [x] App icon and splash image
- [ ] Final polish
- [ ] Installable test build
