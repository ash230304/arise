import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Suspense } from 'react';
import FloatingShapes from './FloatingShapes';

export default function Scene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ antialias: true, alpha: true }}>
                <Suspense fallback={null}>
                    <FloatingShapes />
                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
