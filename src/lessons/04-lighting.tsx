import * as THREE from 'three';
import type { Lesson } from './types';
import { Badge, Prose, SectionTitle, SubHeading } from '../components/Sidebar';
import { CodeBlock } from '../components/CodeBlock';

export const lighting: Lesson = {
  title: '4. Lighting',

  explanation: (
    <>
      <Badge>Step 4</Badge>
      <SectionTitle>Lights</SectionTitle>
      <Prose>
        Lights only affect Lambert, Phong, and Standard materials. Basic
        material always looks the same regardless of lighting.
      </Prose>

      <CodeBlock>{`// Flat fill — no direction, no shadows
new THREE.AmbientLight(0xffffff, 0.5)

// Parallel sun rays — best for shadows
const dir = new THREE.DirectionalLight(0xfff0e0, 2)
dir.position.set(5, 10, 5)
dir.castShadow = true

// Point bulb — fades with distance
const pt = new THREE.PointLight(0xff6600, 50, 15)
pt.position.set(0, 3, 0)

// Cone of light
const spot = new THREE.SpotLight(0x0099ff, 80)
spot.angle = Math.PI / 8
spot.penumbra = 0.3  // soft edge`}</CodeBlock>

      <SubHeading>Shadows</SubHeading>
      <CodeBlock>{`renderer.shadowMap.enabled = true

// Caster (light)
dirLight.castShadow = true

// Caster (mesh)
mesh.castShadow = true

// Receiver
floor.receiveShadow = true`}</CodeBlock>

      <Prose>The two coloured point lights orbit the spheres in real time.</Prose>
    </>
  ),

  code: `import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3, 7);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Floor — receives shadows
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(12, 12),
  new THREE.MeshStandardMaterial({ color: 0x1a1a2e })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1;
floor.receiveShadow = true;
scene.add(floor);

// Spheres — cast shadows
const geo = new THREE.SphereGeometry(0.6, 32, 16);
const mat = new THREE.MeshStandardMaterial({ color: 0xddddff, roughness: 0.4 });

[-2, 0, 2].forEach((x) => {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.x = x;
  mesh.castShadow = true;
  scene.add(mesh);
});

scene.add(new THREE.AmbientLight(0x202050, 2));

// Two coloured point lights that orbit the scene
const pt1 = new THREE.PointLight(0xff4400, 30, 10);
pt1.castShadow = true;
scene.add(pt1);

const pt2 = new THREE.PointLight(0x0066ff, 30, 10);
pt2.castShadow = true;
scene.add(pt2);

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  pt1.position.set(Math.sin(t) * 3, 2, Math.cos(t) * 3);
  pt2.position.set(Math.sin(t + Math.PI) * 3, 2, Math.cos(t + Math.PI) * 3);
  renderer.render(scene, camera);
}
animate();`,

  setup(scene, camera) {
    scene.background = new THREE.Color(0x050510);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.MeshStandardMaterial({ color: 0x1a1a2e })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1;
    floor.receiveShadow = true;
    scene.add(floor);

    const geo = new THREE.SphereGeometry(0.6, 32, 16);
    const mat = new THREE.MeshStandardMaterial({ color: 0xddddff, roughness: 0.4 });

    const spheres = ([-2, 0, 2] as const).map((x) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.x = x;
      m.castShadow = true;
      scene.add(m);
      return m;
    });
    // avoid unused-var warning — spheres are added to scene above
    void spheres;

    scene.add(new THREE.AmbientLight(0x202050, 2));

    const pt1 = new THREE.PointLight(0xff4400, 30, 10);
    pt1.castShadow = true;
    scene.add(pt1);

    const pt2 = new THREE.PointLight(0x0066ff, 30, 10);
    pt2.castShadow = true;
    scene.add(pt2);

    camera.position.set(0, 3, 7);

    return (t) => {
      pt1.position.set(Math.sin(t) * 3, 2, Math.cos(t) * 3);
      pt2.position.set(Math.sin(t + Math.PI) * 3, 2, Math.cos(t + Math.PI) * 3);
    };
  },
};
