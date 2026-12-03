'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vWave;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    float wave = sin(position.x * 2.4 + uTime * 1.2)
               * cos(position.y * 2.4 + uTime * 0.9)
               * sin(position.z * 2.2 + uTime * 0.7);
    vWave = wave;
    vec3 displaced = position + normal * (wave * 0.22);
    displaced.x += uMouse.x * 0.1;
    displaced.y += uMouse.y * 0.1;
    vPosition = displaced;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vWave;

  void main() {
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
    float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.4);

    vec3 mint = vec3(0.063, 0.96, 0.627);
    vec3 lavender = vec3(0.714, 0.651, 1.0);
    vec3 coral = vec3(1.0, 0.369, 0.302);

    vec3 base = mix(lavender * 0.35, mint, clamp(vWave * 1.6 + 0.5, 0.0, 1.0));
    vec3 rim = mix(mint, coral, 0.5 + 0.5 * sin(uTime * 0.7 + vPosition.y * 2.0));
    vec3 finalColor = mix(base, rim, fresnel * 0.88);

    gl_FragColor = vec4(finalColor, 0.78);
  }
`;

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

  const { positions, colors } = useMemo(() => {
    const count = 180;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const c1 = new THREE.Color('#10F5A0');
    const c2 = new THREE.Color('#B6A6FF');
    const c3 = new THREE.Color('#FF5E4D');

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 14;
      const radius = 1.9 + Math.sin(t * Math.PI * 3) * 1.45 + (i % 6) * 0.22;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (t - 0.5) * 4.4 + Math.cos(angle * 2) * 0.2;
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
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        mouseRef.current.y * 0.35,
        0.04
      );
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y -= delta * 0.06;
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.08;
      ringsRef.current.position.x = THREE.MathUtils.lerp(
        ringsRef.current.position.x,
        mouseRef.current.x * 0.35,
        0.05
      );
    }
  });

  return (
    <group position={[1.45, 0, 0]}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.18, 6]} />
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
          size={0.052}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <group ref={ringsRef}>
        <mesh rotation={[Math.PI / 3, 0.25, 0]}>
          <torusGeometry args={[2.15, 0.008, 12, 64]} />
          <meshBasicMaterial color="#10F5A0" transparent opacity={0.28} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, 0.45, 0.2]}>
          <torusGeometry args={[2.7, 0.007, 12, 64]} />
          <meshBasicMaterial color="#B6A6FF" transparent opacity={0.22} />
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
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <LiquidCrystalSeed mouseRef={mouseRef} />
    </Canvas>
  );
}
