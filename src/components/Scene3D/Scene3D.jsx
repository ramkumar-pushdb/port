import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Environment, Stars } from '@react-three/drei'
import * as THREE from 'three'

function FloatingSphere({ position, color, speed, distort }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={1}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.1}
          metalness={0.8}
          distort={distort}
          speed={2}
        />
      </mesh>
    </Float>
  )
}

function FloatingTorus({ position, color }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[0.8, 0.3, 16, 32]} />
        <MeshWobbleMaterial
          color={color}
          roughness={0.2}
          metalness={0.9}
          factor={0.3}
          speed={1}
        />
      </mesh>
    </Float>
  )
}

function ParticleField() {
  const count = 500
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  const ref = useRef()

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02
      ref.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#43EB01" sizeAttenuation transparent opacity={0.6} />
    </points>
  )
}

export default function Scene3D({ variant = 'hero' }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#43EB01" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#43EB01" />

        {variant === 'hero' && (
          <>
            <FloatingSphere position={[-3, 1, -2]} color="#43EB01" speed={2} distort={0.4} />
            <FloatingTorus position={[3, -1, -1]} color="#6eec3d" />
            <FloatingSphere position={[1, 2.5, -3]} color="#1a1a2e" speed={1.5} distort={0.3} />
            <ParticleField />
            <Stars radius={10} depth={50} count={1000} factor={2} fade speed={1} />
          </>
        )}

        {variant === 'about' && (
          <>
            <FloatingSphere position={[2, 0, -1]} color="#43EB01" speed={1} distort={0.6} />
            <ParticleField />
          </>
        )}

        {variant === 'services' && (
          <>
            <FloatingTorus position={[0, 0, 0]} color="#43EB01" />
            <FloatingSphere position={[-2, -1, -2]} color="#43EB01" speed={1.5} distort={0.3} />
            <ParticleField />
          </>
        )}

        {variant === 'contact' && (
          <>
            <FloatingSphere position={[0, 0, 0]} color="#43EB01" speed={0.8} distort={0.5} />
            <Stars radius={8} depth={30} count={500} factor={2} fade speed={0.5} />
          </>
        )}

        <Environment preset="night" />
      </Canvas>
    </div>
  )
}
