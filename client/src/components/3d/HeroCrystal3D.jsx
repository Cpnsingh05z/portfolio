import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D geometric tech core with orbiting rings and lighting
 * rendered behind the Hero visual showcase.
 */
export default function HeroCrystal3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Studio 3D lighting
    const ambient = new THREE.AmbientLight('#e2e8f0', 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.1);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#38bdf8', 6, 18);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight('#64748b', 3, 18);
    fillLight.position.set(4, -2, -2);
    scene.add(fillLight);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Faceted 3D metallic-obsidian core
    const icosaGeo = new THREE.IcosahedronGeometry(1.48, 0);
    const icosaMat = new THREE.MeshStandardMaterial({
      color: '#0c0c10',
      emissive: '#1e3a8a',
      emissiveIntensity: 0.42,
      metalness: 0.88,
      roughness: 0.2,
      flatShading: true,
    });
    const icosaMesh = new THREE.Mesh(icosaGeo, icosaMat);
    coreGroup.add(icosaMesh);

    // Outer glowing wireframe shell
    const wireGeo = new THREE.IcosahedronGeometry(1.76, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#e2e8f0',
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // Orbital ring 1
    const ring1Geo = new THREE.TorusGeometry(2.35, 0.024, 16, 96);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      emissive: '#38bdf8',
      emissiveIntensity: 0.78,
      metalness: 0.65,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 7;
    coreGroup.add(ring1);

    // Orbital ring 2
    const ring2Geo = new THREE.TorusGeometry(2.72, 0.018, 16, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      emissive: '#64748b',
      emissiveIntensity: 0.45,
      metalness: 0.7,
      roughness: 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.y = -Math.PI / 5;
    coreGroup.add(ring2);

    // Small orbiting satellites
    const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const node1Mat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const node2Mat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    const node1 = new THREE.Mesh(nodeGeo, node1Mat);
    const node2 = new THREE.Mesh(nodeGeo, node2Mat);
    ring1.add(node1);
    ring2.add(node2);
    node1.position.set(2.35, 0, 0);
    node2.position.set(-2.72, 0, 0);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let frameId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        icosaMesh.rotation.y = t * 0.35;
        icosaMesh.rotation.x = t * 0.22;
        wireMesh.rotation.y = -t * 0.2;
        wireMesh.rotation.z = t * 0.14;
        ring1.rotation.z = t * 0.55;
        ring2.rotation.z = -t * 0.42;
        coreGroup.position.y = Math.sin(t * 1.4) * 0.16;
      }

      coreGroup.rotation.y += (pointer.x * 0.45 - coreGroup.rotation.y) * 0.05;
      coreGroup.rotation.x += (-pointer.y * 0.35 - coreGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);

      if (!prefersReducedMotion && !document.hidden) {
        frameId = requestAnimationFrame(animate);
      }
    };

    const handleVisibility = () => {
      if (document.hidden && frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      } else if (!document.hidden && !prefersReducedMotion && frameId === null) {
        clock.getDelta();
        frameId = requestAnimationFrame(animate);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    animate();

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      resizeObserver.disconnect();

      icosaGeo.dispose();
      icosaMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      node1Mat.dispose();
      node2Mat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none w-full h-full"
    />
  );
}
