import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import type { Lesson } from '../lessons/types';

/**
 * Mounts a Three.js renderer onto the given canvas ref and runs the provided
 * lesson. Tears everything down and re-creates when the lesson changes.
 */
export function useThreeScene(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  lesson: Lesson
) {
  // Keep a ref to the lesson so the resize handler always sees the current camera.
  const lessonRef = useRef(lesson);
  lessonRef.current = lesson;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement!;
    const { clientWidth: w, clientHeight: h } = container;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;

    // Camera
    const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
    camera.position.set(0, 2, 5);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    // Scene
    const scene = new THREE.Scene();
    const clock = new THREE.Clock();

    // Run lesson setup
    const tick = lesson.setup(scene, camera);

    // Animation loop
    let frameId: number;
    function animate() {
      frameId = requestAnimationFrame(animate);
      controls.update();
      tick(clock.getElapsedTime());
      renderer.render(scene, camera);
    }
    animate();

    // Resize
    function onResize() {
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      renderer.setSize(nw, nh);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      renderer.dispose();
      // Dispose all geometries and materials in the scene
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    };
  }, [lesson]); // re-run when lesson changes
}
