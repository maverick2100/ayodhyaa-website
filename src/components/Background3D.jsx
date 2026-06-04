import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';

const AmbientGlow = ({ theme }) => {
    const light1 = useRef();
    const light2 = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const isLight = theme === 'light';
        const baseIntensity1 = isLight ? 1.0 : 1.8;
        const baseIntensity2 = isLight ? 0.8 : 1.2;
        
        if (light1.current) {
            light1.current.intensity = baseIntensity1 + Math.sin(t * 1.5) * (isLight ? 0.2 : 0.4);
        }
        if (light2.current) {
            light2.current.intensity = baseIntensity2 + Math.cos(t * 1.2) * (isLight ? 0.15 : 0.3);
        }
    });

    const isLight = theme === 'light';
    const color1 = isLight ? "#B45309" : "#E2B659"; // Darker amber vs shiny gold
    const color2 = isLight ? "#EA580C" : "#F97316"; // Rich orange vs bright saffron

    return (
        <>
            <pointLight
                ref={light1}
                position={[6, 4, -2]}
                intensity={1.8}
                color={color1}
                distance={25}
                decay={2}
            />
            <pointLight
                ref={light2}
                position={[-6, -4, -3]}
                intensity={1.2}
                color={color2}
                distance={20}
                decay={2}
            />
        </>
    );
};

const Background3D = ({ theme }) => {
    const isLight = theme === 'light';
    
    return (
        <>
            {/* Ambient light adjusted for theme */}
            <ambientLight 
                intensity={isLight ? 0.95 : 0.4} 
                color={isLight ? "#FAF6ED" : "#0b1329"} 
            />
            
            {/* Pulsating Candle/Diya Glows */}
            <AmbientGlow theme={theme} />
            
            {/* Warm ember-like floating particles */}
            <Sparkles 
                count={isLight ? 120 : 150} 
                scale={18} 
                size={isLight ? 2.5 : 3} 
                speed={0.2} 
                opacity={isLight ? 0.5 : 0.7} 
                color={isLight ? "#B45309" : "#E2B659"} 
            />
            <Sparkles 
                count={isLight ? 60 : 80} 
                scale={14} 
                size={isLight ? 1.8 : 2} 
                speed={0.4} 
                opacity={isLight ? 0.4 : 0.5} 
                color={isLight ? "#EA580C" : "#F97316"} 
            />

            {/* Stars layer - only visible in dark mode */}
            {!isLight && (
                <Stars 
                    radius={80} 
                    depth={45} 
                    count={2500} 
                    factor={4} 
                    saturation={0.5} 
                    fade 
                    speed={0.6} 
                />
            )}
        </>
    );
};

export default Background3D;
