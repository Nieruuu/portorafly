/**
 * Where the hero's clay badges sit, shared by the 3D scene and by the intro that hands its badges over to it.
 * Plain math only, so the intro can place its badges without loading three.js.
 */
export type Vec3 = readonly [number, number, number];
export type Euler = readonly [number, number, number];

/** The intro's badges have landed on the hero; the 3D scene may start now. */
export const INTRO_LANDED_EVENT = 'portfolio:intro-landed';
/** The 3D scene has drawn its first frame. */
export const SCENE_READY_EVENT = 'portfolio:scene-ready';

export const SCENE_CAMERA_POSITION: Vec3 = [0, 0.25, 10];
export const sceneZoom = (width: number, height: number) => Math.min(width / 5.8, height / 6.5);
export const INSTALLATION_ROTATION: Euler = [0.02, -0.18, -0.08];
export const BADGE_SIZE = 1.28;
export const BADGE_DEPTH = 0.43;
export const PLINTH = { position: [0, -2.38, -0.3] as Vec3, radiusTop: 2.15, radiusBottom: 2.22, height: 0.23 };

export function badgePlacement(index: number, count: number) {
  const angle = (index / count) * Math.PI * 2 + 0.25;
  return {
    position: [Math.cos(angle) * 2.05, Math.sin(angle) * 2.15 + 0.15, Math.sin(index * 2) * 0.3] as Vec3,
    rotation: [0.12, (index % 2 ? -1 : 1) * 0.24, Math.sin(index * 3) * 0.15] as Euler,
  };
}

/** A badge's idle float `time` seconds after the scene starts. */
export function badgeFloat(index: number, time: number) {
  const phase = index * 1.37;
  return {
    position: [0, Math.sin(time * 0.72 + phase) * 0.13, Math.cos(time * 0.46 + phase) * 0.07] as Vec3,
    rotation: [Math.sin(time * 0.38 + phase) * 0.11, Math.sin(time * 0.43 + phase) * 0.32, Math.sin(time * 0.56 + phase) * 0.12] as Euler,
  };
}

/** A CSS rotation: axis and angle in radians, in screen space (y down). */
export type CssRotation = readonly ['X' | 'Y' | 'Z', number];

/** Where an element should end up on screen: centre, box size and the rotations to apply, outermost first. */
export interface ScreenPlacement { x: number; y: number; width: number; height: number; rotations: CssRotation[] }

/** Rotates a vector by a three.js Euler in XYZ order (Rx · Ry · Rz · v). */
function rotate([x, y, z]: Vec3, [a, b, c]: Euler): Vec3 {
  const x1 = x * Math.cos(c) - y * Math.sin(c), y1 = x * Math.sin(c) + y * Math.cos(c);
  const x2 = x1 * Math.cos(b) + z * Math.sin(b), z2 = -x1 * Math.sin(b) + z * Math.cos(b);
  return [x2, y1 * Math.cos(a) - z2 * Math.sin(a), y1 * Math.sin(a) + z2 * Math.cos(a)];
}

/** The same Euler as CSS rotations. Flipping the y axis negates the X and Z angles. */
const toCss = ([a, b, c]: Euler): CssRotation[] => [['X', -a], ['Y', b], ['Z', -c]];

/** Screen placement of each 3D badge and of the plinth, as the scene first draws them inside `rect`. */
export function projectScene(rect: DOMRect, count: number) {
  const zoom = sceneZoom(rect.width, rect.height);
  const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
  const toScreen = ([x, y]: Vec3) => ({ x: cx + (x - SCENE_CAMERA_POSITION[0]) * zoom, y: cy - (y - SCENE_CAMERA_POSITION[1]) * zoom });
  const group = toCss(INSTALLATION_ROTATION);
  const badges: ScreenPlacement[] = Array.from({ length: count }, (_, i) => {
    const { position, rotation } = badgePlacement(i, count);
    const float = badgeFloat(i, 0);
    // The intro's flat badge stands for the box's front face, so aim at the centre of that face.
    const face = rotate([0, 0, BADGE_DEPTH / 2], float.rotation);
    const offset = rotate([float.position[0] + face[0], float.position[1] + face[1], float.position[2] + face[2]], rotation);
    const centre = rotate([position[0] + offset[0], position[1] + offset[1], position[2] + offset[2]], INSTALLATION_ROTATION);
    return { ...toScreen(centre), width: BADGE_SIZE * zoom, height: BADGE_SIZE * zoom, rotations: [...group, ...toCss(rotation), ...toCss(float.rotation)] };
  });
  const plinth: ScreenPlacement = {
    ...toScreen(rotate(PLINTH.position, INSTALLATION_ROTATION)),
    width: PLINTH.radiusBottom * 2 * zoom, height: (PLINTH.height + 0.14) * zoom, rotations: [['Z', -INSTALLATION_ROTATION[2]]],
  };
  return { badges, plinth };
}
