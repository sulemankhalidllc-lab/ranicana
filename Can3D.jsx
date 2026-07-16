import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

// The can label photo is wrapped around a cylinder so it reads as a
// real product in the hand rather than a flat cutout. Top/bottom caps
// use a solid brand color sampled from the design tokens, since the
// source photography only covers the printed label area.
function SpinningCan({ image, autoRotate = true }) {
  const groupRef = useRef()
  const texture = useLoader(THREE.TextureLoader, image)
  texture.colorSpace = THREE.SRGBColorSpace

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4
    }
  })

  return (
    <group ref={groupRef}>
      {/* Body */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[1, 1, 2.6, 64, 1, true]} />
        <meshStandardMaterial map={texture} metalness={0.35} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* Top cap */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[1, 1, 0.05, 64]} />
        <meshStandardMaterial color="#d8d8d8" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Bottom cap */}
      <mesh position={[0, -1.3, 0]} receiveShadow>
        <cylinderGeometry args={[1, 1, 0.05, 64]} />
        <meshStandardMaterial color="#c9c9c9" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}

export default function Can3D({ image, autoRotate = true, height = 420 }) {
  return (
    <div style={{ height }} className="w-full">
      <Canvas shadows camera={{ position: [0, 0.4, 4.2], fov: 40 }}>
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={1.4}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <Suspense fallback={null}>
          <SpinningCan image={image} autoRotate={autoRotate} />
          <Environment preset="city" />
          <ContactShadows position={[0, -1.35, 0]} opacity={0.45} scale={6} blur={2.4} far={2} />
        </Suspense>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.4}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>
    </div>
  )
}
