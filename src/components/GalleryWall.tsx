import { Component, ReactNode, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { useTexture, useGLTF, Billboard, Edges, MeshReflectorMaterial } from '@react-three/drei';
import { projects, profile, Project, Category } from '../content';
import { SCENE_Z, scrollState } from '../state';

interface Props {
  filter: 'All' | Category;
  onSelect: (project: Project) => void;
  onCardHover: (project: Project | null) => void;
}

const RADIUS = 12;
const CARD_Y = 2.4;

function AvatarGlb() {
  const { scene } = useGLTF(profile.avatarGlbUrl);
  return <primitive object={scene} scale={1.6} position={[0, 0.4, 0]} />;
}

/** If a GLB is missing/corrupt, fall back to the photo billboard instead of crashing. */
class GlbBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Scene 4 — curved 360° gallery wall of project cards, reflective blue floor,
 * glowing rock island with Ayesha's avatar (GLB if present, else photo billboard).
 */
export default function GalleryWall({ filter, onSelect, onCardHover }: Props) {
  const textures = useTexture(projects.map((p) => p.image));
  const avatarTex = useTexture(profile.avatarUrl);
  const [hasGlb, setHasGlb] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const cardRefs = useRef<(THREE.Group | null)[]>([]);
  const avatarRef = useRef<THREE.Group>(null);
  const hoveredId = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(profile.avatarGlbUrl, { method: 'HEAD' })
      .then((r) => {
        // SPA hosts return index.html (200, text/html) for missing files — only
        // treat it as a real GLB when the content type is not HTML.
        const ct = r.headers.get('content-type') || '';
        if (!cancelled && r.ok && !ct.includes('text/html')) setHasGlb(true);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const texArray = useMemo(() => {
    const arr = Array.isArray(textures) ? textures : [textures];
    arr.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
    });
    if (avatarTex) avatarTex.colorSpace = THREE.SRGBColorSpace;
    return arr;
  }, [textures, avatarTex]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // Hide until the camera approaches: card Edges ignore fog and would
    // otherwise show as tiny gold rectangles through the hero ring.
    if (groupRef.current) groupRef.current.visible = scrollState.progress > 0.46;
    // avatar idle float
    if (avatarRef.current) {
      avatarRef.current.position.y = 1.95 + Math.sin(t * 1.1) * 0.07;
    }
    // card filter + hover scaling
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const project = projects[i];
      const matches = filter === 'All' || project.category === filter;
      const target = !matches ? 0.001 : hoveredId.current === project.id ? 1.1 : 1;
      const s = THREE.MathUtils.damp(card.scale.x, target, 7, delta);
      card.scale.setScalar(s);
      card.visible = s > 0.01;
    });
  });

  const handleOver = (project: Project) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    hoveredId.current = project.id;
    onCardHover(project);
    document.body.style.cursor = 'pointer';
  };

  const handleOut = () => {
    hoveredId.current = null;
    onCardHover(null);
    document.body.style.cursor = '';
  };

  return (
    <group ref={groupRef} position={[0, 0, SCENE_Z.gallery]}>
      {/* reflective blue floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[16, 48]} />
        <MeshReflectorMaterial
          blur={[280, 80]}
          resolution={1024}
          mixBlur={0.9}
          mixStrength={12}
          roughness={0.9}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050f33"
          metalness={0.6}
          mirror={0.6}
        />
      </mesh>

      {/* glowing rock island */}
      <mesh position={[0, 0.18, 0]} scale={[1, 0.45, 1]}>
        <icosahedronGeometry args={[1.7, 1]} />
        <meshStandardMaterial
          color="#0b2a8f"
          emissive="#0a2cff"
          emissiveIntensity={0.4}
          roughness={0.6}
          flatShading
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <torusGeometry args={[2.3, 0.03, 8, 72]} />
        <meshBasicMaterial color="#f2b632" toneMapped={false} transparent opacity={0.8} />
      </mesh>
      <pointLight position={[0, 3.2, 0]} intensity={10} color="#f2b632" distance={12} />

      {/* avatar: GLB if provided, else photo billboard */}
      <group ref={avatarRef} position={[0, 1.95, 0]}>
        {hasGlb ? (
          <GlbBoundary
            fallback={
              <Billboard>
                <mesh>
                  <planeGeometry args={[1.05, 2.1]} />
                  <meshBasicMaterial map={avatarTex} transparent toneMapped={false} />
                </mesh>
              </Billboard>
            }
          >
            <Suspense fallback={null}>
              <AvatarGlb />
            </Suspense>
          </GlbBoundary>
        ) : (
          <Billboard>
            <mesh>
              <planeGeometry args={[1.05, 2.1]} />
              <meshBasicMaterial map={avatarTex} transparent toneMapped={false} />
            </mesh>
          </Billboard>
        )}
      </group>

      {/* project cards on a cylinder */}
      {projects.map((project, i) => {
        const angle = (i / projects.length) * Math.PI * 2;
        const x = Math.sin(angle) * RADIUS;
        const z = Math.cos(angle) * RADIUS;
        return (
          <group
            key={project.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            position={[x, CARD_Y, z]}
            rotation={[0, angle + Math.PI, 0]}
          >
            <mesh
              onPointerOver={handleOver(project)}
              onPointerOut={handleOut}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(project);
              }}
            >
              <planeGeometry args={[3.6, 2.2]} />
              <meshBasicMaterial map={texArray[i]} toneMapped={false} />
              <Edges scale={1.01} color="#f2b632" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
