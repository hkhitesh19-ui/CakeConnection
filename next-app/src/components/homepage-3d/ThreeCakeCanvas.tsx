'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ThreeCakeCanvasProps {
  flavourKey: 'chocolate' | 'pineapple' | 'strawberry' | 'fruit' | 'redvelvet';
  sizeKey: '500g' | '1kg' | '2kg';
}

const FLAVOUR_PALETTES: Record<
  ThreeCakeCanvasProps['flavourKey'],
  {
    sponge: number;
    frosting: number;
    drip: number;
    accent: number;
    cream: number;
  }
> = {
  chocolate: {
    sponge: 0x3b1f14,
    frosting: 0x5c2e1c,
    drip: 0x241008,
    accent: 0x8b4513,
    cream: 0xd7a86e,
  },
  pineapple: {
    sponge: 0xf7dc6f,
    frosting: 0xfff8e7,
    drip: 0xf4c430,
    accent: 0xc0392b,
    cream: 0xffeaa7,
  },
  strawberry: {
    sponge: 0xf8bbd0,
    frosting: 0xf48fb1,
    drip: 0xe91e63,
    accent: 0xd81b60,
    cream: 0xfff0f5,
  },
  fruit: {
    sponge: 0xfff3d1,
    frosting: 0xffffff,
    drip: 0xfdf5e6,
    accent: 0x2ecc71,
    cream: 0xff9f43,
  },
  redvelvet: {
    sponge: 0x8e1620,
    frosting: 0xfbf7f0,
    drip: 0xa91d28,
    accent: 0x7b1113,
    cream: 0xfffdf9,
  },
};

export default function ThreeCakeCanvas({ flavourKey, sizeKey }: ThreeCakeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ flavourKey, sizeKey });
  stateRef.current = { flavourKey, sizeKey };

  const rebuildRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 6.2);
    camera.lookAt(0, 0.4, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xfff5e4, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff8ed, 1.6);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf3c81a, 0.65);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 0.5);
    fillLight.position.set(0, 2, 5);
    scene.add(fillLight);

    const cakeGroup = new THREE.Group();
    scene.add(cakeGroup);

    const buildCake = () => {
      while (cakeGroup.children.length > 0) {
        const child = cakeGroup.children[0];
        cakeGroup.remove(child);
      }

      const pal = FLAVOUR_PALETTES[stateRef.current.flavourKey];
      const sz = stateRef.current.sizeKey;
      const scaleFactor = sz === '500g' ? 0.85 : sz === '1kg' ? 1.05 : 1.22;
      const isTwoTier = sz === '2kg';

      // Golden Cake Board / Pedestal
      const boardGeo = new THREE.CylinderGeometry(1.75, 1.82, 0.12, 48);
      const boardMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.65,
        roughness: 0.28,
      });
      const board = new THREE.Mesh(boardGeo, boardMat);
      board.position.y = -0.55;
      board.receiveShadow = true;
      cakeGroup.add(board);

      const frostingMat = new THREE.MeshStandardMaterial({
        color: pal.frosting,
        roughness: 0.42,
        metalness: 0.04,
      });
      const dripMat = new THREE.MeshStandardMaterial({
        color: pal.drip,
        roughness: 0.22,
        metalness: 0.1,
      });
      const creamMat = new THREE.MeshStandardMaterial({
        color: pal.cream,
        roughness: 0.5,
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: pal.accent,
        roughness: 0.3,
      });

      // Base Tier
      const baseGeo = new THREE.CylinderGeometry(1.32, 1.35, 1.05, 48);
      const baseTier = new THREE.Mesh(baseGeo, frostingMat);
      baseTier.position.y = 0.04;
      baseTier.castShadow = true;
      baseTier.receiveShadow = true;
      cakeGroup.add(baseTier);

      // Top ganache / glaze disc
      const topDiscGeo = new THREE.CylinderGeometry(1.34, 1.34, 0.08, 48);
      const topDisc = new THREE.Mesh(topDiscGeo, dripMat);
      topDisc.position.y = 0.57;
      cakeGroup.add(topDisc);

      // Drip icicles around rim
      const dripCount = 18;
      for (let i = 0; i < dripCount; i++) {
        const angle = (i / dripCount) * Math.PI * 2;
        const dripLen = 0.22 + ((i * 7) % 5) * 0.08;
        const dripGeo = new THREE.CapsuleGeometry(0.055, dripLen, 6, 10);
        const drip = new THREE.Mesh(dripGeo, dripMat);
        drip.position.set(
          Math.cos(angle) * 1.31,
          0.54 - dripLen * 0.5,
          Math.sin(angle) * 1.31
        );
        cakeGroup.add(drip);
      }

      // Bottom piped cream pearls
      const pearlCount = 24;
      for (let i = 0; i < pearlCount; i++) {
        const angle = (i / pearlCount) * Math.PI * 2;
        const pearlGeo = new THREE.SphereGeometry(0.09, 14, 14);
        const pearl = new THREE.Mesh(pearlGeo, creamMat);
        pearl.position.set(
          Math.cos(angle) * 1.34,
          -0.44,
          Math.sin(angle) * 1.34
        );
        cakeGroup.add(pearl);
      }

      let topSurfaceY = 0.62;

      // Second tier for 2kg Grand Party
      if (isTwoTier) {
        const tier2Geo = new THREE.CylinderGeometry(0.86, 0.88, 0.85, 48);
        const tier2 = new THREE.Mesh(tier2Geo, frostingMat);
        tier2.position.y = 1.02;
        cakeGroup.add(tier2);

        const disc2Geo = new THREE.CylinderGeometry(0.88, 0.88, 0.07, 48);
        const disc2 = new THREE.Mesh(disc2Geo, dripMat);
        disc2.position.y = 1.45;
        cakeGroup.add(disc2);

        for (let i = 0; i < 14; i++) {
          const angle = (i / 14) * Math.PI * 2;
          const dripLen = 0.16 + ((i * 3) % 4) * 0.06;
          const dGeo = new THREE.CapsuleGeometry(0.04, dripLen, 6, 10);
          const d = new THREE.Mesh(dGeo, dripMat);
          d.position.set(
            Math.cos(angle) * 0.86,
            1.42 - dripLen * 0.5,
            Math.sin(angle) * 0.86
          );
          cakeGroup.add(d);
        }
        topSurfaceY = 1.5;
      }

      // Top rosettes & berries/cherries
      const toppingCount = isTwoTier ? 8 : 10;
      const toppingRadius = isTwoTier ? 0.56 : 0.92;
      for (let i = 0; i < toppingCount; i++) {
        const angle = (i / toppingCount) * Math.PI * 2;
        const rosetteGeo = new THREE.ConeGeometry(0.14, 0.22, 16);
        const rosette = new THREE.Mesh(rosetteGeo, creamMat);
        rosette.position.set(
          Math.cos(angle) * toppingRadius,
          topSurfaceY + 0.09,
          Math.sin(angle) * toppingRadius
        );
        cakeGroup.add(rosette);

        const berryGeo = new THREE.SphereGeometry(0.085, 16, 16);
        const berry = new THREE.Mesh(berryGeo, accentMat);
        berry.position.set(
          Math.cos(angle) * toppingRadius,
          topSurfaceY + 0.22,
          Math.sin(angle) * toppingRadius
        );
        cakeGroup.add(berry);
      }

      // Center Golden Celebration Candle
      const candleGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.45, 16);
      const candleMat = new THREE.MeshStandardMaterial({ color: 0xfff8dc, roughness: 0.3 });
      const candle = new THREE.Mesh(candleGeo, candleMat);
      candle.position.y = topSurfaceY + 0.22;
      cakeGroup.add(candle);

      const flameGeo = new THREE.ConeGeometry(0.055, 0.15, 12);
      const flameMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
      const flame = new THREE.Mesh(flameGeo, flameMat);
      flame.position.y = topSurfaceY + 0.51;
      cakeGroup.add(flame);

      cakeGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);
      cakeGroup.position.y = isTwoTier ? -0.32 : -0.05;
    };

    rebuildRef.current = buildCake;
    buildCake();

    // Drag to rotate 360
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0.4;
    let targetRotX = 0.08;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      targetRotY += dx * 0.012;
      targetRotX = Math.max(-0.35, Math.min(0.45, targetRotX + dy * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging) {
        targetRotY += 0.006;
      }
      cakeGroup.rotation.y += (targetRotY - cakeGroup.rotation.y) * 0.1;
      cakeGroup.rotation.x += (targetRotX - cakeGroup.rotation.x) * 0.1;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (rebuildRef.current) {
      rebuildRef.current();
    }
  }, [flavourKey, sizeKey]);

  return (
    <div className="relative flex flex-col items-center justify-center w-full">
      <div
        ref={containerRef}
        className="w-full max-w-[380px] h-[340px] cursor-grab active:cursor-grabbing select-none"
        title="Drag to rotate 360° in 3D"
      />
      <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-amber-200 backdrop-blur-xs">
        🔄 Drag to Rotate 360° · Live WebGL 3D Cake
      </span>
    </div>
  );
}
