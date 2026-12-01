# PHASE2_3D_HANDOFF.md — Future 3D Integration Notes

## Purpose
This file defines how Phase 1 CSS blueprint placeholders should later be replaced by real 3D scenes without restructuring the pages.

## Phase 1 Placeholder Components
- `src/components/placeholders/Home3DStage.jsx`
- `src/components/placeholders/Story3DStage.jsx`

These currently:
- preserve sticky viewport layout
- track scroll progress
- keep the center 45% clear
- provide HUD/readout overlays
- simulate future scene proportions

## Future Phase 2 Swap Strategy
When Phase 2 begins:
1. Keep the parent section structure unchanged
2. Replace CSS visual layers inside the stage viewport with:
   - a `<Canvas />` scene
   - 3D camera choreography tied to scroll progress
3. Preserve:
   - outer section height
   - sticky behavior
   - safe-zone composition
   - overlay text positioning
   - scroll progress state contract

## Home Scene Intent
Future visual:
- laptop / phone / UI breakout composition
- center-right dominant
- left narrative card remains readable
- scroll stages:
  1. blueprint
  2. materialization
  3. floating UI breakout

## Story Scene Intent
Future visual:
- flight path from HKG to YUL to Kinetix Lab
- station-style progress markers
- center route remains readable
- side milestone cards dock on trigger

## Important Rule
Do not redesign the page layout when integrating 3D.
Only replace the internal visual implementation of the placeholder stage.
