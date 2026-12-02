import { memo, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const MODEL_URL = '/models/kinetix_story_flight.glb?v=1';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const smoothstep = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const lerp = (a, b, t) => a + (b - a) * t;

const SUN_DIRECTION = new THREE.Vector3(-0.72, 0.16, 0.56).normalize();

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
  { p: 0, off: [-100, 14, 80], lens: 55 },
  { p: 0.22, off: [-85, 18, 72], lens: 52 },
  { p: 0.42, off: [-45, 28, 98], lens: 45 },
  { p: 0.58, off: [15, 34, 118], lens: 42 },
  { p: 0.76, off: [85, 20, 88], lens: 52 },
  { p: 0.9, off: [125, 12, 62], lens: 60 },
  { p: 1, off: [145, 9, 50], lens: 60 },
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
          uHorizon: { value: new THREE.Color('#e9b887') },
          uZenith: { value: new THREE.Color('#3f6699') },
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

function Scene({ progressRef, debugRef }) {
  const gltf = useGLTF(MODEL_URL);
  const root = gltf.scene;
  const threeScene = useThree((state) => state.scene);
  const gl = useThree((state) => state.gl);
  const camera = useThree((state) => state.camera);
  const shadowRef = useRef(null);
  const skyRef = useRef(null);

  const rig = useMemo(() => {
    const plane = root.getObjectByName('A320_Root');
    const gear = root.getObjectByName('A320_LandingGear');
    let beacon = null;

    root.traverse((object) => {
      if (!object.isMesh) return;
      object.castShadow = false;
      object.receiveShadow = false;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (!material) return;
        material.envMapIntensity = 0.7;
        if (material.name === 'MAT_A320_Beacon') beacon = material;
      });
    });

    return { plane, gear, beacon };
  }, [root]);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new RoomEnvironment();
    const envTarget = pmrem.fromScene(envScene, 0.04);
    threeScene.environment = envTarget.texture;
    threeScene.environmentIntensity = 0.55;
    threeScene.fog = new THREE.FogExp2('#d8a87a', 0.00055);

    return () => {
      threeScene.environment = null;
      threeScene.fog = null;
      if (envScene.dispose) envScene.dispose();
      envTarget.dispose();
      pmrem.dispose();
    };
  }, [gl, threeScene]);

  useEffect(() => {
    debugRef.current = {
      THREE,
      gl,
      threeScene,
      camera,
      rig,
      samplePlane,
      sampleCamera,
      getProgress: () => progressRef.current,
    };
    return () => {
      if (debugRef.current && debugRef.current.gl === gl) debugRef.current = null;
    };
  }, [camera, debugRef, gl, rig, threeScene]);

  useFrame((state) => {
    const p = clamp(progressRef.current);
    const plane = samplePlane(p);
    const time = state.clock.elapsedTime;

    if (rig.plane) {
      rig.plane.position.set(plane.x, plane.y, 0);
      rig.plane.rotation.z = plane.pitch;
    }

    if (rig.gear) {
      rig.gear.visible = p < 0.27 || p > 0.82;
    }

    if (rig.beacon) {
      rig.beacon.emissiveIntensity = 1.2 + 2.4 * (0.5 + 0.5 * Math.sin(time * 3.2));
    }

    if (shadowRef.current) {
      const fade = 1 - smoothstep(1, 55, plane.y);
      shadowRef.current.position.set(plane.x, 0.035, 0);
      shadowRef.current.material.uniforms.uOpacity.value = 0.36 * fade;
      shadowRef.current.scale.setScalar(1 + (plane.y / 70) * 0.22);
    }

    if (skyRef.current) {
      skyRef.current.position.copy(camera.position);
    }
  });

  return (
    <>
      <primitive object={root} />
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

const StoryStageCanvas = memo(function StoryStageCanvas({ progressRef, isMobile, debugRef }) {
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
        <Scene progressRef={progressRef} debugRef={debugRef} />
      </Suspense>
    </Canvas>
  );
});

useGLTF.preload(MODEL_URL);

function Story3DStage() {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const debugRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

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

  useEffect(() => {
    if (typeof window !== 'undefined') window.__kinetixStoryDebug = debugRef;
  }, []);

  return (
    <section ref={containerRef} className="stage-section stage-section--story">
      <div className="stage-sticky stage-sticky--story glass-panel">
        <div className="blueprint-grid" />

        <span className="stage-hud-label" style={{ top: '1rem', left: '1rem' }}>
          FLIGHT_PATH // STORY_ROUTE
        </span>

        <span className="stage-hud-label" style={{ top: '1rem', right: '1rem' }}>
          PROGRESS: {Math.round(scrollProgress * 100)}%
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
          <StoryStageCanvas progressRef={progressRef} isMobile={isMobile} debugRef={debugRef} />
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
