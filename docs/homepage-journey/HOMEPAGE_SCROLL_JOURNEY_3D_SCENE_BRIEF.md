# HOMEPAGE_SCROLL_JOURNEY_3D_SCENE_BRIEF.md
# Kinetix Lab — Homepage Scroll Journey 3D Scene Brief

## 1. Purpose
This document defines the 3D scene that supports the homepage scroll journey.

It is intended for:
- Blender MCP
- 3D scene planning
- asset production
- future real-time implementation

This file focuses specifically on:
- what the homepage 3D environment should contain
- what level of realism it should target
- what objects are required
- how the scene should behave during scroll stages

---

## 2. Scene Concept
The homepage scene should be a **premium modern workspace** that symbolically represents the Kinetix Lab build process.

It should begin with a blueprint-like system version of itself and gradually become a realistic, well-lit environment featuring:
- a desk
- a laptop
- a phone
- curated workspace props
- architectural depth
- floating UI/product surfaces

The scene should not feel like a random office.
It should feel like a **designed founder studio environment**.

---

## 3. Visual Identity of the Scene
The scene should blend three identities:

### A. Technical Blueprint Space
- linework
- guides
- wireframe spatial structure
- clean perspective geometry
- engineered mood

### B. Premium Interior Visualization
- natural materials
- realistic lighting
- warm daylight
- clean modern architecture
- believable depth and reflections

### C. Product Showcase Set
- hero devices
- active screens
- floating UI cards
- polished spatial composition
- clear device-centric storytelling

---

## 4. Realism Target
The realism target should be:

- high-end product visualization
- premium interior render quality
- realistic material response
- believable scale and lighting
- clean enough for close and medium-close shots

### The scene should feel closer to:
- an architecture/interior visualization
- a premium product-commercial render
- a modern creative studio showcase

### The scene should not feel like:
- stylized low-poly art
- cartoon rendering
- cluttered stock-office imagery
- generic CGI with no taste

---

## 5. Main Scene Components
The 3D scene should be built around a few highly intentional elements.

## 5.1 Hero Assets
These are the most important objects:

- hero desk
- laptop
- phone
- one or two floating product/browser frames
- room shell with window/light direction

These should receive the most attention in:
- modeling
- materials
- lighting
- silhouette
- composition

---

## 5.2 Secondary Assets
These support realism and scale:

- notebook or sketchbook
- books
- shelf elements
- plant(s)
- minimal table accessories
- wall art / board / pinned references
- optional chair silhouettes
- optional tablet if composition benefits

Secondary props should enhance the scene without creating clutter.

---

## 5.3 Architectural Shell
The room should be simple, premium, and believable.

### Recommended Features
- large window area or strong natural light source
- clean wall planes
- subtle shelving or design-studio cues
- wide table or central desk composition
- enough spatial depth to support camera progression

### Avoid
- too many rooms
- complicated floor plan
- excessive furniture
- unrealistic decorative clutter

---

## 6. Hero Device Direction

## 6.1 Laptop
The laptop is one of the primary hero objects.

### Requirements
- realistic modern proportions
- premium aluminum-like body
- refined hinge area
- dark or neutral screen bezel
- realistic keyboard impression if visible
- screen plane ready for future animated UI or textured browser content

### Priority
Very high.
The laptop should feel tangible and premium.

---

## 6.2 Phone
The phone should support the multi-device product story.

### Requirements
- realistic modern smartphone proportions
- clean glass and metal response
- readable silhouette at medium distance
- screen plane prepared for future product display
- placed naturally near laptop or slightly offset for composition

### Role
The phone proves responsive product thinking and modern digital delivery.

---

## 6.3 Optional Tablet
Only include if it improves the composition.
Do not add it by default if it creates clutter.

---

## 7. Desk Direction
The desk should be:
- wide enough for staging
- materially rich
- realistic
- premium
- visually warm

### Material Recommendation
- warm natural wood
- believable grain
- subtle roughness variation
- not too glossy
- not too rustic

### Importance
The desk is the main grounding plane of the scene.
It helps the transition from blueprint abstraction into material reality.

---

## 8. Floating Product UI Elements
The homepage scene should eventually reveal product-oriented floating elements.

### These may include
- browser frame panels
- mobile UI panels
- dashboard cards
- feature callout tiles
- framed product screens

### Rules
- use only a few hero panels
- each panel should have a clear purpose
- composition should remain controlled
- panels should feel like an extension of the device ecosystem, not random objects

### Role in Story
These floating elements visually explain:
- interactive websites
- digital systems
- interface design
- multi-device product output

---

## 9. Blueprint / Wireframe Mode Requirements
The homepage journey begins in blueprint mode, so the same scene must support two visual states:

### State A — Blueprint
- outlines / wireframes
- perspective guides
- measurement-like line language
- minimal shaded mass
- dark background
- technical look

### State B — Materialized
- realistic surfaces
- full lighting
- depth and atmosphere
- tangible props
- premium product-commercial feel

This means the 3D scene should be built with transitions in mind.

---

## 10. Lighting Direction
Lighting is one of the most important identity-defining parts of the homepage scene.

## 10.1 Lighting Goal
The final scene should feel:
- warm
- soft
- premium
- natural
- architectural
- cinematic but believable

### Suggested Lighting Mood
- daylight entering from one side
- gentle interior shadowing
- warm sunlit desk highlights
- realistic ambient fill
- balanced contrast so overlays remain readable

---

## 10.2 Blueprint Lighting
In blueprint mode:
- cooler tone
- lower warmth
- more abstract/digital feeling
- edge highlights more important than material realism

---

## 10.3 Materialized Lighting
In the fully realized stage:
- warm sunlight
- realistic shadow softness
- device reflections visible
- wood and glass materials should read beautifully
- final composition should feel inviting and premium

---

## 11. Camera Direction
The scene should be built for a controlled cinematic camera move.

### Recommended Camera Feel
- slow push-in
- slight reframing toward hero devices
- elegant, stable composition
- enough parallax to feel spatial

### Avoid
- extreme camera swings
- dramatic orbiting
- anything that feels like a game free-camera

The scene should feel directed, not exploratory.

---

## 12. Scene Layout Recommendation
A strong layout would be:

### Foreground / Midground Structure
- desk dominates the lower-middle area
- laptop placed slightly off-center as hero
- phone nearby as secondary device
- selected props around them

### Background
- clean interior walls
- windows or daylight source
- subtle shelves / decor
- enough negative space for depth

### Side Zones
- safe spaces for HTML overlays
- floating UI should not block core copy areas

---

## 13. Modeling Priorities
Spend the most effort on:

1. laptop
2. phone
3. desk
4. floating UI frame objects
5. room lighting response
6. key props nearest the camera

Spend less effort on:
- far background decor
- hidden surfaces
- overly detailed secondary objects

---

## 14. Material Priorities
The most important materials are:

- desk wood
- laptop metal
- screen glass
- phone glass/metal
- room floor if visible
- translucent or glassy floating panels if used
- blueprint emissive linework for early stages

These materials define the premium quality of the scene.

---

## 15. Scale and Proportion Rules
The scene must feel architecturally believable.

### Requirements
- accurate desk height and depth
- realistic laptop and phone scale
- props must not feel oversized or miniature
- room should feel spacious but not empty
- devices should clearly dominate the visual story

---

## 16. Blender Collection Structure
Recommended organization:

```text
Scene
├── HomeJourney_Room
│   ├── Walls
│   ├── Windows
│   ├── Shelves
│   ├── BackgroundProps
├── HomeJourney_Furniture
│   ├── Desk
│   ├── Chair_Optional
├── HomeJourney_Devices
│   ├── Laptop
│   ├── Phone
│   ├── Tablet_Optional
├── HomeJourney_UI_Floating
│   ├── BrowserFrame_A
│   ├── BrowserFrame_B
│   ├── MobileUI_A
│   ├── DashboardCard_A
├── HomeJourney_Props
│   ├── Books
│   ├── Notebook
│   ├── Plant
│   ├── SmallDecor
├── HomeJourney_Lighting
│   ├── Sun
│   ├── Sky
│   ├── Fill
├── HomeJourney_Cameras
└── HomeJourney_Helpers
```

---

## 17. Naming Convention
Use clear object naming:

```text
HJ_Desk_Main
HJ_Laptop_Main
HJ_Phone_Main
HJ_UI_BrowserFrame_A
HJ_UI_MobileCard_A
HJ_Plant_Shelf_01
HJ_Book_Desk_01
HJ_Wall_Main
HJ_Window_Main
HJ_Sun_Key
HJ_Cam_Hero_Start
HJ_Cam_Hero_End
```

---

## 18. Recommended Stage-Specific Behavior

## Stage 01
- emphasis on wireframe state
- objects exist but are abstracted
- linework strongest
- materials mostly suppressed

## Stage 02
- desk and devices begin taking material form
- linework recedes
- lighting warms
- the room starts feeling real

## Stage 03
- devices become active focal points
- floating UI elements emerge
- scene communicates actual product output

## Stage 04
- final stable premium composition
- strongest lighting balance
- clearest hero arrangement
- best still-frame quality

---

## 19. Optimization Awareness
Even if this is a beauty-first scene, build with later implementation in mind.

### Good Practice
- separate hero objects cleanly
- keep floating UI as individual objects
- avoid destructive merges too early
- maintain usable pivots
- build with replaceable screen textures/materials
- allow for alternate lower-detail export if needed

---

## 20. Direct Blender MCP Prompt
Use this as a direct production prompt if needed:

```text
Create a premium modern workspace scene for a scroll-driven homepage experience. The scene should begin conceptually as a technical blueprint/wireframe environment and later transition into a realistic materialized interior. The environment should include a hero desk, a realistic modern laptop, a smartphone, selected minimal props, and a clean room shell with strong natural daylight. The final result should feel like a high-end product-commercial interior visualization.

The 3D scene must support four phases: blueprint, materialization, product activation, and final CTA composition. Prioritize realistic materials, believable scale, refined lighting, strong desk/device composition, and a few floating UI/product panels that can emerge later in the sequence. Keep the scene premium, minimal, cinematic, and implementation-aware.
```

---

## 21. Success Criteria
The 3D scene is successful if:

- it feels premium and believable
- it supports both blueprint and realistic states
- the desk and devices feel like true hero assets
- the lighting feels calm and architectural
- the scene helps explain Kinetix Lab’s product identity
- the final frame could stand alone as a high-quality hero visual

---

## 22. Final Reminder
This scene is not just background decoration.

It is a **spatial metaphor for the Kinetix Lab process**:
- structure
- build
- activation
- invitation

Every object should support that idea.
