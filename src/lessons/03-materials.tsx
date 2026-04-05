import * as THREE from 'three';
import type { Lesson } from './types';
import { Badge, Prose, SectionTitle, SubHeading, Highlight } from '../components/Sidebar';
import { CodeBlock } from '../components/CodeBlock';

export const materials: Lesson = {
  title: '3. Materials',

  explanation: (
    <>
      <Badge>Step 3</Badge>
      <SectionTitle>Materials</SectionTitle>
      <Prose>
        Materials define how a surface looks. Most react to lights; a few don't.
      </Prose>

      <CodeBlock>{`// Flat colour — ignores all lights
new THREE.MeshBasicMaterial({ color: 0xff0000 })

// Simple diffuse — cheap, no specularity
new THREE.MeshLambertMaterial({ color: 0x00ff00 })

// Shiny highlights (Phong model)
new THREE.MeshPhongMaterial({
  color: 0x0000ff,
  shininess: 100,
})

// Physically-based (PBR) — recommended
new THREE.MeshStandardMaterial({
  color: 0xffffff,
  metalness: 0.8,  // 0 = plastic, 1 = metal
  roughness: 0.2,  // 0 = mirror, 1 = matte
})

// Wireframe debug view
new THREE.MeshBasicMaterial({ wireframe: true })`}</CodeBlock>

      <SubHeading>The four spheres</SubHeading>
      <Prose>
        Basic → Lambert → Phong → <Highlight>Standard (PBR)</Highlight>. Use
        Standard for anything production-quality.
      </Prose>
    </>
  ),

  code: `import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0.5, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

// Point light makes material differences more visible
const ptLight = new THREE.PointLight(0xffffff, 80, 20);
ptLight.position.set(0, 4, 4);
scene.add(ptLight);
scene.add(new THREE.AmbientLight(0x202040, 2));

const geo = new THREE.SphereGeometry(0.7, 64, 32);

// Four materials on four spheres — compare how each reacts to light
const spheres = [
  new THREE.MeshBasicMaterial({ color: 0xf87171 }),       // no lighting
  new THREE.MeshLambertMaterial({ color: 0x4ade80 }),     // diffuse only
  new THREE.MeshPhongMaterial({ color: 0x60a5fa, shininess: 120 }), // specular
  new THREE.MeshStandardMaterial({ color: 0xe0c080, metalness: 0.9, roughness: 0.1 }), // PBR
].map((mat, i) => {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.x = (i - 1.5) * 1.8;
  scene.add(mesh);
  return mesh;
});

void spheres; // used above

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();`,

  setup(scene, camera) {
    scene.background = new THREE.Color(0x111120);

    const ptLight = new THREE.PointLight(0xffffff, 80, 20);
    ptLight.position.set(0, 4, 4);
    scene.add(ptLight);
    scene.add(new THREE.AmbientLight(0x202040, 2));

    const geo = new THREE.SphereGeometry(0.7, 64, 32);

    const mats: THREE.Material[] = [
      new THREE.MeshBasicMaterial({ color: 0xf87171 }),
      new THREE.MeshLambertMaterial({ color: 0x4ade80 }),
      new THREE.MeshPhongMaterial({ color: 0x60a5fa, shininess: 120 }),
      new THREE.MeshStandardMaterial({ color: 0xe0c080, metalness: 0.9, roughness: 0.1 }),
    ];

    mats.forEach((mat, i) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.x = (i - 1.5) * 1.8;
      scene.add(mesh);
    });

    camera.position.set(0, 0.5, 6);

    return () => { /* static scene */ };
  },
};
