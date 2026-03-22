import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShapes = () => {
  return (
    <>
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[4, 2, -5]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#bc13fe" wireframe />
        </mesh>
      </Float>
      
      <Float speed={2} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[-5, -1, -4]}>
          <torusGeometry args={[1, 0.3, 16, 32]} />
          <MeshDistortMaterial
            color="#00f3ff"
            speed={2}
            distort={0.4}
            radius={1}
          />
        </mesh>
      </Float>

      <Float speed={1.2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[0, -5, -8]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#4f46e5" wireframe />
        </mesh>
      </Float>
    </>
  );
};

export default function Background3D() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={group}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#bc13fe" />
      <FloatingShapes />
    </group>
  );
}
