"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Bespoke Three.js 3D Architectural Armillary Sphere for /iletisim.
 * Interlocking obsidian-chrome meridian rings orbiting a brushed dark core with an Afyon crimson
 * beacon point. Symbolizes Afyonkarahisar HQ reaching Turkey & Global clients.
 */
export function ContactOrbCanvas() {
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
    renderer.toneMappingExposure = 1.22;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    camera.position.set(0, 0, 7.5);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;

    const group = new THREE.Group();
    scene.add(group);

    // Core dark obsidian sphere
    const coreGeo = new THREE.SphereGeometry(0.92, 64, 64);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b0b0f,
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.5,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Three nested architectural chrome armillary rings
    const ringMatChrome = new THREE.MeshPhysicalMaterial({
      color: 0x1c1c22,
      metalness: 0.96,
      roughness: 0.18,
      clearcoat: 1.0,
      envMapIntensity: 1.6,
    });

    const ring1Geo = new THREE.TorusGeometry(1.42, 0.042, 24, 160);
    const ring1 = new THREE.Mesh(ring1Geo, ringMatChrome);
    ring1.rotation.x = Math.PI * 0.35;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.76, 0.024, 20, 160);
    const ring2 = new THREE.Mesh(ring2Geo, ringMatChrome);
    ring2.rotation.y = Math.PI * 0.42;
    ring2.rotation.x = -Math.PI * 0.22;
    group.add(ring2);

    // Signature crimson outer meridian ring + glowing studio beacon
    const ring3Geo = new THREE.TorusGeometry(2.12, 0.009, 12, 160);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xcc1d1d,
      emissive: 0xb01414,
      emissiveIntensity: 0.78,
      metalness: 0.5,
      roughness: 0.25,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.x = Math.PI * 0.26;
    ring3.rotation.y = Math.PI * 0.16;
    group.add(ring3);

    const beaconGeo = new THREE.SphereGeometry(0.068, 24, 24);
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xff3b3b,
      emissive: 0xcc1d1d,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(2.12, 0, 0);
    ring3.add(beacon);

    // Editorial studio lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.24));
    const key = new THREE.DirectionalLight(0xf6f3ea, 2.7);
    key.position.set(3.8, 4.4, 4.8);
    scene.add(key);

    const crimsonRim = new THREE.DirectionalLight(0xcc1d1d, 3.2);
    crimsonRim.position.set(-4.4, -1.6, 2.4);
    scene.add(crimsonRim);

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
      camera.position.z = aspect < 0.9 ? 7.5 / Math.max(aspect, 0.62) : 7.5;
      group.position.x = w >= 1024 ? 1.48 : 0;
      camera.updateProjectionMatrix();
    };

    const renderFrame = (timeMs: number) => {
      if (contextLost) return;
      const t = timeMs * 0.001;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      group.rotation.y = pointer.x * 0.32;
      group.rotation.x = pointer.y * 0.22;

      if (!reduceMotion) {
        ring1.rotation.z = t * 0.22;
        ring1.rotation.y = t * 0.14;
        ring2.rotation.x = -Math.PI * 0.22 + t * 0.17;
        ring2.rotation.z = -t * 0.12;
        ring3.rotation.z = t * 0.28;
        group.position.y = Math.sin(t * 0.65) * 0.07;
      }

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
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ringMatChrome.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      beaconGeo.dispose();
      beaconMat.dispose();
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