import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Edges, Line } from '@react-three/drei';
import { services } from '../content';
import { scrollState, rangeProgress, smoothstep, SCENE_Z } from '../state';

/**
 * Scene 3 — a glowing layered object that explodes into 5 floating layers,
 * one per skill, with gold leader lines pointing toward the HTML labels.
 */
export default function ServicesExplode() {
  const groupRef = useRef<THREE.Group>(null);
  const layerRefs = useRef<(THREE.Group | null)[]>([]);
  const lineRefs = useRef<(THREE.Group | null)[]>([]);
  const orbRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const p = scrollState.progress;
    const e = smoothstep(rangeProgress(p, [0.34, 0.5]));
    const t = state.clock.elapsedTime;

    // Hide outside the services act: the gold Edges/Line materials ignore
    // fog, so without this the wireframe leaks into the hero/portal scenes.
    if (groupRef.current) groupRef.current.visible = p > 0.27 && p < 0.64;

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.12 + e * 0.35;
      // fixed tilt so the slabs read as 3D glass plates, not thin lines
      groupRef.current.rotation.x = 0.42;
      groupRef.current.position.y = 1 + Math.sin(t * 0.6) * 0.08;
    }

    layerRefs.current.forEach((layer, i) => {
      if (!layer) return;
      const stackedY = (i - 2) * 0.36;
      const explodedY = (i - 2) * 0.95;
      layer.position.y = THREE.MathUtils.damp(
        layer.position.y,
        THREE.MathUtils.lerp(stackedY, explodedY, e),
        6,
        delta,
      );
      layer.rotation.y = THREE.MathUtils.lerp(0, (i - 2) * 0.14, e);
      layer.position.x = THREE.MathUtils.lerp(0, (i % 2 === 0 ? -0.25 : 0.25) * e, 1);
    });

    // leader lines "draw in" by scaling from the layer outward
    lineRefs.current.forEach((line) => {
      if (!line) return;
      const s = THREE.MathUtils.damp(line.scale.x, Math.max(e, 0.001), 6, delta);
      line.scale.set(s, 1, 1);
    });

    if (orbRef.current) {
      const pulse = 1 + Math.sin(t * 1.6) * 0.06;
      orbRef.current.scale.setScalar(pulse * (1 - e * 0.35));
    }
  });

  return (
    <group ref={groupRef} position={[-1.6, 1, SCENE_Z.services]} scale={1.8}>
      {/* central glowing orb */}
      <mesh ref={orbRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshStandardMaterial
          color="#0a2cff"
          emissive="#0a2cff"
          emissiveIntensity={2.1}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
      <pointLight position={[0, 0, 2]} intensity={14} color="#f2b632" distance={14} />

      {services.map((service, i) => (
        <group
          key={service.id}
          ref={(el) => {
            layerRefs.current[i] = el;
          }}
          position={[0, (i - 2) * 0.36, 0]}
        >
          <mesh>
            <boxGeometry args={[3.1, 0.3, 2.1]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#123a9e' : '#0a2cff'}
              transparent
              opacity={0.88}
              roughness={0.15}
              metalness={0.35}
              emissive="#0a2cff"
              emissiveIntensity={0.55}
            />
            <Edges scale={1.02} color="#f2b632" />
          </mesh>
          {/* gold leader line toward the HTML label column */}
          <group
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
            position={[1.55, 0, 0]}
            scale={[0.001, 1, 1]}
          >
            <Line
              points={[
                [0, 0, 0],
                [1.6, 0.18, 0],
                [2.6, 0.18, 0],
              ]}
              color="#f2b632"
              lineWidth={1.2}
              transparent
              opacity={0.85}
            />
            <mesh position={[2.6, 0.18, 0]}>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshBasicMaterial color="#f2b632" toneMapped={false} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}
