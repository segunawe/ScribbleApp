# Deferred to v1.1 — Accounts / Firebase

These files were part of the accounts feature (email/Google/Apple sign-in +
Firestore entitlements). They were **removed from the v1 store release** — v1
ships Book 1 only with no accounts. See `project_v1_scope` in the Claude memory.

They live here (excluded from `tsconfig.json` and never imported by any screen)
so the code is preserved for v1.1 without breaking the build or bundling into v1.

## To re-enable in v1.1

1. `npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore @react-native-google-signin/google-signin @invertase/react-native-apple-authentication`
2. Move `AuthContext.tsx` back to `contexts/` and `AuthModal.tsx` back to `components/`.
3. Re-wrap the app in `<AuthProvider>` in `app/_layout.tsx`.
4. Restore the locked-book flow in `app/index.tsx` and the locked books in `config/books.ts`.
5. In `app.json`, re-add the plugins (`@react-native-firebase/app`, `@react-native-firebase/auth`,
   `@react-native-google-signin/google-signin`) and the `googleServicesFile` entries.
6. **Fix these before shipping accounts:**
   - `AuthContext.tsx`: replace the `FILL_IN_YOUR_WEB_CLIENT_ID` placeholder with the real web client ID
     (`129152171516-efgjc2stqs66u9vh7jlt0n85vb77pf6c.apps.googleusercontent.com`).
   - Android package mismatch: `google-services.json` uses `com.scribbleapp`, but `app.json` uses
     `com.scribbleapp.ScribbleApp`. Make them match.
   - Add in-app account deletion (Apple Guideline 5.1.1) and a sign-out UI.
   - Add a parental gate before account creation (already have `components/ParentalGate.tsx`).
7. Re-add `use_modular_headers!` to the Podfile after prebuild (Firebase needs it).
