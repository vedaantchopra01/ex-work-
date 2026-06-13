"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, SoftShadows, Sphere, Tube, useScroll } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Ribbon() {
  // Create a complex curve for the ribbon
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2, -2, 1),
      new THREE.Vector3(2, -1, -1),
      new THREE.Vector3(1, 2, 1),
      new THREE.Vector3(-1, 1, -2),
      new THREE.Vector3(0, -1, 2),
      new THREE.Vector3(2, 2, -1),
    ], true, 'catmullrom', 0.5);
  }, []);

  return (
    <mesh castShadow receiveShadow>
      <tubeGeometry args={[curve, 256, 0.4, 32, true]} />
      <meshPhysicalMaterial 
        color="#641B2E" // Burgundy
        roughness={0.2}
        metalness={0.6}
        clearcoat={1}
        clearcoatRoughness={0.1}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Papers() {
  const paperGeometry = new THREE.CylinderGeometry(4, 4, 3, 32, 1, true, 0, Math.PI / 4);
  
  return (
    <group>
      {[...Array(3)].map((_, i) => (
        <mesh 
          key={i} 
          geometry={paperGeometry}
          position={[
            (Math.random() - 0.5) * 2, 
            (Math.random() - 0.5) * 2, 
            (Math.random() - 0.5) * 2
          ]}
          rotation={[
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
          ]}
          castShadow 
          receiveShadow
        >
          <meshStandardMaterial 
            color="#FAF7F2" 
            roughness={0.9} 
            side={THREE.DoubleSide} 
          />
        </mesh>
      ))}
    </group>
  );
}

function OrbitsAndSpheres() {
  return (
    <group>
      {/* Outer Orbit */}
      <mesh rotation={[Math.PI / 3, -Math.PI / 6, 0]}>
        <torusGeometry args={[4, 0.015, 16, 100]} />
        <meshStandardMaterial color="#C4A66B" metalness={1} roughness={0.2} />
      </mesh>
      
      {/* Inner Orbit */}
      <mesh rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
        <torusGeometry args={[3, 0.01, 16, 100]} />
        <meshStandardMaterial color="#C4A66B" metalness={1} roughness={0.2} />
      </mesh>

      {/* Floating Spheres */}
      {[...Array(8)].map((_, i) => {
        const radius = 3 + Math.random() * 2;
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const z = (Math.random() - 0.5) * 2;
        return (
          <Sphere key={i} args={[0.08, 32, 32]} position={[x, y, z]}>
            <meshStandardMaterial color="#C4A66B" metalness={1} roughness={0.1} />
          </Sphere>
        );
      })}
    </group>
  );
}

function SceneComposition() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      group.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.02;
    }
  });

  return (
    <group ref={group} scale={1.2}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <Ribbon />
        <Papers />
        <OrbitsAndSpheres />
      </Float>
    </group>
  );
}

export function HeroCanvas() {
  return (
    <Canvas shadows camera={{ position: [0, 0, 10], fov: 45 }}>
      <SoftShadows size={20} samples={16} focus={0.5} />
      
      <ambientLight intensity={0.4} />
      
      <directionalLight
        castShadow
        position={[5, 10, 5]}
        intensity={2}
        shadow-mapSize={2048}
        color="#FAF7F2"
      />
      
      <spotLight 
        position={[-10, 5, 10]} 
        intensity={4} 
        angle={0.3} 
        penumbra={1} 
        color="#C4A66B" 
        castShadow 
      />

      <SceneComposition />
      
      <Environment preset="studio" />
    </Canvas>
  );
}
