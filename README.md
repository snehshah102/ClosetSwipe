# CLOSET SWIPE

Mobile-first MVP web app for generating and swiping outfit combinations from a user's wardrobe.

Built as a polished startup-style prototype for Gen Z / millennial women with smooth motion, clean architecture, and zero external AI APIs.

## What It Does

- Multi-step onboarding for:
  - style vibe
  - climate
  - budget range
- Wardrobe upload with:
  - drag-and-drop
  - category assignment
  - loading skeleton states
  - instant demo closet load
- Tinder-style swipe engine:
  - swipe right to save
  - swipe left to pass
  - tap to view outfit breakdown
- Saved outfits with quick tags:
  - `Work`, `Date`, `Casual`, `Event`
- Insights dashboard:
  - wardrobe utilization
  - cost-per-wear simulation
  - resale potential estimate
- Capsule builder:
  - 10 suggested essential pieces
  - add/remove wishlist interactions

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Framer Motion
- Lucide Icons
- CSS (custom design system, no UI framework)

## Project Structure

```text
app/          # Routes + global layout/styles
components/   # Reusable UI modules
hooks/        # Shared state/store hooks
lib/          # Outfit generation + demo data
types/        # TypeScript domain models
```

## Core Logic

`generateOutfits(wardrobeItems, preferences)` in `lib/generateOutfits.ts`:

- combines:
  - 1 top
  - 1 bottom
  - 1 shoes
  - optional outerwear
  - optional accessories
- filters/scoring influenced by onboarding preferences
- randomizes for variation
- returns up to 20 outfits

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start local dev server

```bash
npm run dev
```

Open `http://localhost:3000`

### 3. Production build

```bash
npm run build
npm run start
```

## Quality Checks

```bash
npm run lint
```

## Notes

- Demo images are generated locally via SVG data URIs for reliability and consistent visual style.
- App state is persisted in localStorage.
- This MVP is frontend-only (no auth/backend yet).

## Suggested Next Steps

- Add backend (Supabase/Firebase) for multi-device persistence.
- Add authentication and per-user wardrobes.
- Replace mock insights with event-based usage tracking.
- Upgrade to the latest patched Next.js 15.x version.
