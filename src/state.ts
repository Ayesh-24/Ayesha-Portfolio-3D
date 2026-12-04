/**
 * Shared mutable scroll state.
 * GSAP ScrollTrigger writes `progress` (0..1 across the whole page);
 * the 3D camera rig and scene groups read it every frame.
 * Kept outside React state to avoid re-renders on scroll.
 */
export const scrollState = {
  progress: 0,
  /** pointer in normalized device coords (-1..1), updated by window listener */
  pointer: { x: 0, y: 0 },
};

/** Scene Z positions along the camera path. */
export const SCENE_Z = {
  hero: 0,
  services: -52,
  gallery: -110,
  finale: -180,
};

/** Progress ranges (0..1) for each scene, used for fades/explode/orbit blending. */
export const RANGES = {
  hero: [0, 0.2] as const,
  portal: [0.14, 0.3] as const,
  services: [0.3, 0.54] as const,
  gallery: [0.56, 0.84] as const,
  finale: [0.84, 1] as const,
};

export function rangeProgress(p: number, range: readonly [number, number]): number {
  const [a, b] = range;
  return Math.min(1, Math.max(0, (p - a) / (b - a)));
}

export function smoothstep(x: number): number {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}
