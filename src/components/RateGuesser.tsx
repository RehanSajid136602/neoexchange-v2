'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import GlassCard from './GlassCard';
import { getGeminiRateGuessChallengeAction } from '@/lib/actions';
import { getRandomCurrency, cn } from '@/lib/utils';

export default function RateGuesser() {
    const [pair, setPair] = useState<{ from: string; to: string } | null>(null);
    const [targetRate, setTargetRate] = useState<number>(0);
    const [actualRate, setActualRate] = useState<number>(0);
    const [hint, setHint] = useState<string>('');
    const [streak, setStreak] = useState<number>(0);
    const [bestStreak, setBestStreak] = useState<number>(0);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
    const [loading, setLoading] = useState(true);

    // Load best streak on mount
    useEffect(() => {
        const saved = localStorage.getItem('neo_best_streak');
        if (saved) setBestStreak(parseInt(saved));
    }, []);

    const generateNewRound = async () => {
        setLoading(true);
        setFeedback(null);
        const from = getRandomCurrency();
        const to = getRandomCurrency(from);

        try {
            const data = await getGeminiRateGuessChallengeAction(from, to);
            setActualRate(data.actualRate);
            setTargetRate(data.targetRate);
            setHint(data.hint);
            setPair({ from, to });
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        generateNewRound();
    }, []);

    const handleGuess = (guess: 'higher' | 'lower') => {
        const isHigher = actualRate > targetRate;
        const correct = (guess === 'higher' && isHigher) || (guess === 'lower' && !isHigher);

        if (correct) {
            setFeedback('correct');
            setStreak(s => {
                const newStreak = s + 1;
                if (newStreak > bestStreak) {
                    setBestStreak(newStreak);
                    localStorage.setItem('neo_best_streak', newStreak.toString());
                }
                if (newStreak % 3 === 0) {
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#06b6d4', '#d946ef', '#ffffff']
                    });
                }
                return newStreak;
            });
        } else {
            setFeedback('wrong');
            setStreak(0);
        }

        setTimeout(generateNewRound, 2000);
    };

    if (!pair) return (
        <GlassCard glowColor="magenta" className="h-full flex items-center justify-center min-h-[400px]">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-magenta-500/20 border-t-magenta-500 rounded-full animate-spin" />
                <p className="text-magenta-400 font-bold tracking-widest text-xs uppercase">Initializing Game Stream...</p>
            </div>
        </GlassCard>
    );

    return (
        <GlassCard glowColor="magenta" className="h-full">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-magenta-400 flex items-center gap-2">
                    <TrendingUp size={20} />
                    Rate Guesser
                </h2>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-magenta-500/10 px-3 py-1 rounded-full border border-magenta-500/20">
                        <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", hint === "Encryption detected. Use manual intuition." ? "bg-yellow-500" : "bg-magenta-500")} />
                        <span className="text-[8px] font-bold text-magenta-300 uppercase tracking-widest">{hint === "Encryption detected. Use manual intuition." ? "Local Mode" : "NEO AI Live"}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-magenta-500/10 px-3 py-1 rounded-full border border-magenta-500/20">
                        <Trophy size={14} className="text-magenta-400" />
                        <span className="text-xs font-bold text-magenta-300">{streak}</span>
                    </div>
                </div>
            </div>

            <div className="text-center space-y-6">
                <div className="space-y-1">
                    <p className="text-gray-400 text-sm font-medium">
                        Is <span className="text-white font-bold">{pair.from}/{pair.to}</span> higher than
                    </p>
                    <span className="block text-3xl font-black text-magenta-400 tracking-tighter">
                        {targetRate.toFixed(4)}
                    </span>
                </div>

                {hint && (
                    <div className="p-3 rounded-xl bg-magenta-500/5 border border-magenta-500/10 text-[10px] text-gray-400 italic">
                        <span className="text-magenta-500 not-italic font-bold mr-1">HINT:</span>
                        {hint}
                    </div>
                )}

                <div className="flex gap-4">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={loading || feedback !== null}
                        onClick={() => handleGuess('lower')}
                        className="flex-1 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-magenta-500/20 hover:border-magenta-500/50 transition-all font-bold text-sm tracking-widest uppercase disabled:opacity-50"
                    >
                        LOWER
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={loading || feedback !== null}
                        onClick={() => handleGuess('higher')}
                        className="flex-1 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all font-bold text-sm tracking-widest uppercase disabled:opacity-50"
                    >
                        HIGHER
                    </motion.button>
                </div>

                <AnimatePresence mode="wait">
                    {feedback && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            className={cn(
                                "font-black text-2xl uppercase tracking-tighter",
                                feedback === 'correct' ? "text-green-400" : "text-red-400"
                            )}
                        >
                            {feedback === 'correct' ? "Correct! +1" : `Wrong! It was ${actualRate.toFixed(4)}`}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest pt-4 border-t border-white/5">
                    <span>Best Streak: {bestStreak}</span>
                    <span>Live Rates</span>
                </div>
            </div>
        </GlassCard>
    );
}
