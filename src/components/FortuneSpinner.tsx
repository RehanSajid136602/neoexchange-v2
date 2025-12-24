'use client';

import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Dices } from 'lucide-react';
import GlassCard from './GlassCard';
import { CURRENCY_DATA } from '@/lib/api';
import { getRandomCurrency } from '@/lib/utils';

export default function FortuneSpinner() {
    const [pair, setPair] = useState({ from: 'CAD', to: 'JPY' });
    const [isSpinning, setIsSpinning] = useState(false);
    const controls = useAnimation();

    const spin = async () => {
        if (isSpinning) return;
        setIsSpinning(true);

        // Animation sequence
        await controls.start({
            rotate: [0, 360, 720, 1080],
            scale: [1, 1.1, 1],
            transition: { duration: 1.5, ease: "easeInOut" }
        });

        const newFrom = getRandomCurrency();
        const newTo = getRandomCurrency(newFrom);
        setPair({ from: newFrom, to: newTo });

        setIsSpinning(false);
    };

    return (
        <GlassCard className="h-full">
            <div className="flex items-center gap-2 mb-6">
                <Dices size={20} className="text-gray-400" />
                <h2 className="text-xl font-bold text-gray-300">Fortune Spinner</h2>
            </div>

            <div className="flex flex-col items-center gap-8 py-4">
                <div className="flex justify-center items-center gap-6">
                    <motion.div
                        animate={controls}
                        className="w-20 h-28 glass rounded-2xl flex flex-col items-center justify-center gap-2 border-white/20 shadow-xl"
                    >
                        <span className="text-4xl">{CURRENCY_DATA[pair.from]?.flag}</span>
                        <span className="text-xs font-bold text-gray-500">{pair.from}</span>
                    </motion.div>

                    <div className="text-2xl font-black text-gray-700 italic">VS</div>

                    <motion.div
                        animate={controls}
                        className="w-20 h-28 glass rounded-2xl flex flex-col items-center justify-center gap-2 border-white/20 shadow-xl"
                    >
                        <span className="text-4xl">{CURRENCY_DATA[pair.to]?.flag}</span>
                        <span className="text-xs font-bold text-gray-500">{pair.to}</span>
                    </motion.div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={spin}
                    disabled={isSpinning}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-magenta-500 font-black text-white shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_40px_rgba(217,70,239,0.4)] transition-all uppercase tracking-widest disabled:opacity-50"
                >
                    {isSpinning ? "SPINNING..." : "SPIN THE WHEEL"}
                </motion.button>
            </div>
        </GlassCard>
    );
}
