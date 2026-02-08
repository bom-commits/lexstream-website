'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Ring, Stars } from '@react-three/drei'
import * as THREE from 'three'

export default function Saturn3D() {
  const saturnRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    
    if (saturnRef.current) {
      saturnRef.current.rotation.y = t * 0.1
    }
    
    if (ringRef.current) {
      ringRef.current.rotation.z = Math.sin(t * 0.2) * 0.1
    }
  })

  return (
    <>
      <Stars radius={300} depth={60} count={3000} factor={7} fade speed={1} />
      
      {/* Saturn Planet */}
      <Sphere ref={saturnRef} args={[2, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#c9a959"
          metalness={0.4}
          roughness={0.7}
        />
      </Sphere>

      {/* Saturn Ring */}
      <Ring
        ref={ringRef}
        args={[3, 4.5, 64]}
        rotation={[Math.PI / 2.5, 0, 0]}
      >
        <meshStandardMaterial
          color="#00ff88"
          side={THREE.DoubleSide}
          transparent
          opacity={0.6}
          emissive="#00ff88"
          emissiveIntensity={0.3}
        />
      </Ring>

      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
    </>
  )
}
