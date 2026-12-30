# Scribble Stories — Store Listing & Submission Answers

Everything you need to fill in App Store Connect and Google Play Console.
Character limits are noted in (parentheses); all copy below is within limits.

App name: **Scribble Stories**
iOS bundle ID: `com.scribbleapp.ScribbleApp`
Android package: `com.scribbleapp.ScribbleApp`
Support email: DuceINV@gmail.com
Privacy policy: host `PRIVACY_POLICY.md` and use its public URL (see "Before you submit").

---

## 1. Apple App Store

**App Name** (30): `Scribble Stories`

**Subtitle** (30): `Draw, trace & color • ages 3–7`
_Alt:_ `A drawing book for little kids`

**Promotional Text** (170):
`A cozy, ad-free drawing book for little hands. Trace friendly shapes, color freely, and save the masterpiece — no accounts, no ads, no data collected. Just fun.`

**Keywords** (100, comma-separated, no spaces after commas):
`kids drawing,toddler,preschool,shapes,tracing,coloring,doodle,art,learning,color book,ages 3-7`

**Description** (4000):
```
Scribble Stories is a cozy, ad-free drawing book made for little hands (ages 3–7).

Open Book 1 — "A Shape Story" — and let your child trace and color their way through friendly circles, squares, triangles, and rectangles, then keep drawing across playful pages full of stars, rockets, animals, and more.

Designed for the way young children actually play:
• Big, simple tools — pick a bright color, choose a brush size, erase, or undo with one tap
• Draw right on beautifully illustrated pages with a fingertip
• No tiny buttons and no confusing menus
• Turn the page to keep the fun going — 25 pages in all
• Save finished artwork straight to Photos, or share it with a grown-up

Built for peace of mind:
• No ads, ever
• No accounts and no sign-up
• No data collected — nothing your child makes ever leaves your device unless you choose to share it
• Sharing is protected behind a simple grown-up check

Just open the app and draw. That's it.
```

**Primary category:** Education
**Secondary category:** Games (or leave blank)

**Age rating questionnaire** — answer every content item **None / No**:
- Violence (cartoon, fantasy, realistic): None
- Sexual content / nudity: None
- Profanity or crude humor: None
- Alcohol, tobacco, drugs: None
- Horror/fear, mature/suggestive, medical: None
- Gambling / contests: No
- Unrestricted web access: No
- → Resulting rating: **4+**

**Made for Kids category:** **Do NOT enable** for this first release.
Reasoning: staying a standard 4+ Education app avoids the extra Kids-category
review requirements, and the app already collects no data and gates sharing.
(You can opt in later once you want the discoverability.)

**App Privacy ("nutrition labels"):** select **Data Not Collected**.
- No data types collected. No tracking.

**Export compliance:** Uses encryption? **No.**
(Already declared in app.json via `ITSAppUsesNonExemptEncryption: false`, so this
should be pre-answered.)

**App Review notes (optional but helpful):**
```
Scribble Stories is a finger-drawing app for young children. There is no login and
no data collection. To test Save/Share: draw on any page, tap the camera button
(top-right of the canvas), then choose "Save to Photos" or "Share." The Share
option is protected by a grown-up check (a simple multiplication question).
```

---

## 2. Google Play

**App title** (30): `Scribble Stories`

**Short description** (80):
`A cozy, ad-free drawing & shape book for kids 3–7. No ads, no accounts, no data.`

**Full description** (4000):
```
Scribble Stories is a cozy, ad-free drawing book made for little hands (ages 3–7).

Open Book 1 — "A Shape Story" — and let your child trace and color their way through friendly circles, squares, triangles, and rectangles, then keep drawing across 25 playful pages full of stars, rockets, animals, and more.

Made for the way young children actually play:
• Big, simple tools — pick a bright color, choose a brush size, erase, or undo with one tap
• Draw right on beautifully illustrated pages with a fingertip
• No tiny buttons and no confusing menus
• Save finished artwork straight to Photos, or share it with a grown-up

Built for peace of mind:
• No ads, ever
• No accounts and no sign-up
• No data collected — nothing your child makes ever leaves your device unless you choose to share it
• Sharing is protected behind a simple grown-up check

Just open the app and draw. That's it.
```

**Category:** Education (alternative: Art & Design)
**Tags:** drawing, coloring, education, kids, creativity

**Content rating (IARC questionnaire):**
- App category: Reference, News, or Educational
- Violence / sexual content / language / controlled substances / gambling: **No** to all
- Does the app share the user's current physical location? **No**
- Does the app allow users to interact / exchange content with other users? **No**
  (The device share sheet lets a parent send the child's own drawing; there is no
  in-app social interaction. If the form specifically asks about sharing
  user-generated content, answer honestly — it will not change the rating.)
- → Resulting rating: **Everyone**

**Target audience & content:**
- Target age groups: **Ages 5 & under** and **Ages 6–8** (this app targets 3–7)
- "Is your app designed for children?" → **Yes** (enrolls in the Families policy)
- Store listing contains ads? → **No**
- Privacy policy URL: **required** (see "Before you submit")

**Data safety form:**
- Does your app collect or share any of the required user data types? → **No**
- Data collected: **none**
- Data shared: **none**
- Is all data encrypted in transit? → N/A (no data collected)
- Do you provide a way for users to request data deletion? → N/A (no data collected)

---

## 3. Before you submit (blocking items)

1. **Host the privacy policy.** Both stores require a public URL. Easiest free
   options: GitHub Pages, Netlify, or a Notion public page. Paste the URL into
   both listings. (Google *requires* it for child-directed apps; Apple requires
   it for all apps.)
2. **Fill real IDs in `eas.json`** (`submit.production.ios`): `ascAppId`,
   `appleId`, `appleTeamId`; and add `service-account.json` for Android.
3. **Screenshots.**
   - ✅ iOS **done** — captured from a Release build in `store-assets/screenshots/`:
     iPhone 6.9" (1320×2868, 6 shots) and iPad 13" (2064×2752, 5 shots). These are
     the current App Store Connect slots; upload 3–5 of each.
   - ⬜ Android **pending** — needs a phone screenshot (min 2). Note the iOS 6.9"
     shots are ~2.17:1 and exceed Google Play's 2:1 limit, so Android needs its own
     capture (real device or emulator).
4. **Feature graphic** (Google, 1024×500) and any promo art.

## 4. Copy-paste quick facts
- Collects data: **No**
- Contains ads: **No**
- In-app purchases: **No** (this release)
- Login required: **No**
- Works offline: **Yes**
- Content rating: **4+ / Everyone**
