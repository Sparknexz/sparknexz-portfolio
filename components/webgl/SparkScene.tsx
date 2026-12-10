'use client';

import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface SparkSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function createLightningShape(): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(0.28, 1.45);
  shape.lineTo(-0.68, -0.05);
  shape.lineTo(-0.04, -0.05);
  shape.lineTo(-0.28, -1.45);
  shape.lineTo(0.72, 0.12);
  shape.lineTo(0.06, 0.12);
  shape.closePath();
  return shape;
}

function createBracketShape(direction: 'left' | 'right'): THREE.Shape {
  const s = direction === 'left' ? 1 : -1;
  const shape = new THREE.Shape();
  shape.moveTo(0.32 * s, 0.72);
  shape.lineTo(-0.28 * s, 0.0);
  shape.lineTo(0.32 * s, -0.72);
  shape.lineTo(0.48 * s, -0.56);
  shape.lineTo(-0.02 * s, 0.0);
  shape.lineTo(0.48 * s, 0.56);
  shape.closePath();
  return shape;
}

function SculpturalSpark({
  scrollProgressRef,
  pointerRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const { camera } = useThree();

  const { boltGeo, leftBracketGeo, rightBracketGeo, particleGeo } = useMemo(() => {
    const bolt = new THREE.ExtrudeGeometry(createLightningShape(), {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.05,
      bevelSegments: 4,
    });
    bolt.center();

    const bracketExtrude = {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3,
    };
    const leftB = new THREE.ExtrudeGeometry(createBracketShape('left'), bracketExtrude);
    leftB.center();
    const rightB = new THREE.ExtrudeGeometry(createBracketShape('right'), bracketExtrude);
    rightB.center();

    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi) - 0.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    return {
      boltGeo: bolt,
      leftBracketGeo: leftB,
      rightBracketGeo: rightB,
      particleGeo: pGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      boltGeo.dispose();
      leftBracketGeo.dispose();
      rightBracketGeo.dispose();
      particleGeo.dispose();
    };
  }, [boltGeo, leftBracketGeo, rightBracketGeo, particleGeo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scroll = scrollProgressRef.current; // 0..1 across hero scroll
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Camera zoom & subtle orbit driven by scroll
    const targetCamZ = THREE.MathUtils.lerp(6.4, 3.6, scroll);
    const targetCamY = THREE.MathUtils.lerp(0.15, -0.35, scroll) + py * 0.25;
    const targetCamX = THREE.MathUtils.lerp(1.05, 0.2, scroll) + px * 0.35;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.06);
    camera.lookAt(0.25 * (1 - scroll), 0, 0);

    if (groupRef.current) {
      const targetRotY = scroll * Math.PI * 1.15 + px * 0.35 + Math.sin(t * 0.4) * 0.1;
      const targetRotX = scroll * 0.32 - py * 0.22 + Math.cos(t * 0.35) * 0.05;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.07);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.07);
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.08;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.16;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 5, 4]} intensity={1.8} color="#F8FAFC" />
      <pointLight position={[-3.5, 2, 3]} intensity={14} color="#00E5FF" distance={12} />
      <pointLight position={[3, -3, -2]} intensity={10} color="#0099FF" distance={10} />

      <group ref={groupRef} position={[1.15, 0.05, 0]}>
        {/* Sculptural Electric Cyan Lightning Core */}
        <mesh geometry={boltGeo}>
          <meshPhysicalMaterial
            color="#00E5FF"
            emissive="#0099FF"
            emissiveIntensity={0.45}
            metalness={0.35}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Metallic White Code Brackets */}
        <mesh geometry={leftBracketGeo} position={[-1.42, 0, -0.1]}>
          <meshStandardMaterial color="#F8FAFC" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh geometry={rightBracketGeo} position={[1.42, 0, -0.1]}>
          <meshStandardMaterial color="#F8FAFC" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Orbital Rings */}
        <mesh ref={ring1Ref} rotation={[1.18, 0.38, 0]}>
          <torusGeometry args={[2.18, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#00E5FF"
            emissive="#00E5FF"
            emissiveIntensity={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-1.05, -0.42, 0.3]}>
          <torusGeometry args={[2.55, 0.01, 16, 120]} />
          <meshStandardMaterial
            color="#0099FF"
            emissive="#0099FF"
            emissiveIntensity={0.65}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Atmospheric 3D Particles */}
      <points ref={pointsRef} geometry={particleGeo}>
        <pointsMaterial
          size={0.032}
          color="#00E5FF"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function SparkScene({ scrollProgressRef }: SparkSceneProps) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  if (!webglSupported) return null;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [1.05, 0.15, 6.4], fov: 40, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="w-full h-full"
    >
      <SculpturalSpark scrollProgressRef={scrollProgressRef} pointerRef={pointerRef} />
    </Canvas>
  );
}
