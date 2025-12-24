'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import GlassCard from './GlassCard';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
          <GlassCard glowColor="magenta" className="max-w-md w-full text-center py-12">
            <div className="flex justify-center mb-6 text-magenta-500">
              <AlertTriangle size={64} />
            </div>
            <h1 className="text-2xl font-black text-white mb-4 tracking-tighter uppercase">Protocol Breach</h1>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              The neural link has been disrupted. An unexpected anomaly was detected in the data stream.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-4 rounded-2xl bg-magenta-500 text-white font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-magenta-600 transition-all shadow-[0_0_30px_rgba(217,70,239,0.3)]"
            >
              <RefreshCw size={18} />
              Re-establish Link
            </button>
            <p className="mt-6 text-[10px] text-gray-700 font-mono uppercase">Error Code: 0xNEO_ERR_SYSTEM_CRASH</p>
          </GlassCard>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
