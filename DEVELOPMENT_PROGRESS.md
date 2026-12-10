# DEVELOPMENT PROGRESS — CONNEXT: The Margin

**Product:** CONNEXT — The Margin (*Make Your Ideas Flow.*)  
**World Concept:** *The Enchanted Archive* (Hybrid 2.5D Interactive Academic Library)  
**Primary Pedagogical Source:** University of Staffordshire — Academic Skills Guide (Linking Words & Conciseness)

---

## 1. Completed Core Systems

### A. Application Foundation & Routing (`src/App.tsx`, `src/components/*`)
- Full React + TypeScript + Vite SPA routing with Auth loading screen and protected private wings:
  - Public: `/` (Entrance Gate), `/login`, `/signup`, `/forgot-password`, `/help`
  - Protected: `/onboarding`, `/archive`, `/books/foundations`, `/books/foundations/:lessonId`, `/books/connection`, `/books/connection/:connectorId`, `/books/writers-challenge`, `/books/writers-challenge/:trialId`, `/books/scholars-journal`, `/profile`, `/settings`
- 404 fallback page, global error boundary, offline status indicator, and PWA install trigger.

### B. Hybrid 2.5D Grand Archive (`src/features/archive/GrandArchivePage.tsx`)
- Full-viewport layered 2.5D reading hall with three depth strata:
  - **Background:** Atmospheric Enchanted Archive scene illustration, radial moonlight beam, breathing candlelight halos, and floating gold dust motes (automatically disabled when `reducedMotion` is enabled or `prefers-reduced-motion: reduce`).
  - **Midground:** Carved oak bookshelf alcove holding **3D leather-and-foil bound volumes** (spines, gilded page edges, bookmark ribbons, and etched brass status plaques), the **Glowing Trial Chamber Archway** leading straight to challenges, and the **Scholar Study Desk** containing an illuminated **Desk Folio** (quick resume) and **Volume IV: The Scholar's Journal**.
  - **Foreground:** Architectural dark-wood edge framing moving at heightened pointer parallax depth without blocking interactive controls.
- Accessible keyboard navigation (`focus-visible` contrast rings) and a collapsible **Archive Index** quick-jump drawer.

### C. Complete Academic Curriculum
- **Book I — The Foundations (`src/data/units.ts`, `src/features/foundations/FoundationsPage.tsx`):**
  - All 12 structured units (Introduction, Addition, Comparison, Contrast & Alternatives, Cause/Reason, Effect/Result, Analysing Results, Examples, Emphasising, Re-phrasing, Sequencing & Summary, Conjunctions / FANBOYS & Conciseness).
  - Step-by-step Learning Sanctum flow: Overview & Objective -> Guided Examples -> Usage & Punctuation Rules -> Guided Practice Quiz with hints & explanations -> Reflection & Mastery Summary.
- **Book II — The Art of Connection (`src/data/connectors.ts`, `src/features/connection/ConnectionPage.tsx`):**
  - **55 complete academic connectors** across all 9 University of Staffordshire functional categories (including all 7 FANBOYS conjunctions).
  - Real-time search, category filtering, bookmarking, Quick Check unlock exercises, Common Mistake comparisons, and cross-linked "Compare With Similar Connectors".
- **Book III — The Writer's Challenge (`src/data/trials.ts`, `src/features/writers-challenge/WritersChallengePage.tsx`):**
  - Trial I (Missing Link), Trial II (Broken Sentence), Trial III (Fragmented Passage reordering + blanks), Trial IV (Final Coherence Trial), and guided Writing Lab paragraph drafting with self-check verification.
  - Draft saving, attempt numbering, passing thresholds (`70%` / `75%`), and immediate feedback.
- **Book IV — The Scholar's Journal (`src/features/journal/ScholarsJournalPage.tsx`):**
  - Four real-data sections: Learning Chronicle, Lexicon & Bookmarks, Topic Mastery breakdown, and private Reflection Notebook (create, edit, link connectors, archive/restore).

### D. Firebase Auth, Firestore Sync & Security (`src/lib/firebase/*`, `src/context/MarginContext.tsx`, `firestore.rules`)
- Provisioned Cloud Firestore (`ai-studio-connextthemargin-031e930d-4b71-4deb-a5c6-f6d4837320b1`) and hardened `firestore.rules` with UID ownership isolation, schema allowlists, bounded field validation, and ESLint verification.
- Deduplicated cloud write retry queue (`enqueueCloudTask`, `retryCloudSync`, `pendingSyncCount`) surfacing transient sync errors cleanly in `GlobalBanners` and `SettingsPage`.
- Recoverable **Delete Account** workflow that triggers pre-deletion Google re-authentication (when session is stale) *before* wiping Firestore records so user cancellation preserves all data intact.
- Dual-mode support: Google Cloud Sync (Firebase Auth + Firestore) and Local Device Profile (`localStorage`) for offline/guest study.

### E. PWA, Accessibility & Automated Tests
- `VitePWA` manifest, service worker, maskable/apple-touch icons, and Vercel SPA rewrite rules (`vercel.json`).
- Accessibility preferences: **Reduced Motion**, **High Contrast Text**, and **Archive Audio Chimes**, plus global WCAG 2.1 AA `focus-visible` outlines.
- Automated unit/curriculum test suite (`tests/margin.test.ts` via `npm test`).

---

## 2. Important Implementation & Security Notes
- **Client-Side Assessment Scope:** Lesson quizzes, trial grading, Knowledge Shards calculation, and achievement evaluation run on the client with deterministic bounds (`score: 0..100`, `shards` bounded cleanly in Firestore writes and `firestore.rules`). If authoritative competitive scoring or tamper-resistant certificates are needed in the future, move grading and shard mutations into Cloud Functions / a trusted backend service.
- **Firebase Console Auth Providers:** Google Sign-In is enabled and ready for Cloud Firestore sync. If email/password authentication via Firebase Auth (instead of Local Device Profiles) is desired in production, enable the Email/Password sign-in provider in Firebase Console under Authentication -> Sign-in method and align email-verification rules accordingly.
