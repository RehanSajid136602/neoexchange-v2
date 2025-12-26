'use client';

import { useState } from 'react';
import Background from '@/components/Background';
import Converter from '@/components/Converter';
import RateGuesser from '@/components/RateGuesser';
import FortuneSpinner from '@/components/FortuneSpinner';
import { CURRENCY_DATA } from '@/lib/api';

export default function Home() {
  const [accentColors, setAccentColors] = useState<string[]>(CURRENCY_DATA['USD'].colors);

  const handleCurrencyChange = (code: string) => {
    if (CURRENCY_DATA[code]) {
      setAccentColors(CURRENCY_DATA[code].colors);
    }
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 md:p-8 overflow-x-hidden">
      <Background colors={accentColors} />

      {/* Header */}
      <header className="mb-12 text-center z-10">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-magenta-500 animate-gradient-x">
          NEO-EXCHANGE
        </h1>
        <p className="text-gray-400 mt-4 font-light tracking-[0.3em] uppercase text-[10px] md:text-xs">
          The Future of Currency Conversion
        </p>
      </header>

      {/* Grid Layout */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">

        {/* Main Converter - 7 Columns */}
        <div className="lg:col-span-7">
          <Converter onCurrencyChange={handleCurrencyChange} />
        </div>

        {/* Side Column - 5 Columns */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <RateGuesser />
          <FortuneSpinner />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center z-10 flex flex-col gap-2">
        <p className="text-gray-600 text-[10px] uppercase tracking-widest">
          Powered by Open Exchange Rates • Designed for the Future
        </p>
        <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-medium">
          Created by <span className="text-cyan-400 font-bold">M Rehan</span> • <a href="mailto:sajidnadeem2020@gmail.com" className="hover:text-magenta-400 transition-colors">sajidnadeem2020@gmail.com</a>
        </p>
      </footer>
    </main>
  );
}
