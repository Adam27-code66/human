import React from 'react';
import { useCycle } from '../../context/CycleContext';
import { SPECIES_DATA } from '../../data/speciesData';
import { Wind, ArrowRight, Sparkles } from 'lucide-react';
import { audioEngine } from '../../services/AudioEngine';

export const SameNeedView: React.FC = () => {
  const { setViewMode, setActiveSpecies } = useCycle();

  const speciesList = Object.values(SPECIES_DATA);

  return (
    <div className="relative min-h-screen w-full flex flex-col p-6 z-50 bg-slate-950/90 text-white overflow-y-auto">
      {/* Header Banner */}
      <div className="max-w-6xl mx-auto w-full flex flex-col items-center text-center my-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-3">
          <Wind className="w-4 h-4 text-cyan-400" />
          <span>EVOLUTIONARY DIVERSITY</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-purple-400 tracking-tight">
          ONE NEED: OXYGEN.
        </h1>

        <p className="text-xl italic text-slate-300 font-light max-w-2xl mt-2">
          "Every living creature requires gas exchange to survive, but life solved this single challenge in remarkably diverse ways."
        </p>
      </div>

      {/* 6 Species Multi-Split Grid */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {speciesList.map((spec) => (
          <div
            key={spec.id}
            onClick={() => {
              audioEngine.playClick();
              setActiveSpecies(spec.id);
              setViewMode('continuous-cycle');
            }}
            className="bg-slate-900/80 backdrop-blur-md border border-cyan-500/20 hover:border-cyan-400/60 rounded-3xl p-6 shadow-2xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,243,255,0.25)] flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl">{spec.icon}</span>
                <span className="px-3 py-1 bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 rounded-full font-mono text-[10px] uppercase font-bold tracking-widest">
                  {spec.name}
                </span>
              </div>

              <h3 className="text-xl font-black text-white mb-1 group-hover:text-cyan-300 transition-colors">
                {spec.mechanismTitle}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {spec.mechanismDescription}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-cyan-400 group-hover:text-cyan-300">
              <span>EXPLORE MECHANISM</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        ))}
      </div>

      {/* Closing Quote Banner */}
      <div className="max-w-4xl mx-auto w-full text-center bg-gradient-to-r from-cyan-950/80 via-slate-900 to-purple-950/80 border border-cyan-500/40 rounded-3xl p-8 shadow-2xl mb-8">
        <Sparkles className="w-8 h-8 text-cyan-400 mx-auto mb-3 animate-pulse" />
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-wide">
          LIFE SOLVED THE SAME PROBLEM IN MANY DIFFERENT WAYS.
        </h2>
        <button
          onClick={() => {
            audioEngine.playClick();
            setViewMode('life-atlas');
          }}
          className="mt-6 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg transition"
        >
          RETURN TO LIFE ATLAS →
        </button>
      </div>
    </div>
  );
};
