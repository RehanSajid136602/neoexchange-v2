'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    glowColor?: 'cyan' | 'magenta' | 'none';
    animate?: boolean;
}

export default function GlassCard({ children, className, glowColor = 'none', animate = true }: GlassCardProps) {
    const glowClasses = {
        cyan: 'neon-glow-cyan border-cyan-500/20',
        magenta: 'neon-glow-magenta border-magenta-500/20',
        none: 'border-white/10'
    };

    const Component = animate ? motion.div : 'div';

    return (
        <Component
            initial={animate ? { opacity: 0, y: 20 } : undefined}
            animate={animate ? { opacity: 1, y: 0 } : undefined}
            whileHover={animate ? { scale: 1.02 } : undefined}
            className={cn(
                "glass rounded-3xl p-6 md:p-8 relative overflow-hidden",
                glowClasses[glowColor],
                className
            )}
        >
            {children}
        </Component>
    );
}
