# AGENTS.md — Kinetix Lab (Phase 1: Core React Architecture)

## 1. Product Intent
Kinetix Lab is a **solo studio website for Janko Cheng**. The site serves two purposes at once:

1. **Lead generation for client work**
   - Visitors should quickly understand what Janko can build
   - The primary conversion action is booking a chat

2. **Personal credibility for recruiters and internship interviews**
   - The site should communicate technical maturity, visual taste, and initiative
   - It should feel more intentional than a standard student portfolio

Every implementation decision should balance:
- premium visual identity
- clear communication
- technical credibility
- conversion toward the booking CTA

---

## 2. Mission & Phase Scope
Build the rock-solid frontend architecture, brand design system, routing, and booking flow for **Kinetix Lab**.

### CURRENT PHASE (Phase 1)
- Responsive UI/UX skeleton
- Bespoke glassmorphism design system
- Sticky scroll sections
- CSS-only blueprint placeholders for future 3D scenes
- Booking modal integrated with Google Apps Script (GAS)

### LOCKED / DEFERRED (Phase 2)
**STRICTLY DO NOT:**
- invoke Blender MCP
- generate `.glb` files
- write Three.js shaders
- install `three`
- install `@react-three/fiber`
- install `@react-three/drei`
- add canvas-based 3D scenes

All “3D” areas in Phase 1 must be implemented as clean, self-contained **CSS Blueprint Placeholders** so they can be swapped later without page refactors.

---

## 3. Brand Positioning
### Brand Name
**Kinetix Lab**

### Brand Framing
A solo studio by **Janko Cheng** for:
- interactive websites
- AI automations
- full-stack MVPs
- technical storytelling experiences

### Tone
The brand should feel:
- modern
- calm
- precise
- technical
- founder-led
- premium without sounding fake-corporate

Avoid:
- hype-heavy agency clichés
- fake “enterprise” language
- generic portfolio statements like “passionate developer” or “innovative solutions”

---

## 4. UX Priorities
All page and component decisions should support these priorities:

1. A visitor should understand what Kinetix Lab does within **5 seconds**
2. The CTA **“Reserve a 1-on-1 Chat”** must always feel easy to access
3. The homepage should show both:
   - technical depth
   - product/design taste
4. The visual system should already feel premium even without real 3D
5. The future 3D swap should require minimal structural changes
6. The story page should make Janko memorable, not just impressive

---

## 5. Tech Stack & Directory Whitelist
### Framework
- React 18+ with Vite
- `react-router-dom`
- `lucide-react`

### Styling
- Plain CSS
- CSS Modules or vanilla CSS
- CSS Custom Properties in `src/styles/tokens.css`

### Forbidden Styling Libraries
- Tailwind
- MUI
- Chakra
- Bootstrap
- shadcn/ui
- any heavy design system dependency

### Exact Project Tree (Do Not Deviate)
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

If a helper file is needed, prefer to keep logic inside the allowed files unless explicitly approved.

---

## 6. Routing Requirements
### Routes
- `/` → Home page
- `/story` → Story page

No additional routes in Phase 1 unless explicitly requested.

---

## 7. Required Page Structure
## Home (`/`)
Must include:
1. Hero
2. `Home3DStage`
3. Selected Works
4. Capabilities
5. Footer CTA

### Homepage Intent
The home page must answer:
- What does Kinetix Lab do?
- What kind of work can Janko build?
- Why should I trust him?
- How do I start a conversation?

## Story (`/story`)
Must include:
1. Founder narrative intro
2. `Story3DStage`
3. Resume / milestone timeline
4. Footer CTA

### Story Page Intent
The story page must answer:
- Who is Janko Cheng?
- What shaped his technical direction?
- Why is he building Kinetix Lab?
- Why does this matter for clients and recruiters?

---

## 8. Global CTA Rules
The primary CTA copy must be:

**Reserve a 1-on-1 Chat**

This CTA should appear:
- in the navbar
- in the hero
- in the footer CTA
- optionally inside service/intro sections if useful

All instances should open the same global `BookingModal`.

---

## 9. Brand Design Tokens (`src/styles/tokens.css`)
Strictly enforce these variables across all components:

```css
:root {
  --bg-void: #060B14;
  --bg-elevated: #0B1322;
  --cyan-blueprint: #00F0FF;
  --cyan-dim: rgba(0, 240, 255, 0.15);
  --glass-bg: rgba(13, 22, 38, 0.65);
  --glass-border: rgba(0, 240, 255, 0.22);
  --text-main: #F8FAFC;
  --text-muted: #94A3B8;
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

Do not replace these with alternative color systems in Phase 1.

---

## 10. Layout & Styling Principles
The visual system should combine:
- dark blueprint atmosphere
- glowing cyan technical accents
- frosted glass surfaces
- strong spacing
- minimal but intentional motion

### Must-Have Styling Characteristics
- dark immersive background
- glassmorphism cards using `backdrop-filter`
- thin glowing borders
- precise typography hierarchy
- responsive grid behavior
- subtle transitions, not flashy animations

### Avoid
- colorful gradients that fight the blueprint aesthetic
- oversized shadows
- noisy backgrounds
- excessive blur
- too many floating panels in the viewport center

---

## 11. The “3D Quarantine” Contract (`src/components/placeholders/`)
To keep Phase 2 plug-and-play, the placeholder components must preserve the future 3D slot dimensions and sticky behavior.

### Required Placeholder Components
- `Home3DStage.jsx`
- `Story3DStage.jsx`

### Required Behavior
Both must:
- use `window.addEventListener('scroll', ...)` inside a cleaned-up `useEffect`
- track vertical progress from `0.00` to `1.00`
- render a sticky viewport experience
- show a monospace live progress readout
- preserve the center viewport as a future 3D safe zone

### Safe Zone Rule
Keep the center **45%** of the viewport visually unobstructed by large text cards or UI overlays.

### Placeholder Visual Requirement
Render a **Blueprint Wireframe Viewport** using CSS:
- grid lines
- crosshair markers
- thin HUD borders
- monospace labels
- glowing route/progress indicators

### Home Placeholder Narrative States
`Home3DStage.jsx` should support three visual text states:
1. `01 Wireframe Blueprint`
2. `02 Hardware Materialization`
3. `03 Floating UI Breakout`

### Story Placeholder Narrative States
`Story3DStage.jsx` should support three milestone states:
1. `01 TAKEOFF: HKG (HSUHK)`
2. `02 CRUISING: YUL (Concordia Exchange)`
3. `03 LANDING: Kinetix Lab`

---

## 12. Booking Modal & Google Apps Script (GAS) Spec
`BookingModal.jsx` must be globally controlled via props/state from `App.jsx` so any CTA can open it.

### Fields
- `name`
- `email`
- `topic`
- `message`

### Topic Pills
- `3D Website`
- `AI Automation`
- `Full-Stack MVP`
- `Internship Chat`

### Submission Target
Send `POST` to:

`import.meta.env.VITE_GAS_WEBHOOK_URL`

### Critical GAS CORS Rule
Use:
```js
headers: { "Content-Type": "text/plain;charset=utf-8" }
body: JSON.stringify(payload)
```

Do **not** use:
- `application/json`
- custom headers beyond what is needed

Reason: GAS often fails CORS preflight with standard JSON requests.

### UI States
The modal must support these explicit states:
- `idle`
- `submitting`
- `success`
- `error`

### Error Fallback
On error, show a graceful fallback with:

**jankocheng0311@gmail.com**

### Success View
The success state should visually match the blueprint system:
- confirmation message
- calm technical styling
- no generic alert box appearance

---

## 13. Accessibility Requirements
Accessibility is required even in Phase 1.

### Must Support
- visible keyboard focus states
- semantic buttons for interactive controls
- modal closes with Escape
- modal overlay click can close if safe
- focus trap inside modal
- sufficient contrast against dark backgrounds
- form labels or accessible equivalents
- state messaging not conveyed by color alone

### Avoid
- divs acting like buttons without keyboard support
- low-contrast cyan text on transparent backgrounds
- modal layouts that overflow small screens without scroll handling

---

## 14. Responsive Behavior
The site must work cleanly from mobile to desktop.

### Mobile Rules
- reduce sticky stage height if necessary
- stack content cleanly
- keep blueprint readouts readable
- preserve safe zone logic as much as possible
- move side cards below/above the stage if center overlap becomes unavoidable
- booking modal must remain fully usable on small screens

### Tablet / Desktop Rules
- maintain immersive sticky viewport behavior
- preserve left/right composition
- avoid excessive horizontal scrolling
- keep CTA visibility high

---

## 15. Copywriting Rules
All copy should be:
- concise
- technically credible
- founder-led
- human
- free from empty buzzwords

### Avoid Phrases Like
- “passionate developer”
- “cutting-edge solutions”
- “innovative digital experiences”
- “world-class agency”
- “trusted by leading brands” unless proven
- fake plural “we” if referring to solo work

### Preferred Copy Style
- direct
- calm
- precise
- specific about what is built
- honest about scope and experience

---

## 16. Content Constraints
Use only real information from `src/data/portfolioData.js`.

### Hard Rules
- no fake clients
- no fabricated metrics
- no invented testimonials
- no fake awards
- no fabricated business outcomes

If exact results are unknown, describe:
- the problem
- the technical challenge
- the build quality
- the implementation approach

---

## 17. Real Content Grounding (`src/data/portfolioData.js`)
Use Janko Cheng’s real background and projects.

### Projects
1. **AIESEC in HSUHK Prototype**
   - Scroll-driven 3D storytelling
   - Three.js
   - GSAP
   - `<1.3MB` GLB optimization

2. **VisionShield**
   - Raspberry Pi
   - Ultrasonic radar navigation for visually impaired users
   - emergency fire rescue support
   - millisecond dashboard responsiveness

3. **E-Campus Redesign**
   - Glassmorphism UI
   - modular course / grade / enrollment system

### Story Milestones
1. **HSUHK**
   - BSc Applied Computing
   - GPA 3.67
   - Honours Academy top 2–3%

2. **Concordia University Exchange**
   - Montreal
   - Winter 2026

3. **Founding Kinetix Lab**

---

## 18. Component-Level Expectations
## `Navbar.jsx`
Must provide:
- sticky glass header
- logo / wordmark
- links to Home and Story
- CTA button opening booking modal

## `ProjectCard.jsx`
Must provide:
- reusable project presentation block
- visual consistency across all project entries
- room for title, summary, stack, highlights

## `BookingModal.jsx`
Must provide:
- global modal behavior
- all form states
- keyboard accessibility
- graceful submission feedback

## `Home3DStage.jsx`
Must provide:
- sticky blueprint viewport
- progress tracker
- staged visual labels
- center safe zone

## `Story3DStage.jsx`
Must provide:
- sticky route/flight path viewport
- progress tracker
- milestone docking labels
- center safe zone

---

## 19. Motion Guidance
Motion should be subtle and structural.

Good uses:
- opacity changes
- transform shifts
- progress line updates
- card fade/slide transitions
- sticky choreography

Avoid:
- excessive bouncing
- long easing chains
- distracting loop animations
- motion that harms readability

---

## 20. Definition of Done (Phase 1)
Phase 1 is considered complete only when:
- both routes work
- global booking modal works
- GAS submission flow is implemented
- all four modal states are handled
- blueprint placeholders are scroll-aware and sticky
- layout is responsive
- real content is used
- no 3D packages are added
- styling consistently uses design tokens
- future Phase 2 swap-in can happen without page restructure
