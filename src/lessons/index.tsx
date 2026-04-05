import type { Lesson } from './types';
import { helloCube } from './01-hello-cube';
import { geometries } from './02-geometries';
import { materials } from './03-materials';
import { lighting } from './04-lighting';
import { transforms } from './05-transforms';
import { animation } from './06-animation';
import { orbitControls } from './07-orbit-controls';

export const lessons: Lesson[] = [
  helloCube,
  geometries,
  materials,
  lighting,
  transforms,
  animation,
  orbitControls,
];
