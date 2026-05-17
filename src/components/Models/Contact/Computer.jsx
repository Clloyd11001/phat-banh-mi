import React, { useRef, useEffect } from 'react'
import { Model as Diner } from '../../../../For_pashapashas_diner.jsx'
import * as THREE from 'three'

export function Computer(props) {
    const ref = useRef()
    const dragging = useRef(false)
    const offset = useRef([0, 0, 0])

    // Brighten materials slightly at runtime for a lighter look
    useEffect(() => {
        if (!ref.current) return
        ref.current.traverse((child) => {
            if (child.isMesh && child.material) {
                // clone material to avoid shared material side-effects
                const mat = Array.isArray(child.material) ? child.material.map(m => m.clone()) : child.material.clone()
                const apply = (m) => {
                    if (!m) return
                    if (m.color) {
                        // push color slightly towards white
                        m.color.lerp(new THREE.Color(0.95, 0.95, 0.95), 0.25)
                    }
                    if (m.emissive) {
                        m.emissive.lerp(new THREE.Color(0.03, 0.03, 0.03), 0.5)
                    }
                    if (typeof m.roughness === 'number') {
                        m.roughness = Math.max(0.2, (m.roughness ?? 0.6) * 0.8)
                    }
                    m.needsUpdate = true
                }
                if (Array.isArray(mat)) mat.forEach(apply)
                else apply(mat)
                child.material = mat
            }
        })
    }, [])

    function onPointerDown(e) {
        e.stopPropagation()
        dragging.current = true
        const p = e.point
        if (ref.current) {
            const pos = ref.current.position
            offset.current = [pos.x - p.x, pos.y - p.y, pos.z - p.z]
        }
    }

    function onPointerMove(e) {
        if (!dragging.current) return
        e.stopPropagation()
        const p = e.point
        if (ref.current) {
            ref.current.position.set(p.x + offset.current[0], p.y + offset.current[1], p.z + offset.current[2])
        }
    }

    function onPointerUp(e) {
        e.stopPropagation()
        dragging.current = false
    }

    return (
        <group
            {...props}
            dispose={null}
            ref={ref}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
        >
            {/* The generated component `Model` already preloads the GLB. Adjust scale/position as needed. */}
            <Diner scale={0.01} />
        </group>
    )
}

export default Computer