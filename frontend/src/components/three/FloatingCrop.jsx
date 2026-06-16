import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Float } from '@react-three/drei';

const ModelMesh = ({ crop }) => {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = elapsed * 0.4;
      groupRef.current.rotation.x = Math.sin(elapsed * 0.2) * 0.2;
    }
  });

  // Abstract holographic mesh matching crop prediction query
  return (
    <group ref={groupRef}>
      <mesh>
        <torusKnotGeometry args={[1, 0.35, 120, 16]} />
        <meshStandardMaterial
          color="#10b981"
          wireframe
          transparent
          opacity={0.35}
          emissive="#34d399"
          emissiveIntensity={0.8}
        />
      </mesh>
      {/* Outer particle sphere ring wrapper */}
      <points>
        <sphereGeometry args={[1.6, 24, 24]} />
        <pointsMaterial
          color="#3b82f6"
          size={0.035}
          transparent
          opacity={0.8}
        />
      </points>
    </group>
  );
};

const FloatingCrop = ({ crop }) => {
  return (
    <div className="w-full h-[220px] md:h-[260px] pointer-events-none relative">
      {/* Visual glowing ring behind mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 bg-emerald-500/10 blur-[50px] rounded-full" />
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#10b981" />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <Center>
            <ModelMesh crop={crop} />
          </Center>
        </Float>
      </Canvas>
    </div>
  );
};

export default FloatingCrop;
