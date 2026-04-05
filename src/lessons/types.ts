import * as THREE from 'three';

/** Each lesson receives the shared scene and camera, and returns an optional
 *  per-frame callback called with elapsed time in seconds. */
export type TickFn = (elapsedSeconds: number) => void;

export interface Lesson {
  title: string;
  /** JSX rendered in the sidebar explanation tab */
  explanation: React.ReactNode;
  /** Clean standalone Three.js code shown in the "Code" tab */
  code: string;
  /** Sets up the scene. Return a tick function (or a no-op) for animation. */
  setup: (scene: THREE.Scene, camera: THREE.PerspectiveCamera) => TickFn;
}
