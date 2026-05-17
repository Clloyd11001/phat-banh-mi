import { OrbitControls } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useMediaQuery } from "react-responsive";
import { Room } from "./Room";
import { Model as Diner } from '../../../For_pashapashas_diner.jsx'
import HeroLights from "./HeroLights";
import Particles from "./Particles.jsx";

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

const HeroExperience = () => {
    const controlsRef = useRef()
    const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
    const isMobile = useMediaQuery({ query: "(max-width: 768px)" });


    return (
        <Canvas style={{height: "50%", marginTop: "20%", width: "75%", marginLeft: "12.5%"}} camera={{ position: [2, 2, 9], fov: 30 }} gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}>

            <OrbitControls
                ref={controlsRef}
                enablePan={false}
                enableZoom={!isTablet}
                maxDistance={20}
                minDistance={5}
                minPolarAngle={Math.PI / 5}
                maxPolarAngle={Math.PI / 2}
            />
            <HeroLights />
            <hemisphereLight skyColor={'#ffffff'} groundColor={'#fff4e6'} intensity={0.6} />
            <directionalLight position={[-3, 5, 2]} intensity={0.8} color="#fff8e6" />
            {/* Sun-like directional light to create strong sunlight and warm highlights */}
            <directionalLight
                position={[10, 20, 10]}
                intensity={3.0}
                castShadow
                color={'#fff1c9'}
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
            />
            {/* // this is the particles falling in the room */}
            <Particles count={100} />

            {/* Wrap the Room in a group with proper props so transforms actually apply */}
            <group
                // restore to an interior framing (closer view)
                scale={isMobile ? 1.2 : 3.2}
                position={[0, -1.0, -1.5]}
                rotation={[0, -Math.PI / 4, 0]}
            >
                {/* Render the diner model instead of the original Room */}
                <Diner scale={isMobile ? 0.012 : 0.016} position={[0, -0.6, 0]} />
            </group>
            {/* rotate view left by ~45 degrees: computed pos for radius=9, angle=-45deg */}
            <SetCamera pos={[-6.364, 0, 6.364]} lookAt={[0, -0.6, 0]} controlsRef={controlsRef} />
        </Canvas>
    );
};

export default HeroExperience;