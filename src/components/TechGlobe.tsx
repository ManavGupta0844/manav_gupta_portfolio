"use client";

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import * as THREE from "three";

const SKILL_TAGS = [
  // Languages
  { name: "Java", category: "lang", color: "from-orange-500 to-amber-600" },
  { name: "JavaScript", category: "lang", color: "from-yellow-400 to-yellow-600" },
  { name: "TypeScript", category: "lang", color: "from-blue-500 to-indigo-600" },
  { name: "Python", category: "lang", color: "from-blue-400 to-emerald-500" },
  // Frontend
  { name: "React.js", category: "front", color: "from-cyan-400 to-blue-500" },
  { name: "Next.js", category: "front", color: "from-gray-300 to-neutral-700" },
  { name: "React Native", category: "front", color: "from-indigo-400 to-purple-600" },
  // Backend
  { name: "Node.js", category: "back", color: "from-green-500 to-emerald-700" },
  { name: "Flask", category: "back", color: "from-neutral-400 to-gray-600" },
  // Databases
  { name: "MongoDB", category: "db", color: "from-green-600 to-emerald-800" },
  { name: "PostgreSQL", category: "db", color: "from-blue-600 to-indigo-800" },
  { name: "MySQL", category: "db", color: "from-amber-500 to-orange-700" },
  { name: "BigQuery", category: "db", color: "from-red-500 to-rose-600" },
  // Tools & DevOps
  { name: "Docker", category: "tool", color: "from-blue-500 to-sky-600" },
  { name: "Kubernetes", category: "tool", color: "from-blue-600 to-indigo-600" },
  { name: "Redis", category: "tool", color: "from-red-600 to-rose-700" },
  { name: "Elasticsearch", category: "tool", color: "from-cyan-500 to-teal-600" },
  { name: "Git", category: "tool", color: "from-orange-600 to-red-700" },
  // AI Tools & Models
  { name: "Cursor", category: "ai", color: "from-cyan-400 to-blue-600" },
  { name: "GitHub Copilot", category: "ai", color: "from-indigo-500 to-purple-700" },
  { name: "Claude Code", category: "ai", color: "from-amber-600 to-amber-800" },
  { name: "OpenAI GPT-5", category: "ai", color: "from-emerald-400 to-teal-600" }
];

function SkillWord({
  word,
  position,
  color,
}: {
  word: string;
  position: THREE.Vector3;
  color: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Html
      position={position}
      center
      distanceFactor={6}
      style={{
        transition: "all 0.2s ease-out",
        transform: `scale(${hovered ? 1.15 : 1})`,
        pointerEvents: "auto",
      }}
    >
      <div
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        className={`px-3 py-1.5 rounded-full select-none cursor-pointer text-xs font-semibold whitespace-nowrap border backdrop-blur-md transition-all duration-300 ${
          hovered
            ? `bg-gradient-to-r ${color} text-white shadow-lg border-white/20 scale-105 z-20`
            : "bg-black/40 text-gray-300 border-white/5 shadow-md hover:border-white/20 z-10"
        }`}
      >
        {word}
      </div>
    </Html>
  );
}

function GlobeGroup() {
  const groupRef = useRef<THREE.Group>(null);

  // Distribute tags on Fibonacci Sphere
  const spherePositions = useMemo(() => {
    const radius = 3.2;
    const count = SKILL_TAGS.length;
    const points: THREE.Vector3[] = [];
    
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      
      const x = Math.cos(theta) * Math.sin(phi) * radius;
      const y = Math.sin(theta) * Math.sin(phi) * radius;
      const z = Math.cos(phi) * radius;
      
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  }, []);

  // Generate glowing particles for structural mesh
  const particlePositions = useMemo(() => {
    const count = 150;
    const array = new Float32Array(count * 3);
    const radius = 3.1;
    
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      array[i * 3] = x;
      array[i * 3 + 1] = y;
      array[i * 3 + 2] = z;
    }
    return array;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle auto-rotation
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.05) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Core Glow */}
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.03}
          wireframe
        />
      </mesh>

      {/* Wireframe Outer Shell */}
      <mesh>
        <sphereGeometry args={[3.2, 16, 16]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.02}
          wireframe
        />
      </mesh>

      {/* Connection point grid particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#06b6d4"
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.3}
        />
      </points>

      {/* Interactive Tag Elements */}
      {SKILL_TAGS.map((tag, idx) => (
        <SkillWord
          key={tag.name}
          word={tag.name}
          position={spherePositions[idx]}
          color={tag.color}
        />
      ))}
    </group>
  );
}

export default function TechGlobe() {
  return (
    <div className="w-full h-full min-h-[450px] relative select-none cursor-grab active:cursor-grabbing">
      {/* Decorative radial gradients under the canvas */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-80 h-80 rounded-full bg-accent-indigo/5 blur-3xl" />
      </div>

      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <GlobeGroup />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          dampingFactor={0.05}
          rotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
