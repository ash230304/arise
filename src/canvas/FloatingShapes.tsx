import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Torus, Octahedron } from '@react-three/drei';
import * as THREE from 'three';

function FloatingMesh({ position, color, geometry: Geometry, scale }: any) {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        meshRef.current.rotation.x = time * 0.2;
        meshRef.current.rotation.y = time * 0.3;
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Geometry ref={meshRef} position={position} scale={scale}>
                <meshStandardMaterial
                    color={color}
                    roughness={0.1}
                    metalness={0.8}
                    envMapIntensity={1}
                />
            </Geometry>
        </Float>
    );
}

export default function FloatingShapes() {
    return (
        <group>
            {/* We use primitives or drei shapes */}
            <FloatingMesh position={[-2, 1, 0]} color="#d4af37" geometry={Torus} scale={0.5} />
            <FloatingMesh position={[3, -1, -2]} color="#333" geometry={Octahedron} scale={0.8} />
            <FloatingMesh position={[0, -2, -1]} color="#555" geometry={Torus} scale={0.4} />

            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="blue" />
        </group>
    );
}
