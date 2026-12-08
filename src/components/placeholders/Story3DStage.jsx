import { memo, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const ENV_MODEL_URL = '/models/kinetix_story_flight.glb?v=1';
const PLANE_MODEL_URL = '/models/a320_air_canada.glb?v=1';
const HKG_MODEL_URL = '/models/airport_map003.glb?v=1';

// 01 TAKEOFF (HKG) airport map placement — tweak to fine-tune alignment.
// Placed on the grass field behind the 01 TAKEOFF runway (runway is at z≈-26..+26).
// Close to the takeoff zone so it's visible around PROGRESS 0%–20%.
const HKG_POS = { x: -20, y: 0, z: 150 };
const HKG_ROT = { x: 0, y: 0, z: 0 }; // radians
const HKG_SCALE = 0.7; // multiplier applied after auto-normalization

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const smoothstep = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const lerp = (a, b, t) => a + (b - a) * t;

const SUN_DIRECTION = new THREE.Vector3(-0.72, 0.16, 0.56).normalize();
const SKY_HORIZON_COLOR = '#e9b887';
const SKY_ZENITH_COLOR = '#3f6699';
const FOG_COLOR_HORIZON = new THREE.Color(SKY_HORIZON_COLOR);
const FOG_COLOR_UPPER_SKY = new THREE.Color(SKY_HORIZON_COLOR).lerp(
  new THREE.Color(SKY_ZENITH_COLOR),
  0.32,
);

const PLANE_KEYS = [
  { p: 0, x: -140, y: 0, pitch: 0 },
  { p: 0.16, x: 40, y: 0, pitch: 0.02 },
  { p: 0.34, x: 380, y: 48, pitch: 0.1 },
  { p: 0.5, x: 760, y: 70, pitch: 0.06 },
  { p: 0.66, x: 1120, y: 62, pitch: 0.02 },
  { p: 0.82, x: 1360, y: 30, pitch: 0 },
  { p: 1, x: 1560, y: 0, pitch: 0 },
];

const CAMERA_KEYS = [
  { p: 0, off: [-80, 26, -100], lens: 55 },
  { p: 0.22, off: [-70, 24, -96], lens: 52 },
  { p: 0.42, off: [-30, 30, -118], lens: 46 },
  { p: 0.58, off: [30, 34, -126], lens: 44 },
  { p: 0.76, off: [90, 26, -108], lens: 50 },
  { p: 0.82, off: [110, 22, -90], lens: 54 },
  { p: 0.9, off: [120, 22, -90], lens: 58 },
  { p: 1, off: [130, 22, -90], lens: 60 },
];

const findSegment = (keys, p) => {
  for (let i = 0; i < keys.length - 1; i += 1) {
    if (p <= keys[i + 1].p) return [keys[i], keys[i + 1]];
  }
  return [keys[keys.length - 2], keys[keys.length - 1]];
};

function samplePlane(p) {
  const [a, b] = findSegment(PLANE_KEYS, p);
  const t = smoothstep(a.p, b.p, p);
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    pitch: lerp(a.pitch, b.pitch, t),
  };
}

function sampleCamera(p) {
  const [a, b] = findSegment(CAMERA_KEYS, p);
  const t = smoothstep(a.p, b.p, p);
  return {
    x: lerp(a.off[0], b.off[0], t),
    y: lerp(a.off[1], b.off[1], t),
    z: lerp(a.off[2], b.off[2], t),
    lens: lerp(a.lens, b.lens, t),
  };
}

function resizeFov(camera, lens, aspect) {
  const fov = 2 * Math.atan(18 / lens / Math.max(aspect, 0.1)) * (180 / Math.PI);
  if (Math.abs(camera.fov - fov) > 0.01) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
}

function CameraRig({ progressRef }) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  useFrame(() => {
    const p = clamp(progressRef.current);
    const plane = samplePlane(p);
    const shot = sampleCamera(p);

    camera.position.set(plane.x + shot.x, plane.y + shot.y, shot.z);
    camera.lookAt(plane.x, plane.y + 5, 0);
    resizeFov(camera, shot.lens, size.width / Math.max(size.height, 1));
  });

  return null;
}

function SkyDome({ skyRef }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          uHorizon: { value: new THREE.Color(SKY_HORIZON_COLOR) },
          uZenith: { value: new THREE.Color(SKY_ZENITH_COLOR) },
          uGround: { value: new THREE.Color('#b98c67') },
          uSun: { value: SUN_DIRECTION.clone() },
          uSunColor: { value: new THREE.Color('#ffd8a8') },
        },
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uHorizon;
          uniform vec3 uZenith;
          uniform vec3 uGround;
          uniform vec3 uSun;
          uniform vec3 uSunColor;
          varying vec3 vDir;
          void main() {
            float h = vDir.y;
            vec3 color = mix(uHorizon, uZenith, smoothstep(0.0, 0.55, h));
            color = mix(uGround, color, smoothstep(-0.14, 0.04, h));
            float d = max(dot(vDir, uSun), 0.0);
            color += uSunColor * pow(d, 10.0) * 0.32;
            color += uSunColor * pow(d, 420.0) * 1.1;
            gl_FragColor = vec4(color, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      }),
    [],
  );

  return (
    <mesh ref={skyRef} material={material} frustumCulled={false} renderOrder={-100}>
      <sphereGeometry args={[6000, 32, 16]} />
    </mesh>
  );
}

function SoftShadow({ shadowRef }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uOpacity: { value: 0.36 } },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uOpacity;
          varying vec2 vUv;
          void main() {
            float d = length(vUv - 0.5) * 2.0;
            float alpha = smoothstep(1.0, 0.15, d) * uOpacity;
            gl_FragColor = vec4(0.01, 0.012, 0.02, alpha);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      }),
    [],
  );

  return (
    <mesh ref={shadowRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]} renderOrder={2}>
      <circleGeometry args={[20, 48]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function Scene({ progressRef }) {
  const envGltf = useGLTF(ENV_MODEL_URL);
  const planeGltf = useGLTF(PLANE_MODEL_URL);
  const hkgGltf = useGLTF(HKG_MODEL_URL);
  const root = envGltf.scene;
  const threeScene = useThree((state) => state.scene);
  const gl = useThree((state) => state.gl);
  const camera = useThree((state) => state.camera);
  const shadowRef = useRef(null);
  const skyRef = useRef(null);
  const fogRef = useRef(null);
  const fogColorMixRef = useRef(0);

  const hkgAirport = useMemo(() => {
    const model = hkgGltf.scene.clone(true);

    // Auto-normalize scale to fit naturally alongside the runway (Box3-based).
    const initialBox = new THREE.Box3().setFromObject(model);
    const initialSize = new THREE.Vector3();
    initialBox.getSize(initialSize);

    const maxHorizontal = Math.max(initialSize.x, initialSize.z, 0.001);
    const TARGET_HORIZONTAL = 420; // fits behind the 01 takeoff runway without overlapping it
    const autoScale = (TARGET_HORIZONTAL / maxHorizontal) * HKG_SCALE;

    // Scale only; preserve the model's internal rotation (Sketchfab axis conversion).
    model.scale.setScalar(autoScale);
    model.updateMatrixWorld(true);

    // Center X/Z over the placement point and sit the bottom flush on the ground (y=0).
    const box = new THREE.Box3().setFromObject(model);
    const center = new THREE.Vector3();
    box.getCenter(center);
    model.position.x = -center.x;
    model.position.y = -box.min.y;
    model.position.z = -center.z;
    model.updateMatrixWorld(true);

    // Wrap in a group so HKG_POS/HKG_ROT are easy world placement handles.
    const group = new THREE.Group();
    group.name = 'HKG_Airport_Map';
    group.position.set(HKG_POS.x, HKG_POS.y, HKG_POS.z);
    group.rotation.set(HKG_ROT.x, HKG_ROT.y, HKG_ROT.z);
    group.add(model);

    group.traverse((object) => {
      if (!object.isMesh) return;
      object.castShadow = true;
      object.receiveShadow = true;
    });

    return group;
  }, [hkgGltf.scene]);

  const rig = useMemo(() => {
    // Hide the original airplane from the environment model (keep runway/airport).
    const originalPlane = root.getObjectByName('A320_Root');
    if (originalPlane) originalPlane.visible = false;

    // Ensure original ground/runway/environment meshes remain visible.
    root.traverse((object) => {
      if (!object.isMesh && !object.isGroup) return;
      if (object.name === 'A320_Root') return;
      if (object.name && object.name.startsWith('A320_')) return;
      object.visible = true;
    });

    // Clone the new aircraft so we can safely transform it.
    const planeModel = planeGltf.scene.clone(true);

    // Normalize the Sketchfab GLB: its hierarchy/bounds can be extreme and off-center.
    // 1) Orient so nose points +X (forward along the flight path / left on screen).
    // Source nose faces -Z, so -90deg Y maps nose (-Z) to +X, then +Math.PI flips 180°
    // so the aircraft faces left/forward (not backwards) along the flight path.
    planeModel.rotation.set(0, -Math.PI / 2 + Math.PI, 0);
    planeModel.updateMatrixWorld(true);

    // 2) Measure the oriented bounds, then center pivot so the bottom-center (landing
    // gear contact) sits at local (0,0,0). This makes placement/rotation predictable.
    const rawBox = new THREE.Box3().setFromObject(planeModel);
    const rawSize = new THREE.Vector3();
    const rawCenter = new THREE.Vector3();
    rawBox.getSize(rawSize);
    rawBox.getCenter(rawCenter);
    planeModel.position.set(-rawCenter.x, -rawBox.min.y, -rawCenter.z);
    planeModel.updateMatrixWorld(true);

    // 3) Auto-scale uniformly so total length matches the original aircraft (~37.88).
    const TARGET_LENGTH = 37.88;
    const length = Math.max(rawSize.x, 0.001); // length is along +X after rotation
    const scale = TARGET_LENGTH / length;
    planeModel.scale.setScalar(scale);
    planeModel.updateMatrixWorld(true);

    // Outer group is animated by useFrame along FLIGHT_PATH (position/rotation.z only).
    // A nested offset wrapper holds the static forward offset so it is NEVER overwritten
    // by the animation loop.
    const plane = new THREE.Group();
    plane.name = 'A320_Root'; // flightGroup (trajectory owner)

    const aircraftOffsetGroup = new THREE.Group();
    aircraftOffsetGroup.name = 'AircraftOffsetGroup';
    // Constant forward local offset along nose direction (+X). Large enough to clear the
    // right-side "FOUNDER JOURNEY" UI card at 5%, 50%, 82% (incl. red Maple Leaf tail).
    // Bumped 16 -> 19.5 (+3.5) for extra breathing room; purely visual, no rotation changes.
    aircraftOffsetGroup.position.set(19.5, 0, 0);
    aircraftOffsetGroup.add(planeModel);
    plane.add(aircraftOffsetGroup);

    let beacon = null;

    const tuneMaterial = (material) => {
      if (!material) return;
      material.envMapIntensity = 1.1;
      material.side = THREE.DoubleSide;
      if (material.metalness !== undefined && material.metalness > 0.6) {
        material.metalness = 0.6;
        material.roughness = Math.max(material.roughness ?? 0.35, 0.28);
      }
      if (material.name && /Glass|Window/i.test(material.name)) {
        material.transparent = true;
        material.opacity = Math.min(material.opacity ?? 0.6, 0.6);
        material.roughness = 0.05;
        material.metalness = 0.1;
      }
      if (material.name === 'MAT_A320_Beacon' || /beacon/i.test(material.name || '')) {
        beacon = material;
      }
      material.needsUpdate = true;
    };

    root.traverse((object) => {
      if (!object.isMesh) return;
      object.castShadow = false;
      object.receiveShadow = false;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (!material) return;
        material.envMapIntensity = Math.max(material.envMapIntensity ?? 0.7, 0.7);
      });
    });

    planeModel.traverse((object) => {
      object.visible = true;
      if (object.isMesh) {
        object.castShadow = false;
        object.receiveShadow = false;
        object.frustumCulled = false;
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach(tuneMaterial);
      }
    });

    // --- Inspect mesh hierarchy (do not guess names) -----------------------------
    const meshInfo = [];
    planeModel.updateMatrixWorld(true);
    planeModel.traverse((object) => {
      if (!object.isMesh) return;
      const box = new THREE.Box3().setFromObject(object);
      const center = new THREE.Vector3();
      const size = new THREE.Vector3();
      box.getCenter(center);
      box.getSize(size);
      meshInfo.push({
        name: object.name || '(unnamed-mesh)',
        center: center.toArray().map((n) => +n.toFixed(3)),
        size: size.toArray().map((n) => +n.toFixed(3)),
      });
    });
    console.info('[Story3DStage] a320_air_canada mesh hierarchy (name, center, size):', meshInfo);

    // --- Landing gear assemblies + hinge rigs ------------------------------------
    // Verified against a320_air_canada.glb (node hierarchy + world bounds):
    //   Group4  = NOSE GEAR assembly (front), reaches world y = 0
    //             wheels: Mesh5__22_0 / Mesh6__22_0, strut/door hardware Mesh4/7..14
    //   Group20 = LEFT MAIN GEAR assembly (rear), reaches world y = 0
    //             wheels: Mesh22__22_0 / Mesh23__22_0, strut/door Mesh24/25/26
    //   Group34 = RIGHT MAIN GEAR assembly (rear), reaches world y = 0
    //             wheels: Mesh44__22_0 / Mesh45__22_0, strut/door Mesh46/47/48
    //
    // This asset is a kitbash: each assembly is a rigid component whose doors are
    // fused to the leg meshes (there are no separately hinged bay doors in the GLB).
    // So each assembly gets ONE hinge pivot at its top-centre strut attachment and
    // rotates as a rigid body; the leg-mounted door panels follow the leg exactly
    // like the real A320 main-leg door. Nothing here touches the aircraft container,
    // aircraftOffsetGroup or the gltf.scene transform.
    const gearConfigs = [
      { name: 'Group4', kind: 'nose' },
      { name: 'Group20', kind: 'main' },
      { name: 'Group34', kind: 'main' },
    ];

    // Make every world matrix in the rig consistent (including the static offset
    // group) before we measure anything. Without this, `getWorldQuaternion()` below
    // would update the parent chain half-way through and pivot placement/sign checks
    // would mix pre/post-offset world spaces.
    plane.updateMatrixWorld(true);
    planeModel.updateMatrixWorld(true);

    // Derive the forward/roll axis in world space from the aircraft bounds instead of
    // guessing local ±X/±Z (the model was rotated 180°). The nose is the +X end of the
    // world bounding box (the aircraft flies nose-first along +X), so the forward
    // vector is horizontal, centre -> nose.
    const aircraftWorldBox = new THREE.Box3().setFromObject(planeModel);
    const aircraftCenterWorld = aircraftWorldBox.getCenter(new THREE.Vector3());
    const noseTipWorld = new THREE.Vector3(
      aircraftWorldBox.max.x,
      aircraftCenterWorld.y,
      aircraftCenterWorld.z,
    );
    const forwardDirWorld = noseTipWorld.sub(aircraftCenterWorld).setY(0).normalize();
    const upWorld = new THREE.Vector3(0, 1, 0);
    const planeWorldQuatInverse = planeModel.getWorldQuaternion(new THREE.Quaternion()).invert();
    const toPlaneLocalDir = (dirWorld) =>
      dirWorld.clone().applyQuaternion(planeWorldQuatInverse).normalize();

    const landingGearMeshes = [];
    const gearHinges = [];

    gearConfigs.forEach(({ name, kind }) => {
      const assembly = planeModel.getObjectByName(name);
      if (!assembly) {
        console.warn('[Story3DStage] landing gear assembly not found:', name);
        return;
      }

      // Original deployed state on load: visible, transforms untouched.
      const assemblyMeshes = [];
      assembly.traverse((object) => {
        if (!object.isMesh) return;
        object.visible = true;
        assemblyMeshes.push(object);
        landingGearMeshes.push(object);
      });

      const box = new THREE.Box3().setFromObject(assembly);
      const boxCenter = box.getCenter(new THREE.Vector3());
      const boxSize = box.getSize(new THREE.Vector3());
      // Hinge sits at the top-centre edge (strut attachment under wing/nose belly).
      const hingeWorld = new THREE.Vector3(boxCenter.x, box.max.y, boxCenter.z);

      // Wheel centre (tire meshes use the __22_0 slot) decides the rotation sign.
      const wheelCenterWorld = new THREE.Vector3();
      let wheelSamples = 0;
      assemblyMeshes.forEach((mesh) => {
        if (!/__22_0$/.test(mesh.name)) return;
        const wheelBox = new THREE.Box3().setFromObject(mesh);
        wheelCenterWorld.add(wheelBox.getCenter(new THREE.Vector3()));
        wheelSamples += 1;
      });
      if (wheelSamples === 0) wheelCenterWorld.copy(boxCenter);
      else wheelCenterWorld.multiplyScalar(1 / wheelSamples);

      // Hinge axes: nose gear folds forward about cross(forward, up); main gears fold
      // inboard about the longitudinal roll axis (forward).
      const axisWorld =
        kind === 'nose'
          ? new THREE.Vector3().crossVectors(forwardDirWorld, upWorld).normalize()
          : forwardDirWorld.clone();

      // Pick the rotation sign dynamically so the wheel actually swings the desired
      // way: toward the nose for the nose gear, toward the centreline for mains.
      const armWorld = wheelCenterWorld.clone().sub(hingeWorld);
      const swingWorld = new THREE.Vector3().crossVectors(axisWorld, armWorld).normalize();
      const wantDirWorld =
        kind === 'nose'
          ? forwardDirWorld.clone()
          : new THREE.Vector3(
              aircraftCenterWorld.x - wheelCenterWorld.x,
              0,
              aircraftCenterWorld.z - wheelCenterWorld.z,
            ).normalize();
      if (swingWorld.dot(wantDirWorld) < 0) axisWorld.negate();

      // Build the pivot at the hinge, then attach the whole assembly to it while
      // preserving its current world transform (no visual jump on load).
      const pivot = new THREE.Group();
      pivot.name = `${name}_hinge`;
      pivot.position.copy(planeModel.worldToLocal(hingeWorld.clone()));
      planeModel.add(pivot);
      pivot.updateMatrixWorld(true);
      pivot.attach(assembly);

      gearHinges.push({
        name,
        kind,
        pivot,
        axis: toPlaneLocalDir(axisWorld),
        maxAngle: THREE.MathUtils.degToRad(kind === 'nose' ? 88 : 85),
      });

      console.info('[Story3DStage] gear hinge rig:', {
        name,
        kind,
        meshes: assemblyMeshes.length,
        size: boxSize.toArray().map((n) => +n.toFixed(2)),
        hingeLocal: pivot.position.toArray().map((n) => +n.toFixed(3)),
        axisLocal: toPlaneLocalDir(axisWorld).toArray().map((n) => +n.toFixed(3)),
      });
    });

    return { plane, aircraftOffsetGroup, planeModel, landingGearMeshes, gearHinges, beacon };
  }, [root, planeGltf.scene]);

  // Move the takeoff-side airport complex (taxiway + buildings/tower/apron) to align
  // alongside the landing runway. Keep the original takeoff runway intact.
  useEffect(() => {
    // Place the taxiway bridge at the landing rollout zone (plane lands/rolls ~x=1360-1560).
    // Original node translations are (0,0,0), so these are absolute world-offset positions.
    // Taxiway pavement starts at original z=20 (dz=0) which already overlaps the runway edge
    // (runway z goes to 23, shoulder to 26), forming a continuous bridge from runway to apron.
    // Buildings/tower are clustered on the apron around the center-back of the landing runway.
    const moves = [
      { name: 'ENV_Taxiway', dx: 1250, dz: 0 },
      { name: 'ENV_Taxiway_Lights', dx: 1250, dz: 0 },
      { name: 'ENV_Taxiway_Lines', dx: 1250, dz: 0 },
      { name: 'ENV_Apron', dx: 1250, dz: 0 },
      // Buildings clustered on apron (apron z 300..620 after move), centered near x~1500.
      { name: 'ENV_Terminal_01', dx: 1200, dz: -280 },       // center x -> 1500, z -> ~504
      { name: 'ENV_ControlTower_01', dx: 1110, dz: -400 },   // center x -> 1580, z -> ~480
      { name: 'ENV_ServiceBuilding_01', dx: 860, dz: -160 }, // center x -> 1500, z -> ~530
      { name: 'ENV_Hangar_01', dx: 1590, dz: -250 },         // center x -> 1400, z -> ~500
    ];

    moves.forEach(({ name, dx, dz }) => {
      const obj = root.getObjectByName(name);
      if (!obj) return;
      // Absolute placement (original GLB node translation is 0,0,0) — idempotent on reload.
      obj.position.x = dx;
      obj.position.y = 0;
      obj.position.z = dz;
      obj.visible = true;
      obj.traverse((child) => {
        child.visible = true;
      });
    });
  }, [root]);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new RoomEnvironment();
    const envTarget = pmrem.fromScene(envScene, 0.04);
    threeScene.environment = envTarget.texture;
    threeScene.environmentIntensity = 0.55;

    return () => {
      threeScene.environment = null;
      if (envScene.dispose) envScene.dispose();
      envTarget.dispose();
      pmrem.dispose();
    };
  }, [gl, threeScene]);

  useFrame((state, delta) => {
    const p = clamp(progressRef.current);
    const planeSample = samplePlane(p);
    const time = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.1);

    // Animate ONLY the outer trajectory group (never overwrite aircraftOffsetGroup).
    if (rig.plane) {
      rig.plane.position.set(planeSample.x, planeSample.y, 0);
      rig.plane.rotation.z = planeSample.pitch;
    }

    // --- Landing gear retract / extend (hinge rotation driven by scroll) --------
    // Timeline (smoothstep):
    //   0.15 -> 0.22  retract: nose 88deg forward, mains 85deg inboard
    //   0.77 -> 0.84  extend : reverse back to 0deg
    // The `.visible` toggle stays as a safety net: hidden only while the gear is
    // fully inside the fuselage (0.24 <= p <= 0.74), visible everywhere else.
    if (rig.gearHinges.length) {
      const retract = smoothstep(0.15, 0.22, p);
      const extend = smoothstep(0.77, 0.84, p);
      const retractFactor = retract * (1 - extend);

      rig.gearHinges.forEach((hinge) => {
        hinge.pivot.quaternion.setFromAxisAngle(hinge.axis, hinge.maxAngle * retractFactor);
      });

      const gearVisible = !(p >= 0.24 && p <= 0.74);
      rig.landingGearMeshes.forEach((mesh) => {
        mesh.visible = gearVisible;
      });
    }
    if (rig.beacon) {
      rig.beacon.emissiveIntensity = 1.2 + 2.4 * (0.5 + 0.5 * Math.sin(time * 3.2));
    }

    if (shadowRef.current) {
      const fade = 1 - smoothstep(1, 55, planeSample.y);
      // Shadow follows outer trajectory + static forward offset.
      shadowRef.current.position.set(planeSample.x + 19.5, 0.035, 0);
      shadowRef.current.material.uniforms.uOpacity.value = 0.36 * fade;
      shadowRef.current.scale.setScalar(1 + (planeSample.y / 70) * 0.22);
    }

    if (skyRef.current) {
      skyRef.current.position.copy(camera.position);
    }

    // Seamless scroll-driven atmospheric fog curve (cubic S-curves + frame damping):
    // - 0%–2% (Clear Start): lighter fog (near=200, far=460) leaves terminal and parked
    //   aircraft silhouettes softly visible behind the runway.
    // - 2%–14% (Gradual Buildup): THREE.MathUtils.smoothstep eases fog into dense
    //   liftoff mist (near=105, far=180) as the aircraft accelerates.
    // - 14%–22% (Dense Liftoff Hold): keeps airport borders obscured during rotation.
    // - 22%–36%+ (Smooth Climb Clear): smoothstep opens near/far into clear cruising sky
    //   and blends tint toward upper golden-hour sky; 03 LANDING eases to 240..1050.
    if (fogRef.current) {
      const denseBuildup = THREE.MathUtils.smoothstep(p, 0.02, 0.14);
      const climbClear = THREE.MathUtils.smoothstep(p, 0.22, 0.36);
      const cruisePeak =
        THREE.MathUtils.smoothstep(p, 0.34, 0.54) *
        (1 - THREE.MathUtils.smoothstep(p, 0.66, 0.9));
      const landingFactor = THREE.MathUtils.smoothstep(p, 0.66, 0.9);

      const groundNear = lerp(200, 105, denseBuildup);
      const groundFar = lerp(460, 180, denseBuildup);
      const climbNear = lerp(groundNear, 430, climbClear);
      const climbFar = lerp(groundFar, 2150, climbClear);
      const cruiseNear = lerp(climbNear, 480, cruisePeak);
      const cruiseFar = lerp(climbFar, 2300, cruisePeak);

      const targetNear = lerp(cruiseNear, 240, landingFactor);
      const targetFar = lerp(cruiseFar, 1050, landingFactor);
      const targetColorMix = climbClear * (1 - landingFactor);

      const fogLambda = 6;
      fogRef.current.near = THREE.MathUtils.damp(fogRef.current.near, targetNear, fogLambda, dt);
      fogRef.current.far = THREE.MathUtils.damp(fogRef.current.far, targetFar, fogLambda, dt);
      fogColorMixRef.current = THREE.MathUtils.damp(
        fogColorMixRef.current,
        targetColorMix,
        fogLambda,
        dt,
      );
      fogRef.current.color
        .copy(FOG_COLOR_HORIZON)
        .lerp(FOG_COLOR_UPPER_SKY, fogColorMixRef.current);
    }
  });

  return (
    <>
      <fog ref={fogRef} attach="fog" args={[SKY_HORIZON_COLOR, 200, 460]} />
      <primitive object={root} />
      <primitive object={hkgAirport} />
      <primitive object={rig.plane} />
      <SkyDome skyRef={skyRef} />
      <SoftShadow shadowRef={shadowRef} />
      <hemisphereLight args={['#cfe0ff', '#6b4a33', 0.6]} />
      <ambientLight intensity={0.12} />
      <directionalLight
        color="#ffd0a0"
        intensity={2.7}
        position={[SUN_DIRECTION.x * 500, SUN_DIRECTION.y * 500, SUN_DIRECTION.z * 500]}
      />
      <directionalLight color="#8fb3e6" intensity={0.8} position={[260, 180, -220]} />
    </>
  );
}

const StoryStageCanvas = memo(function StoryStageCanvas({ progressRef, isMobile }) {
  return (
    <Canvas
      className="story-stage__canvas"
      dpr={isMobile ? [1, 1.4] : [1, 1.8]}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      camera={{ position: [-240, 19, 80], fov: 24, near: 0.5, far: 15000 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      aria-hidden="true"
    >
      <CameraRig progressRef={progressRef} />
      <Suspense fallback={null}>
        <Scene progressRef={progressRef} />
      </Suspense>
    </Canvas>
  );
});

useGLTF.preload(ENV_MODEL_URL);
useGLTF.preload(PLANE_MODEL_URL);
useGLTF.preload(HKG_MODEL_URL);

function Story3DStage() {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
  );

  useEffect(() => {
    const media = window.matchMedia('(max-width: 900px)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const traveled = Math.min(Math.max(-rect.top, 0), total);
      const next = total > 0 ? traveled / total : 0;
      const clamped = clamp(next);

      progressRef.current = clamped;
      setScrollProgress(clamped);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const stageState = useMemo(() => {
    if (scrollProgress < 0.34) return '01 TAKEOFF: HKG (HSUHK)';
    if (scrollProgress < 0.67) return '02 CRUISING: YUL (Concordia Exchange)';
    return '03 LANDING: Kinetix Lab';
  }, [scrollProgress]);

  const activeDock = scrollProgress < 0.34 ? 'hkg' : scrollProgress < 0.67 ? 'yul' : 'kx';

  return (
    <section ref={containerRef} className="stage-section stage-section--story">
      <div className="stage-sticky stage-sticky--story glass-panel">
        <div className="blueprint-grid" />

        <span className="stage-hud-label stage-hud-label--stage" style={{ top: '1rem', left: '1rem' }}>
          FLIGHT_PATH // STORY_ROUTE
        </span>

        <span className="stage-hud-label stage-hud-label--progress" style={{ top: '1rem', right: '1rem' }}>
          {isMobile ? `${Math.round(scrollProgress * 100)}%` : `PROGRESS: ${Math.round(scrollProgress * 100)}%`}
        </span>

        <aside className="story-stage__copy glass-panel">
          <p className="story-stage__eyebrow">Founder Journey</p>
          <h3>{stageState}</h3>
          <p>
            One route links the studio back to where it started: Hong Kong, Montreal, and the
            first build released as Kinetix Lab. Scroll to follow the aircraft from takeoff roll
            to touchdown.
          </p>
        </aside>

        <div className="story-stage__viewport story-stage__viewport--3d">
          <StoryStageCanvas progressRef={progressRef} isMobile={isMobile} />
          <div className="story-stage__docks">
            <div className={`story-stage__dock${activeDock === 'hkg' ? ' story-stage__dock--active' : ''}`}>
              HKG
            </div>
            <div className={`story-stage__dock${activeDock === 'yul' ? ' story-stage__dock--active' : ''}`}>
              YUL
            </div>
            <div className={`story-stage__dock${activeDock === 'kx' ? ' story-stage__dock--active' : ''}`}>
              Kinetix Lab
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Story3DStage;
