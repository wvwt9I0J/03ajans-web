"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface ThreeSculptureCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Real-time Three.js PBR Liquid-Obsidian & Crimson-Rim 3D Sculpture.
 * Uses RoomEnvironment PMREM studio reflections, ACESFilmic tone mapping,
 * pointer parallax, scroll-driven spatial depth, offscreen pause, and full WebGL disposal.
 */
export function ThreeSculptureCanvas({ scrollProgressRef }: ThreeSculptureCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFailed(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    camera.position.set(0, 0, 6.4);

    // Studio softbox reflection environment for genuine dark-chrome liquid highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Primary organic sculptural torus knot (liquid obsidian chrome)
    const knotGeometry = new THREE.TorusKnotGeometry(1.18, 0.34, 220, 48, 2, 3);
    const knotMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0b0b0f,
      metalness: 0.94,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0,
      envMapIntensity: 1.45,
    });
    const knotMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    sculptureGroup.add(knotMesh);

    // Architectural orbital crimson filament ring framing the sculpture
    const ringGeometry = new THREE.TorusGeometry(1.92, 0.008, 12, 140);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xcc1d1d,
      emissive: 0x991111,
      emissiveIntensity: 0.65,
      metalness: 0.6,
      roughness: 0.28,
    });
    const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh.rotation.x = Math.PI * 0.38;
    ringMesh.rotation.y = Math.PI * 0.14;
    sculptureGroup.add(ringMesh);

    // Secondary fine silver orbital hairline
    const outerRingGeometry = new THREE.TorusGeometry(2.26, 0.0045, 10, 140);
    const outerRingMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4d2cc,
      metalness: 0.8,
      roughness: 0.25,
      transparent: true,
      opacity: 0.38,
    });
    const outerRingMesh = new THREE.Mesh(outerRingGeometry, outerRingMaterial);
    outerRingMesh.rotation.x = -Math.PI * 0.32;
    outerRingMesh.rotation.z = Math.PI * 0.22;
    sculptureGroup.add(outerRingMesh);

    // Three-point editorial lighting: ivory key, Afyon crimson rim, cool steel back fill
    const ambient = new THREE.AmbientLight(0xffffff, 0.24);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf6f2e8, 2.7);
    keyLight.position.set(3.8, 4.4, 4.6);
    scene.add(keyLight);

    const crimsonRim = new THREE.DirectionalLight(0xcc1d1d, 3.4);
    crimsonRim.position.set(-4.5, -1.6, 2.2);
    scene.add(crimsonRim);

    const coolBack = new THREE.DirectionalLight(0x9fb2cc, 1.5);
    coolBack.position.set(2.2, -3.5, -3.8);
    scene.add(coolBack);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let isVisible = true;
    let isHidden = document.hidden;
    let rafId = 0;
    let contextLost = false;

    const resize = () => {
      if (contextLost) return;
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.position.z = aspect < 0.9 ? 6.4 / Math.max(aspect, 0.56) : 6.4;
      camera.updateProjectionMatrix();
    };

    const renderFrame = (timeMs: number) => {
      if (contextLost) return;
      const t = timeMs * 0.001;
      const scrollP = scrollProgressRef.current;

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;

      // Combine slow autonomous rotation, gentle pointer tilt, and scroll spatial sweep
      knotMesh.rotation.x = 0.22 + (reduceMotion ? 0 : t * 0.14) + pointer.y * 0.28 + scrollP * 1.15;
      knotMesh.rotation.y = (reduceMotion ? 0.45 : t * 0.22) + pointer.x * 0.36 + scrollP * 1.85;
      knotMesh.rotation.z = Math.sin(t * 0.25) * 0.09;

      ringMesh.rotation.z = reduceMotion ? 0.3 : t * 0.18 + scrollP * 1.4;
      outerRingMesh.rotation.y = reduceMotion ? -0.2 : -t * 0.12 - scrollP * 0.9;

      sculptureGroup.position.y = (reduceMotion ? 0 : Math.sin(t * 0.65) * 0.07) - scrollP * 0.7;
      sculptureGroup.position.z = -scrollP * 2.2;

      const scaleFactor = Math.max(0.55, 1 - scrollP * 0.34);
      sculptureGroup.scale.setScalar(scaleFactor);

      renderer.render(scene, camera);

      if (!reduceMotion && isVisible && !isHidden) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (reduceMotion || contextLost || rafId || !isVisible || isHidden) return;
      rafId = requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (coarse || reduceMotion) return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onVisibility = () => {
      isHidden = document.hidden;
      if (isHidden) stopLoop();
      else startLoop();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
      setFailed(true);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(host);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) renderFrame(0);
    });
    resizeObserver.observe(host);

    canvas.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    renderFrame(0);
    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      knotGeometry.dispose();
      knotMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      outerRingGeometry.dispose();
      outerRingMaterial.dispose();
      roomEnv.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [scrollProgressRef]);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full bg-[radial-gradient(circle_at_50%_46%,rgba(204,29,29,0.16),rgba(18,18,22,0.5)_42%,transparent_72%)]"
      />
    );
  }

  return (
    <div ref={hostRef} aria-hidden="true" className="relative w-full h-full">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}