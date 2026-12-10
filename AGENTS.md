# AGENTS.md

Expo SDK 58 app for a mobile programming course, built by a group of 3 students. Current stage: Modul 5 (device access). Everything built in Modul 1 to 4 must keep working.

Before writing code, read `TUGAS.md` (who builds what, shared data shapes, component props), `ATURAN.md` (file names, comment format, Git workflow) and `STANDAR.md` (exact UI and functions copied from the old Nakesa app). Follow them exactly.

- One page per person. Only edit the files of the page you were asked to work on. In each folder's `index.ts`, add lines only under your own name section (`// ===== Sigit =====`, `// ===== Bayhaqy =====`, `// ===== Aditya =====`). Register a new tab page as `<Tabs.Screen>` in `app/(tabs)/_layout.tsx`, and any other page as `<Stack.Screen>` in `app/_layout.tsx`, under your own name section in both files.
- Never commit a file that still contains Git conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`). Before pushing, run `git pull origin main`, resolve any conflicts, and make sure `npx tsc --noEmit` passes.
- Modul 2 rules still apply: use `useState`, `useEffect`, `router` (`push`, `back`, `canGoBack`, `replace`) and `useLocalSearchParams` as `TUGAS.md` assigns them, importing `Stack` and `router` from `expo-router` and `Tabs` from `expo-router/js-tabs`. Pop-ups use `tampilkanPesan` from `@/functions` so they also work on web.
- Modul 3 limits: page data comes from the JSON files in `api/`, fetched with `fetch()` (GET only) from `alamatApi` in `constants/api.ts`. Never `import` a file from `api/`. Each person writes their own `new Promise` + `fetch().then()` + `resolve()`/`reject()` function and their own async load function inside `useEffect`, with the `Memuat` and `Gagal memuat data` states from `TUGAS.md`. Keep `api/*.json` equal to `constants/`. No new packages without asking the group.
- Modul 4 limits: auth goes through the `supabase` client in `lib/supabase.ts` (session stored with `expo-secure-store`) and the global `AuthContext` (`useAuth()` gives `user`, `session`, `isLoading`, `keluar`). Pages read the account with `useAuth()`, never by calling `getSession()` again. The route guard lives in `app/_layout.tsx`. Never commit `.env` or invent Supabase keys.
- Modul 5 limits: device features use Expo libraries installed with `npx expo install`, one from the module (`expo-location`, `expo-camera` or `expo-document-picker`) and one other Expo device library (Sigit uses `expo-haptics`). Ask for permission right before the feature is used, handle a denied permission with a message, and keep the page working on web. Library calls live in `functions/`, pages only call those functions.
- Use only the colors, sizes, texts, icons and function names in `STANDAR.md`. Do not invent new ones.
- Screens live in `app/`. Other code lives in `components/`, `constants/`, `functions/`, `styles/` and `types/`, imported with `@/`.
- Comment style: a TABLE OF CONTENT header, numbered section comments, and `[n]` markers explained in an EXPLANATION block at the bottom, in Indonesian, like `components/PraktikCard.tsx`. Use 4-space indents and double quotes.
- The student must explain every line at the demo without AI. Prefer simple, explicit code at the level of the course module.
- Expo changes every SDK. Read https://docs.expo.dev/versions/v58.0.0/ before using an Expo API.
- Run `npx expo lint` and `npx tsc --noEmit` before calling a task done.
- No AI attribution in commits (no `Co-Authored-By`, no "Generated with"). Do not push unless the user asks.
- Reply to the user in Indonesian.
