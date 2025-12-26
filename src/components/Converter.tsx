'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { ArrowUpDown, RefreshCw, Search, ChevronDown } from 'lucide-react';
import { getExchangeRates, CURRENCY_DATA, ExchangeRates } from '@/lib/api';
import { getGeminiAnalysisAction } from '@/lib/actions';
import GlassCard from './GlassCard';
import { cn, formatCurrencyDisplay } from '@/lib/utils';
import { useReducedMotion } from 'framer-motion';

interface ConverterProps {
    onCurrencyChange?: (code: string) => void;
}

function SearchableSelect({ value, onChange, options, color = 'cyan', label }: { 
    value: string; 
    onChange: (val: string) => void; 
    options: typeof CURRENCY_DATA;
    color?: 'cyan' | 'magenta';
    label: string;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);

    const filteredOptions = Object.keys(options).filter(code => 
        code.toLowerCase().includes(search.toLowerCase()) || 
        options[code].name.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedColor = color === 'cyan' ? 'text-cyan-400' : 'text-magenta-400';
    const selectedBg = color === 'cyan' ? 'bg-cyan-500/20' : 'bg-magenta-500/20';
    const selectedBorder = color === 'cyan' ? 'border-cyan-400/50' : 'border-magenta-400/50';

    return (
        <div className="relative w-36 shrink-0" ref={containerRef}>
            <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1 ml-1">{label}</p>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "w-full flex items-center justify-between gap-2 p-3 rounded-xl border border-white/20 bg-[#121212] hover:bg-[#1a1a1a] transition-all shadow-lg",
                    isOpen && selectedBorder
                )}
            >
                <div className="flex items-center gap-2">
                    <span className="text-xl filter drop-shadow-sm">{options[value]?.flag}</span>
                    <span className="font-black text-lg text-white">{value}</span>
                </div>
                <ChevronDown size={16} className={cn("text-gray-400 transition-transform duration-300", isOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 5, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.98 }}
                        className="absolute top-[calc(100%+8px)] left-0 right-0 z-50 bg-[#0a0a0a] rounded-2xl border border-white/30 shadow-[0_20px_50px_rgba(0,0,0,1)] overflow-hidden min-w-[240px]"
                    >
                        <div className="p-3 border-b border-white/10 bg-white/5 flex items-center gap-2">
                            <Search size={14} className="text-gray-400" />
                            <input 
                                autoFocus
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search currency..."
                                className="bg-transparent border-none outline-none text-sm w-full py-1 text-white placeholder:text-gray-600 font-medium"
                            />
                        </div>
                        <div className="max-h-64 overflow-y-auto custom-scrollbar p-1.5">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map(code => (
                                    <button
                                        key={code}
                                        onClick={() => {
                                            onChange(code);
                                            setIsOpen(false);
                                            setSearch('');
                                        }}
                                        className={cn(
                                            "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left hover:bg-white/10 group/item mb-1 last:mb-0",
                                            value === code && selectedBg
                                        )}
                                    >
                                        <span className="text-2xl group-hover/item:scale-110 transition-transform">{options[code].flag}</span>
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-2">
                                                <span className={cn("font-black tracking-tight", value === code ? selectedColor : "text-white")}>{code}</span>
                                                <span className="text-[10px] text-gray-500 font-medium truncate max-w-[120px]">{options[code].name}</span>
                                            </div>
                                        </div>
                                    </button>
                                ))
                            ) : (
                                <div className="p-6 text-center text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">No sectors matched</div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function RollingNumber({ value }: { value: number }) {
    const [displayValue, setDisplayValue] = useState(value);
    const shouldReduceMotion = useReducedMotion();
    
    useEffect(() => {
        if (shouldReduceMotion) {
            setDisplayValue(value);
            return;
        }

        const controls = animate(displayValue, value, {
            duration: 0.8,
            ease: "easeOut",
            onUpdate: (latest) => setDisplayValue(latest)
        });
        return controls.stop;
    }, [value, shouldReduceMotion]);

    return <span>{formatCurrencyDisplay(displayValue)}</span>;
}

export default function Converter({ onCurrencyChange }: ConverterProps) {
    const [amount, setAmount] = useState<number>(100);
    const [fromCurrency, setFromCurrency] = useState<string>('USD');
    const [toCurrency, setToCurrency] = useState<string>('EUR');
    const [rates, setRates] = useState<ExchangeRates | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [insight, setInsight] = useState<string>('');
    const [lastUpdated, setLastUpdated] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    // Fetch rates only when fromCurrency changes
    useEffect(() => {
        const fetchRates = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await getExchangeRates(fromCurrency);
                setRates(data);
                setLastUpdated(data.time_last_update_utc);
                if (onCurrencyChange) onCurrencyChange(fromCurrency);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Market sync failed');
            } finally {
                setLoading(false);
            }
        };

        fetchRates();
    }, [fromCurrency, onCurrencyChange]);

    // Fetch Gemini insight separately to not block rate updates
    useEffect(() => {
        const fetchInsight = async () => {
            if (!rates) return;
            try {
                const analysis = await getGeminiAnalysisAction(fromCurrency, toCurrency, amount);
                setInsight(analysis.insight);
            } catch (error) {
                console.error("Insight Fetch Error:", error);
            }
        };

        const timer = setTimeout(fetchInsight, 1000); // Debounce AI to save tokens
        return () => clearTimeout(timer);
    }, [fromCurrency, toCurrency, amount, rates]);

    const convertedAmount = rates ? amount * (rates.rates[toCurrency] || 0) : 0;
    const currentRate = rates ? rates.rates[toCurrency] : 0;

    const swapCurrencies = () => {
        const oldFrom = fromCurrency;
        setFromCurrency(toCurrency);
        setToCurrency(oldFrom);
        
        // Vibration feedback
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(10);
        }
    };

    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === '') {
            setAmount(0);
            return;
        }
        const num = parseFloat(value);
        if (!isNaN(num)) {
            setAmount(Math.max(0, num));
        }
    };

    return (
        <GlassCard glowColor="cyan" className="float-anim min-h-[500px] flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tighter flex items-center gap-2">
                            <span className="text-cyan-400">NEO</span>CONVERTER
                        </h2>
                        <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Real-time data stream</p>
                    </div>
                    <div className={cn(
                        "w-3 h-3 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)] transition-colors duration-500",
                        loading ? "bg-magenta-500 animate-pulse" : "bg-cyan-400"
                    )} />
                </div>

                <div className="space-y-8">
                    {/* From Section */}
                    <div className="group space-y-3">
                        <div className="flex justify-between items-center px-1">
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Origin Source</label>
                        </div>
                        <div className="flex items-center gap-4 bg-[#121212] p-3 sm:p-5 rounded-2xl border border-white/10 group-focus-within:border-cyan-500/50 group-focus-within:bg-[#1a1a1a] transition-all duration-300">
                            <SearchableSelect 
                                value={fromCurrency} 
                                onChange={setFromCurrency} 
                                options={CURRENCY_DATA}
                                color="cyan"
                                label="Source"
                            />
                            <div className="flex flex-col flex-1 text-right">
                                <p className="text-[9px] font-bold text-gray-600 uppercase tracking-widest mb-1">Amount</p>
                                <input
                                    type="number"
                                    value={amount === 0 ? '' : amount}
                                    onChange={handleAmountChange}
                                    className="bg-transparent font-black w-full outline-none text-right text-white placeholder:text-gray-800 overflow-hidden text-ellipsis [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                    style={{ fontSize: 'clamp(1.25rem, 6vw, 2.25rem)' }}
                                    placeholder="0.00"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Swap Button */}
                    <div className="flex justify-center -my-6 relative z-10">
                        <motion.button
                            whileHover={{ scale: 1.1, rotate: 180, boxShadow: "0 0 20px rgba(6, 182, 212, 0.4)" }}
                            whileTap={{ scale: 0.9 }}
                            onClick={swapCurrencies}
                            className="glass p-4 rounded-full border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all backdrop-blur-xl"
                        >
                            <ArrowUpDown size={24} />
                        </motion.button>
                    </div>

                    {/* To Section */}
                    <div className="group space-y-3">
                        <div className="flex justify-between items-center px-1">
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Target Output</label>
                        </div>
                        <div className="flex items-center gap-4 bg-[#121212] p-3 sm:p-5 rounded-2xl border border-white/10 group-focus-within:border-magenta-500/50 group-focus-within:bg-[#1a1a1a] transition-all duration-300">
                            <SearchableSelect 
                                value={toCurrency} 
                                onChange={setToCurrency} 
                                options={CURRENCY_DATA}
                                color="magenta"
                                label="Target"
                            />
                            <div className="flex flex-col flex-1 text-right overflow-hidden">
                                <p className="text-[9px] font-bold text-gray-600 uppercase tracking-widest mb-1">Estimated Output</p>
                                <div 
                                    className="font-black w-full text-right overflow-hidden text-ellipsis whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500"
                                    style={{ fontSize: 'clamp(1.25rem, 6vw, 2.25rem)' }}
                                    title={convertedAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                                >
                                    <RollingNumber value={convertedAmount} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rate Info Panel */}
            <div className="space-y-4 mt-10">
                {error && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold text-center flex items-center justify-center gap-3"
                    >
                        <span>{error}</span>
                        <button 
                            onClick={() => window.location.reload()}
                            className="p-1.5 bg-red-500/20 rounded-lg hover:bg-red-500/40 transition-all"
                        >
                            <RefreshCw size={12} />
                        </button>
                    </motion.div>
                )}

                {insight && !error && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20"
                    >
                        <p className="text-[9px] text-cyan-500 uppercase tracking-[0.2em] font-black mb-1">NEO Insight</p>
                        <p className="text-xs text-gray-300 italic">"{insight.trim()}"</p>
                    </motion.div>
                )}
                
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-magenta-500/5 border border-white/5 flex items-center justify-between"
                >
                    <div className="flex flex-col gap-1">
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Exchange Protocol</p>
                        <p className="text-sm font-bold text-white">
                            1 {fromCurrency} = <span className="text-cyan-400">{currentRate?.toFixed(4)}</span> {toCurrency}
                        </p>
                        {lastUpdated && (
                            <div className="flex items-center gap-2">
                                <p className="text-[8px] text-gray-600 font-mono">
                                    UPDATED: {new Date(lastUpdated).toLocaleTimeString()} UTC
                                </p>
                                <span className={cn(
                                    "text-[8px] px-1 rounded border",
                                    currentRate > 1 ? "text-green-500 border-green-500/30" : "text-red-500 border-red-500/30"
                                )}>
                                    {currentRate > 1 ? "▲ VOLATILE" : "▼ STABLE"}
                                </span>
                            </div>
                        )}
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Latency</p>
                        <div className="flex items-center gap-2 text-xs font-mono text-green-500">
                            <RefreshCw size={10} className={cn(loading && "animate-spin")} />
                            {loading ? "Syncing..." : "0.04ms"}
                        </div>
                    </div>
                </motion.div>
            </div>
        </GlassCard>
    );
}