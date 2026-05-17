import { OrbitControls } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useRef, useEffect } from 'react'
import * as THREE from 'three'

import Computer from "./Computer";

function SetCamera({ pos = [0, 0, 9], lookAt = [0, -0.6, 0], controlsRef = null }) {
  const { camera } = useThree()
  useEffect(() => {
    if (!camera) return
    camera.position.set(...pos)
    camera.lookAt(...lookAt)
    camera.updateProjectionMatrix()
    if (controlsRef && controlsRef.current) {
      controlsRef.current.target.set(...lookAt)
      controlsRef.current.update()
    }
  }, [camera, pos, lookAt, controlsRef])
  return null
}

const ContactExperience = () => {
  const controlsRef = useRef()
  return (

  <Canvas
    camera={{ position: [0, 0, 9], fov: 45 }}
    gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
  >

    <hemisphereLight skyColor={'#ffffff'} groundColor={'#fff4e6'} intensity={0.7} />
    <ambientLight intensity={0.3} color="#fff4e6" />

    <directionalLight position={[5, 5, 3]} intensity={1.8} color="#ffd9b3" />

    <directionalLight
      position={[5, 9, 1]}
      castShadow
      intensity={2.0}
      color="#ffd9b3"
    />

    <directionalLight position={[-3, 2, -2]} intensity={0.8} color="#fff8e6" />
    {/* Sun-like directional light for stronger highlights and warm sunlight */}
    <directionalLight position={[8, 18, 8]} intensity={2.8} castShadow color={'#fff1c9'} shadow-mapSize-width={2048} shadow-mapSize-height={2048} />

    <OrbitControls
      ref={controlsRef}
      enableZoom={false}
      minPolarAngle={Math.PI / 5}
      maxPolarAngle={Math.PI / 2}
    />

    <SetCamera pos={[0, 0, 9]} lookAt={[0, -0.6, 0]} controlsRef={controlsRef} />

    <group scale={[1, 1, 1]}>
      <mesh
        receiveShadow
        position={[0, -1.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#a46b2d" />
      </mesh>
    </group>

    {/* restore model framing so camera starts inside the diner */}
    <group scale={0.05} position={[0, -1.2, -1.6]} castShadow>
      <Computer />
    </group>
  </Canvas>
  );
};

export default ContactExperience;