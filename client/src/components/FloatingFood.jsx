import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const FloatingFood = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        meshRef.current.position.y = Math.sin(time) * 0.5;
        meshRef.current.rotation.y += 0.01;
        meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.2;
    });

    return (
        <mesh ref={meshRef} scale={[2.5, 2.5, 2.5]}>
            {/* Using a torus knot as a placeholder for a complex food model */}
            <torusKnotGeometry args={[1, 0.3, 100, 16]} />
            <meshStandardMaterial color="#ff4d4f" roughness={0.3} metalness={0.1} />
        </mesh>
    );
};

export default FloatingFood;
