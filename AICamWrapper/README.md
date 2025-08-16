# AICamWrapper

React Native + Expo (TypeScript). Full-screen camera with overlay, audio recording, gallery picker, AI stubs, history, and settings.

## Install & Run

```bash
npm i
npx expo start
```

- Android: `npm run android`
- iOS: `npm run ios` (use Expo Go if you don't have macOS)
- Web: `npm run web`

## Env

Copy `.env.example` to `.env` and fill values:

```
AI_PROVIDER=mock
API_BASE_URL=
API_KEY=
```

You can also configure these in Settings (stored via `expo-secure-store`).

## Features

- Camera preview with corner overlay; dark theme by default
- Bottom controls: mic toggle with timer, big shutter, gallery picker
- Permissions: camera/mic/media requested on first use
- Photo capture (JPEG) saved locally; audio recording (AAC/MP4) saved locally
- Gallery pick copies to app storage
- AI abstraction `src/ai/aiClient.ts` with mock stubs for image analysis and transcription
- Bottom sheet shows AI result with Copy, Share, and Save to History
- History persists across relaunches (AsyncStorage)
- Settings with AI provider, base URL, API key (secure)
- Toast for errors/retries; haptics on capture
- Simple state machine: IDLE → CAPTURING | RECORDING → PROCESSING → SHOW_RESULT → IDLE

## Tests

```bash
npm run test
```

Includes a unit test for the state machine using Vitest.

## Where to plug your AI

- `src/ai/aiClient.ts`: replace the `mock` implementation and/or the fallback with real calls using `fetch`.
- Image: `analyzeImage(uri)` — upload file and return `{ text }` summary.
- Audio: `transcribeAudio(uri)` — upload file and return `{ text }` transcription.
- Text: `ask(text)` — optional helper.

## Accessibility

- Buttons have `accessibilityLabel`, increased hitSlop, and adequate contrast.

## Acceptance checklist

- App starts on `CameraScreen`; bottom three buttons work.
- Taking a photo opens the bottom sheet with a mock AI response in < 1s.
- Audio toggle shows “Recording” with timer; stop shows mock transcription.
- History lists saved items and persists across relaunches.