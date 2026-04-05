import * as THREE from 'three';
import type { Lesson } from './types';
import { Badge, Prose, SectionTitle, SubHeading, Highlight } from '../components/Sidebar';
import { CodeBlock } from '../components/CodeBlock';

export const orbitControls: Lesson = {
  title: '7. OrbitControls',

  explanation: (
    <>
      <Badge>Step 7</Badge>
      <SectionTitle>OrbitControls</SectionTitle>
      <Prose>
        <Highlight>OrbitControls</Highlight> adds mouse / touch interaction —
        orbit, zoom, and pan — with a few lines of code. It lives in Three's{' '}
        <code>jsm/controls/</code> add-ons folder.
      </Prose>

      <CodeBlock>{`import { OrbitControls } from
  'three/addons/controls/OrbitControls.js';

const controls = new OrbitControls(
  camera, renderer.domElement
);

controls.enableDamping = true;  // smooth stop
controls.dampingFactor = 0.05;

// Restrict zoom
controls.minDistance = 2;
controls.maxDistance = 20;

// Restrict vertical angle
controls.maxPolarAngle = Math.PI / 2;

// MUST call every frame when damping is on
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}`}</CodeBlock>

      <SubHeading>In React</SubHeading>
      <Prose>
        This tutorial wraps <Highlight>OrbitControls</Highlight> in a custom
        hook so it is created once per lesson and disposed on unmount — see{' '}
        <code>useThreeScene.ts</code>.
      </Prose>

      <Prose>Try orbiting, zooming, and right-click panning.</Prose>
    </>
  ),

  code: `import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(4, 4, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// OrbitControls wraps the camera + renderer's canvas
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;   // smooth deceleration
controls.dampingFactor = 0.05;
controls.minDistance = 2;
controls.maxDistance = 15;

const light = new THREE.DirectionalLight(0xfff4e0, 3);
light.position.set(5, 10, 5);
light.castShadow = true;
scene.add(light, new THREE.AmbientLight(0x203050, 2));

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 10),
  new THREE.MeshStandardMaterial({ color: 0x1e1e30, roughness: 0.9 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

[0xe05050, 0x50e080, 0x5080e0, 0xe0c050, 0xa050e0].forEach((color, i) => {
  const angle = (i / 5) * Math.PI * 2;
  const height = 0.8 + i * 0.3;
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, height, 0.8),
    new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.3 })
  );
  mesh.position.set(Math.cos(angle) * 2, height / 2, Math.sin(angle) * 2);
  mesh.castShadow = true;
  scene.add(mesh);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update(); // required when enableDamping = true
  renderer.render(scene, camera);
}
animate();`,

  setup(scene, camera) {
    scene.background = new THREE.Color(0x0a0a1a);

    const dl = new THREE.DirectionalLight(0xfff4e0, 3);
    dl.position.set(5, 10, 5);
    dl.castShadow = true;
    scene.add(dl);
    scene.add(new THREE.AmbientLight(0x203050, 2));

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.MeshStandardMaterial({ color: 0x1e1e30, roughness: 0.9 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const colors = [0xe05050, 0x50e080, 0x5080e0, 0xe0c050, 0xa050e0];
    colors.forEach((color, i) => {
      const angle = (i / colors.length) * Math.PI * 2;
      const height = 0.8 + i * 0.3;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, height, 0.8),
        new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.3 })
      );
      mesh.position.set(Math.cos(angle) * 2, height / 2, Math.sin(angle) * 2);
      mesh.castShadow = true;
      scene.add(mesh);
    });

    const center = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 32, 16),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9, roughness: 0.1 })
    );
    center.position.y = 0.5;
    center.castShadow = true;
    scene.add(center);

    camera.position.set(4, 4, 6);

    return () => { /* static scene */ };
  },
};
