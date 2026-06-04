import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Background3D from './Background3D';

const Experience3D = ({ children, theme }) => {
    return (
        <>
            <div className="experience-3d-wrapper">
                <Canvas
                    camera={{ position: [0, 0, 10], fov: 35 }}
                    gl={{ antialias: true, alpha: true }}
                    style={{ pointerEvents: 'none' }}
                >
                    <Suspense fallback={null}>
                        <Background3D theme={theme} />
                    </Suspense>
                </Canvas>
            </div>
            <div className="canvas-html-content" style={{ width: '100%', position: 'relative', zIndex: 1 }}>
                {children}
            </div>
        </>
    );
};

export default Experience3D;
