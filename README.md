# Kinetix Lab

A solo studio website for **Janko Cheng** built with **React + Vite**.

## Purpose
This project serves two goals:

1. present Kinetix Lab as a client-facing solo studio
2. showcase Janko Cheng’s technical and design direction for recruiters, internship interviews, and collaborators

## Phase 1 Scope
- responsive React architecture
- bespoke dark blueprint design system
- glassmorphism UI
- sticky scroll placeholders for future 3D scenes
- booking modal with Google Apps Script webhook submission

## Locked for Phase 2
Phase 1 does **not** include:
- Three.js
- React Three Fiber
- Blender exports
- real 3D scenes

All 3D areas are represented by CSS-based blueprint placeholders.

## Tech Stack
- React
- Vite
- react-router-dom
- lucide-react
- vanilla CSS with design tokens

## Routes
- `/` → Home
- `/story` → Story

## Local Setup
```bash
npm install
npm run dev
```

## Environment Variables
Create a `.env` file based on `.env.example`:

```env
VITE_GAS_WEBHOOK_URL=https://script.google.com/macros/s/your-script-id/exec
```

## Booking Modal Submission Rule
Google Apps Script requires a special request format to avoid CORS preflight issues.

Use:
- `Content-Type: text/plain;charset=utf-8`
- `body: JSON.stringify(payload)`

Do **not** use `application/json`.

## Design System
Primary tokens live in:

- `src/styles/tokens.css`
- `src/styles/global.css`

## Project Structure
```text
src/
├── styles/
│   ├── tokens.css
│   └── global.css
├── components/
│   ├── Navbar.jsx
│   ├── BookingModal.jsx
│   ├── ProjectCard.jsx
│   └── placeholders/
│       ├── Home3DStage.jsx
│       └── Story3DStage.jsx
├── pages/
│   ├── Home.jsx
│   └── Story.jsx
├── data/
│   └── portfolioData.js
└── App.jsx
```

## Content Rules
Use only real content:
- AIESEC in HSUHK Prototype
- VisionShield
- E-Campus Redesign
- HSUHK Applied Computing
- Concordia exchange
- Kinetix Lab origin story

Do not add fake testimonials, fake metrics, or fake client logos.

## Primary CTA
**Reserve a 1-on-1 Chat**
