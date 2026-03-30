import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GridAnimationProps {
    isHovered: boolean;
    color: string;
}

const ConnectionLines: React.FC<GridAnimationProps> = ({ isHovered, color }) => {
    const groupRef = useRef<THREE.Group>(null);
    const lineRef = useRef<THREE.LineSegments>(null);
    const [drawCount, setDrawCount] = useState(0);

    // 1. INCREASED NODE COUNT
    const NODE_COUNT = 15;

    // Generate Random Nodes in 3D Space
    const nodes = useMemo(() => {
        const points = [];
        const spread = 3.5; // Slightly larger spread for more nodes
        for (let i = 0; i < NODE_COUNT; i++) {
            points.push(new THREE.Vector3(
                (Math.random() - 0.5) * spread,
                (Math.random() - 0.5) * spread,
                (Math.random() - 0.5) * spread
            ));
        }
        return points;
    }, [NODE_COUNT]);

    // 2. Create the line geometry connecting the 15 nodes in a loop
    const lineGeometry = useMemo(() => {
        const geometry = new THREE.BufferGeometry();
        const vertices = [];
        for (let i = 0; i < NODE_COUNT; i++) {
            const start = nodes[i];
            const end = nodes[(i + 1) % NODE_COUNT];
            vertices.push(start.x, start.y, start.z, end.x, end.y, end.z);
        }
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        return geometry;
    }, [nodes, NODE_COUNT]);

    // Total vertices = Nodes * 2 (each line segment has 2 points)
    const totalVertices = NODE_COUNT * 2;

    useFrame((_state, delta) => {
        // ROTATE THE GROUP: Nodes and lines move in perfect sync
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.12;
            groupRef.current.rotation.z += delta * 0.05;
        }

        // DRAW LOGIC
        if (isHovered) {
            if (drawCount < totalVertices) {
                // Increased increment slightly so 15 nodes don't take forever
                setDrawCount(prev => Math.min(prev + 0.25, totalVertices));
            }
        } else {
            // Reset to 0 when mouse leaves
            setDrawCount(0);
        }

        if (lineRef.current) {
            lineRef.current.geometry.setDrawRange(0, Math.floor(drawCount));
        }
    });

    return (
        <group ref={groupRef}>
            {/* Render 3D spheres for each node */}
            {nodes.map((pos, i) => (
                <mesh key={i} position={[pos.x, pos.y, pos.z]}>
                    <sphereGeometry args={[0.08, 12, 12]} /> {/* Slightly smaller nodes for density */}
                    <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={isHovered ? 0.9 : 0.2}
                    />
                </mesh>
            ))}

            {/* Render the connecting lines */}
            <lineSegments ref={lineRef} geometry={lineGeometry}>
                <lineBasicMaterial
                    color={color}
                    transparent
                    opacity={0.5}
                    linewidth={1}
                />
            </lineSegments>
        </group>
    );
};

const NetworkingGridAnimation: React.FC<GridAnimationProps> = ({ isHovered, color }) => {
    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <ConnectionLines isHovered={isHovered} color={color} />
            </Canvas>
        </div>
    );
};

export default NetworkingGridAnimation;