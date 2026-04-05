import * as THREE from 'three';
import type { Lesson } from './types';
import { Badge, Prose, SectionTitle, SubHeading, Highlight } from '../components/Sidebar';
import { CodeBlock } from '../components/CodeBlock';

export const helloCube: Lesson = {
  title: '1. Hello Cube',

  explanation: (
    <>
      <Badge>Step 1</Badge>
      <SectionTitle>The Big Three</SectionTitle>
      <Prose>Every Three.js scene needs exactly three things:</Prose>

      <SubHeading>Scene</SubHeading>
      <Prose>A container that holds everything — meshes, lights, cameras.</Prose>

      <SubHeading>Camera</SubHeading>
      <Prose>
        Defines what the viewer sees.{' '}
        <Highlight>PerspectiveCamera</Highlight> gives realistic depth (like a
        real camera). Its four arguments are: field-of-view, aspect ratio, near
        clip, far clip.
      </Prose>

      <SubHeading>Renderer</SubHeading>
      <Prose>Draws the scene to a canvas element using WebGL.</Prose>

      <CodeBlock>{`// 1. Scene
const scene = new THREE.Scene();

// 2. Camera  (fov, aspect, near, far)
const camera = new THREE.PerspectiveCamera(
  75, width / height, 0.1, 1000
);
camera.position.z = 5;

// 3. Renderer
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(width, height);

// 4. Mesh = geometry + material
const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshStandardMaterial({
  color: 0x4f46e5,
});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// 5. Render loop
function animate() {
  requestAnimationFrame(animate);
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();`}</CodeBlock>

      <Prose>Drag to orbit · Scroll to zoom</Prose>
    </>
  ),

  code: `import * as THREE from 'three';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Directional light so we can see the cube faces
const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(3, 5, 5);
scene.add(light);
scene.add(new THREE.AmbientLight(0x404060, 1.5));

// Mesh = geometry + material
const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
const material = new THREE.MeshStandardMaterial({ color: 0x4f46e5 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  cube.rotation.x = t * 0.4;
  cube.rotation.y = t * 0.6;
  renderer.render(scene, camera);
}
animate();`,

  setup(scene, camera) {
    scene.background = new THREE.Color(0x0f0f1a);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2);
    dirLight.position.set(3, 5, 5);
    scene.add(dirLight);
    scene.add(new THREE.AmbientLight(0x404060, 1.5));

    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.5, 1.5),
      new THREE.MeshStandardMaterial({ color: 0x4f46e5 })
    );
    scene.add(cube);

    camera.position.set(0, 1, 4);

    return (t) => {
      cube.rotation.x = t * 0.4;
      cube.rotation.y = t * 0.6;
    };
  },
};
