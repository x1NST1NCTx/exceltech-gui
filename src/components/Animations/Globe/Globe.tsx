import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 1. Define Props to accept isHovered and color from the parent
interface GlobeProps {
    isHovered: boolean;
    color: string;
}

const AnimatedGlobe: React.FC<GlobeProps> = ({ isHovered, color }) => {
    const lineRef = useRef<THREE.LineSegments>(null);
    const [count, setCount] = useState(0);

    const { edges, totalVertices } = useMemo(() => {
        const geometry = new THREE.SphereGeometry(2.2, 16, 12);
        const edgeGeometry = new THREE.EdgesGeometry(geometry);
        return {
            edges: edgeGeometry,
            totalVertices: edgeGeometry.attributes.position.count
        };
    }, []);

    useFrame((_state, delta) => {
        if (lineRef.current) {
            // Constant slow rotation regardless of hover
            lineRef.current.rotation.y += delta * 0.1;
            lineRef.current.rotation.x += delta * 0.05;

            if (isHovered) {
                // If hovered, "draw" the lines
                if (count < totalVertices) {
                    const increment = 2.5; // Slightly faster for responsiveness
                    setCount((prev) => Math.min(prev + increment, totalVertices));
                }
            } else {
                // If NOT hovered, reset the count so it vanishes/restarts
                setCount(0);
            }

            lineRef.current.geometry.setDrawRange(0, Math.floor(count));
        }
    });

    return (
        <lineSegments ref={lineRef} geometry={edges}>
            <lineBasicMaterial
                color={color}
                transparent={true}
                opacity={count > 0 ? 0.9 : 0} // Hide if not drawing
                linewidth={1}
            />
        </lineSegments>
    );
};

// Main Export
const Globe: React.FC<GlobeProps> = ({ isHovered, color }) => {
    return (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <AnimatedGlobe isHovered={isHovered} color={color} />
            </Canvas>
        </div>
    );
};

export default Globe;