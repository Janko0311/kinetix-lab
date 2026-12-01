# HOMEPAGE_SCROLL_JOURNEY_TECHNICAL_HANDOFF.md
# Kinetix Lab — Homepage Scroll Journey Technical Handoff

## 1. Purpose
This document translates the homepage scroll journey into implementation rules.

It is intended for:
- React/Vite development
- placeholder scene construction
- future 3D integration
- scroll choreography planning
- performance and responsive decision-making

This file should help preserve the concept even before real 3D is added.

---

## 2. Current Phase Context
## Phase 1
Current implementation should use:
- React + Vite
- CSS-based placeholder scene blocks
- no Three.js / no React Three Fiber yet
- no heavy real-time 3D dependency
- scroll progress simulation through sticky sections and layered HTML/CSS

## Phase 2
Later implementation may replace internal placeholder visuals with:
- Three.js
- React Three Fiber
- scroll-linked camera progression
- real 3D asset loading
- material/lighting transitions

### Important Rule
The page structure should not be redesigned in Phase 2.
Only the **inside of the stage viewport** should be replaced.

---

## 3. Recommended File Mapping
Suggested component/doc relationship:

```text
docs/homepage-journey/
├── HOMEPAGE_SCROLL_JOURNEY_OVERVIEW.md
├── HOMEPAGE_SCROLL_JOURNEY_STORYBOARD.md
├── HOMEPAGE_SCROLL_JOURNEY_3D_SCENE_BRIEF.md
└── HOMEPAGE_SCROLL_JOURNEY_TECHNICAL_HANDOFF.md

src/
├── components/
│   └── placeholders/
│       └── Home3DStage.jsx
├── pages/
│   └── Home.jsx
```

---

## 4. Structural Contract
The homepage journey should use a long scroll section with a sticky scene viewport.

### Recommended Structure
- parent section height: `220vh` to `300vh`
- sticky viewport inside parent
- viewport height: approximately `100vh` minus navbar offset
- internal layers:
  - background scene layer
  - decorative grid/HUD layer
  - 3D placeholder or future canvas layer
  - HTML overlay layer
  - CTA/content layer

### Key Rule
The sticky scene is the narrative container.
Scroll progress drives state changes inside it.

---

## 5. Scroll Progress Contract
A normalized scroll progress value should be calculated:

- `0.0` = section just begins
- `1.0` = section fully completed

### Suggested Stage Thresholds
```text
0.00 – 0.22 = Stage 01 Blueprint
0.22 – 0.50 = Stage 02 Materialization
0.50 – 0.78 = Stage 03 Product Activation
0.78 – 1.00 = Stage 04 Final Confidence / CTA
```

### Implementation Note
Use a clamped normalized value based on:
- section bounding rect
- viewport height
- distance traveled through sticky section

---

## 6. Placeholder-to-3D Swap Rule
The placeholder component should already preserve:
- section height
- sticky viewport dimensions
- left/right content zones
- center safe zone
- stage labels / progress mapping
- scroll state logic

### Phase 2 Replacement Strategy
Keep:
- `Home3DStage.jsx` public contract
- sticky wrapper
- safe-zone logic
- overlay structure

Replace only:
- internal CSS shapes
- mock wireframe/device blocks
with:
- real 3D canvas
- actual camera motion
- scene transitions

This avoids major layout rework later.

---

## 7. Layout Safe Zones
Because the homepage combines 3D and readable UI, the viewport needs intentional safe zones.

## Desktop Rule
Preserve a readable content zone that remains visually calmer than the hero object area.

### Recommended Composition
- left side: main textual narrative zone
- center/right: hero devices and spatial scene
- central area: partially protected from clutter
- far background: okay for decorative spatial information

### Safe-Zone Principle
Do not allow:
- bright floating UI behind main headline
- excessive detail behind buttons
- moving objects to cross readable copy too aggressively

---

## 8. Suggested Layer Hierarchy
Use a predictable render order:

### Layer 1
Background gradient / atmosphere

### Layer 2
Blueprint grid / perspective lines / decorative HUD

### Layer 3
3D placeholder or future 3D canvas

### Layer 4
Floating labels / stage readouts / decorative chips

### Layer 5
Main HTML copy block and CTA

This hierarchy should remain consistent through all stages.

---

## 9. State Behavior Rules

## Stage 01 — Blueprint
### Visual Logic
- linework strongest
- dark background
- abstract device framing
- minimal material realism

### UI Logic
- headline introduced
- supporting message restrained
- CTA available but not dominant

---

## Stage 02 — Materialization
### Visual Logic
- linework reduces
- solid forms emerge
- lighting warms
- desk/devices gain realism

### UI Logic
- copy panel becomes stronger
- supporting explanation more visible
- service hints may begin appearing

---

## Stage 03 — Product Activation
### Visual Logic
- device screens activate
- floating panels emerge
- strongest product identity appears

### UI Logic
- service categories become clearer
- CTA becomes more inviting
- supporting value proposition reaches peak clarity

---

## Stage 04 — Final Confidence
### Visual Logic
- final balanced composition
- floating elements settle
- no additional complexity introduced

### UI Logic
- strongest CTA state
- best readability
- calm final frame

---

## 10. Camera Contract for Future 3D
Even before implementing real 3D, define the intended camera behavior.

### Camera Motion
- slow forward push throughout section
- subtle reframing toward hero devices
- minimal lateral drift
- strongest compositional lock near final stage

### Avoid
- orbit-heavy motion
- flashy spins
- aggressive zooms
- camera behavior that competes with scrolling

The scroll should feel like a reveal, not a rollercoaster.

---

## 11. Future Scene State Inputs
When real 3D is added later, the scene should support a small number of explicit state variables.

### Recommended Inputs
- `progress` → normalized scroll value
- `stage` → blueprint / build / activation / final
- `blueprintOpacity`
- `materialReveal`
- `uiBreakoutAmount`
- `cameraLerp`
- `lightWarmth`

This helps keep implementation clean and readable.

---

## 12. HTML Overlay Rules
The homepage must keep important readable content in HTML.

### Must Remain HTML
- headline
- subheading
- supporting paragraph
- CTA buttons
- accessibility-critical labels
- navigation-linked prompts

### May Be 3D or Decorative
- ambient labels
- floating panel shells
- decorative chips
- background readouts
- non-essential interface ornaments

This division is important for:
- accessibility
- responsiveness
- SEO
- maintainability

---

## 13. Responsive Rules
Desktop and mobile should preserve the same narrative but not the same complexity.

## Desktop
- full 4-stage experience
- hero desk/device composition
- multiple depth layers possible
- one or two floating product frames okay

## Tablet
- reduce floating elements
- simplify side props
- keep stronger crop on devices
- maintain textual clarity

## Mobile
- prioritize readability over spectacle
- use tighter scene crop
- reduce or remove some floating breakout elements
- maintain stage identity through lighting and composition, not complexity

---

## 14. Performance Rules
The homepage should feel premium without becoming fragile.

### General Rules
- avoid excessive simultaneous motion
- limit total number of hero animated objects
- prioritize smooth scroll-linked transitions
- preserve fast first render in Phase 1
- in Phase 2, optimize assets and lazy-load carefully

### If Real 3D Is Added Later
- keep hero geometry count controlled
- compress textures
- bake what can be baked
- minimize real-time expensive effects
- use lighting and composition more than brute-force complexity

---

## 15. Placeholder Implementation Guidance
The Phase 1 CSS placeholder should communicate the final intent clearly enough that later 3D integration feels like a swap, not a redesign.

### Placeholder Should Include
- blueprint grid
- wireframe device blocks
- safe zone
- labeled progress indicators
- area reserved for laptop / phone / floating panels
- subtle staged visual changes based on scroll

### Placeholder Should Avoid
- random abstract shapes with no narrative meaning
- overly decorative particles
- motion that has no future equivalent in 3D

---

## 16. Recommended React State Shape
A simple implementation could use:

```js
{
  progress: 0.0,
  stage: 'blueprint',
  isMobile: false
}
```

A more advanced version later could derive:

```js
{
  progress,
  stage,
  blueprintOpacity,
  materialReveal,
  panelReveal,
  ctaIntensity
}
```

---

## 17. Example Stage Resolver
Example logic:

```js
function getHomeStage(progress) {
  if (progress < 0.22) return 'blueprint';
  if (progress < 0.50) return 'materialization';
  if (progress < 0.78) return 'activation';
  return 'final';
}
```

---

## 18. Example Scroll Progress Calculation
Example reference logic:

```js
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function getSectionProgress(element) {
  if (!element) return 0;

  const rect = element.getBoundingClientRect();
  const total = rect.height - window.innerHeight;
  const traveled = Math.min(Math.max(-rect.top, 0), total);

  return total > 0 ? clamp(traveled / total) : 0;
}
```

---

## 19. Future Blender-to-Web Object Planning
When assets are created, the scene should separate objects by function.

### Recommended Future Export Groups
- room shell
- desk
- laptop
- phone
- props
- floating UI panels
- blueprint helper objects
- light proxies if needed

This makes it easier to:
- animate selectively
- optimize selectively
- hide/reveal by stage
- replace materials cleanly

---

## 20. Mobile Fallback Strategy
If future real-time 3D becomes too heavy on some devices:

### Fallback Options
1. static rendered image sequence
2. lightweight video or sprite-based hero
3. reduced 3D scene with fewer assets
4. pure CSS/HTML fallback retaining storyboard logic

The narrative should survive even if rendering complexity changes.

---

## 21. Testing Checklist
Before considering the section stable, verify:

- [ ] sticky behavior feels smooth
- [ ] scroll progress maps correctly
- [ ] text remains readable at all stages
- [ ] no layer collision breaks CTA clarity
- [ ] composition works on large desktop
- [ ] composition degrades gracefully on tablet/mobile
- [ ] placeholder still communicates intended 3D future
- [ ] final state feels like a real hero frame, not a half-finished transition

---

## 22. Final Implementation Principle
The homepage journey should be implemented like a **controlled narrative system**, not a pile of effects.

The rules are:

- preserve clarity
- preserve hierarchy
- preserve stage meaning
- keep 3D in service of the story
- keep HTML in service of readability
- keep the future swap to real 3D straightforward

---

## 23. Final Handoff Summary
This homepage section should function as:

> a sticky scroll-driven visual progression from blueprint logic to product reality, with HTML readability preserved and future 3D integration planned from the start.

That is the technical contract to maintain.
