# HOMEPAGE_SCROLL_JOURNEY_ASSET_LIST.md
# Kinetix Lab — Homepage Scroll Journey Asset List

## 1. Purpose
This document defines the required and optional assets for the homepage scroll journey.

It is intended to help with:
- Blender MCP production planning
- 3D scene organization
- future export planning
- implementation prioritization
- scope control

This file separates:
- hero assets
- secondary assets
- decorative assets
- optional future assets
- technical preparation notes

---

## 2. Asset Philosophy
The homepage scene should feel rich because of:
- strong composition
- good lighting
- realistic materials
- a few intentional hero objects

Not because of:
- too many props
- clutter
- random decorative detail

### Rule
Prefer fewer, better assets.

---

## 3. Asset Priority Levels
Use three priority tiers:

### Tier A — Must Have
Essential to the homepage concept.

### Tier B — Should Have
Strongly recommended for realism and scene quality.

### Tier C — Nice to Have
Optional assets only if they improve the scene without adding clutter.

---

## 4. Tier A — Must-Have Assets

## 4.1 Room Shell
### Purpose
Defines the environment and supports lighting.

### Contents
- main walls
- floor
- window openings or light entry structure
- simplified architectural background surfaces

### Notes
The shell should be believable, minimal, and clean.

---

## 4.2 Hero Desk
### Purpose
Main physical anchor of the scene.

### Requirements
- premium proportions
- realistic wood material
- broad enough surface for staging
- strong silhouette from main camera angle

### Notes
This is one of the most important assets in the whole scene.

---

## 4.3 Laptop
### Purpose
Primary hero product device.

### Requirements
- realistic modern laptop proportions
- clean metal body
- screen surface
- hinge area
- keyboard/trackpad suggestion if visible

### Notes
Must be suitable for close and medium-close hero views.

---

## 4.4 Phone
### Purpose
Secondary hero device proving multi-device output.

### Requirements
- realistic smartphone form
- screen plane
- refined glass/metal response
- clear silhouette

### Notes
Should feel intentional, not like an afterthought.

---

## 4.5 Blueprint Grid / Wireframe Support Elements
### Purpose
Enable Stage 01 blueprint identity.

### Contents
- perspective grid
- line guides
- measurement-like bars or frame lines
- optional spatial helper outlines

### Notes
These may be CSS, shader, 2D overlay, or 3D helper objects depending on implementation path.

---

## 4.6 Floating Product Panel A
### Purpose
Primary breakout showcase panel.

### Requirements
- browser frame or dashboard-style panel
- clean proportions
- screen-ready surface
- compositional compatibility with laptop

### Notes
One strong panel is better than several weak ones.

---

## 5. Tier B — Should-Have Assets

## 5.1 Floating Product Panel B
### Purpose
Secondary floating UI panel for depth and product storytelling.

### Notes
Can be:
- browser frame
- dashboard card
- project panel
- mobile UI card

---

## 5.2 Notebook / Sketchbook
### Purpose
Adds realism and founder-studio atmosphere.

### Notes
Should remain subtle and not distract from devices.

---

## 5.3 Books / Reference Stack
### Purpose
Adds lived-in credibility and visual grounding.

### Notes
Use sparingly.

---

## 5.4 Plant
### Purpose
Softens the technical scene and adds warmth.

### Notes
One well-placed plant is enough.

---

## 5.5 Shelving / Background Storage
### Purpose
Helps define the workspace as a real interior.

### Notes
Must remain simple and background-level.

---

## 5.6 Wall Decor / Pinboard / Reference Board
### Purpose
Suggests process and visual thinking.

### Notes
Should be subtle and not content-heavy.

---

## 5.7 Chair
### Purpose
Adds realism and implied human presence.

### Notes
Optional in direct hero composition, but useful if tastefully framed.

---

## 6. Tier C — Nice-to-Have Assets

## 6.1 Tablet
### Purpose
Additional device for broader product staging.

### Rule
Only include if composition clearly benefits.

---

## 6.2 Desk Accessories
Examples:
- pen
- small tray
- charging pad
- headphones
- slim desk object

### Rule
Use only if they improve realism without visual noise.

---

## 6.3 Additional Floating UI Cards
Examples:
- service card
- metric dashboard tile
- mobile preview tile
- system label frame

### Rule
Keep limited and composition-driven.

---

## 6.4 Ambient Architectural Details
Examples:
- window mullions
- subtle curtain/blind hint
- wall recess
- shelf lighting

### Rule
Secondary only.

---

## 7. Recommended Final Asset Set
A balanced recommended production set would be:

### Core Scene
- room shell
- desk
- laptop
- phone

### Supporting Scene
- one plant
- one notebook
- small book stack
- shelves or wall board

### Product Reveal
- floating browser frame A
- floating browser/mobile frame B
- blueprint grid and guide system

This is enough for a premium result without overbuilding.

---

## 8. Screen Content Assets
The device screens and floating panels will need visual content too.

## Required Screen Content Types
- laptop hero screen
- phone hero screen
- browser frame mock content
- optional dashboard or service UI panel

## Recommended Content Style
- premium dark/light product mockups
- minimal, believable UI
- modern web/product interface direction
- not overly detailed for first pass

### Notes
These can begin as still mockups and later become animated.

---

## 9. Material Asset Categories
The scene will need materials for:

- desk wood
- laptop metal
- device glass
- phone metal/frame
- wall paint/plaster
- floor material if visible
- shelf wood/metal
- notebook paper/cover
- plant leaves/pot
- glass or translucent floating UI shells
- blueprint emissive lines

---

## 10. Texture / Surface Requirements
Prioritize texture quality for the following:

### High Priority
- desk surface
- laptop finish
- screen glass
- phone glass/body
- floating panel surface quality

### Medium Priority
- walls
- floor
- notebook
- shelves

### Lower Priority
- far background decor
- hidden surfaces

---

## 11. Animation-Ready Asset Separation
Assets should be separated according to likely animation behavior.

## Separate Objects Recommended
- laptop body
- laptop screen lid if needed
- phone
- floating panel A
- floating panel B
- blueprint line helpers
- desk
- plant
- notebook
- any UI breakout shells

### Reason
This makes it easier to:
- fade by stage
- move independently
- optimize by asset group
- export selectively

---

## 12. Naming Convention
Use a consistent naming system.

### Suggested Prefix
`HJ_` for Home Journey

### Examples
```text
HJ_Room_Wall_Main
HJ_Room_Window_Main
HJ_Desk_Main
HJ_Laptop_Main
HJ_Phone_Main
HJ_Notebook_01
HJ_Books_Stack_01
HJ_Plant_01
HJ_UI_BrowserFrame_A
HJ_UI_BrowserFrame_B
HJ_UI_MobileCard_A
HJ_Grid_Main
HJ_GuideLines_A
```

---

## 13. Collection Structure Recommendation
Suggested Blender grouping:

```text
HomeJourney
├── HJ_Room
├── HJ_Furniture
├── HJ_Devices
├── HJ_UI_Floating
├── HJ_Props
├── HJ_BlueprintHelpers
├── HJ_Lighting
└── HJ_Cameras
```

---

## 14. Asset-Level Realism Priorities
Spend the most production effort on:

1. desk
2. laptop
3. phone
4. floating product panel A
5. room lighting response
6. nearest supporting props

Spend the least effort on:
- far background items
- hidden shelf details
- tiny decorative clutter

---

## 15. Export Planning
If future web use is expected, prepare for multiple versions where possible.

### Suggested Variants
- hero/high-detail version
- optimized web-friendly version
- placeholder/static render option

### Especially Useful For
- laptop
- phone
- floating panels
- room shell

---

## 16. Asset Checklist

## Tier A Checklist
- [ ] room shell
- [ ] desk
- [ ] laptop
- [ ] phone
- [ ] blueprint grid system
- [ ] floating product panel A

## Tier B Checklist
- [ ] floating product panel B
- [ ] notebook
- [ ] book stack
- [ ] plant
- [ ] shelving or wall detail
- [ ] wall board / decor
- [ ] chair optional

## Screen Content Checklist
- [ ] laptop screen mockup
- [ ] phone screen mockup
- [ ] browser frame content
- [ ] optional dashboard/service content

---

## 17. Asset Risk Control
To avoid scope creep:

### Do Not Overbuild
- too many props
- too many floating UI cards
- too many device types
- highly detailed background architecture
- unnecessary decorative objects

### Keep Focus On
- storytelling
- hero composition
- realism in a few key surfaces
- stage transitions

---

## 18. Placeholder Equivalents for Phase 1
Before real 3D is built, these assets can be represented in simplified form:

### Placeholder Forms
- desk block
- laptop silhouette
- phone silhouette
- panel rectangles
- wireframe room edges
- grid lines

This lets development begin before full production is complete.

---

## 19. Success Criteria
The asset set is correct if:

- the scene feels premium without clutter
- hero devices clearly dominate
- the room supports the story but does not steal focus
- blueprint and materialized states are both possible
- product breakout feels believable
- the scene remains implementation-friendly

---

## 20. Final Asset Direction Summary
The homepage scene needs only a focused set of assets:

> a premium room shell, a strong desk, two hero devices, a few curated props, and a small number of floating product panels.

That is enough to tell the full Kinetix Lab story:
- structure
- craft
- product
- invitation
