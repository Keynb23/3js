import * as THREE from 'three';
import type { Lesson } from './types';
import { Badge, Prose, SectionTitle, SubHeading, Highlight } from '../components/Sidebar';
import { CodeBlock } from '../components/CodeBlock';

export const animation: Lesson = {
  title: '6. Animation',

  explanation: (
    <>
      <Badge>Step 6</Badge>
      <SectionTitle>The Animation Loop</SectionTitle>
      <Prose>
        <Highlight>requestAnimationFrame</Highlight> asks the browser to call
        your function before the next paint — usually 60 times per second.
      </Prose>

      <CodeBlock>{`// Basic loop
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();`}</CodeBlock>

      <SubHeading>Frame-rate independent motion</SubHeading>
      <Prose>
        Adding a fixed amount per frame ties speed to frame rate. Use elapsed
        time instead so the scene looks the same at any FPS.
      </Prose>

      <CodeBlock>{`const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const t = clock.getElapsedTime(); // seconds

  mesh.position.y = Math.sin(t * 2) * 1.5;
  mesh.rotation.z = t;

  renderer.render(scene, camera);
}
animate();`}</CodeBlock>

      <Prose>
        The demo uses elapsed time to drive each cube's orbit radius and
        height independently.
      </Prose>
    </>
  ),

  code: `import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(3, 5, 5);
scene.add(light, new THREE.AmbientLight(0x202040, 2));

// 12 coloured cubes with unique base angles
const COUNT = 12;
const meshes = Array.from({ length: COUNT }, (_, i) => {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.4, 0.4),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(i / COUNT, 0.8, 0.5),
      roughness: 0.3,
    })
  );
  mesh.userData.baseAngle = (i / COUNT) * Math.PI * 2;
  scene.add(mesh);
  return mesh;
});

// Clock gives us elapsed seconds — motion is frame-rate independent
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  meshes.forEach((m, i) => {
    const angle = m.userData.baseAngle + t * 0.4;
    const r = 2.5 + Math.sin(t * 1.5 + i) * 0.5;
    m.position.set(
      Math.cos(angle) * r,
      Math.sin(t * 2 + i * 0.5) * 1.2,
      Math.sin(angle) * r
    );
    m.rotation.set(t * 0.5 + i, t * 0.7, 0);
  });

  renderer.render(scene, camera);
}
animate();`,

  setup(scene, camera) {
    scene.background = new THREE.Color(0x060612);

    const dl = new THREE.DirectionalLight(0xffffff, 2);
    dl.position.set(3, 5, 5);
    scene.add(dl);
    scene.add(new THREE.AmbientLight(0x202040, 2));

    const COUNT = 12;
    const meshes = Array.from({ length: COUNT }, (_, i) => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.4, 0.4),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color().setHSL(i / COUNT, 0.8, 0.5),
          roughness: 0.3,
        })
      );
      mesh.userData['baseAngle'] = (i / COUNT) * Math.PI * 2;
      scene.add(mesh);
      return mesh;
    });

    camera.position.set(0, 3, 8);

    return (t) => {
      meshes.forEach((m, i) => {
        const angle = (m.userData['baseAngle'] as number) + t * 0.4;
        const r = 2.5 + Math.sin(t * 1.5 + i) * 0.5;
        m.position.set(
          Math.cos(angle) * r,
          Math.sin(t * 2 + i * 0.5) * 1.2,
          Math.sin(angle) * r
        );
        m.rotation.set(t * 0.5 + i, t * 0.7, 0);
      });
    };
  },
};
