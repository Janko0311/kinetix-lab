import { memo, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const MODEL_URL = '/models/kinetix_home.glb?v=3';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const smoothstep = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const HELPER_PREFIXES = ['HJ_BB_', 'HJ_Grid_', 'HJ_Tick_', 'HJ_Cross_', 'HJ_Guide_'];

const START_POSITION = [2.05, 1.5, 1.55];
const END_POSITION = [1.3, 1.22, 0.3];
const START_TARGET = [0.05, 1.0, -1.6];
const END_TARGET = [0.1, 0.92, -1.6];
const KEY_LIGHT_POSITION = [-4.5, 4.6, 0.6];
const KEY_TARGET = [0.05, 0.95, -1.55];
const FILL_LIGHT_POSITION = [2.6, 2.2, 0.6];

const LAPTOP_SCREEN_TEXTURE_URL = '/textures/Laptop_screen.png?v=2';
const LAPTOP_SCREEN_ZOOM = 1.13;
const LAPTOP_SCREEN_REPEAT_X = 1 / LAPTOP_SCREEN_ZOOM;
const LAPTOP_SCREEN_REPEAT_Y = 0.8828;
const LAPTOP_SCREEN_OFFSET_X = (1 - LAPTOP_SCREEN_REPEAT_X) / 2;
const LAPTOP_SCREEN_OFFSET_Y = 0.0401;

const lerp = (a, b, t) => a + (b - a) * t;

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
    const eased = p * p * (3 - 2 * p);

    camera.position.set(
      lerp(START_POSITION[0], END_POSITION[0], eased),
      lerp(START_POSITION[1], END_POSITION[1], eased),
      lerp(START_POSITION[2], END_POSITION[2], eased),
    );
    camera.lookAt(
      lerp(START_TARGET[0], END_TARGET[0], eased),
      lerp(START_TARGET[1], END_TARGET[1], eased),
      lerp(START_TARGET[2], END_TARGET[2], eased),
    );

    resizeFov(camera, lerp(36, 52, eased), size.width / Math.max(size.height, 1));
  });

  return null;
}

function Scene({ progressRef, isMobile }) {
  const gltf = useGLTF(MODEL_URL);
  const root = gltf.scene;
  const threeScene = useThree((state) => state.scene);
  const gl = useThree((state) => state.gl);
  const laptopTexture = useTexture(LAPTOP_SCREEN_TEXTURE_URL);

  const keyLight = useRef(null);
  const hemiLight = useRef(null);
  const fillLight = useRef(null);
  const lightTarget = useRef(null);
  const coolKey = useMemo(() => new THREE.Color('#9db8ff'), []);
  const warmKey = useMemo(() => new THREE.Color('#ffd6a0'), []);

  const rig = useMemo(() => {
    const helperMaterials = new Set();
    const uiObjects = [];
    const screenMaterials = new Map();

    root.traverse((object) => {
      if (!object.isMesh) return;
      const name = object.name || '';
      const isHelper = HELPER_PREFIXES.some((prefix) => name.startsWith(prefix));
      const isRoomShell = /^HJ_(Wall|Ceiling|Floor|Window)/.test(name);
      object.castShadow = !isHelper && !isRoomShell;
      object.receiveShadow = true;

      const materials = Array.isArray(object.material) ? object.material : [object.material];

      if (isHelper) {
        materials.forEach((material) => material && helperMaterials.add(material));
      }

      if (name.startsWith('HJ_UI_')) {
        object.userData.baseScale = object.scale.clone();
        object.visible = false;
        uiObjects.push(object);
      }

      materials.forEach((material) => {
        if (!material) return;
        const materialName = material.name || '';
        const isScreen = materialName.includes('UI_Screen');
        const isBar = materialName.includes('UI_Bar');
        const isWindow = materialName.includes('Window_Sky');
        if (isScreen || isBar || isWindow) {
          if (!screenMaterials.has(material)) {
            const base = material.emissiveIntensity || 1;
            screenMaterials.set(material, { base, kind: isWindow ? 'window' : 'ui' });
          }
          if (!isWindow) material.toneMapped = false;
        }
      });
    });

    helperMaterials.forEach((material) => {
      material.transparent = true;
      material.depthWrite = false;
      material.toneMapped = false;
      material.emissiveIntensity = 2.4;
      material.opacity = 1;
    });

    return {
      helperMaterials: [...helperMaterials],
      uiObjects,
      screenMaterials: [...screenMaterials.entries()].map(([material, info]) => ({ material, ...info })),
    };
  }, [root]);

  useEffect(() => {
    laptopTexture.flipY = false;
    laptopTexture.colorSpace = THREE.SRGBColorSpace;
    laptopTexture.wrapS = THREE.ClampToEdgeWrapping;
    laptopTexture.wrapT = THREE.ClampToEdgeWrapping;
    laptopTexture.repeat.set(LAPTOP_SCREEN_REPEAT_X, LAPTOP_SCREEN_REPEAT_Y);
    laptopTexture.offset.set(LAPTOP_SCREEN_OFFSET_X, LAPTOP_SCREEN_OFFSET_Y);
    laptopTexture.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    laptopTexture.needsUpdate = true;
  }, [laptopTexture, gl]);

  const laptopScreen = useMemo(() => {
    let found = null;
    root.traverse((object) => {
      if (object.isMesh && object.name === 'HJ_Laptop_Screen') found = object;
    });
    return found;
  }, [root]);

  useEffect(() => {
    if (!laptopScreen) return undefined;

    const originalGeometry = laptopScreen.geometry;
    const geometry = originalGeometry.clone();
    const position = geometry.getAttribute('position');
    if (!position) return undefined;

    let maxZ = -Infinity;
    for (let i = 0; i < position.count; i += 1) {
      maxZ = Math.max(maxZ, position.getZ(i));
    }

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < position.count; i += 1) {
      if (position.getZ(i) < maxZ - 1e-4) continue;
      const x = position.getX(i);
      const y = position.getY(i);
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }

    if (maxX <= minX || maxY <= minY) {
      minX = Infinity;
      maxX = -Infinity;
      minY = Infinity;
      maxY = -Infinity;
      for (let i = 0; i < position.count; i += 1) {
        const x = position.getX(i);
        const y = position.getY(i);
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
    }

    const uv = new THREE.BufferAttribute(new Float32Array(position.count * 2), 2);
    for (let i = 0; i < position.count; i += 1) {
      const u = (position.getX(i) - minX) / (maxX - minX);
      const v = 1 - (position.getY(i) - minY) / (maxY - minY);
      uv.setXY(i, u, v);
    }
    uv.needsUpdate = true;
    geometry.setAttribute('uv', uv);
    laptopScreen.geometry = geometry;

    return () => {
      laptopScreen.geometry = originalGeometry;
      geometry.dispose();
    };
  }, [laptopScreen]);

  const laptopScreenMaterial = useMemo(() => {
    if (!laptopScreen) return null;

    const source = Array.isArray(laptopScreen.material)
      ? laptopScreen.material[0]
      : laptopScreen.material;
    const material = source.clone();

    material.name = 'HJ_Laptop_Screen_Live';
    material.map = laptopTexture;
    material.emissiveMap = laptopTexture;
    material.emissive = new THREE.Color('#ffffff');
    material.emissiveIntensity = 0;
    material.color = new THREE.Color('#000000');
    material.roughness = 0.12;
    material.metalness = 0;
    material.transparent = false;
    material.needsUpdate = true;

    return material;
  }, [laptopScreen, laptopTexture]);

  useLayoutEffect(() => {
    if (!laptopScreen || !laptopScreenMaterial) return undefined;

    const previous = laptopScreen.material;
    laptopScreen.material = laptopScreenMaterial;

    return () => {
      if (laptopScreen.material === laptopScreenMaterial) {
        laptopScreen.material = previous;
      }
    };
  }, [laptopScreen, laptopScreenMaterial]);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new RoomEnvironment();
    const envTarget = pmrem.fromScene(envScene, 0.04);
    threeScene.environment = envTarget.texture;
    threeScene.environmentIntensity = 0.12;
    threeScene.fog = new THREE.FogExp2('#060b14', 0.028);

    return () => {
      threeScene.environment = null;
      threeScene.fog = null;
      if (envScene.dispose) envScene.dispose();
      envTarget.dispose();
      pmrem.dispose();
    };
  }, [gl, threeScene]);

  useEffect(() => {
    if (keyLight.current && lightTarget.current) {
      keyLight.current.target = lightTarget.current;
    }
  }, []);

  useFrame(() => {
    const p = clamp(progressRef.current);
    const materialized = smoothstep(0.1, 0.6, p);
    const activated = smoothstep(0.45, 0.66, p);

    if (keyLight.current) {
      keyLight.current.intensity = 0.45 + 2.7 * materialized;
      keyLight.current.color.copy(coolKey).lerp(warmKey, materialized);
    }
    if (hemiLight.current) {
      hemiLight.current.intensity = 0.08 + 0.55 * materialized;
    }
    if (fillLight.current) {
      fillLight.current.intensity = 0.5 + 14 * materialized;
      fillLight.current.color.copy(coolKey).lerp(warmKey, materialized * 0.8);
    }

    threeScene.environmentIntensity = 0.1 + 0.9 * materialized;
    gl.toneMappingExposure = 0.9 + 0.12 * materialized;

    const blueprintOpacity = 1 - smoothstep(0.12, 0.55, p);
    rig.helperMaterials.forEach((material) => {
      material.opacity = blueprintOpacity;
    });

    const uiScale = 0.9 + 0.1 * activated;
    rig.uiObjects.forEach((object) => {
      object.visible = activated > 0.001;
      object.scale.copy(object.userData.baseScale).multiplyScalar(uiScale);
    });

    rig.screenMaterials.forEach(({ material, base, kind }) => {
      const multiplier =
        kind === 'window' ? 0.45 + 0.55 * smoothstep(0.05, 0.4, p) : 0.2 + 0.8 * activated;
      material.emissiveIntensity = base * multiplier;
    });

    if (laptopScreenMaterial) {
      const active = p >= 0.5;

      if (active) {
        if (laptopScreenMaterial.map !== laptopTexture) {
          laptopScreenMaterial.map = laptopTexture;
          laptopScreenMaterial.emissiveMap = laptopTexture;
          laptopScreenMaterial.needsUpdate = true;
        }
        laptopScreenMaterial.color.set('#000000');
        laptopScreenMaterial.emissive.set('#ffffff');
        laptopScreenMaterial.emissiveIntensity = smoothstep(0.5, 0.52, p);
      } else {
        laptopScreenMaterial.color.set('#000000');
        laptopScreenMaterial.emissiveIntensity = 0;
      }
    }
  });

  return (
    <>
      <primitive object={root} />
      <object3D ref={lightTarget} position={KEY_TARGET} />
      <hemisphereLight ref={hemiLight} args={['#cfe2ff', '#0a1017', 0.1]} />
      <directionalLight
        ref={keyLight}
        position={KEY_LIGHT_POSITION}
        intensity={0.6}
        castShadow
        shadow-mapSize={isMobile ? [1024, 1024] : [2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-near={0.5}
        shadow-camera-far={22}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />
      <pointLight
        ref={fillLight}
        position={FILL_LIGHT_POSITION}
        intensity={2}
        distance={9}
        decay={2}
        color="#bfd6ff"
      />
    </>
  );
}

const HomeStageCanvas = memo(function HomeStageCanvas({ progressRef, isMobile }) {
  return (
    <Canvas
      className="home-stage__canvas"
      shadows
      dpr={isMobile ? [1, 1.5] : [1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: START_POSITION, fov: 31, near: 0.1, far: 80 }}
      onCreated={({ gl }) => {
        gl.setClearAlpha(0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.95;
      }}
      aria-hidden="true"
    >
      <CameraRig progressRef={progressRef} />
      <Suspense fallback={null}>
        <Scene progressRef={progressRef} isMobile={isMobile} />
      </Suspense>
    </Canvas>
  );
});

useGLTF.preload(MODEL_URL);
useTexture.preload(LAPTOP_SCREEN_TEXTURE_URL);

function getStage(progress) {
  if (progress < 0.22) {
    return { code: '01', mode: 'BLUEPRINT_MODE', label: '01 Wireframe Blueprint' };
  }
  if (progress < 0.5) {
    return { code: '02', mode: 'MATERIALIZATION', label: '02 Hardware Materialization' };
  }
  if (progress < 0.78) {
    return { code: '03', mode: 'ACTIVATION', label: '03 Product Activation' };
  }
  return { code: '04', mode: 'FINAL_COMPOSITION', label: '04 Final Confidence' };
}

function Home3DStage() {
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

  const stage = useMemo(() => getStage(scrollProgress), [scrollProgress]);

  return (
    <section ref={containerRef} className="stage-section stage-section--home">
      <div className="stage-sticky stage-sticky--home glass-panel">
        <div className="blueprint-grid" />

        <div className="home-stage__viewport home-stage__viewport--3d" aria-hidden="true">
          <HomeStageCanvas progressRef={progressRef} isMobile={isMobile} />
        </div>

        <span className="stage-hud-label stage-hud-label--stage" style={{ top: '1rem', left: '1rem' }}>
          STAGE_{stage.code} // {stage.mode}
        </span>

        <span className="stage-hud-label stage-hud-label--progress" style={{ top: '1rem', right: '1rem' }}>
          {isMobile ? `${Math.round(scrollProgress * 100)}%` : `SCROLL: ${Math.round(scrollProgress * 100)}%`}
        </span>

        <aside className="home-stage__copy glass-panel">
          <p className="home-stage__eyebrow">Live Scene</p>
          <h3>{stage.label}</h3>
          <p>
            A scroll-driven workspace that moves from structural blueprint to a finished,
            product-ready studio environment.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default Home3DStage;
