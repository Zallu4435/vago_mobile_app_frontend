# Vago Mobile App — Frontend (Expo)

Simple React Native frontend built with Expo Router, Clerk auth, and Tailwind (NativeWind).

## Requirements

- Node.js 18+
- npm 9+ (or pnpm/yarn)
- Android Studio (for Android) / Xcode (for iOS) — optional

## Setup

```bash
npm install
```

### Environment

The app reads these public env vars:

- `EXPO_PUBLIC_API_URL` — Backend base URL (without `/api`)
- `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` — Clerk publishable key

You can set them in `app.json` under `expo.extra` or export them in your shell before starting:

```bash
export EXPO_PUBLIC_API_URL="https://your-backend.example.com"
export EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_..."
```

If not provided, the API defaults to `https://vago-mobile-app-backend.onrender.com`.

## Run

```bash
npm start          # open Expo dev tools
npm run android    # run on Android
npm run ios        # run on iOS
npm run web        # run on web
```

## Scripts

- `start` — Start the Expo dev server
- `android` / `ios` / `web` — Platform targets
- `lint` — Run ESLint

## Project Structure

- `app/` — Routes and screens (Expo Router)
- `components/` — Reusable UI components
- `hooks/` — Data hooks (`useProfile`, `useSettings`, `useTransactions`)
- `constants/` — `api.js`, colors, etc.
- `assets/` — Images, fonts, styles

## Notes

- API base is computed in `constants/api.js` and appends `/api` automatically.
- Authentication is powered by Clerk; app key is required to sign in.
