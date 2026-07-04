# Hmra Health Care

**የጤና መረጃ በደጃፍዎ** — A lightweight, Amharic-first health information platform built for communities in Ethiopia where reaching a health facility isn't always easy. Part of the **Hmra Tech** family ("We Grow Together").

🔗 Live demo: _add your deployed URL here after deploying_

---

## What this is (and isn't)

This is an **educational health-information tool**, not a diagnostic or prescribing system:

- The **Symptom Checker** classifies urgency (self-care / see a pharmacist / seek care now) — it never outputs a diagnosis.
- The **Treatment Hub** shows general, non-dosage information about common OTC medicine categories and traditional remedies, each with an explicit "reviewed by" field for pharmacist/traditional-medicine-researcher sign-off.
- The **Lab Guide** explains what common lab tests check for in general terms — it never interprets a personal result.
- A disclaimer banner and footer notice appear on every page.

Every content file (`src/lib/treatments.ts`, `src/lib/labGuide.ts`) is written so a real pharmacist or traditional-medicine researcher can review and sign off before this goes live for real users. **Do not deploy this publicly with unreviewed medical content** — replace the `TODO: ...` `reviewedBy` placeholders first.

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | File-based routing, server components by default → smaller JS bundles → faster on slow connections |
| Language | TypeScript | Catches mistakes in the medical content structure before they ship |
| Styling | Tailwind CSS | No runtime CSS-in-JS cost; ships only the classes actually used |
| Fonts | `next/font` (Noto Sans/Serif Ethiopic) | Self-hosted at build time — **no runtime request to Google Fonts**, which matters on unreliable connections |
| Icons | lucide-react | Tree-shakeable, small footprint |

## Project structure

```
src/
  app/
    layout.tsx              # Root layout: fonts, header, footer, disclaimer banner
    page.tsx                # Home page
    symptom-checker/        # Step-by-step triage tool
    treatment-hub/          # Modern + traditional remedy reference (searchable)
    lab-guide/              # Educational lab-test reference
    pharmacy-corner/        # FAQ, pharmacist-reviewed
    about/                  # Mission + content-verification process
  components/
    Header.tsx / Footer.tsx / DisclaimerBanner.tsx
  lib/
    triage.ts               # Red-flag / severity classification logic (no diagnosis)
    treatments.ts            # Treatment knowledge base (needs pharmacist review)
    labGuide.ts              # Lab test educational content
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first `npm run dev` / `npm run build` needs internet access once, to fetch and self-host the Ethiopic fonts — after that, no runtime font requests are made.

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Deploying

**Option A — Vercel (recommended, easiest):**
1. Push this repo to GitHub.
2. Import it at vercel.com → it detects Next.js automatically → Deploy.

**Option B — GitHub Pages (static export):**
This app uses no server actions or API routes, so it can be statically exported:
1. In `next.config.mjs` add `output: "export"`.
2. Run `npm run build` — output goes to `/out`.
3. Deploy the `/out` folder with GitHub Pages (e.g. via the `gh-pages` branch or GitHub Actions).

## Content review checklist before real-world launch

- [ ] Every `reviewedBy` in `src/lib/treatments.ts` filled in with a real licensed pharmacist or traditional-medicine researcher/institution
- [ ] Emergency phone numbers in `Footer.tsx` verified for your region
- [ ] Legal review of the disclaimer wording
- [ ] Add real logo assets to `/public`

---

## በአማርኛ

"Hmra Health Care" ወደ ህክምና ተቋም ለመድረስ አስቸጋሪ በሆነባቸው የኢትዮጵያ አካባቢዎች ላሉ ሰዎች ታስቦ የተዘጋጀ፣ ቀላል እና ፈጣን የጤና መረጃ መድረክ ነው።

**ይህ ገጽ ምርመራ አያደርግም እና መድኀኒት አያዝም** — የክብደት ደረጃ ብቻ ይለያል (ራስን መንከባከብ / ፋርማሲስት ማማከር / አስቸኳይ ወደ ጤና ተቋም መሄድ)፣ አጠቃላይ የመድኀኒት እና የላብራቶሪ መረጃ ይሰጣል፣ የመጨረሻ ውሳኔው ሁልጊዜ የባለሙያ ኃላፊነት ነው።

እውነተኛ ተጠቃሚዎች ላይ ከመድረሱ በፊት፣ በ `src/lib/treatments.ts` ውስጥ ያሉ ሁሉም "TODO: reviewedBy" መስኮች በእውነተኛ ፈቃድ ባለው ፋርማሲስት ወይም የባህላዊ ህክምና ተመራማሪ መሞላት አለባቸው።

### እንዴት ማስኬድ እንደሚቻል

```bash
npm install
npm run dev
```

ከዚያ http://localhost:3000 ይክፈቱ።
