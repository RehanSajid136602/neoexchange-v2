'use client';

import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence, useReducedMotion } from 'framer-motion';

interface BackgroundProps {
    colors?: string[];
}

export default function Background({ colors = ['#06b6d4', '#d946ef'] }: BackgroundProps) {
    const shouldReduceMotion = useReducedMotion();
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    useEffect(() => {
        if (shouldReduceMotion) return;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY, shouldReduceMotion]);

    const primaryColor = colors[0] || '#06b6d4';
    const secondaryColor = colors[1] || colors[0] || '#d946ef';

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-[#020202]">
            {/* Dynamic Gradient following mouse */}
            {!shouldReduceMotion && (
                <motion.div
                    className="absolute w-[600px] h-[600px] rounded-full opacity-10 blur-[80px] pointer-events-none will-change-transform"
                    style={{
                        x: springX,
                        y: springY,
                        translateX: '-50%',
                        translateY: '-50%',
                        background: `radial-gradient(circle, ${primaryColor} 0%, transparent 70%)`,
                    }}
                />
            )}

            {/* Ambient Accents */}
            <AnimatePresence>
                <motion.div
                    key={primaryColor}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.12 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 2 }}
                    className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[100px]"
                    style={{ backgroundColor: primaryColor }}
                />
                <motion.div
                    key={secondaryColor}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.12 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 2 }}
                    className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[100px]"
                    style={{ backgroundColor: secondaryColor }}
                />
            </AnimatePresence>

            {/* Grid Pattern */}
            <div
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px'
                }}
            />
            
            {/* Scanlines effect */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
        </div>
    );
}
