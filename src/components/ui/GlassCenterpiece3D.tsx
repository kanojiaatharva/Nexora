import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Holographic Glass Core
const HolographicGlassCore: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const outerRingRef = useRef<THREE.Group>(null);
  const innerPolyRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Procedural constellation particles (60 on mobile, 180 on desktop for tight performance budget)
  const particleCount = isMobile ? 60 : 180;
  const particlePositions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [particleCount]);

  // Frame animation loop with gentle continuous rotation
  useFrame((_, delta) => {
    if (innerPolyRef.current) {
      innerPolyRef.current.rotation.x += delta * 0.18;
      innerPolyRef.current.rotation.y += delta * 0.25;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.12;
      outerRingRef.current.rotation.x += delta * 0.08;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <group>
      {/* Ambient floating physics */}
      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
        {/* Core Holographic Prismatic Icosahedron */}
        <mesh ref={innerPolyRef} scale={isMobile ? 1.2 : 1.55}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshTransmissionMaterial
            backside
            samples={isMobile ? 3 : 6}
            resolution={isMobile ? 256 : 512}
            transmission={0.92}
            roughness={0.12}
            thickness={1.4}
            ior={1.45}
            chromaticAberration={0.08}
            anisotropy={0.3}
            distortion={0.2}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color="#E5D0AD"
            attenuationColor="#302936"
            attenuationDistance={1.2}
          />
        </mesh>

        {/* Outer Champagne Gold Orbital Ring 1 */}
        <group ref={outerRingRef}>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[2.3, 0.02, 16, 100]} />
            <meshStandardMaterial
              color="#C6A36A"
              emissive="#C6A36A"
              emissiveIntensity={0.4}
              metalness={0.9}
              roughness={0.2}
              transparent
              opacity={0.8}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
            <torusGeometry args={[2.8, 0.015, 16, 100]} />
            <meshStandardMaterial
              color="#D8B982"
              emissive="#D8B982"
              emissiveIntensity={0.3}
              metalness={0.85}
              roughness={0.25}
              transparent
              opacity={0.55}
            />
          </mesh>
        </group>

        {/* Surrounding Ambient Particle Constellation */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particleCount}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.045}
            color="#D8B982"
            transparent
            opacity={0.75}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
          />
        </points>
      </Float>

      {/* Lighting Architecture: Warm Champagne & Smoked Plum Ambient Lights */}
      <ambientLight intensity={0.65} color="#F3EEE7" />
      <pointLight position={[10, 10, 10]} intensity={1.8} color="#E5D0AD" />
      <pointLight position={[-10, -10, -5]} intensity={1.2} color="#302936" />
      <spotLight
        position={[0, 8, 4]}
        angle={0.4}
        penumbra={1}
        intensity={2.5}
        color="#C6A36A"
      />
    </group>
  );
};

// Luxury CSS/SVG Holographic Fallback for low-power or mobile devices
const FallbackCenterpiece: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    {/* Concentric rotating glowing glass rings */}
    <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-champagne/30 animate-[spin_24s_linear_infinite] shadow-gold-glow" />
    <div className="absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-dashed border-champagne/40 animate-[spin_16s_linear_infinite_reverse]" />
    {/* Inner translucent glass crystal polygon */}
    <div className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 rounded-3xl glass-panel-accent flex items-center justify-center rotate-45 shadow-gold-glow-lg border border-champagne/50">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-champagne to-surface-elevated opacity-70 animate-pulse" />
    </div>
  </div>
);

export const GlassCenterpiece3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    // Check mobile viewport
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      setHasWebGL(gl);
    } catch {
      setHasWebGL(false);
    }

    // IntersectionObserver to pause rendering when hero is out of view
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] sm:h-[460px] md:h-[540px] lg:h-[600px] flex items-center justify-center select-none pointer-events-none"
    >
      {/* Ambient background blur backing */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-champagne/10 blur-[90px] animate-pulse-subtle" />
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-surface-elevated/80 blur-[80px]" />
      </div>

      {hasWebGL ? (
        <Suspense fallback={<FallbackCenterpiece />}>
          <Canvas
            frameloop={isVisible ? 'always' : 'never'}
            dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5)]}
            camera={{ position: [0, 0, 5.8], fov: 45 }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              alpha: true,
            }}
            className="w-full h-full relative z-10"
          >
            <HolographicGlassCore isMobile={isMobile} />
          </Canvas>
        </Suspense>
      ) : (
        <FallbackCenterpiece />
      )}
    </div>
  );
};
