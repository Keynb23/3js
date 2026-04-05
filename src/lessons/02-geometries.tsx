import * as THREE from 'three';
import type { Lesson } from './types';
import { Badge, Prose, SectionTitle, SubHeading, Highlight } from '../components/Sidebar';
import { CodeBlock } from '../components/CodeBlock';

export const geometries: Lesson = {
  title: '2. Geometry',

  explanation: (
    <>
      <Badge>Step 2</Badge>
      <SectionTitle>Built-in Geometries</SectionTitle>
      <Prose>
        Three.js ships with many primitive shapes. They all extend{' '}
        <Highlight>BufferGeometry</Highlight> — a GPU-ready format that stores
        vertex data in typed arrays.
      </Prose>

      <CodeBlock>{`// Box  (width, height, depth)
new THREE.BoxGeometry(1, 1, 1)

// Sphere  (radius, widthSegs, heightSegs)
new THREE.SphereGeometry(0.5, 32, 16)

// Cylinder  (radiusTop, radiusBot, height, segs)
new THREE.CylinderGeometry(0.3, 0.3, 1, 32)

// Torus  (radius, tube, radialSegs, tubularSegs)
new THREE.TorusGeometry(0.5, 0.2, 16, 100)

// Cone  (radius, height, segments)
new THREE.ConeGeometry(0.5, 1, 32)

// Flat plane  (width, height)
new THREE.PlaneGeometry(2, 2)`}</CodeBlock>

      <SubHeading>Key concept</SubHeading>
      <Prose>
        A <Highlight>Mesh</Highlight> combines geometry (shape) with a material
        (look). One geometry instance can be shared across many meshes.
      </Prose>
    </>
  ),

  code: `import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.DirectionalLight(0xffffff, 2.5).position.set(5, 8, 5).x && new THREE.DirectionalLight(0xffffff, 2.5));
const light = new THREE.DirectionalLight(0xffffff, 2.5);
light.position.set(5, 8, 5);
scene.add(light);
scene.add(new THREE.AmbientLight(0x404060, 1));

// One shared material, five different geometries
const mat = new THREE.MeshStandardMaterial({ color: 0x22c55e, metalness: 0.2, roughness: 0.5 });

const shapes = [
  { geo: new THREE.BoxGeometry(1, 1, 1),               x: -3 },
  { geo: new THREE.SphereGeometry(0.6, 32, 16),         x: -1.5 },
  { geo: new THREE.CylinderGeometry(0.3, 0.3, 1, 32),   x:  0 },
  { geo: new THREE.TorusGeometry(0.45, 0.18, 16, 60),   x:  1.5 },
  { geo: new THREE.ConeGeometry(0.5, 1, 32),             x:  3 },
];

const meshes = shapes.map(({ geo, x }) => {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.x = x;
  scene.add(mesh);
  return mesh;
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  meshes.forEach((m, i) => {
    m.rotation.y = t * 0.5 + i * 0.5;
    m.position.y = Math.sin(t * 0.8 + i * 1.2) * 0.3;
  });
  renderer.render(scene, camera);
}
animate();`,

  setup(scene, camera) {
    scene.background = new THREE.Color(0x0f0f1a);

    const light = new THREE.DirectionalLight(0xffffff, 2.5);
    light.position.set(5, 8, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x404060, 1));

    const mat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      metalness: 0.2,
      roughness: 0.5,
    });

    const shapes: Array<{ geo: THREE.BufferGeometry; x: number }> = [
      { geo: new THREE.BoxGeometry(1, 1, 1),              x: -3 },
      { geo: new THREE.SphereGeometry(0.6, 32, 16),       x: -1.5 },
      { geo: new THREE.CylinderGeometry(0.3, 0.3, 1, 32), x: 0 },
      { geo: new THREE.TorusGeometry(0.45, 0.18, 16, 60), x: 1.5 },
      { geo: new THREE.ConeGeometry(0.5, 1, 32),          x: 3 },
    ];

    const meshes = shapes.map(({ geo, x }) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.x = x;
      scene.add(mesh);
      return mesh;
    });

    camera.position.set(0, 1, 6);

    return (t) => {
      meshes.forEach((m, i) => {
        m.rotation.y = t * 0.5 + i * 0.5;
        m.position.y = Math.sin(t * 0.8 + i * 1.2) * 0.3;
      });
    };
  },
};
