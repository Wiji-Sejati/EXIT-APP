import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export interface Hero3DProps {
  isHeroVisible: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  scrollProgress: number;
  pointerOffset: { x: number; y: number };
}

interface CoinConfig {
  position: [number, number, number];
  radius: number;
  thickness: number;
  speedY: number;
  speedX: number;
  floatSpeed: number;
  initialTilt: [number, number, number];
}

const GOLD_PRIMARY = '#D4A657';
const GOLD_LIGHT = '#F4E8D2';
const GOLD_SHADE = '#C29445';

const GoldCoin: React.FC<{
  config: CoinConfig;
  animate: boolean;
}> = ({ config, animate }) => {
  const coinRef = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (!animate || !coinRef.current) return;
    coinRef.current.rotation.y += delta * config.speedY;
    coinRef.current.rotation.x += delta * config.speedX;
  });

  const coinBody = (
    <group ref={coinRef} position={config.position} rotation={config.initialTilt}>
      {/* Badan koin silinder pipih */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[config.radius, config.radius, config.thickness, 36]} />
        <meshStandardMaterial
          color={GOLD_PRIMARY}
          metalness={0.86}
          roughness={0.22}
          emissive={GOLD_PRIMARY}
          emissiveIntensity={0.08}
        />
      </mesh>

      {/* Tepi bergerigi halus (low-segment bevel ring) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry
          args={[config.radius * 1.03, config.radius * 1.03, config.thickness * 0.72, 22]}
        />
        <meshStandardMaterial
          color={GOLD_SHADE}
          metalness={0.82}
          roughness={0.32}
          flatShading
        />
      </mesh>

      {/* Bingkai timbul sisi depan */}
      <mesh position={[0, 0, config.thickness * 0.51]}>
        <torusGeometry args={[config.radius * 0.78, config.thickness * 0.14, 10, 32]} />
        <meshStandardMaterial
          color={GOLD_LIGHT}
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>

      {/* Bingkai timbul sisi belakang */}
      <mesh position={[0, 0, -config.thickness * 0.51]}>
        <torusGeometry args={[config.radius * 0.78, config.thickness * 0.14, 10, 32]} />
        <meshStandardMaterial
          color={GOLD_LIGHT}
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>
    </group>
  );

  if (!animate) {
    return coinBody;
  }

  return (
    <Float
      speed={config.floatSpeed}
      rotationIntensity={0.22}
      floatIntensity={0.45}
      floatingRange={[-0.12, 0.12]}
    >
      {coinBody}
    </Float>
  );
};

const SwapArrows: React.FC<{ animate: boolean }> = ({ animate }) => {
  const swapRef = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (!animate || !swapRef.current) return;
    swapRef.current.rotation.z -= delta * 0.16;
  });

  const arcRadius = 1.08;
  const arcLength = Math.PI * 0.68;

  return (
    <group ref={swapRef} position={[0, 0, -0.25]} rotation={[0.25, -0.2, 0]}>
      {/* Panah Lengkung 1 */}
      <group>
        <mesh>
          <torusGeometry args={[arcRadius, 0.028, 12, 40, arcLength]} />
          <meshStandardMaterial
            color={GOLD_LIGHT}
            metalness={0.88}
            roughness={0.2}
            emissive={GOLD_PRIMARY}
            emissiveIntensity={0.12}
          />
        </mesh>
        <mesh
          position={[
            Math.cos(arcLength) * arcRadius,
            Math.sin(arcLength) * arcRadius,
            0,
          ]}
          rotation={[0, 0, arcLength]}
        >
          <coneGeometry args={[0.085, 0.2, 16]} />
          <meshStandardMaterial
            color={GOLD_LIGHT}
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Panah Lengkung 2 (berlawanan 180 derajat membentuk simbol take-over/swap) */}
      <group rotation={[0, 0, Math.PI]}>
        <mesh>
          <torusGeometry args={[arcRadius, 0.028, 12, 40, arcLength]} />
          <meshStandardMaterial
            color={GOLD_PRIMARY}
            metalness={0.88}
            roughness={0.22}
            emissive={GOLD_PRIMARY}
            emissiveIntensity={0.1}
          />
        </mesh>
        <mesh
          position={[
            Math.cos(arcLength) * arcRadius,
            Math.sin(arcLength) * arcRadius,
            0,
          ]}
          rotation={[0, 0, arcLength]}
        >
          <coneGeometry args={[0.085, 0.2, 16]} />
          <meshStandardMaterial
            color={GOLD_PRIMARY}
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>
      </group>
    </group>
  );
};

const OrbitRing: React.FC<{ animate: boolean }> = ({ animate }) => {
  const ringRef = useRef<THREE.Mesh | null>(null);

  useFrame((_, delta) => {
    if (!animate || !ringRef.current) return;
    ringRef.current.rotation.z += delta * 0.1;
    ringRef.current.rotation.y += delta * 0.08;
  });

  return (
    <mesh ref={ringRef} rotation={[1.05, 0.35, 0]} position={[0, 0, -0.4]}>
      <torusGeometry args={[2.15, 0.032, 16, 90]} />
      <meshStandardMaterial
        color={GOLD_PRIMARY}
        metalness={0.85}
        roughness={0.25}
        transparent
        opacity={0.72}
      />
    </mesh>
  );
};

const GoldParticles: React.FC<{ count: number; animate: boolean }> = ({
  count,
  animate,
}) => {
  const pointsRef = useRef<THREE.Points | null>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribusi deterministik agar konsisten di setiap render
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.5 + ((i * 37) % 10) * 0.15;
      const y = (((i * 53) % 20) - 10) * 0.18;
      const z = (((i * 29) % 14) - 7) * 0.14;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!animate || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={GOLD_LIGHT}
        size={0.055}
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
};

const ExitSceneContent: React.FC<{
  animate: boolean;
  isMobile: boolean;
  scrollProgress: number;
  pointerOffset: { x: number; y: number };
}> = ({ animate, isMobile, scrollProgress, pointerOffset }) => {
  const rootGroupRef = useRef<THREE.Group | null>(null);

  const coins = useMemo<CoinConfig[]>(() => {
    const desktopCoins: CoinConfig[] = [
      {
        position: [-1.45, 1.15, 0.35],
        radius: 0.44,
        thickness: 0.09,
        speedY: 0.38,
        speedX: 0.12,
        floatSpeed: 1.4,
        initialTilt: [0.35, 0.4, 0.1],
      },
      {
        position: [1.55, 0.95, 0.15],
        radius: 0.34,
        thickness: 0.075,
        speedY: -0.45,
        speedX: 0.16,
        floatSpeed: 1.7,
        initialTilt: [-0.25, 0.8, 0.18],
      },
      {
        position: [1.3, -1.15, 0.4],
        radius: 0.4,
        thickness: 0.085,
        speedY: 0.3,
        speedX: -0.14,
        floatSpeed: 1.2,
        initialTilt: [0.45, -0.35, 0.22],
      },
      {
        position: [-1.3, -1.05, 0.1],
        radius: 0.29,
        thickness: 0.065,
        speedY: -0.34,
        speedX: 0.1,
        floatSpeed: 1.5,
        initialTilt: [0.2, 0.6, -0.15],
      },
    ];

    return isMobile ? desktopCoins.slice(0, 2) : desktopCoins;
  }, [isMobile]);

  useFrame(() => {
    if (!rootGroupRef.current) return;

    const targetRotY = (isMobile || !animate ? 0 : pointerOffset.x * 0.22) + scrollProgress * 0.35;
    const targetRotX = isMobile || !animate ? 0 : -pointerOffset.y * 0.16;
    const targetPosY = -scrollProgress * 0.35;

    rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      rootGroupRef.current.rotation.y,
      targetRotY,
      0.06
    );
    rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      rootGroupRef.current.rotation.x,
      targetRotX,
      0.06
    );
    rootGroupRef.current.position.y = THREE.MathUtils.lerp(
      rootGroupRef.current.position.y,
      targetPosY,
      0.06
    );
  });

  return (
    <>
      {/* Pencahayaan manual tanpa HDRI eksternal */}
      <ambientLight intensity={0.65} color="#F8F5EF" />
      <directionalLight position={[-4, 5, 4]} intensity={2.2} color="#F4E8D2" />
      <directionalLight position={[4, -3, 2]} intensity={0.85} color="#D4A657" />
      <pointLight position={[2, 2, 3]} intensity={1.8} color="#D4A657" distance={10} />

      <group ref={rootGroupRef}>
        <OrbitRing animate={animate} />
        <SwapArrows animate={animate} />
        {coins.map((coin, index) => (
          <GoldCoin key={index} config={coin} animate={animate} />
        ))}
        <GoldParticles count={isMobile ? 12 : 28} animate={animate} />
      </group>
    </>
  );
};

export const Hero3D: React.FC<Hero3DProps> = ({
  isHeroVisible,
  isMobile,
  prefersReducedMotion,
  scrollProgress,
  pointerOffset,
}) => {
  const [isTabVisible, setIsTabVisible] = useState(
    typeof document !== 'undefined' ? !document.hidden : true
  );
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebglSupported(false);
      }
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return null;
  }

  const shouldAnimate = !prefersReducedMotion && isHeroVisible && isTabVisible;

  return (
    <div
      className="pointer-events-none select-none w-full h-full"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={shouldAnimate ? 'always' : 'demand'}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ExitSceneContent
          animate={shouldAnimate}
          isMobile={isMobile}
          scrollProgress={scrollProgress}
          pointerOffset={pointerOffset}
        />
      </Canvas>
    </div>
  );
};

export default Hero3D;
