import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreePetalsOverlayProps {
  /** 'nikah' = ivory/rose petals + warm gold dust; 'haldi' = marigold petals + amber glow */
  mode: "nikah" | "haldi";
}

export const ThreePetalsOverlay: React.FC<ThreePetalsOverlayProps> = ({
  mode,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xfff5e4, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe1a6, 1.8);
    keyLight.position.set(2.5, 4, 5);
    scene.add(keyLight);

    // Curved 3D Flower Petals (InstancedMesh)
    const petalGeo = new THREE.PlaneGeometry(0.17, 0.25, 4, 4);
    const posAttr = petalGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const taper = 1 - Math.abs(y) * 2.2;
      posAttr.setX(i, x * Math.max(0.35, taper));
      posAttr.setZ(i, Math.sin(y * 12) * 0.025 + x * x * 1.5);
    }
    petalGeo.computeVertexNormals();

    const nikahColor = new THREE.Color("#f6e7dc");
    const haldiColor = new THREE.Color("#f59e0b");

    const petalMat = new THREE.MeshStandardMaterial({
      color: nikahColor.clone(),
      roughness: 0.42,
      metalness: 0.06,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });

    const petalCount = 44;
    const petals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    scene.add(petals);

    const petalSeeds = Array.from({ length: petalCount }, () => ({
      x: (Math.random() - 0.5) * 6.8,
      y: (Math.random() - 0.5) * 11,
      z: (Math.random() - 0.5) * 3.5,
      fallSpeed: 0.26 + Math.random() * 0.36,
      swayAmp: 0.25 + Math.random() * 0.35,
      swayFreq: 0.6 + Math.random() * 0.9,
      rotSpeedX: (Math.random() - 0.5) * 1.5,
      rotSpeedY: (Math.random() - 0.5) * 1.5,
      rotSpeedZ: (Math.random() - 0.5) * 1.1,
      scale: 0.65 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    }));

    // Golden Dust Motes via custom GLSL point shader
    const dustCount = 95;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    const dustScale = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 7.5;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
      dustScale[i] = 0.5 + Math.random() * 1.25;
    }

    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("aScale", new THREE.BufferAttribute(dustScale, 1));

    const dustMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color("#d4b475") },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        attribute float aScale;
        void main() {
          vec3 p = position;
          p.y = mod(p.y + uTime * 0.22 * aScale + 5.5, 11.0) - 5.5;
          p.x += sin(uTime * 0.6 + aScale * 8.0) * 0.16;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = (26.0 * aScale) / max(1.0, -mv.z);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.08, d) * 0.65;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    let scrollRatio = 0;
    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRatio = window.scrollY / maxScroll;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    let pointerX = 0;
    let pointerY = 0;
    const handlePointer = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 0.4;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    window.addEventListener("pointermove", handlePointer, { passive: true });

    const dummy = new THREE.Object3D();
    const clock = new THREE.Clock();
    let rafId = 0;

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = clock.getElapsedTime();
      dustMat.uniforms.uTime.value = t;

      camera.position.x += (pointerX - camera.position.x) * 0.04;
      camera.position.y += (-pointerY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      const targetColor = modeRef.current === "haldi" ? haldiColor : nikahColor;
      petalMat.color.lerp(targetColor, 0.04);

      for (let i = 0; i < petalCount; i++) {
        const s = petalSeeds[i];
        const yWrapped =
          ((((s.y - t * s.fallSpeed - scrollRatio * 4.5 + 5.5) % 11) + 11) %
            11) -
          5.5;
        const xSway = s.x + Math.sin(t * s.swayFreq + s.phase) * s.swayAmp;

        dummy.position.set(xSway, yWrapped, s.z);
        dummy.rotation.set(
          t * s.rotSpeedX + s.phase,
          t * s.rotSpeedY,
          t * s.rotSpeedZ
        );
        dummy.scale.setScalar(s.scale);
        dummy.updateMatrix();
        petals.setMatrixAt(i, dummy.matrix);
      }
      petals.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointer);
      petalGeo.dispose();
      petalMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none fixed inset-0 z-20"
      aria-hidden="true"
    />
  );
};
