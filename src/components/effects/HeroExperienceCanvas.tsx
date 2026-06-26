import { MeshDistortMaterial, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

function SceneCore() {
  const ringRef = useRef<THREE.Mesh>(null)
  const orbRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime()

    if (ringRef.current) {
      ringRef.current.rotation.z = elapsed * 0.08
    }

    if (orbRef.current) {
      orbRef.current.rotation.y = elapsed * 0.12
      orbRef.current.rotation.x = elapsed * 0.04
    }
  })

  return (
    <>
      <color attach="background" args={['#0c0c0c']} />
      <fog attach="fog" args={['#0c0c0c', 4, 12]} />
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 4, 5]} intensity={1.8} color="#ffd54d" />
      <pointLight position={[-3, -2, 3]} intensity={1.15} color="#fff2bf" />

      <Sparkles count={42} scale={[5, 3, 5]} size={1.8} color="#ffd84f" speed={0.15} />

      <mesh ref={orbRef}>
        <icosahedronGeometry args={[1.05, 5]} />
        <MeshDistortMaterial
          color="#f4c400"
          emissive="#f4c400"
          emissiveIntensity={0.42}
          roughness={0.24}
          metalness={0.58}
          distort={0.16}
          speed={1.1}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[1.15, 0.15, 0]}>
        <torusGeometry args={[1.9, 0.045, 20, 120]} />
        <meshStandardMaterial color="#ffe9a3" emissive="#f4c400" emissiveIntensity={0.42} />
      </mesh>
    </>
  )
}

export default function HeroExperienceCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px] opacity-80">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 42 }} dpr={[1, 1.25]}>
        <SceneCore />
      </Canvas>
    </div>
  )
}
