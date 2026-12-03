'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vWave;

  float organicDisplacement(vec3 p, float t) {
    float n1 = sin(p.x * 2.1 + t * 0.9) * cos(p.y * 2.1 + t * 0.7) * sin(p.z * 2.0 + t * 0.6);
    float n2 = sin(p.x * 3.7 - t * 0.6 + 1.4) * sin(p.y * 3.3 + t * 0.8) * 0.35;
    return (n1 + n2) * 0.14;
  }

  vec3 displacePoint(vec3 p, vec3 n, float t, vec2 mouse) {
    float d = organicDisplacement(p, t);
    vec3 outPos = p + n * d;
    outPos.x += mouse.x * 0.08;
    outPos.y += mouse.y * 0.08;
    return outPos;
  }

  void main() {
    float wave = organicDisplacement(position, uTime);
    vWave = wave;

    // Recompute smooth normal via tangent-space finite differences
    vec3 up = abs(normal.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(up, normal));
    vec3 bitangent = normalize(cross(normal, tangent));

    float eps = 0.015;
    vec3 p0 = displacePoint(position, normal, uTime, uMouse);
    vec3 p1 = displacePoint(position + tangent * eps, normalize(position + tangent * eps), uTime, uMouse);
    vec3 p2 = displacePoint(position + bitangent * eps, normalize(position + bitangent * eps), uTime, uMouse);

    vec3 displacedNormal = normalize(cross(p1 - p0, p2 - p0));
    if (dot(displacedNormal, normal) < 0.0) {
      displacedNormal = -displacedNormal;
    }

    vNormal = normalize(normalMatrix * displacedNormal);
    vec4 mvPos = modelViewMatrix * vec4(p0, 1.0);
    vWorldPos = p0;
    vViewDir = normalize(-mvPos.xyz);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vWave;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.2);

    // Key light + soft fill light for sculptural depth in both light & dark themes
    vec3 keyDir = normalize(vec3(0.65, 0.8, 0.95));
    vec3 fillDir = normalize(vec3(-0.7, -0.4, 0.6));
    float diffuse = max(dot(N, keyDir), 0.0) * 0.65 + max(dot(N, fillDir), 0.0) * 0.25 + 0.35;

    vec3 halfVec = normalize(keyDir + V);
    float spec = pow(max(dot(N, halfVec), 0.0), 36.0) * 0.45;

    // Brand Coral, Light Navy-Gray & Deep Navy iridescent palette (zero green)
    vec3 coral = vec3(0.941, 0.404, 0.290);      // #F0674A
    vec3 warmCoral = vec3(1.0, 0.54, 0.42);
    vec3 navyGray = vec3(0.227, 0.247, 0.361);   // #3A3F5C
    vec3 navySlate = vec3(0.38, 0.42, 0.62);

    float blend = clamp(vWave * 3.2 + 0.5 + 0.15 * sin(vWorldPos.y * 1.8 + uTime * 0.5), 0.0, 1.0);
    vec3 coreColor = mix(navyGray, navySlate, smoothstep(0.15, 0.6, blend));
    coreColor = mix(coreColor, coral, smoothstep(0.45, 1.0, blend));

    vec3 rimColor = mix(coral, warmCoral, 0.5 + 0.5 * sin(uTime * 0.6 + vWorldPos.y * 2.2 - vWorldPos.x));
    vec3 shaded = coreColor * diffuse + vec3(spec);
    vec3 finalColor = mix(shaded, rimColor, fresnel * 0.8);

    // Smooth edge alpha so silhouette blends cleanly without harsh pixels
    float edgeAlpha = mix(0.84, 0.96, fresnel);
    gl_FragColor = vec4(finalColor, edgeAlpha);
  }
`;

function createParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.25)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function LiquidCrystalSeed({
  mouseRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const ringsRef = useRef<THREE.Group>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  const particleMap = useMemo(() => createParticleTexture(), []);

  useEffect(() => {
    return () => {
      particleMap.dispose();
    };
  }, [particleMap]);

  const { positions, colors } = useMemo(() => {
    const count = 140;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const c1 = new THREE.Color('#F0674A');
    const c2 = new THREE.Color('#3A3F5C');
    const c3 = new THREE.Color('#6C74A6');

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 14;
      const radius = 1.85 + Math.sin(t * Math.PI * 3) * 1.25 + (i % 5) * 0.22;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (t - 0.5) * 4.0 + Math.cos(angle * 2) * 0.2;
      pos[i * 3 + 2] = Math.sin(angle) * radius * 0.65;

      const palette = i % 5 === 0 ? c3 : i % 2 === 0 ? c1 : c2;
      col[i * 3] = palette.r;
      col[i * 3 + 1] = palette.g;
      col[i * 3 + 2] = palette.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    uniforms.uTime.value = t;
    uniforms.uMouse.value.lerp(
      new THREE.Vector2(mouseRef.current.x, mouseRef.current.y),
      0.06
    );

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.18;
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        mouseRef.current.y * 0.28,
        0.04
      );
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y -= delta * 0.05;
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.07;
      ringsRef.current.position.x = THREE.MathUtils.lerp(
        ringsRef.current.position.x,
        mouseRef.current.x * 0.28,
        0.05
      );
    }
  });

  return (
    <group position={[1.65, 0.04, 0]}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.15, 128, 128]} />
        <shaderMaterial
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
        />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.11}
          map={particleMap}
          vertexColors
          transparent
          opacity={0.85}
          alphaTest={0.01}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <group ref={ringsRef}>
        <mesh rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[1.72, 0.005, 16, 160]} />
          <meshBasicMaterial color="#3A3F5C" transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, -0.3, 0.15]}>
          <torusGeometry args={[2.18, 0.008, 16, 160]} />
          <meshBasicMaterial color="#F0674A" transparent opacity={0.34} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, 0.45, 0.2]}>
          <torusGeometry args={[2.68, 0.007, 16, 160]} />
          <meshBasicMaterial color="#6C74A6" transparent opacity={0.26} />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroSeedCanvas({
  mouseRef,
  active = true,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  active?: boolean;
}) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      className="h-full w-full"
    >
      <LiquidCrystalSeed mouseRef={mouseRef} />
    </Canvas>
  );
}
