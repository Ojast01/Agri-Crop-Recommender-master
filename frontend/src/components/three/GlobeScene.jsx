import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';

const EarthGlobe = () => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = elapsed * 0.1;
      meshRef.current.rotation.x = Math.sin(elapsed * 0.05) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Dynamic sphere geometry representing futuristic network earth */}
      <sphereGeometry args={[2.2, 36, 36]} />
      <meshStandardMaterial
        color="#34d399"
        wireframe
        transparent
        opacity={0.25}
        emissive="#10b981"
        emissiveIntensity={0.5}
      />
      {/* Inner core glow */}
      <Sphere args={[2.0, 16, 16]}>
        <meshBasicMaterial
          color="#1e293b"
          transparent
          opacity={0.8}
        />
      </Sphere>
    </mesh>
  );
};

const GlobeScene = () => {
  return (
    <div className="w-full h-[350px] md:h-[500px] pointer-events-auto cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#10b981" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
        <EarthGlobe />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.5} 
        />
      </Canvas>
    </div>
  );
};

export default GlobeScene;
