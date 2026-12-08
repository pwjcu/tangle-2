"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Three.js 기반 리퀴드 글라스 3D 렌즈 오브제.
 * - 정보의 왜곡(광고·과장)을 걸러 투명하게 본다는 탱글의 핵심 메타포를 입체적으로 표현합니다.
 * - 화면 밖에서는 렌더링 루프를 멈추고, reduced-motion 또는 WebGL 미지원 환경에서는 정적 글라스 오브제로 우아하게 대체됩니다.
 */
export default function LiquidGlassPrism({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      const frame = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(frame);
    }

    let disposed = false;
    let rafId = 0;
    let cleanup: (() => void) | null = null;

    void import("three")
      .then((THREE) => {
        if (disposed || !container) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
        } catch {
          setFallback(true);
          return;
        }

        const scene = new THREE.Scene();
        const width = Math.max(container.clientWidth, 240);
        const height = Math.max(container.clientHeight, 240);
        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
        camera.position.set(0, 0, 7.1);

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        container.appendChild(renderer.domElement);

        // 스튜디오 조명: 맑은 알라바스터 키 라이트 + 딥 파인 필 + 코랄 림 라이트
        const ambient = new THREE.AmbientLight(0xf6f8f5, 1.35);
        scene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
        keyLight.position.set(3.5, 4.2, 4.5);
        scene.add(keyLight);

        const pineLight = new THREE.PointLight(0x1f6e59, 6.5, 16);
        pineLight.position.set(-3.2, -2.1, 2.6);
        scene.add(pineLight);

        const coralLight = new THREE.PointLight(0xe8624f, 4.2, 14);
        coralLight.position.set(3.1, -1.6, 2.2);
        scene.add(coralLight);

        const group = new THREE.Group();
        scene.add(group);

        // 외곽 리퀴드 글라스 링 (투명 굴절 — 캔버스 내 넉넉한 여백으로 클리핑 방지)
        const outerGeo = new THREE.TorusKnotGeometry(1.02, 0.29, 160, 32, 2, 3);
        const outerMat = new THREE.MeshPhysicalMaterial({
          color: 0xdcebe4,
          roughness: 0.08,
          metalness: 0.06,
          transmission: 0.86,
          thickness: 1.45,
          ior: 1.45,
          clearcoat: 1,
          clearcoatRoughness: 0.05,
          iridescence: 0.36,
          iridescenceIOR: 1.32,
          reflectivity: 0.92,
        });
        const outerMesh = new THREE.Mesh(outerGeo, outerMat);
        group.add(outerMesh);

        // 내부 코어 (딥 파인 에메랄드 시드)
        const coreGeo = new THREE.IcosahedronGeometry(0.56, 3);
        const coreMat = new THREE.MeshPhysicalMaterial({
          color: 0x173a31,
          roughness: 0.18,
          metalness: 0.15,
          clearcoat: 0.9,
          clearcoatRoughness: 0.12,
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        group.add(coreMesh);

        // 코랄 시그널 포인트 (1% 진짜 정보를 상징하는 미세한 점)
        const dotGeo = new THREE.SphereGeometry(0.16, 28, 28);
        const dotMat = new THREE.MeshStandardMaterial({
          color: 0xe8624f,
          roughness: 0.22,
          metalness: 0.08,
          emissive: 0xe8624f,
          emissiveIntensity: 0.25,
        });
        const dotMesh = new THREE.Mesh(dotGeo, dotMat);
        dotMesh.position.set(1.18, 0.78, 0.72);
        group.add(dotMesh);

        let targetX = 0;
        let targetY = 0;
        const onPointerMove = (event: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
          targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.45;
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        const onResize = () => {
          if (!container) return;
          const nextW = Math.max(container.clientWidth, 200);
          const nextH = Math.max(container.clientHeight, 200);
          camera.aspect = nextW / nextH;
          camera.updateProjectionMatrix();
          renderer.setSize(nextW, nextH, false);
        };
        const resizeObserver = new ResizeObserver(onResize);
        resizeObserver.observe(container);

        let visible = true;
        const intersection = new IntersectionObserver(
          (entries) => {
            visible = entries.some((entry) => entry.isIntersecting);
          },
          { threshold: 0.05 },
        );
        intersection.observe(container);

        const clock = new THREE.Clock();
        const render = () => {
          rafId = requestAnimationFrame(render);
          if (!visible) return;
          const t = clock.getElapsedTime();
          outerMesh.rotation.x = t * 0.16 + targetY * 0.6;
          outerMesh.rotation.y = t * 0.24 + targetX * 0.6;
          coreMesh.rotation.y = -t * 0.28;
          coreMesh.rotation.z = t * 0.14;
          dotMesh.position.y = 0.78 + Math.sin(t * 1.4) * 0.12;
          group.position.y = Math.sin(t * 0.9) * 0.08;
          renderer.render(scene, camera);
        };
        render();

        cleanup = () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("pointermove", onPointerMove);
          resizeObserver.disconnect();
          intersection.disconnect();
          outerGeo.dispose();
          outerMat.dispose();
          coreGeo.dispose();
          coreMat.dispose();
          dotGeo.dispose();
          dotMat.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      })
      .catch(() => {
        if (!disposed) setFallback(true);
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`relative select-none ${className}`}
    >
      {/* 배경 광원 글로우 */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 38% 36%, rgba(23, 58, 49, 0.20), transparent 60%), radial-gradient(circle at 72% 65%, rgba(232, 98, 79, 0.18), transparent 55%)",
        }}
      />
      {fallback && (
        <div className="absolute inset-0 grid place-items-center">
          <div className="glass-orb relative h-48 w-48 rounded-full sm:h-60 sm:w-60">
            <span className="absolute right-6 top-6 h-4 w-4 rounded-full bg-[var(--accent)] shadow-[0_0_20px_rgba(232,98,79,0.5)]" />
          </div>
        </div>
      )}
    </div>
  );
}
