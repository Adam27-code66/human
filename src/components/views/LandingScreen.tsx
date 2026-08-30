import React from 'react';
import { useCycle } from '../../context/CycleContext';
import { Play } from 'lucide-react';
import { audioEngine } from '../../services/AudioEngine';

export const LandingScreen: React.FC = () => {
  const { setViewMode, unlockDiscovery } = useCycle();

  const handleStart = () => {
    audioEngine.playClick();
    audioEngine.startAmbience();
    unlockDiscovery('DISCOVERY_BREATH');
    setViewMode('continuous-cycle');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center text-center p-8"
      style={{ background: 'rgba(4, 7, 18, 0.92)', backdropFilter: 'blur(8px)' }}
    >
      {/* Top badge */}
      <div
        className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest"
        style={{
          background: 'rgba(0,212,255,0.06)',
          border: '1px solid rgba(0,212,255,0.2)',
          color: '#00d4ff',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block" />
        Interactive Biological Simulation
      </div>

      {/* Main title */}
      <h1
        className="text-7xl sm:text-9xl font-black tracking-tighter mb-3"
        style={{
          background: 'linear-gradient(180deg, #ffffff 0%, #e0f7ff 40%, #00d4ff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.04em',
        }}
      >
        LIFE FLOW
      </h1>

      {/* Subtitle */}
      <h2 className="text-lg sm:text-2xl font-bold tracking-widest uppercase mb-6" style={{ color: 'rgba(0,212,255,0.7)' }}>
        Human Life Process Simulator
      </h2>

      {/* Description */}
      <div className="max-w-lg mb-10">
        <p className="text-base text-slate-300 leading-relaxed mb-3">
          Follow a single oxygen molecule on its complete journey through a living human body.
        </p>
        <div
          className="text-sm font-mono text-slate-500 flex flex-wrap justify-center gap-x-3 gap-y-1"
          style={{ lineHeight: 1.8 }}
        >
          {[
            'NOSE', '→', 'TRACHEA', '→', 'LUNGS', '→', 'ALVEOLI', '→',
            'BLOOD', '→', 'HEART', '→', 'ARTERIES', '→', 'CELLS',
            '→', 'CO₂', '→', 'VEINS', '→', 'LUNGS', '→', 'EXHALATION',
          ].map((item, i) => (
            <span
              key={i}
              style={{
                color: item === '→' ? '#1e3a5f' : '#4a8fa8',
                fontWeight: item !== '→' ? 700 : 400,
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Start button */}
      <button
        onClick={handleStart}
        className="group relative px-10 py-5 rounded-2xl font-black text-xl tracking-wider flex items-center gap-4 transition-all"
        style={{
          background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(64,128,255,0.2))',
          border: '1px solid rgba(0,212,255,0.5)',
          color: '#00d4ff',
          boxShadow: '0 0 40px rgba(0,212,255,0.2), inset 0 0 40px rgba(0,212,255,0.04)',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 60px rgba(0,212,255,0.4), inset 0 0 40px rgba(0,212,255,0.08)';
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.8)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(0,212,255,0.2), inset 0 0 40px rgba(0,212,255,0.04)';
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.5)';
        }}
      >
        <Play className="w-6 h-6 fill-current" />
        <span>START SIMULATION</span>
      </button>

      <p className="mt-6 text-xs text-slate-600 font-mono">
        Click any organ during simulation for detailed information
      </p>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)' }} />
    </div>
  );
};
