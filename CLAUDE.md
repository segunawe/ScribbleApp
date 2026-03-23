# ScribbleApp — Master Plan & Reference

## Vision
A mobile drawing/activity book app for young children (ages 3–7) built on React Native + Expo.
The app will eventually host a series of books. Each book is a set of illustrated pages the child
can draw on with their finger. Parents manage accounts; kids interact with the drawing experience.

---

## Tech Stack
- **Framework:** React Native 0.79 + Expo 53 + Expo Router
- **Backend:** Firebase (Auth + Firestore)
- **Drawing:** react-native-signature-canvas (WebView-based canvas)
- **Saving:** react-native-view-shot + expo-media-library + expo-sharing
- **Purchases:** react-native-iap (Apple IAP + Google Play Billing)
- **Build/Deploy:** EAS Build + EAS Submit (iOS + Android)

## Dev Workflow
> **Expo Go is no longer usable** — native modules (`@react-native-firebase`, Google Sign-In, Apple Auth) require a native build.

```bash
# iOS
npx expo run:ios

# Android
npx expo run:android

# After any changes to native config (app.json plugins, new native packages):
npx expo prebuild --clean
npx expo run:ios   # or run:android
```

- `npx expo start` alone will not work
- Credential files (`GoogleService-Info.plist`, `google-services.json`) must be present at the **project root** before running prebuild — they are gitignored and not in the repo

---

## App Structure (Target Navigation)

```
Library Screen        ← home screen, shows all books in the series
    ↓
Book Drawing Screen   ← the core drawing experience (per book)
    ↓
Save / Share Sheet    ← triggered after drawing
```

---

## Access Model

| Book       | Access         | Notes                                      |
|------------|----------------|--------------------------------------------|
| Book 1     | Free, unlocked | Available to all users on download         |
| Book 2+    | Locked         | Requires account + code or IAP to unlock   |

- **Account creation** is only triggered when a user attempts to access a locked book (Option C)
- No sign-up gate on launch — fully frictionless for new users
- Once a book is unlocked (via code or purchase), it is permanently tied to the user's account
- Physical book codes are validated against Firebase and marked as redeemed

---

## Step-by-Step Build Plan

### Phase 1 — Drawing Screen Overhaul (Layout + Tools)
> Improve the core experience before adding new infrastructure.

- [x] **1.1** Remove side navigation arrows — consolidate all controls into the bottom toolbar
- [x] **1.2** Redesign bottom toolbar (Option A): single clean row with large touch targets
  - Navigation: Back | Next (big, icon-based)
  - Tools: Color picker | Brush size | Eraser | Undo | Clear | Save
- [x] **1.3** Move grid toggle into the toolbar (remove from header)
- [x] **1.4** Implement color palette — small set of ~8 bright colors, visually selectable
- [x] **1.5** Implement brush size selector — thin / medium / thick (3 options, icon-based)
- [x] **1.6** Implement eraser tool
- [x] **1.7** Implement undo (stroke-level undo, not full clear)
- [x] **1.8** Fix bottom toolbar padding (currently 60px — reduce significantly)
- [x] **1.9** Make canvas fill available space more effectively
- [x] **1.10** Add haptic feedback on page turns and tool selection (expo-haptics)
- [ ] **1.11** Style pass — align with brand colors (yellow #FFB703 already in use); await style notes from owner

### Phase 2 — Save & Share
> Let kids (and parents) keep their drawings.

- [x] **2.1** Install and configure react-native-view-shot
- [x] **2.2** Capture combined image (illustration + drawing) on save tap
- [x] **2.3** Add expo-media-library — save drawing to device camera roll
- [x] **2.4** Add expo-sharing — native share sheet (send to parent, AirDrop, etc.)
- [x] **2.5** Add a small save confirmation animation/feedback after saving
- [x] **2.6** Request media library permissions gracefully (explain why before prompting)

### Phase 3 — Library Screen & Multi-Book Architecture
> Restructure the app to support a series of books.

- [x] **3.1** Create a books config file — each book defined as an object:
  ```ts
  { id, title, coverImage, description, pages[], status: 'free' | 'locked' }
  ```
- [x] **3.2** Build the Library screen — grid/shelf of book cards (cover + title + lock indicator)
- [ ] **3.3** Build Book Detail screen — cover, description, page count, unlock CTA (if locked)
- [x] **3.4** Refactor Drawing screen to accept a book ID as a route param
- [x] **3.5** Update Expo Router navigation structure: `/library`, `/book/[id]`
- [x] **3.6** Remove / replace the boilerplate Explore tab

### Phase 4 — Firebase Integration
> Add backend, auth, and entitlement storage.

- [ ] **4.1** Set up Firebase project (Auth + Firestore)
- [ ] **4.2** Install and configure Firebase SDK for React Native
- [ ] **4.3** Implement parent account creation (email/password + Google + Apple)
- [ ] **4.4** Account creation is only triggered when user taps a locked book
- [ ] **4.5** Store unlocked books per user in Firestore: `users/{uid}/unlockedBooks: [bookId, ...]`
- [ ] **4.6** On app load, fetch user's entitlements and reflect lock/unlock state in Library

### Phase 5 — Physical Code Redemption
> Allow physical book buyers to unlock the digital version.

- [ ] **5.1** Generate and store unique redemption codes in Firestore per book/print run
- [ ] **5.2** Build code entry UI — simple input screen, clear instructions
- [ ] **5.3** On code submit: validate against Firestore, mark code as redeemed, unlock book on account
- [ ] **5.4** Handle edge cases: already redeemed, invalid code, network error

### Phase 6 — In-App Purchases
> Allow users to purchase books directly in the app.

- [ ] **6.1** Install react-native-iap
- [ ] **6.2** Set up products in App Store Connect and Google Play Console (one per book)
- [ ] **6.3** Implement purchase flow triggered from Book Detail screen
- [ ] **6.4** On successful purchase: write entitlement to Firebase, unlock book
- [ ] **6.5** Implement restore purchases (required by Apple)
- [ ] **6.6** Handle purchase errors and edge cases gracefully

### Phase 7 — Polish & Release Prep
> Get the app ready for production.

- [ ] **7.1** Review and finalize all style/brand decisions (color, typography, icons)
- [ ] **7.2** App icon and splash screen finalized
- [ ] **7.3** Test on physical iOS and Android devices
- [ ] **7.4** EAS production builds for both platforms
- [ ] **7.5** App Store and Google Play listings (screenshots, description, age rating)
- [ ] **7.6** Submit for review

---

## Style Notes
> To be filled in by owner as decisions are made.

- Primary color: `#FFB703` (yellow/amber) — already in use
- Background: `#FFFFFF`
- Additional brand colors: TBD
- Typography: TBD
- Icon style: TBD

---

## Key Decisions Log
- Book 1 is free and fully unlocked for all users on download
- Account creation (Option C) — only prompted when accessing a locked book
- Bottom toolbar only (Option A) — no side navigation arrows
- Firebase chosen for backend (Auth + Firestore)
- Young kids (3–7) audience — large touch targets, simple/visual controls, undo over clear-all
- Physical codes + IAP are equivalent entitlements, both stored on Firebase account
