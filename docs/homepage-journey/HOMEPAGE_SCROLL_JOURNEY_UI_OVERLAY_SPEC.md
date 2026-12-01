# HOMEPAGE_SCROLL_JOURNEY_UI_OVERLAY_SPEC.md
# Kinetix Lab — Homepage Scroll Journey UI Overlay Specification

## 1. Purpose
This document defines the HTML/CSS overlay layer that sits above or alongside the homepage 3D scroll journey.

It exists to ensure:
- readability
- layout consistency
- accessibility
- responsive behavior
- clear division between 3D content and interface content

This file should be used together with:
- `HOMEPAGE_SCROLL_JOURNEY_OVERVIEW.md`
- `HOMEPAGE_SCROLL_JOURNEY_STORYBOARD.md`
- `HOMEPAGE_SCROLL_JOURNEY_3D_SCENE_BRIEF.md`
- `HOMEPAGE_SCROLL_JOURNEY_TECHNICAL_HANDOFF.md`

---

## 2. Core Principle
The 3D scene creates mood, depth, and narrative.
The HTML overlay delivers clarity, messaging, and action.

### Rule
If content must be:
- easily readable
- selectable
- accessible
- SEO-relevant
- responsive
- interactive in a standard web sense

it should remain in HTML/CSS, not be baked into 3D.

---

## 3. Overlay Content Types
The homepage overlay should include only the content that benefits from web-native rendering.

## Required Overlay Elements
- primary headline
- supporting paragraph
- primary CTA
- secondary CTA or text link
- optional service chips / capability tags
- optional small stage label or intro microcopy

## Optional Overlay Elements
- progress indicator
- small decorative system label
- subtle metadata tag
- “scroll to explore” cue
- small trust or positioning statement

---

## 4. Recommended Overlay Structure
The homepage hero should use a layered overlay system.

### Suggested Structure
```text
Homepage Hero
├── Scene Layer
│   ├── 3D scene or placeholder visual
│   └── decorative blueprint/HUD layer
├── Overlay Layer
│   ├── Top utility row (optional)
│   ├── Main copy block
│   ├── CTA row
│   ├── Service chips / category tags
│   └── Small progress or micro-label
```

---

## 5. Main Copy Block
The main copy block is the most important overlay unit.

## Purpose
It explains the brand and anchors the visual narrative.

## Recommended Contents
- short eyebrow or micro-label
- 1 strong headline
- 1 supporting paragraph
- 1 primary CTA
- optional 1 secondary CTA

### Example Structure
```text
[Kinetix Lab / Digital Systems Studio]

From blueprint thinking
to polished digital products.

Interactive websites, AI automations, and MVPs
built with technical clarity and visual craft.

[Reserve a 1-on-1 Chat] [Explore Work]
```

---

## 6. Copy Block Positioning
The main copy should be placed where it remains readable through all 4 stages.

## Desktop Recommendation
- left side or left-center
- vertically centered or slightly above center
- never flush to extreme screen edge
- preserve breathing room from navbar and viewport edges

### Good Positioning Goals
- does not block hero devices
- does not fight with floating product panels
- remains readable in both blueprint and warm materialized stages

---

## 7. CTA Row
CTAs should feel integrated into the scene, but remain native UI elements.

## CTA Recommendations
### Primary CTA
Use for:
- booking
- contact
- consultation
- “Reserve a 1-on-1 Chat”

### Secondary CTA
Use for:
- explore work
- read story
- see process

## CTA Styling Direction
- premium, clean, modern
- subtle glass, soft fill, or warm accent acceptable
- avoid overly trendy giant gradients
- must remain readable over varying scene brightness

---

## 8. Service Chips / Capability Tags
These are small supporting overlays that reinforce what Kinetix Lab does.

## Suggested Examples
- Interactive Websites
- AI Automations
- Full-Stack MVPs
- UI Systems
- Product Prototypes

## Rules
- keep short
- use 3–5 maximum
- do not overwhelm the hero
- treat as supporting metadata, not primary content
- can fade in stronger during Stage 03

---

## 9. Micro-Label / Eyebrow Text
A small line above the main headline can help anchor the message.

## Examples
- Kinetix Lab
- Founder-led Digital Studio
- Design + Engineering
- Systems to Products

## Role
This helps frame the story before the headline does the main work.

---

## 10. Stage-Based Overlay Behavior

## Stage 01 — Blueprint
### Overlay Behavior
- headline visible early
- eyebrow visible
- paragraph may be shorter or lower-emphasis
- CTA present but restrained
- optional “system” micro-labels can complement the blueprint mood

### Visual Tone
- more technical
- more restrained
- calm confidence

---

## Stage 02 — Materialization
### Overlay Behavior
- paragraph gains clarity
- CTA becomes more inviting
- copy block can gain slightly stronger backing/glass treatment
- stage feels more human and tangible

### Visual Tone
- transition from technical to premium
- more warmth
- more emotional accessibility

---

## Stage 03 — Product Activation
### Overlay Behavior
- service chips become more visible
- CTA stronger
- supporting copy can explicitly reference deliverables
- any side labels or floating tag overlays should be clearest here

### Visual Tone
- product-focused
- capability-driven
- proof-oriented

---

## Stage 04 — Final Confidence
### Overlay Behavior
- copy reaches maximum readability
- CTA strongest
- chips remain but may simplify
- all overlay hierarchy should feel most resolved here

### Visual Tone
- clear
- calm
- inviting
- premium

---

## 11. Background Support Behind Text
Depending on the scene brightness, the copy may need a subtle support surface.

## Recommended Support Treatments
- soft translucent glass panel
- blurred dark neutral backing
- gentle gradient fade behind text
- localized vignette behind copy area

## Rule
This backing should:
- improve readability
- feel integrated
- remain subtle
- not become a giant intrusive card unless intentionally part of the design

---

## 12. Overlay Styling Direction
The overlay should visually match the scene identity.

## Desired Characteristics
- premium
- calm
- refined
- minimal
- modern
- slightly cinematic

## Avoid
- loud neon UI
- gaming HUD clutter
- bulky enterprise dashboard look
- overly thick borders everywhere
- excessive glassmorphism for no reason

---

## 13. Typography Rules
Typography should do a lot of the premium work.

## Headline
- clear, elegant, modern
- strong enough to anchor the scene
- not too long
- line breaks should be intentional

## Paragraph
- concise
- readable
- not too wide
- supports, does not compete with headline

## Chips / Labels
- compact
- high contrast
- simple and disciplined

---

## 14. Overlay Hierarchy
The overlay should always preserve hierarchy in this order:

1. headline
2. CTA
3. supporting paragraph
4. service chips
5. decorative micro-labels
6. progress indicators or ornamental text

### Important
Decorative overlays must never compete with the headline.

---

## 15. Recommended Desktop Layout Zones

### Zone A — Main Narrative Zone
- left third to left-center
- headline + paragraph + CTA
- visually protected area

### Zone B — Hero Device Zone
- center-right
- laptop, phone, key floating UI
- strongest 3D identity

### Zone C — Ambient Support Zone
- top corners / lower corners / far-right edges
- decorative labels
- metadata
- subtle progress cues

---

## 16. Floating Overlay Labels vs 3D Floating Panels
These should be treated differently.

## HTML Floating Overlay Labels
Use for:
- capability chips
- small descriptors
- UI-safe labels
- stage cues

## 3D Floating Panels
Use for:
- product showcases
- browser frame objects
- mobile UI surfaces
- visual proof objects

### Rule
Readable words that matter should usually stay in HTML.
Spatial visual objects can be 3D.

---

## 17. Progress Indicator Option
A subtle scroll journey indicator can help reinforce the narrative.

## Possible Formats
- thin segmented line
- stage dots
- small vertical progress marker
- minimal bottom timeline

## Rule
Keep it quiet.
It should support orientation, not steal focus.

---

## 18. Motion Rules for Overlay
The overlay should move less than the 3D scene.

## Good Motion
- gentle fade
- slight slide-in
- subtle opacity shift
- small translation between stages

## Avoid
- big bouncing text
- aggressive per-letter animation
- too many independent moving labels
- motion that makes reading harder

---

## 19. Responsive Rules

## Desktop
- full copy block
- service chips visible
- possible secondary CTA
- subtle progress indicator allowed

## Tablet
- simplify chips
- tighten copy width
- reduce decorative labels
- preserve primary CTA and headline first

## Mobile
- strongest focus on headline, paragraph, primary CTA
- chips reduced or stacked simply
- decorative overlays heavily reduced
- 3D scene must yield to readability

---

## 20. Accessibility Rules
The overlay must remain accessible regardless of scene complexity.

### Requirements
- sufficient color contrast
- buttons remain obvious
- text remains selectable
- keyboard navigation preserved
- overlay content should not depend on 3D to be understood
- critical messaging should never be image-only

---

## 21. Suggested Overlay Component Breakdown
Possible React structure:

```text
Home3DStage
├── HomeSceneVisual
├── HomeOverlay
│   ├── HomeEyebrow
│   ├── HomeHeadline
│   ├── HomeParagraph
│   ├── HomeCTAGroup
│   ├── HomeServiceChips
│   └── HomeProgressIndicator
```

This makes future iteration easier.

---

## 22. Example Overlay Content Draft
This is only a directional example.

### Eyebrow
`Kinetix Lab — Design + Engineering`

### Headline
`From blueprint thinking to polished digital products.`

### Paragraph
`I build interactive websites, AI-powered workflows, and full-stack MVPs with a focus on clarity, motion, and modern user experience.`

### Primary CTA
`Reserve a 1-on-1 Chat`

### Secondary CTA
`Explore Work`

### Chips
- Interactive Websites
- AI Automations
- Full-Stack MVPs

---

## 23. Success Criteria
The UI overlay is successful if:

- the message is immediately understandable
- the copy remains readable throughout scroll
- CTA always feels reachable
- overlay and 3D scene feel intentionally composed together
- decorative labels enhance rather than distract
- mobile still feels premium and clear

---

## 24. Final Rule
The overlay is not decoration.
It is the part that turns the scene into a usable homepage.

The 3D scene earns attention.
The overlay converts that attention into understanding and action.
