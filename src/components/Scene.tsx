import { Suspense, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles, PerformanceMonitor, useTexture } from '@react-three/drei';
import ProjectRing from './ProjectRing';
import ServicesExplode from './ServicesExplode';
import GalleryWall from './GalleryWall';
import { Project, Category, ringImages, projects, profile } from '../content';
import { scrollState, SCENE_Z, smoothstep } from '../state';

// Start loading every scene texture as soon as this module evaluates, so the
// hero ring is ready before the preloader lifts (no blank first paint).
useTexture.preload([
  ...ringImages.map((i) => i.src),
  ...projects.map((p) => p.image),
  profile.avatarUrl,
]);

interface SceneProps {
  filter: 'All' | Category;
  onSelect: (project: Project) => void;
  onCardHover: (project: Project | null) => void;
  onTileHover: (label: string | null) => void;
}

interface Keyframe {
  p: number;
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
}

const CAMERA_PATH: Keyframe[] = [
  { p: 0.0, pos: [0, 0.4, 22.5], look: [0, 0.2, 0], fov: 50 },
  { p: 0.1, pos: [0, 0.3, 14], look: [0, 0.2, 0], fov: 54 },
  { p: 0.18, pos: [0, 0.2, 2], look: [0, 0.2, -20], fov: 72 },
  { p: 0.26, pos: [0, 0.3, -14], look: [0, 0.3, -40], fov: 80 },
  { p: 0.34, pos: [0, 1.2, -30], look: [0, 1, -52], fov: 55 },
  { p: 0.46, pos: [0, 1.4, -42], look: [0, 1, -52], fov: 52 },
  { p: 0.56, pos: [0, 1.6, -70], look: [0, 1.6, -110], fov: 55 },
  { p: 0.66, pos: [0, 1.7, -104], look: [0, 1.6, -118], fov: 58 },
  { p: 0.78, pos: [0, 1.7, -110], look: [0, 1.6, -130], fov: 58 },
  { p: 0.88, pos: [0, 1.8, -140], look: [0, 1.6, -170], fov: 55 },
  { p: 1.0, pos: [0, 1.8, -158], look: [0, 1.6, -180], fov: 52 },
];

const BG_KEYS: { p: number; color: THREE.Color }[] = [
  { p: 0, color: new THREE.Color('#2b3040') },
  { p: 0.3, color: new THREE.Color('#0a2cff') },
  { p: 0.65, color: new THREE.Color('#061a6b') },
  { p: 1, color: new THREE.Color('#030b30') },
];

function samplePath(p: number) {
  let a = CAMERA_PATH[0];
  let b = CAMERA_PATH[CAMERA_PATH.length - 1];
  for (let i = 0; i < CAMERA_PATH.length - 1; i++) {
    if (p >= CAMERA_PATH[i].p && p <= CAMERA_PATH[i + 1].p) {
      a = CAMERA_PATH[i];
      b = CAMERA_PATH[i + 1];
      break;
    }
  }
  const local = smoothstep((p - a.p) / Math.max(b.p - a.p, 0.0001));
  const pos = new THREE.Vector3().fromArray(a.pos).lerp(new THREE.Vector3().fromArray(b.pos), local);
  const look = new THREE.Vector3().fromArray(a.look).lerp(new THREE.Vector3().fromArray(b.look), local);
  const fov = THREE.MathUtils.lerp(a.fov, b.fov, local);
  return { pos, look, fov };
}

function sampleBg(p: number, out: THREE.Color) {
  let a = BG_KEYS[0];
  let b = BG_KEYS[BG_KEYS.length - 1];
  for (let i = 0; i < BG_KEYS.length - 1; i++) {
    if (p >= BG_KEYS[i].p && p <= BG_KEYS[i + 1].p) {
      a = BG_KEYS[i];
      b = BG_KEYS[i + 1];
      break;
    }
  }
  const local = (p - a.p) / Math.max(b.p - a.p, 0.0001);
  out.copy(a.color).lerp(b.color, Math.min(1, Math.max(0, local)));
}

/** Scroll-driven cinematic camera with mouse parallax. */
function CameraRig() {
  const lookCurrent = useRef(new THREE.Vector3(0, 0.2, 0));
  const bgColor = useRef(new THREE.Color('#2b3040'));
  const { scene } = useThree();

  useFrame((state, delta) => {
    const p = scrollState.progress;
    const { pos, look, fov } = samplePath(p);

    // mouse parallax
    pos.x += scrollState.pointer.x * 0.7;
    pos.y += scrollState.pointer.y * 0.35;
    look.x += scrollState.pointer.x * 1.4;
    look.y += scrollState.pointer.y * 0.5;

    const cam = state.camera as THREE.PerspectiveCamera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, pos.x, 2.4, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, pos.y, 2.4, delta);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, pos.z, 2.4, delta);

    lookCurrent.current.x = THREE.MathUtils.damp(lookCurrent.current.x, look.x, 2.6, delta);
    lookCurrent.current.y = THREE.MathUtils.damp(lookCurrent.current.y, look.y, 2.6, delta);
    lookCurrent.current.z = THREE.MathUtils.damp(lookCurrent.current.z, look.z, 2.6, delta);
    cam.lookAt(lookCurrent.current);

    const nextFov = THREE.MathUtils.damp(cam.fov, fov, 3, delta);
    if (Math.abs(nextFov - cam.fov) > 0.01) {
      cam.fov = nextFov;
      cam.updateProjectionMatrix();
    }

    // background + fog color journey: slate → electric blue → deep blue
    sampleBg(p, bgColor.current);
    if (scene.background instanceof THREE.Color) scene.background.copy(bgColor.current);
    if (scene.fog) scene.fog.color.copy(bgColor.current);
  });

  return null;
}

/** Finale backdrop: rotating gold ring + glowing orb. */
function FinaleBackdrop() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const orbRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // only render during the finale act (keeps earlier scenes clean)
    if (groupRef.current) groupRef.current.visible = scrollState.progress > 0.74;
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.08;
      ringRef.current.rotation.x = Math.sin(t * 0.3) * 0.15;
    }
    if (orbRef.current) {
      orbRef.current.scale.setScalar(1 + Math.sin(t * 0.9) * 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[0, 2.2, SCENE_Z.finale]}>
      <mesh ref={ringRef}>
        <torusGeometry args={[6, 0.07, 12, 128]} />
        <meshStandardMaterial color="#f2b632" emissive="#f2b632" emissiveIntensity={1.4} roughness={0.3} />
      </mesh>
      <mesh ref={orbRef}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshStandardMaterial
          color="#0a2cff"
          emissive="#0a2cff"
          emissiveIntensity={1.8}
          roughness={0.15}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight position={[0, 0, 3]} intensity={16} color="#f2b632" distance={22} />
    </group>
  );
}

export default function Scene({ filter, onSelect, onCardHover, onTileHover }: SceneProps) {
  const [dpr, setDpr] = useState(1.75);
  const fogArgs = useMemo(() => ['#2b3040', 18, 62] as const, []);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.4, 22.5], fov: 50, near: 0.1, far: 260 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
    >
      <color attach="background" args={['#2b3040']} />
      <fog attach="fog" args={fogArgs} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 9, 6]} intensity={1.1} />

      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.75)} />

      <CameraRig />

      <Sparkles count={130} scale={[32, 12, 32]} position={[0, 1, 0]} size={2.4} speed={0.35} color="#f2b632" opacity={0.7} />
      <Sparkles count={280} scale={[44, 16, 200]} position={[0, 2, -95]} size={2} speed={0.25} color="#7ea2ff" opacity={0.65} />

      <Suspense fallback={null}>
        <ProjectRing onTileHover={onTileHover} />
        <ServicesExplode />
        <GalleryWall filter={filter} onSelect={onSelect} onCardHover={onCardHover} />
      </Suspense>

      <FinaleBackdrop />
    </Canvas>
  );
}
