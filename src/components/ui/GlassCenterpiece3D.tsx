import React, { Suspense, useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

// NEXORA QUANTUM CORE — Holographic Translucent Crystal Sphere
const QuantumCore: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const coreGroupRef = useRef<THREE.Group>(null);
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const innerNucleusRef = useRef<THREE.Mesh>(null);
  const innerLatticeRef = useRef<THREE.Mesh>(null);
  const orbit1Ref = useRef<THREE.Group>(null);
  const orbit2Ref = useRef<THREE.Group>(null);
  const orbit3Ref = useRef<THREE.Group>(null);
  const satelliteRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Delicate spatial particles (80 on mobile, 160 on desktop)
  const particleCount = isMobile ? 80 : 160;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [particleCount]);

  // Frame animation loop with gentle continuous rotation and cursor parallax
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // 1. Subtle pointer parallax tilting
    if (coreGroupRef.current) {
      const targetRotationX = state.pointer.y * 0.25;
      const targetRotationY = state.pointer.x * 0.35;
      coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.x,
        targetRotationX,
        0.05
      );
      coreGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.y,
        targetRotationY,
        0.05
      );
    }

    // 2. Outer Crystal Shell slow rotation
    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y += delta * 0.12;
      outerSphereRef.current.rotation.x += delta * 0.06;
    }

    // 3. Inner Nucleus breathing pulse
    if (innerNucleusRef.current) {
      const pulse = 1.0 + Math.sin(time * 2.2) * 0.05;
      innerNucleusRef.current.scale.set(pulse, pulse, pulse);
      innerNucleusRef.current.rotation.y -= delta * 0.2;
    }

    // 4. Inner Lattice counter-rotation
    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.x += delta * 0.15;
      innerLatticeRef.current.rotation.z += delta * 0.18;
    }

    // 5. Orbital system movements (3 distinct orbits)
    if (orbit1Ref.current) {
      orbit1Ref.current.rotation.z += delta * 0.14;
      orbit1Ref.current.rotation.x += delta * 0.08;
    }
    if (orbit2Ref.current) {
      orbit2Ref.current.rotation.z -= delta * 0.10;
      orbit2Ref.current.rotation.y += delta * 0.07;
    }
    if (orbit3Ref.current) {
      orbit3Ref.current.rotation.y += delta * 0.22;
      orbit3Ref.current.rotation.x -= delta * 0.12;
    }

    // 6. Orbit 3 Satellite bead revolution
    if (satelliteRef.current) {
      const satAngle = time * 0.9;
      const satRadius = 1.95;
      satelliteRef.current.position.x = Math.cos(satAngle) * satRadius;
      satelliteRef.current.position.y = Math.sin(satAngle) * Math.sin(Math.PI / 4) * satRadius;
      satelliteRef.current.position.z = Math.sin(satAngle) * Math.cos(Math.PI / 4) * satRadius;
    }

    // 7. Spatial particles gentle rotation
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <group ref={coreGroupRef}>
      {/* Floating physical suspension */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* Layer 1: Outer Translucent Crystal Shell (Ultra-smooth 64x64 Sphere) */}
        <mesh ref={outerSphereRef} scale={isMobile ? 1.25 : 1.5}>
          <sphereGeometry args={[1.0, 64, 64]} />
          <MeshTransmissionMaterial
            backside
            samples={isMobile ? 4 : 8}
            resolution={isMobile ? 256 : 512}
            transmission={0.96}
            roughness={0.06}
            thickness={1.6}
            ior={1.52}
            chromaticAberration={0.06}
            anisotropy={0.25}
            distortion={0.15}
            distortionScale={0.25}
            temporalDistortion={0.08}
            color="#FFFFFF"
            attenuationColor="#F3EEE7"
            attenuationDistance={3.0}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            reflectivity={0.65}
          />
        </mesh>

        {/* Layer 2: Inner Illuminated Spherical Nucleus (The Champagne Energy Core) */}
        <group scale={isMobile ? 1.25 : 1.5}>
          <mesh ref={innerNucleusRef}>
            <sphereGeometry args={[0.48, 32, 32]} />
            <meshStandardMaterial
              color="#C6A36A"
              emissive="#D8B982"
              emissiveIntensity={2.8}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>

          {/* Internal Radiating Point Light from Nucleus */}
          <pointLight color="#D8B982" intensity={3.5} distance={4.5} decay={2} />

          {/* Translucent Energy Aura Shell around Nucleus */}
          <mesh>
            <sphereGeometry args={[0.72, 32, 32]} />
            <meshBasicMaterial
              color="#C6A36A"
              transparent
              opacity={0.22}
              blending={THREE.AdditiveBlending}
              side={THREE.BackSide}
            />
          </mesh>

          {/* Subtle Inner Geometrical Filament/Lattice */}
          <mesh ref={innerLatticeRef}>
            <icosahedronGeometry args={[0.82, 1]} />
            <meshStandardMaterial
              wireframe
              color="#D8B982"
              emissive="#C6A36A"
              emissiveIntensity={0.8}
              transparent
              opacity={0.35}
            />
          </mesh>
        </group>

        {/* Layer 3: Three Sophisticated Orbital Elements */}
        {/* Orbit 1: Thin Champagne-Gold Primary Orbit */}
        <group ref={orbit1Ref} rotation={[Math.PI / 3, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[2.35, 0.016, 24, 128]} />
            <meshStandardMaterial
              color="#C6A36A"
              emissive="#C6A36A"
              emissiveIntensity={0.6}
              metalness={0.95}
              roughness={0.15}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>

        {/* Orbit 2: Subtle Secondary Wide Orbit */}
        <group ref={orbit2Ref} rotation={[-Math.PI / 3.5, 0.45, 0.2]}>
          <mesh>
            <torusGeometry args={[2.8, 0.012, 24, 128]} />
            <meshStandardMaterial
              color="#D8B982"
              emissive="#D8B982"
              emissiveIntensity={0.35}
              metalness={0.9}
              roughness={0.2}
              transparent
              opacity={0.6}
            />
          </mesh>
        </group>

        {/* Orbit 3: Illuminated Accent Orbit with Revolving Satellite Bead */}
        <group ref={orbit3Ref} rotation={[0.4, -0.6, 0.3]}>
          <mesh>
            <torusGeometry args={[1.95, 0.009, 24, 128]} />
            <meshStandardMaterial
              color="#E5D0AD"
              emissive="#E5D0AD"
              emissiveIntensity={0.5}
              metalness={0.85}
              roughness={0.25}
              transparent
              opacity={0.5}
            />
          </mesh>
          {/* Revolving Satellite Bead */}
          <mesh ref={satelliteRef}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial
              color="#FFFFFF"
              emissive="#FFF7EB"
              emissiveIntensity={3.0}
            />
          </mesh>
        </group>

        {/* Layer 4: Delicate Spatial Particles (Luminous Champagne Constellation) */}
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
            size={0.042}
            color="#D8B982"
            transparent
            opacity={0.8}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
          />
        </points>
      </Float>

      {/* Layer 5: Strategic Lighting Architecture (Key, Back, Fill, Ambient) */}
      <ambientLight intensity={0.8} color="#F3EEE7" />
      {/* Frontal Warm Key Light */}
      <pointLight position={[6, 8, 6]} intensity={3.0} color="#FFF7EB" />
      {/* Dramatic Backlight / Rim Light catching crystal edges */}
      <pointLight position={[-7, -4, -6]} intensity={2.6} color="#C6A36A" />
      {/* Soft Bottom-Up Fill Light */}
      <pointLight position={[0, -6, 4]} intensity={1.2} color="#E5D0AD" />
      {/* Subtle Directional Specular Spark */}
      <spotLight
        position={[2, 10, 5]}
        angle={0.45}
        penumbra={1}
        intensity={3.2}
        color="#FFFFFF"
      />
    </group>
  );
};

// Luxury CSS/SVG Holographic Fallback for low-power or mobile devices
const FallbackCenterpiece: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    {/* Concentric rotating glowing glass rings */}
    <div className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full border border-champagne/35 animate-[spin_24s_linear_infinite] shadow-gold-glow" />
    <div className="absolute w-56 h-56 sm:w-68 sm:h-68 rounded-full border border-dashed border-champagne/45 animate-[spin_16s_linear_infinite_reverse]" />
    <div className="absolute w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-champagne/25 animate-pulse-subtle" />
    {/* Inner illuminated spherical nucleus */}
    <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full glass-panel-accent flex items-center justify-center shadow-gold-glow-lg border border-champagne/60 backdrop-blur-heavy">
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-champagne via-champagne-light to-champagne shadow-gold-glow animate-pulse" />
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
      className="relative w-full h-[380px] sm:h-[460px] md:h-[540px] lg:h-[600px] flex items-center justify-center select-none"
    >
      {/* Atmospheric depth aura backing */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-champagne/15 blur-[100px] animate-pulse-subtle" />
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-surface-elevated/70 blur-[90px]" />
      </div>

      {hasWebGL ? (
        <Suspense fallback={<FallbackCenterpiece />}>
          <Canvas
            frameloop={isVisible ? 'always' : 'never'}
            dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5)]}
            camera={{ position: [0, 0, 5.6], fov: 45 }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              alpha: true,
            }}
            className="w-full h-full relative z-10"
          >
            <QuantumCore isMobile={isMobile} />
          </Canvas>
        </Suspense>
      ) : (
        <FallbackCenterpiece />
      )}
    </div>
  );
};
