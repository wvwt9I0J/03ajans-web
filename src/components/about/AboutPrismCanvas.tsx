"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Bespoke Three.js 3D Faceted Obsidian Architectural Monolith & Crimson Core for /hakkimizda.
 * Distinct geometric sculpture (faceted icosahedron + metallic wireframe shell + inner crimson heart)
 * with RoomEnvironment studio softbox reflections, pointer inertia, scroll tilt, and full disposal.
 */
export function AboutPrismCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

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
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    camera.position.set(0, 0, 7.1);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Sculpted faceted obsidian monolith (flatShading highlights crisp architectural planes)
    const prismGeo = new THREE.IcosahedronGeometry(1.42, 0);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d0d12,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      flatShading: true,
      envMapIntensity: 1.55,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    rootGroup.add(prismMesh);

    // 2. Outer architectural chrome edge cage
    const edgesGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.66, 0));
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xf4f2ec,
      transparent: true,
      opacity: 0.28,
    });
    const edgeCage = new THREE.LineSegments(edgesGeo, edgesMat);
    rootGroup.add(edgeCage);

    // 3. Precision Afyon-crimson architectural meridian halo
    const haloGeo = new THREE.TorusGeometry(2.08, 0.009, 12, 140);
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0xcc1d1d,
      emissive: 0xb01414,
      emissiveIntensity: 0.72,
      metalness: 0.5,
      roughness: 0.3,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.x = Math.PI * 0.42;
    haloMesh.rotation.y = -Math.PI * 0.18;
    rootGroup.add(haloMesh);

    // Three-point architectural lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.26);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xf6f3ea, 2.8);
    key.position.set(4, 4.5, 4.5);
    scene.add(key);

    const crimsonRim = new THREE.DirectionalLight(0xcc1d1d, 3.6);
    crimsonRim.position.set(-4.2, -1.8, 2.4);
    scene.add(crimsonRim);

    const silverBack = new THREE.DirectionalLight(0xaabbd4, 1.5);
    silverBack.position.set(1.5, -3.5, -4);
    scene.add(silverBack);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let visible = true;
    let hidden = document.hidden;
    let rafId = 0;
    let contextLost = false;

    const resize = () => {
      if (contextLost) return;
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      const aspect = w / h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.position.z = aspect < 0.9 ? 7.1 / Math.max(aspect, 0.62) : 7.1;
      // Offset right on wide desktop so monumental left headline breathes freely
      rootGroup.position.x = w >= 1024 ? 1.52 : 0;
      camera.updateProjectionMatrix();
    };

    const renderFrame = (timeMs: number) => {
      if (contextLost) return;
      const t = timeMs * 0.001;
      const scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      prismMesh.rotation.x = 0.35 + (reduceMotion ? 0 : t * 0.12) + pointer.y * 0.25 + scrollRatio * 0.7;
      prismMesh.rotation.y = (reduceMotion ? 0.5 : t * 0.19) + pointer.x * 0.35 + scrollRatio * 1.1;

      edgeCage.rotation.x = -prismMesh.rotation.x * 0.55;
      edgeCage.rotation.y = -prismMesh.rotation.y * 0.65;

      haloMesh.rotation.z = reduceMotion ? 0.2 : t * 0.14 + scrollRatio * 0.8;
      rootGroup.position.y = (reduceMotion ? 0 : Math.sin(t * 0.7) * 0.08) - scrollRatio * 0.4;

      renderer.render(scene, camera);

      if (!reduceMotion && visible && !hidden) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const start = () => {
      if (reduceMotion || contextLost || rafId || !visible || hidden) return;
      rafId = requestAnimationFrame(renderFrame);
    };
    const stop = () => {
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
    const onVis = () => {
      hidden = document.hidden;
      if (hidden) stop();
      else start();
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stop();
      setFailed(true);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) renderFrame(0);
    });
    ro.observe(host);

    canvas.addEventListener("webglcontextlost", onLost);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    resize();
    renderFrame(0);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVis);
      prismGeo.dispose();
      prismMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      roomEnv.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full bg-[radial-gradient(circle_at_68%_48%,rgba(204,29,29,0.16),transparent_60%)]"
      />
    );
  }

  return (
    <div ref={hostRef} aria-hidden="true" className="relative w-full h-full">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}