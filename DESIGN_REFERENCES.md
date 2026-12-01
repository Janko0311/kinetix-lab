# DESIGN_REFERENCES.md — Spatial & Scroll Choreography Benchmarks

> Agent Instruction:
> You may inspect the referenced websites for layout pacing and structural ideas. Because WebGL scenes are not reliably inspectable via text-based browsing, treat the breakdowns below as the source of truth for implementation decisions in Phase 1.

---

## 1. Overall Kinetix Lab Visual Direction
Kinetix Lab should feel like a hybrid of:
- **technical blueprint interface**
- **glassmorphic premium product site**
- **founder-led personal studio**

The design should communicate:
- precision
- spatial thinking
- systems mindset
- motion readiness
- future-facing execution

This is not a loud “creative agency” site.
It is a controlled, elegant, technical environment.

---

## 2. Reference 01 — MyTech Upgrade
### URL
https://mytechupgrade.com

### Core Concept
**Spatial Push-In & Screen Breakout**

### Visual Breakdown
1. The page begins with a grounded physical scene
2. A large glass copy card sits on the left
3. The camera pushes inward as scroll progresses
4. Interface panels appear to emerge from device screens
5. The left copy panel remains readable while the right visual zone becomes more dynamic

### What Kinetix Lab Adapts
For `Home3DStage.jsx`:
- reserve the center-right 55% of the sticky viewport for the future 3D object
- place a left-side glass narrative card at roughly 35–40% width
- use three progress states:
  1. `01 Wireframe Blueprint`
  2. `02 Hardware Materialization`
  3. `03 Floating UI Breakout`

### Phase 1 Placeholder Translation
Because real 3D is locked:
- render blueprint grid planes
- add corner guides and HUD labels
- animate the narrative card opacity or border glow across progress states
- suggest “emergence” using layered CSS panels instead of actual 3D meshes

### Implementation Intent
The home hero should feel like:
- a technical stage under construction
- visually premium even before Phase 2
- structurally ready for a future model swap

---

## 3. Reference 02 — Eightythree Design
### URL
https://www.eightythree-design.de/

### Core Concept
**Linear Route Journey & Milestone Docking**

### Visual Breakdown
1. Minimal dark background with wireframe depth
2. Strong edge-anchored progress/navigation system
3. Clear station-by-station progression
4. The viewport remains mostly uncluttered between milestones
5. Story cards appear only when progress reaches meaningful nodes

### What Kinetix Lab Adapts
For `Story3DStage.jsx`:
- implement a sticky route HUD
- map the journey as:
  1. `01 TAKEOFF: HKG (HSUHK)`
  2. `02 CRUISING: YUL (Concordia Exchange)`
  3. `03 LANDING: Kinetix Lab`
- keep the center area visually open for the future route animation
- dock supporting text cards outside the central path

### Phase 1 Placeholder Translation
Because real 3D is locked:
- use glowing route lines
- place milestone nodes along a clean trajectory
- add monospace progress labels
- reveal or emphasize milestone cards based on scroll range

---

## 4. Mandatory Composition Rules
These rules apply to all placeholder sections.

### Safe Zone
Keep the center 45% of the sticky viewport clear of dense text blocks.

### Left / Right Balance
- narrative content should anchor to the sides
- central zone should imply future depth
- visual hierarchy should guide the eye without clutter

### Technical HUD Layer
Blueprint stages should include some or all of:
- coordinate labels
- progress percentage
- scene mode label
- stage identifier
- subtle grid markings
- route nodes
- corner crosshair details

Do not let HUD styling overpower primary copy.

---

## 5. Animation Principles
Animation in Phase 1 should be structural, not decorative.

### Good
- subtle opacity shifts
- slight transform movement
- border glow changes
- progress line growth
- section state changes tied to scroll

### Avoid
- unnecessary parallax stacks
- cinematic animation that implies real 3D
- exaggerated floating effects
- high-frequency motion noise

---

## 6. Homepage Choreography
### Hero Layout Intent
- left: messaging and CTA
- right/center-right: blueprint viewport
- sticky section should feel spacious
- user should immediately understand there is a future interactive visual slot

### Suggested Progress Mapping
- `0.00–0.33` → wireframe planning mode
- `0.34–0.66` → materialization / structure formation
- `0.67–1.00` → UI breakout / applied product layer

---

## 7. Story Page Choreography
### Story Layout Intent
- sticky technical route panel
- timeline text outside central route corridor
- milestones should feel earned, not dumped all at once

### Suggested Progress Mapping
- `0.00–0.33` → HSUHK / foundation
- `0.34–0.66` → Concordia / expansion
- `0.67–1.00` → Kinetix Lab / launch

---

## 8. Interaction Hierarchy
The site should communicate in this order:

1. What Kinetix Lab is
2. What Janko builds
3. Why his work is credible
4. Why his story matters
5. How to start a conversation

All visual choreography should support this order.
