import * as THREE from 'three';
import type { Lesson } from './types';
import { Badge, Prose, SectionTitle, SubHeading, Highlight } from '../components/Sidebar';
import { CodeBlock } from '../components/CodeBlock';

export const transforms: Lesson = {
  title: '5. Transforms',

  explanation: (
    <>
      <Badge>Step 5</Badge>
      <SectionTitle>Position · Rotation · Scale</SectionTitle>
      <Prose>
        Every <Highlight>Object3D</Highlight> — mesh, group, camera, light —
        carries these three transform properties.
      </Prose>

      <CodeBlock>{`// Position (world units)
mesh.position.set(x, y, z)
mesh.position.x = 2

// Rotation (radians)
mesh.rotation.y += 0.01
// Helper to convert degrees → radians:
mesh.rotation.x = THREE.MathUtils.degToRad(45)

// Scale
mesh.scale.set(2, 0.5, 1)

// Group transforms children together
const group = new THREE.Group()
group.add(mesh1, mesh2)
group.rotation.y += 0.01  // rotates both
scene.add(group)`}</CodeBlock>

      <SubHeading>Hierarchy</SubHeading>
      <Prose>
        Child transforms are <em>relative to their parent</em>. The moon's
        group is a child of the planet group — so it orbits the planet while
        the planet orbits the sun.
      </Prose>
    </>
  ),

  code: `import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 4, 7);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const light = new THREE.DirectionalLight(0xffffff, 2.5);
light.position.set(5, 8, 5);
scene.add(light, new THREE.AmbientLight(0x304060, 2));

// Sun (stays at origin)
const sun = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 32, 16),
  new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: new THREE.Color(0xffd700), emissiveIntensity: 0.5 })
);
scene.add(sun);

// planetGroup orbits the sun
const planetGroup = new THREE.Group();
scene.add(planetGroup);

const planet = new THREE.Mesh(
  new THREE.SphereGeometry(0.25, 32, 16),
  new THREE.MeshStandardMaterial({ color: 0x4f9eff, roughness: 0.6 })
);
planet.position.x = 2;          // 2 units from the group origin (= sun)
planetGroup.add(planet);

// moonGroup is a child of planetGroup, offset to the planet's position
const moonGroup = new THREE.Group();
moonGroup.position.x = 2;       // same offset as planet
planetGroup.add(moonGroup);

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(0.1, 16, 8),
  new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.8 })
);
moon.position.x = 0.6;          // 0.6 units from moon group (= planet)
moonGroup.add(moon);

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  planetGroup.rotation.y = t * 0.5;   // planet orbits sun
  moonGroup.rotation.y   = t * 2;     // moon orbits planet (faster)
  renderer.render(scene, camera);
}
animate();`,

  setup(scene, camera) {
    scene.background = new THREE.Color(0x0f0f1a);

    const dl = new THREE.DirectionalLight(0xffffff, 2.5);
    dl.position.set(5, 8, 5);
    scene.add(dl);
    scene.add(new THREE.AmbientLight(0x304060, 2));

    // Sun
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 32, 16),
      new THREE.MeshStandardMaterial({
        color: 0xffd700,
        emissive: new THREE.Color(0xffd700),
        emissiveIntensity: 0.5,
      })
    );
    scene.add(sun);

    // Planet group (orbits sun)
    const planetGroup = new THREE.Group();
    scene.add(planetGroup);

    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(0.25, 32, 16),
      new THREE.MeshStandardMaterial({ color: 0x4f9eff, roughness: 0.6 })
    );
    planet.position.x = 2;
    planetGroup.add(planet);

    // Moon group (child of planet group, offset to planet)
    const moonGroup = new THREE.Group();
    moonGroup.position.x = 2; // same offset as planet
    planetGroup.add(moonGroup);

    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 16, 8),
      new THREE.MeshStandardMaterial({ color: 0xcccccc, roughness: 0.8 })
    );
    moon.position.x = 0.6;
    moonGroup.add(moon);

    // Orbit guide rings
    const makeRing = (radius: number, offsetX = 0) => {
      const pts: THREE.Vector3[] = [];
      for (let a = 0; a <= Math.PI * 2; a += 0.05)
        pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0x334455 })
      );
      line.position.x = offsetX;
      scene.add(line);
    };
    makeRing(2);
    makeRing(0.6, 2);

    camera.position.set(0, 4, 7);

    return (t) => {
      planetGroup.rotation.y = t * 0.5;
      moonGroup.rotation.y = t * 2;
    };
  },
};
