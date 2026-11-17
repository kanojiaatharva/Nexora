import React, { Suspense, useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

// NEXORA QUANTUM CORE — Translucent Holographic Crystal Sphere with Floating Golden Nucleus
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

  // Delicate spatial particles, strictly clamped within safe radius (1.3 to 1.95) to prevent any frame clipping
  const particleCount = isMobile ? 60 : 120;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.35 + Math.random() * 0.6; // between 1.35 and 1.95
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return pos;
  }, [particleCount]);

  // Frame animation loop with gentle continuous rotation and subtle cursor parallax
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // 1. Subtle pointer parallax tilting (damped to prevent over-rotation clipping)
    if (coreGroupRef.current) {
      const targetRotationX = state.pointer.y * 0.15;
      const targetRotationY = state.pointer.x * 0.2;
      coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.x,
        targetRotationX,
        0.04
      );
      coreGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.y,
        targetRotationY,
        0.04
      );
    }

    // 2. Outer Crystal Shell slow rotation
    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y += delta * 0.1;
      outerSphereRef.current.rotation.x += delta * 0.05;
    }

    // 3. Inner Nucleus breathing pulse
    if (innerNucleusRef.current) {
      const pulse = 1.0 + Math.sin(time * 2.0) * 0.04;
      innerNucleusRef.current.scale.set(pulse, pulse, pulse);
      innerNucleusRef.current.rotation.y -= delta * 0.15;
    }

    // 4. Inner Lattice counter-rotation
    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.x += delta * 0.12;
      innerLatticeRef.current.rotation.z += delta * 0.15;
    }

    // 5. Orbital system movements (3 distinct orbits)
    if (orbit1Ref.current) {
      orbit1Ref.current.rotation.z += delta * 0.12;
      orbit1Ref.current.rotation.x += delta * 0.06;
    }
    if (orbit2Ref.current) {
      orbit2Ref.current.rotation.z -= delta * 0.08;
      orbit2Ref.current.rotation.y += delta * 0.05;
    }
    if (orbit3Ref.current) {
      orbit3Ref.current.rotation.y += delta * 0.18;
      orbit3Ref.current.rotation.x -= delta * 0.1;
    }

    // 6. Orbit 3 Satellite bead revolution along clamped radius (1.45)
    if (satelliteRef.current) {
      const satAngle = time * 0.85;
      const satRadius = 1.45;
      satelliteRef.current.position.x = Math.cos(satAngle) * satRadius;
      satelliteRef.current.position.y = Math.sin(satAngle) * Math.sin(Math.PI / 4) * satRadius;
      satelliteRef.current.position.z = Math.sin(satAngle) * Math.cos(Math.PI / 4) * satRadius;
    }

    // 7. Spatial particles gentle rotation
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.025;
    }
  });

  return (
    <group ref={coreGroupRef}>
      {/* Floating physical suspension with controlled amplitude */}
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.4}>
        {/* Layer 1: Outer Translucent Crystal Shell (Ultra-smooth 64x64 Sphere, Radius 0.95) */}
        <mesh ref={outerSphereRef} scale={isMobile ? 0.9 : 1.0}>
          <sphereGeometry args={[0.95, 64, 64]} />
          <MeshTransmissionMaterial
            backside={false}
            samples={isMobile ? 3 : 6}
            resolution={isMobile ? 256 : 512}
            transmission={0.92}
            roughness={0.05}
            thickness={0.65}
            ior={1.46}
            chromaticAberration={0.045}
            anisotropy={0.25}
            distortion={0.08}
            distortionScale={0.2}
            temporalDistortion={0.05}
            color="#FFFDF9"
            attenuationColor="#43354A"
            attenuationDistance={2.8}
            clearcoat={1.0}
            clearcoatRoughness={0.03}
            reflectivity={0.8}
          />
        </mesh>

        {/* Delicate Fresnel Rim Highlight Shell */}
        <mesh scale={isMobile ? 0.91 : 1.01}>
          <sphereGeometry args={[0.95, 32, 32]} />
          <meshStandardMaterial
            color="#C6A36A"
            transparent
            opacity={0.14}
            roughness={0.1}
            metalness={0.9}
            blending={THREE.AdditiveBlending}
            side={THREE.FrontSide}
          />
        </mesh>

        {/* Layer 2: Inner Illuminated Spherical Nucleus (Floating Golden Energy Core) */}
        <group scale={isMobile ? 0.9 : 1.0}>
          {/* Core Jewel Nucleus (Radius 0.32) */}
          <mesh ref={innerNucleusRef}>
            <sphereGeometry args={[0.32, 32, 32]} />
            <meshStandardMaterial
              color="#D8B982"
              emissive="#E5D0AD"
              emissiveIntensity={2.0}
              roughness={0.2}
              metalness={0.7}
            />
          </mesh>

          {/* Soft Amber Glow Shell around Nucleus */}
          <mesh>
            <sphereGeometry args={[0.48, 32, 32]} />
            <meshBasicMaterial
              color="#C6A36A"
              transparent
              opacity={0.24}
              blending={THREE.AdditiveBlending}
              side={THREE.BackSide}
            />
          </mesh>

          {/* Delicate Inner Crystalline Wireframe Lattice (Radius 0.62) */}
          <mesh ref={innerLatticeRef}>
            <icosahedronGeometry args={[0.62, 1]} />
            <meshStandardMaterial
              wireframe
              color="#E5D0AD"
              emissive="#D8B982"
              emissiveIntensity={0.6}
              transparent
              opacity={0.35}
            />
          </mesh>

          {/* Radiant Internal Glow Point Light */}
          <pointLight color="#FFE6B3" intensity={2.0} distance={3.2} decay={2} />
        </group>

        {/* Layer 3: Three Sophisticated Orbital Elements (Carefully Sized to Fit Generously Within Viewport) */}
        {/* Orbit 1: Thin Champagne-Gold Primary Orbit (Radius 1.65) */}
        <group ref={orbit1Ref} rotation={[Math.PI / 3, 0.25, 0]}>
          <mesh>
            <torusGeometry args={[1.65, 0.012, 24, 128]} />
            <meshStandardMaterial
              color="#C6A36A"
              emissive="#C6A36A"
              emissiveIntensity={0.5}
              metalness={0.95}
              roughness={0.15}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>

        {/* Orbit 2: Subtle Secondary Wide Orbit (Radius 1.95 - Perfectly fits within 2.48 frustum) */}
        <group ref={orbit2Ref} rotation={[-Math.PI / 3.5, 0.45, 0.2]}>
          <mesh>
            <torusGeometry args={[1.95, 0.009, 24, 128]} />
            <meshStandardMaterial
              color="#D8B982"
              emissive="#D8B982"
              emissiveIntensity={0.3}
              metalness={0.9}
              roughness={0.2}
              transparent
              opacity={0.55}
            />
          </mesh>
        </group>

        {/* Orbit 3: Illuminated Accent Orbit with Revolving Satellite Bead (Radius 1.45) */}
        <group ref={orbit3Ref} rotation={[0.4, -0.6, 0.3]}>
          <mesh>
            <torusGeometry args={[1.45, 0.007, 24, 128]} />
            <meshStandardMaterial
              color="#E5D0AD"
              emissive="#E5D0AD"
              emissiveIntensity={0.4}
              metalness={0.85}
              roughness={0.25}
              transparent
              opacity={0.5}
            />
          </mesh>
          {/* Revolving Satellite Bead */}
          <mesh ref={satelliteRef}>
            <sphereGeometry args={[0.038, 16, 16]} />
            <meshStandardMaterial
              color="#FFFFFF"
              emissive="#FFF7EB"
              emissiveIntensity={2.5}
            />
          </mesh>
        </group>

        {/* Layer 4: Delicate Spatial Particles (Radius clamped 1.35-1.95) */}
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
            size={0.035}
            color="#D8B982"
            transparent
            opacity={0.75}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
          />
        </points>
      </Float>

      {/* Layer 5: Strategic Lighting Architecture (Crisp Speculars & Deep Refractions) */}
      <ambientLight intensity={0.6} color="#F3EEE7" />
      {/* Frontal Warm Key Light for Glass Surface Specular Reflection */}
      <pointLight position={[5, 6, 5]} intensity={2.2} color="#FFF8ED" />
      {/* Backlight / Rim Light catching crystal edges and gold orbits */}
      <pointLight position={[-5, -3, -5]} intensity={1.8} color="#C6A36A" />
      {/* Soft Bottom-Up Fill Light */}
      <pointLight position={[0, -4, 4]} intensity={0.8} color="#E5D0AD" />
      {/* Directional Specular Accent */}
      <spotLight
        position={[2, 8, 4]}
        angle={0.4}
        penumbra={1}
        intensity={2.4}
        color="#FFFFFF"
      />
    </group>
  );
};

// Luxury CSS/SVG Holographic Fallback for low-power or mobile devices (Fully Padded to avoid any frame overflow)
const FallbackCenterpiece: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    {/* Concentric rotating glowing glass rings safely padded within container */}
    <div className="absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full border border-champagne/30 animate-[spin_24s_linear_infinite] shadow-gold-glow" />
    <div className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-dashed border-champagne/40 animate-[spin_16s_linear_infinite_reverse]" />
    <div className="absolute w-36 h-36 sm:w-42 sm:h-42 rounded-full border border-champagne/20 animate-pulse-subtle" />
    {/* Inner illuminated translucent crystal nucleus */}
    <div className="relative z-10 w-28 h-28 sm:w-34 sm:h-34 rounded-full glass-panel-accent flex items-center justify-center shadow-gold-glow-lg border border-champagne/50 backdrop-blur-heavy">
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-champagne via-champagne-light to-champagne shadow-gold-glow animate-pulse" />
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
      const gl = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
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
      className="relative w-full h-[440px] sm:h-[500px] md:h-[560px] lg:h-[620px] flex items-center justify-center select-none overflow-visible"
    >
      {/* Atmospheric depth aura backing */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-champagne/12 blur-[90px] animate-pulse-subtle" />
        <div className="w-56 h-56 sm:w-68 sm:h-68 rounded-full bg-surface-elevated/60 blur-[80px]" />
      </div>

      {hasWebGL ? (
        <Suspense fallback={<FallbackCenterpiece />}>
          <Canvas
            frameloop={isVisible ? 'always' : 'never'}
            dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5)]}
            camera={{ position: [0, 0, 7.2], fov: 38 }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              alpha: true,
            }}
            className="w-full h-full relative z-10 overflow-visible"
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
