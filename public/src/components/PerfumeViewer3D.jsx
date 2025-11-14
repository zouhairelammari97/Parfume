@@ -0,0 +1,146 @@
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';

const PerfumeBottle = () => {
  const bottleRef = useRef();
  const capRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (bottleRef.current) {
      bottleRef.current.rotation.y = Math.sin(time * 0.3) * 0.2;
    }
    if (capRef.current) {
      capRef.current.rotation.y = Math.sin(time * 0.3) * 0.2;
    }
  });

  return (
    <group position={[0, -1, 0]}>
      <mesh ref={bottleRef} position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.8, 0.9, 3, 32]} />
        <meshPhysicalMaterial
          color="#d4af37"
          metalness={0.1}
          roughness={0.1}
          transmission={0.9}
          thickness={0.5}
          transparent={true}
          opacity={0.8}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.6, 2.8, 0.4]} />
        <meshPhysicalMaterial
          color="#d4af37"
          metalness={0.1}
          roughness={0.1}
          transmission={0.9}
          thickness={0.5}
          transparent={true}
          opacity={0.8}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.8, 1, 32]} />
        <meshPhysicalMaterial
          color="#ffd700"
          metalness={0.05}
          roughness={0.05}
          transmission={0.95}
          thickness={0.3}
          transparent={true}
          opacity={0.7}
        />
      </mesh>

      <mesh ref={capRef} position={[0, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.6, 0.6, 32]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.5, 0.4, 32]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.85, 0.85, 2, 32]} />
        <meshPhysicalMaterial
          color="#6d00ff"
          metalness={0}
          roughness={0.3}
          transmission={0}
          opacity={0.6}
          transparent={true}
        />
      </mesh>

      <mesh position={[0, -1.6, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.95, 0.95, 0.3, 32]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
};

const PerfumeViewer3D = () => {
  return (
    <div className="w-full h-full">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 5, 5]} intensity={0.5} color="#d4af37" />
        <pointLight position={[5, -5, -5]} intensity={0.3} color="#6d00ff" />
        
        <PerfumeBottle />
        
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={5}
          maxDistance={12}
          autoRotate={true}
          autoRotateSpeed={1}
        />
        
        <Environment preset="studio" />
        
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
          <planeGeometry args={[20, 20]} />
          <shadowMaterial opacity={0.3} />
        </mesh>
      </Canvas>
    </div>
  );
};

export default PerfumeViewer3D;