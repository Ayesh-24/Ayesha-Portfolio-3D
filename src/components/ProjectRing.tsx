import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { ringImages } from '../content';
import { scrollState } from '../state';

interface Props {
  onTileHover: (label: string | null) => void;
}

const RINGS = [
  { radius: 5.5, height: 1.5, count: 10, speed: 0.1, z: 0 },
  { radius: 7.1, height: 1.8, count: 14, speed: -0.07, z: -1.0 },
  { radius: 8.7, height: 2.1, count: 18, speed: 0.05, z: -2.0 },
];

/**
 * A plane bent around the Z axis (the ring's axis) so the tile follows the
 * ring's curvature: local +X is tangential, +Y is radial, edges curve away
 * from the camera (-Z). Front face (+Z) always faces the camera, so textures
 * never appear mirrored.
 */
function bentTileGeometry(width: number, height: number, radius: number) {
  const geo = new THREE.PlaneGeometry(width, height, 12, 1);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const angle = x / radius;
    pos.setXYZ(i, Math.sin(angle) * radius, y, (Math.cos(angle) - 1) * radius);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Scene 1 — three concentric rotating donut rings of curved project tiles
 * facing the camera, surrounding the centered headline. The camera later
 * dives through the ring center (portal transition).
 */
export default function ProjectRing({ onTileHover }: Props) {
  const textures = useTexture(ringImages.map((i) => i.src));
  const groupRef = useRef<THREE.Group>(null);
  const ringRefs = useRef<(THREE.Group | null)[]>([]);
  const hovered = useRef<THREE.Mesh | null>(null);

  const texArray = useMemo(() => {
    const arr = Array.isArray(textures) ? textures : [textures];
    arr.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
    });
    return arr;
  }, [textures]);

  // one shared bent geometry per ring (same tile size within a ring)
  const ringGeometries = useMemo(
    () =>
      RINGS.map((ring) => {
        const arc = (Math.PI * 2 * ring.radius) / ring.count;
        return bentTileGeometry(arc * 0.8, ring.height, ring.radius);
      }),
    [],
  );

  useEffect(
    () => () => {
      ringGeometries.forEach((g) => g.dispose());
    },
    [ringGeometries],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    // only render during the hero/portal act
    if (groupRef.current) groupRef.current.visible = scrollState.progress < 0.42;
    // rotate each ring around the Z axis (toward the camera) at its own speed
    RINGS.forEach((ring, i) => {
      const g = ringRefs.current[i];
      if (g) g.rotation.z += ring.speed * delta;
    });
    // mouse parallax tilt on the whole ring assembly
    if (groupRef.current) {
      const targetX = scrollState.pointer.y * -0.12;
      const targetY = scrollState.pointer.x * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetX, 3, delta);
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetY, 3, delta);
      groupRef.current.position.y = 0.2 + Math.sin(t * 0.4) * 0.08;
    }
    // hover lift easing
    if (hovered.current) {
      const s = THREE.MathUtils.damp(hovered.current.scale.x, 1.07, 8, delta);
      hovered.current.scale.setScalar(s);
    }
  });

  const handleOver = (label: string) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (hovered.current && hovered.current !== e.object) hovered.current.scale.setScalar(1);
    hovered.current = e.object as THREE.Mesh;
    onTileHover(label);
    document.body.style.cursor = 'pointer';
  };

  const handleOut = () => {
    if (hovered.current) hovered.current.scale.setScalar(1);
    hovered.current = null;
    onTileHover(null);
    document.body.style.cursor = '';
  };

  let texIndex = 0;

  return (
    <group ref={groupRef} position={[0, 0.2, 0]}>
      {/* thin gold guide ring (in the XY plane, facing the camera) */}
      <mesh>
        <torusGeometry args={[4.6, 0.015, 8, 128]} />
        <meshBasicMaterial color="#f2b632" transparent opacity={0.55} toneMapped={false} />
      </mesh>

      {RINGS.map((ring, ri) => {
        const step = (Math.PI * 2) / ring.count;
        return (
          <group
            key={ri}
            ref={(el) => {
              ringRefs.current[ri] = el;
            }}
            position={[0, 0, ring.z]}
          >
            {Array.from({ length: ring.count }).map((_, i) => {
              const img = ringImages[texIndex % ringImages.length];
              const tex = texArray[texIndex % texArray.length];
              texIndex += 1;
              const theta = i * step;
              return (
                <mesh
                  key={i}
                  geometry={ringGeometries[ri]}
                  position={[Math.cos(theta) * ring.radius, Math.sin(theta) * ring.radius, 0]}
                  rotation={[0, 0, theta - Math.PI / 2]}
                  onPointerOver={handleOver(img.label)}
                  onPointerOut={handleOut}
                >
                  <meshBasicMaterial map={tex} toneMapped={false} />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}
