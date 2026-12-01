# BLENDER_MCP_AIRPLANE_SCENE_GUIDE.md
# Kinetix Lab — Airplane Landing Scene Production Brief for Blender MCP

## 1. Purpose
This document guides Blender MCP to create a **high-realism cinematic airplane landing scene** for the Kinetix Lab project.

The scene should feel:
- premium
- realistic
- aviation-authentic
- cinematic
- polished enough to approach a **Microsoft Flight Simulator-inspired fidelity target**
- optimized enough to be usable later in a web/interactive context if needed

This brief focuses especially on:
1. the **aircraft**
2. the **runway + terrain environment**
3. **golden hour lighting**
4. **atmospheric fog**
5. **landing composition**

### Important Scope
- exterior only
- **no cabin interior required**
- landing gear visible and detailed
- windows should look believable from outside
- engines, wing surfaces, and livery should receive special attention
- the terrain should help sell realism while also hiding world/map boundaries

---

## 2. Scene Overview
### Target Scene
A realistic narrow-body commercial airliner on short final / landing sequence, inspired by an **A320neo house-livery style aircraft**, approaching or touching down on a runway in a broad open airfield landscape.

### Mood
- calm
- cinematic
- late afternoon / golden hour
- slightly hazy
- premium
- realistic rather than stylized

### Visual Priorities
1. aircraft silhouette and proportions must be convincing
2. livery must read clearly at medium distance
3. runway and grass must ground the shot in realism
4. low-angle golden-hour light should create long shadows and warm highlights
5. a light layer of fog/haze should soften distant edges and hide boundary limits
6. the whole scene should feel like an aviation sim trailer frame

---

## 3. Legal / Publishing Note
Use the **real Airbus A320neo house-livery look as the visual benchmark**, but if the model will be publicly distributed, monetized, or used commercially, verify whether the exact branding, logos, and markings should be replaced with:
- an Airbus-inspired fictional demonstrator livery
- neutral airline markings
- a custom Kinetix Lab aviation concept skin

For private prototyping and internal visual direction, use the real-world livery as the reference target.

---

## 4. Main Deliverables
Blender MCP should produce:

1. **Aircraft exterior model**
   - realistic A320neo-style proportions
   - believable fuselage, wings, engines, tail, landing gear
   - no interior

2. **Aircraft materials**
   - painted fuselage
   - metallic details where needed
   - glass cockpit windows
   - tires / rubber
   - landing gear metal assemblies
   - engine fan and nacelle materials

3. **Runway environment**
   - runway with markings
   - taxiway/apron hints if useful
   - grassy terrain
   - a few airport/support buildings
   - subtle distant terrain or hills/mountains if composition supports it

4. **Atmosphere and lighting**
   - golden hour sunlight
   - slightly warm sky
   - thin fog/haze
   - cinematic long shadows

5. **Landing composition**
   - short final / touchdown mood
   - slight nose-up landing attitude if in flare
   - gear extended
   - flaps/slats set appropriately for landing

---

## 5. Aircraft Section — Primary Modeling Specification

## 5.1 Aircraft Identity
Model a **realistic A320neo-style narrow-body airliner exterior** closely matching the proportions and visual language of the Airbus A320neo house livery reference.

### Required Readability Features
- Airbus-style nose profile
- short-to-medium narrow-body fuselage proportions
- neo-style large underwing engines
- upward sharklets / wingtip devices
- detailed landing gear
- cockpit glazing shape consistent with A320 family visual identity

---

## 5.2 Fidelity Target
Target fidelity should be:
- **hero asset quality**
- suitable for close and medium-close shots
- realistic enough that aviation enthusiasts would recognize the aircraft family immediately

### Prioritize Detail In:
- cockpit windows
- fuselage panel breaks
- passenger window line
- wing root transitions
- engine intake and fan
- pylon shape
- sharklets
- main landing gear bogie / wheel / strut assemblies
- nose gear detail
- flap track fairings
- landing lights and gear doors
- navigation light housings
- antenna bumps / probes where reasonable

### Lower Priority
- underside micro-details only visible in extreme close-up
- cabin interior
- full mechanical rigging of gear unless animation requires it

---

## 5.3 Exterior Geometry Expectations
### Fuselage
- smooth, accurate cylindrical-to-tapered profile
- realistic cockpit/nose shaping
- believable passenger door cut lines
- cargo door outlines if visible
- correct window belt positioning
- slight fuselage segmentation / panel variation via normals or geometry where needed

### Wings
- clean commercial-airliner wing shape
- realistic wing thickness profile
- flap segmentation
- slat segmentation
- aileron and spoiler panel separation hints
- sharklets shaped to resemble A320neo-type wingtip devices

### Engines
Special attention required here.

Model engines with:
- accurate high-bypass turbofan proportions
- smooth nacelle curvature
- distinct intake lip thickness
- visible fan blades
- fan cone / spinner
- exhaust depth
- pylon connection to wing
- nacelle panel seams
- subtle material breakup so it does not look like a single plastic tube

### Landing Gear
This is one of the most important realism areas.

#### Nose Gear
- visible strut structure
- wheel hub detail
- landing/taxi light housing if applicable
- gear door structure
- hydraulic / linkage suggestion
- proper tire scale

#### Main Gear
- correct stance and geometry
- wheel thickness and rubber profile
- brake/hub detail
- strut and support assembly
- realistic placement into fuselage/wing root gear bay area
- gear doors modeled with thickness, not flat planes only

### Windows
- cockpit windows must feel authentic and properly inset
- passenger windows should not look like simple black dots
- use slight recess, bevel, and realistic glass shader treatment
- keep them believable from medium distance
- no interior needed behind them; exterior glass darkness / reflection is sufficient

---

## 5.4 Landing Configuration
The plane should be configured for landing, not cruise.

### Required Landing State
- landing gear down
- flaps extended to a believable landing setting
- slats extended if included
- slight nose-up landing attitude acceptable
- spoilers should remain retracted unless explicitly making a touchdown moment
- wheels aligned and ready for runway contact

---

## 5.5 Livery Direction
Goal: a **realistic A320neo house-livery appearance**.

### Livery Characteristics
- predominantly white fuselage
- large blue “neo”-style tail graphic feel
- clean demonstrator / factory livery logic
- subtle grey/blue branding balance
- minimal dirting; aircraft should feel maintained and premium
- slight weathering allowed around:
  - engine soot zones
  - flap track area
  - landing gear grime
  - panel seams
  - underside streaking

### Texture Guidance
Use:
- base color / albedo
- roughness variation
- normal details
- decal workflow if needed for text / markings

Do not over-weather the aircraft.
This should feel like a polished demonstrator / showroom-quality plane in operational use.

---

## 5.6 Aircraft Materials
### Fuselage Paint
- glossy but not mirror-like
- subtle roughness breakup
- slightly different reflectivity between painted body and decals

### Metal Components
- landing gear struts: brushed / semi-polished metal
- engine lip: metallic reflective but realistic
- hinges / rods / small mechanical parts: practical aviation metal finish

### Tires
- dark rubber
- visible tread suggestion
- moderate roughness
- avoid pure black with zero variation

### Cockpit / Passenger Window Glass
- dark tinted exterior look
- soft sky reflections
- subtle fresnel response
- not overly transparent

---

## 5.7 Poly / Detail Strategy
If multiple asset versions are possible, create:
- **Hero version** for beauty render / cinematic use
- **Optimized version** for future interactive use

### Suggested Structure
- `aircraft_a320neo_hero`
- `aircraft_a320neo_mid`
- `aircraft_a320neo_web`

### Optimization Guidance
Keep silhouette fidelity high.
If reducing complexity:
- simplify internal engine fan depth
- reduce panel seam geometry and bake normals
- reduce tiny undercarriage bolts first, not the overall shape

---

## 6. Environment Section — Runway, Terrain, Buildings

## 6.1 Environment Goal
The environment should support the landing shot without overpowering the aircraft.

It must feel like:
- a real regional or midsize airport environment
- open, grassy, breathable
- cinematic during golden hour
- wide enough to imply a larger world
- cleverly obscured at the edges with haze/fog and terrain

---

## 6.2 Required Environment Elements
### Must Include
- runway
- runway markings
- runway edge context
- grass terrain
- some uneven natural terrain or rolling land
- a few airport-related buildings
- atmospheric perspective
- soft boundary hiding

### Optional but Helpful
- taxiway
- apron patches
- service roads
- approach lights
- runway edge lights
- sparse trees
- distant mountain ridge / hill silhouettes
- fence lines
- hangars or terminal-like low buildings

---

## 6.3 Runway Specification
### Runway Surface
- asphalt with believable variation
- visible rubber deposit / touchdown zone darkening if close enough
- slightly worn paint markings
- centerline
- threshold markings
- runway numbers if composition allows
- realistic scale and width

### Surface Detail
- roughness breakup
- small crack / patch variation
- subtle tire wear
- not excessively damaged

### Shoulder / Edge
- runway edge should transition naturally to grass
- avoid sharp CG-like borders
- add small elevation variation near edges

---

## 6.4 Terrain Specification
Terrain is important both for realism and for hiding map edges.

### Terrain Goals
- broad grassy airfield
- slightly rolling land, not a perfectly flat infinite plane
- enough elevation variation to catch light beautifully
- distant terrain or hills to help depth

### Terrain Features
- grass fields with varying tones
- mowed vs rough patches
- slightly uneven elevation
- optional distant ridge or mountain backdrop if it improves composition
- avoid dense urban skyline

### Boundary Hiding Strategy
Use a combination of:
- terrain undulation
- distant buildings
- tree lines
- atmospheric haze
- fog
- low sun contrast
- camera framing

The world should feel larger than what is actually modeled.

---

## 6.5 Buildings
Use **a few** believable structures only.
They should support scale and realism.

### Suggested Buildings
- one or two low terminal/service buildings
- a hangar or maintenance shed
- airport utility structures
- small control-tower-like silhouette if helpful
- sparse ground infrastructure

### Building Rules
- do not overcrowd the airport
- keep massing realistic
- place buildings mostly at mid-distance, not too close to runway threshold unless logically arranged
- use them to suggest scale, not dominate the frame

---

## 7. Atmosphere Section — Fog, Golden Hour, Sky

## 7.1 Lighting Goal
Use **golden hour** lighting to create:
- warm highlights on fuselage
- long runway shadows
- soft dramatic atmosphere
- cinematic landing tone

### Lighting Characteristics
- low-angle sun
- warm sunlight
- cooler ambient fill in shadows
- mild haze in distance
- balanced exposure so white fuselage still retains detail

---

## 7.2 Fog / Atmospheric Haze
Add **light fog or haze**, not heavy weather.

### Purpose of Fog
- hide hard scene boundaries
- soften distant terrain/buildings
- increase depth
- create cinematic landing mood

### Fog Rules
- subtle, not opaque
- stronger in distance than foreground
- should not destroy runway readability
- aircraft must remain crisp enough at subject distance
- use haze to reduce the “small map” feeling

---

## 7.3 Sky Direction
- warm sky near horizon
- slightly desaturated upper sky
- some soft clouds acceptable
- no extreme storm look
- avoid overly saturated orange sunset cliché
- realistic aviation photo / sim trailer tone preferred

---

## 8. Cinematic Composition Guidance

## 8.1 Preferred Shot Types
### Shot A — Rear Landing Approach
- aircraft centered or slightly off-center
- runway stretching forward
- warm low sun
- good for drama and atmosphere

### Shot B — Three-Quarter Side Landing Shot
- shows livery, engine, landing gear, wing geometry
- best for aircraft showcase
- can resemble product/cinematic aviation photography

### Shot C — Low Runway-Side Tracking Feel
- aircraft near touchdown
- runway texture, gear, engine and wing visible
- dramatic compression and long shadow potential

---

## 8.2 Recommended Hero Shot for This Project
Best target:
**three-quarter side landing / short-final shot** showing:
- full fuselage
- gear down
- engine detail
- tail livery
- runway context
- golden-hour highlights
- slight atmospheric softness in the distance

This gives the best balance of:
- aircraft readability
- environment realism
- cinematic tone

---

## 9. Blender MCP Execution Instructions

## 9.1 General MCP Behavior
Blender MCP should proceed in this order:

1. establish correct global scale
2. block out aircraft proportions
3. refine aircraft silhouette
4. add secondary structural details
5. add landing gear
6. add engine detail
7. add windows and panel features
8. create materials and livery
9. create runway and terrain
10. add buildings and supporting assets
11. set golden-hour sun and atmosphere
12. tune composition and render tests
13. prepare export-friendly organization

---

## 9.2 Collection Organization
Use clean Blender collections:

```text
Scene
├── Aircraft_A320neo
│   ├── Fuselage
│   ├── Wings
│   ├── Engines
│   ├── Tail
│   ├── LandingGear_Nose
│   ├── LandingGear_Main
│   ├── Windows
│   ├── Antennas_Probes
│   └── Decals_Livery
├── Environment_Airport
│   ├── Runway
│   ├── Taxiway
│   ├── Grass
│   ├── Terrain
│   ├── Buildings
│   ├── Roads
│   └── Trees
├── Lighting
│   ├── Sun
│   ├── Sky
│   └── Atmosphere
├── Cameras
└── Helpers
```

---

## 9.3 Naming Convention
Use clear names like:

```text
A320_Fuselage_Main
A320_Cockpit_Glass
A320_Window_Row_L
A320_Window_Row_R
A320_Wing_L
A320_Wing_R
A320_Engine_L
A320_Engine_R
A320_Gear_Nose
A320_Gear_Main_L
A320_Gear_Main_R
ENV_Runway_Main
ENV_Grass_Field_A
ENV_Hangar_01
ENV_ServiceBuilding_01
LIGHT_Sun_GoldenHour
ATM_Fog_Main
CAM_Hero_Approach_01
```

---

## 10. Aircraft Modeling Checklist

## 10.1 Must-Have Aircraft Features
- [ ] believable A320neo-style silhouette
- [ ] realistic cockpit windows
- [ ] correct wing proportions
- [ ] sharklets
- [ ] detailed engine intake/fan
- [ ] detailed landing gear
- [ ] proper passenger windows
- [ ] door outlines
- [ ] flap/slat segmentation
- [ ] livery applied cleanly
- [ ] mild weathering only
- [ ] no interior

## 10.2 Detail Emphasis Checklist
- [ ] landing lights
- [ ] gear doors thickness
- [ ] wheel hubs
- [ ] tire rubber material
- [ ] engine pylon shape
- [ ] nacelle seams
- [ ] panel variation
- [ ] static ports / probes if reasonable
- [ ] antenna bumps where appropriate

---

## 11. Environment Checklist

- [ ] runway with realistic scale
- [ ] runway markings
- [ ] touchdown-zone wear variation
- [ ] grass fields with tone variation
- [ ] slight terrain elevation changes
- [ ] a few airport buildings
- [ ] distant terrain / backdrop
- [ ] atmospheric haze
- [ ] fog used to hide map limits
- [ ] golden hour lighting tuned
- [ ] no obvious scene boundary visible

---

## 12. Shader / Material Guidance

## 12.1 Aircraft Shader Notes
### Fuselage
- Principled BSDF
- medium-low roughness
- subtle coat if needed
- decal layer for livery text/graphics
- slight procedural roughness breakup

### Windows
- dark tinted glass
- fresnel reflection
- controlled roughness
- avoid fully transparent empty-window look

### Engine Fan
- darker metallic finish
- subtle anisotropic feel if supported
- visible depth inside nacelle

### Tires
- dark gray, not absolute black
- rough
- slight normal detail
- realistic contact feel

---

## 12.2 Runway Material Notes
- layered asphalt look
- roughness variation
- faded paint markings
- subtle procedural noise
- optional skid mark decals
- no gamey over-contrast

---

## 12.3 Grass / Terrain Material Notes
- multiple green and dry tones
- roughness and normal variation
- avoid flat neon green grass
- mix mowed airport grass feel with natural patches

---

## 13. Lighting Setup Guidance

## 13.1 Golden Hour Lighting Setup
Use:
- one warm directional sun
- sky contribution for cool shadow fill
- optional subtle area fill only if needed for render readability
- long, low-angle light direction

### Desired Effect
- fuselage top and side catch warm light
- underside stays readable but not flat
- engine intake has shape
- gear reads clearly
- runway gets long shadow bands

---

## 13.2 Fog / Volume Setup
Use a subtle world haze or large volumetric zone.

### Desired Fog Behavior
- light foreground
- stronger distant fade
- buildings and far terrain slightly softened
- horizon transition smoother
- no heavy cloud soup

### Important
Fog should enhance realism, not hide sloppy modeling.
The aircraft remains the hero.

---

## 14. Camera Guidance

## 14.1 Lens Suggestions
- 50mm to 120mm equivalent for cinematic aircraft compression
- wider only if showing more runway environment intentionally

## 14.2 Framing Rules
- keep aircraft dominant
- show enough runway to explain landing
- include background terrain only as support
- avoid cluttered airport layout behind aircraft silhouette

## 14.3 Motion Feel
If animation is involved:
- stable camera
- smooth tracking
- no excessive drone-like wobble
- realistic approach pacing

---

## 15. Render Guidance

## 15.1 Render Target
Aim for:
- realistic highlights
- clean anti-aliasing on fuselage and wing edges
- readable shadow detail
- soft atmospheric distance
- sharp subject with cinematic depth

## 15.2 Engine Choice
If using Cycles:
- prioritize realism
- tune sampling for clean metallic/glass edges
- use denoise carefully

If using Eevee for previews:
- use it only for look-dev / layout checks
- final hero render should prioritize realism

---

## 16. Export / Future Web Handoff Notes
Even if the asset is made for render first, keep later export in mind.

### Keep Separate:
- aircraft main body
- landing gear
- engines
- windows
- livery decals
- runway
- buildings
- terrain

### Avoid:
- destructive scene merging too early
- unorganized materials
- duplicated unnamed objects
- random unapplied transforms late in pipeline

---

## 17. Direct Instruction Prompts for Blender MCP

## 17.1 Master Prompt
Use the following as a master instruction for Blender MCP:

```text
Create a highly realistic exterior-only commercial airliner landing scene inspired by an Airbus A320neo house-livery demonstrator. The aircraft must have believable real-world proportions, detailed cockpit windows, realistic passenger windows, accurate wing and sharklet shapes, high-detail landing gear, and especially strong engine modeling with visible fan depth and correct nacelle form. No interior is needed.

Set the aircraft in landing configuration with gear down and flaps deployed. Use a polished white-and-blue A320neo-style house livery look with clean decal application and only mild operational weathering.

Build a realistic runway environment with asphalt markings, surrounding grass, slight terrain variation, and a few airport buildings or hangars. Add distant terrain or hills if useful. Use golden-hour sunlight with long shadows and subtle atmospheric fog to create a cinematic landing mood while also hiding map boundaries.

The result should feel close to flight-simulator promotional quality, grounded, realistic, and premium.
```

---

## 17.2 Aircraft-Only Prompt
```text
Model a highly realistic exterior-only A320neo-style narrow-body airliner. Prioritize accurate silhouette, cockpit glazing, passenger window line, wing geometry, sharklets, engine nacelles, fan blades, pylons, landing gear assemblies, gear doors, tires, hubs, and flap/slat segmentation. Use realistic materials and a polished A320neo-style white-and-blue demonstrator livery. No interior required.
```

---

## 17.3 Environment-Only Prompt
```text
Create a realistic airport landing environment for a narrow-body commercial airliner. Include a runway with authentic markings and asphalt variation, grass surroundings, slight terrain undulation, a few airport buildings or hangars, and distant background terrain. Use subtle fog/haze to hide scene boundaries and apply warm golden-hour lighting for cinematic realism.
```

---

## 17.4 Lighting Prompt
```text
Light the airport landing scene with cinematic golden-hour realism. Use a low warm sun angle, cooler ambient shadow fill, long shadows across the runway and grass, and light atmospheric haze in the distance. Keep the aircraft clearly readable while softening far background structures and terrain.
```

---

## 18. Optional Blender Python Snippet Ideas
These are not full production scripts, but can help as setup references.

## 18.1 Create Basic Collection Structure
```python
import bpy

collection_names = [
    "Aircraft_A320neo",
    "Environment_Airport",
    "Lighting",
    "Cameras",
    "Helpers"
]

for name in collection_names:
    if name not in bpy.data.collections:
        col = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(col)
```

---

## 18.2 Set Warm Sun Rotation
```python
import bpy
import math

sun = bpy.data.objects.get("LIGHT_Sun_GoldenHour")
if sun and sun.type == 'LIGHT':
    sun.rotation_euler = (
        math.radians(78),   # elevation-like angle
        0,
        math.radians(115)   # azimuth direction
    )
    sun.data.energy = 3.5
    sun.data.color = (1.0, 0.82, 0.62)
```

---

## 18.3 Add Simple World Fog Cube
```python
import bpy

bpy.ops.mesh.primitive_cube_add(size=500, location=(0, 0, 80))
fog = bpy.context.active_object
fog.name = "ATM_Fog_Main"
```

> After creation, assign a volume material manually or via node setup.
> Keep density subtle.

---

## 18.4 Set Object Names for Key Aircraft Parts
```python
important_names = [
    "A320_Fuselage_Main",
    "A320_Wing_L",
    "A320_Wing_R",
    "A320_Engine_L",
    "A320_Engine_R",
    "A320_Gear_Nose",
    "A320_Gear_Main_L",
    "A320_Gear_Main_R",
    "A320_Cockpit_Glass"
]

print("Rename important hero objects to:")
for name in important_names:
    print(name)
```

---

## 19. Quality Standard — What “Done” Looks Like
The scene is successful when:

### Aircraft
- the aircraft is immediately recognizable as A320neo-inspired
- landing gear, engines, windows, and wing geometry feel authentic
- the livery looks premium and believable
- nothing about the silhouette feels toy-like or generic

### Environment
- runway, grass, and buildings feel grounded and correctly scaled
- terrain prevents the environment from feeling flat and fake
- map boundaries are not obvious

### Atmosphere
- golden-hour lighting adds drama without losing realism
- fog/haze creates depth and hides the artificial edge of the world
- the image feels cinematic but still believable

### Overall
- the render could plausibly be mistaken at first glance for a flight-sim promotional still or a high-end aviation visualization

---

## 20. Final Non-Negotiables
- realism over stylization
- aircraft exterior quality is the highest priority
- special attention to:
  - landing gear
  - windows
  - engine detail
  - lighting
  - livery fidelity
- no interior required
- environment must support, not distract from, the aircraft
- use fog and terrain intelligently to hide world limits
- golden hour should feel elegant, not cartoonishly orange
