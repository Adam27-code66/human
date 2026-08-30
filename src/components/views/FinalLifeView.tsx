import React, { useState, useEffect } from 'react';
import { useCycle } from '../../context/CycleContext';
import { RotateCcw, Home, Sparkles } from 'lucide-react';
import { audioEngine } from '../../services/AudioEngine';

export const FinalLifeView: React.FC = () => {
  const { setViewMode, restartCycle } = useCycle();
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 1500);
    const timer2 = setTimeout(() => setStep(2), 3500);
    const timer3 = setTimeout(() => setStep(3), 5500);
    const timer4 = setTimeout(() => setStep(4), 7500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-6 text-center z-50 bg-slate-950/95 text-white overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-blue-500/10 blur-3xl pointer-events-none animate-pulse" />

      {/* Synchronized 6 Species Pulse Ring */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center mb-8">
        <div className="absolute w-20 h-20 rounded-full bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center shadow-[0_0_30px_rgba(0,243,255,0.4)] animate-ping" />
        <div className="absolute w-20 h-20 rounded-full bg-cyan-500 flex items-center justify-center font-black text-xs tracking-widest text-slate-950">
          LIFE
        </div>

        {/* 6 Icons Orbit */}
        {['🧑', '🐟', '🦅', '🐸', '🐋', '🐜'].map((icon, idx) => {
          const angle = (idx / 6) * Math.PI * 2;
          const radius = 110;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <div
              key={idx}
              style={{ transform: `translate(${x}px, ${y}px)` }}
              className="absolute w-12 h-12 bg-slate-900/90 border border-cyan-500/40 rounded-2xl flex items-center justify-center text-xl shadow-[0_0_15px_rgba(0,243,255,0.3)] animate-pulse"
            >
              {icon}
            </div>
          );
        })}
      </div>

      {/* Sequential Typography Story */}
      <div className="min-h-[140px] flex flex-col items-center justify-center max-w-2xl">
        {step >= 0 && (
          <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 animate-fade-in mb-2">
            DIFFERENT BODIES.
          </h2>
        )}

        {step >= 1 && (
          <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 animate-fade-in mb-2">
            DIFFERENT SYSTEMS.
          </h2>
        )}

        {step >= 2 && (
          <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300 animate-fade-in mb-2">
            ONE SHARED GOAL.
          </h2>
        )}

        {step >= 3 && (
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-widest uppercase animate-fade-in mt-2 mb-2 shadow-cyan-400 drop-shadow-[0_0_25px_rgba(0,243,255,0.5)]">
            KEEP LIFE MOVING.
          </h1>
        )}
      </div>

      {/* Final Logo & Actions */}
      {step >= 4 && (
        <div className="mt-8 flex flex-col items-center gap-6 animate-fade-in">
          <div>
            <h3 className="text-3xl font-black tracking-wider text-cyan-300">LIFE FLOW</h3>
            <span className="text-sm font-mono tracking-widest text-slate-400 uppercase">SEE THE INVISIBLE.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                audioEngine.playClick();
                restartCycle();
                setViewMode('continuous-cycle');
              }}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg transition flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RESTART HUMAN CYCLE</span>
            </button>

            <button
              onClick={() => {
                audioEngine.playClick();
                setViewMode('landing');
              }}
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 font-bold text-xs uppercase tracking-widest rounded-xl transition flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-cyan-400" />
              <span>HOME</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
