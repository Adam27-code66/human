import React, { useState } from 'react';
import { useCycle } from '../../context/CycleContext';
import { SPECIES_DATA } from '../../data/speciesData';
import { SpeciesId } from '../../types';
import { Globe, ArrowRight, Layers, Wind, Sparkles } from 'lucide-react';
import { audioEngine } from '../../services/AudioEngine';

export const LifeAtlasView: React.FC = () => {
  const { setActiveSpecies, setViewMode, unlockDiscovery } = useCycle();
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<SpeciesId>('human');

  const selectedSpecies = SPECIES_DATA[selectedSpeciesId] || SPECIES_DATA.human;

  const handleLaunchSpecies = (speciesId: SpeciesId) => {
    audioEngine.playClick();
    setActiveSpecies(speciesId);
    unlockDiscovery(`DISCOVERY_${speciesId.toUpperCase()}`);
    setViewMode('continuous-cycle');
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col p-6 z-50 bg-slate-950/90 text-white overflow-y-auto">
      {/* Header Banner */}
      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-4 mb-8 border-b border-cyan-500/20 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2">
            <Globe className="w-3.5 h-3.5 text-purple-400" />
            <span>INTERACTIVE SPECIES MAP</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-300 to-white">
            LIFE ATLAS
          </h1>
          <p className="text-lg italic text-cyan-300 font-light mt-1">
            "Humans are only one way life works."
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              audioEngine.playClick();
              setViewMode('same-need');
            }}
            className="px-4 py-2.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-cyan-300 border border-cyan-400/40 rounded-xl text-xs font-bold transition flex items-center gap-2"
          >
            <Wind className="w-4 h-4 text-cyan-400" />
            <span>ONE NEED: OXYGEN</span>
          </button>

          <button
            onClick={() => {
              audioEngine.playClick();
              setViewMode('comparison');
            }}
            className="px-4 py-2.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-400/40 rounded-xl text-xs font-bold transition flex items-center gap-2"
          >
            <Layers className="w-4 h-4 text-purple-400" />
            <span>SPECIES COMPARISON MODE</span>
          </button>
        </div>
      </div>

      {/* Main Atlas Grid Layout */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 6-Node Hologram Map */}
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-md border border-cyan-500/20 rounded-3xl p-6 relative flex flex-col justify-between min-h-[450px]">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-4">
            SELECT A SPECIES NODE
          </div>

          {/* Central LIFE Node & Surrounding Orbit */}
          <div className="relative w-full h-80 flex items-center justify-center">
            {/* Center Core */}
            <div className="absolute w-24 h-24 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_40px_rgba(0,243,255,0.4)] animate-pulse">
              <span className="font-black text-white text-xl tracking-wider">LIFE</span>
            </div>

            {/* Orbit Circle */}
            <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border border-dashed border-cyan-500/30 animate-spin-slow pointer-events-none" />

            {/* 6 Species Nodes */}
            {Object.values(SPECIES_DATA).map((spec, idx) => {
              const angle = (idx / 6) * Math.PI * 2 - Math.PI / 2;
              const radius = 130; // Orbit radius
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              const isSelected = selectedSpeciesId === spec.id;

              return (
                <button
                  key={spec.id}
                  onClick={() => {
                    audioEngine.playClick();
                    setSelectedSpeciesId(spec.id);
                  }}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                  className={`absolute w-14 h-14 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg ${
                    isSelected
                      ? 'bg-cyan-500 text-white border-2 border-white shadow-[0_0_25px_rgba(0,243,255,0.6)] scale-110 z-20'
                      : 'bg-slate-900/90 text-slate-300 border border-slate-700 hover:border-cyan-400/50'
                  }`}
                >
                  <span className="text-xl">{spec.icon}</span>
                  <span className="text-[10px] font-bold tracking-tight uppercase">{spec.name}</span>
                </button>
              );
            })}
          </div>

          <div className="text-center text-xs text-slate-400 italic">
            Click any holographic organism node to view its unique evolutionary gas exchange system.
          </div>
        </div>

        {/* Right Active Species Detail Panel */}
        <div className="bg-slate-900/80 backdrop-blur-lg border border-cyan-500/30 rounded-3xl p-6 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl">{selectedSpecies.icon}</span>
              <div>
                <h3 className="text-2xl font-black text-white">{selectedSpecies.name}</h3>
                <span className="text-xs font-mono italic text-cyan-400">{selectedSpecies.scientificName}</span>
              </div>
            </div>

            <p className="text-sm font-semibold italic text-purple-300 mb-4">
              "{selectedSpecies.tagline}"
            </p>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 mb-4">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1">
                MECHANISM: {selectedSpecies.mechanismTitle}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedSpecies.mechanismDescription}
              </p>
            </div>

            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
              BIOLOGICAL FLOW
            </h4>

            <div className="space-y-2 mb-6">
              {selectedSpecies.stages.map((stg, i) => (
                <div key={i} className="bg-slate-950/40 rounded-lg p-2.5 border border-slate-800/80">
                  <div className="text-xs font-bold text-white mb-0.5">{i + 1}. {stg.name}</div>
                  <div className="text-[11px] text-slate-400">{stg.description}</div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => handleLaunchSpecies(selectedSpecies.id)}
            className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-sm tracking-wider rounded-xl shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all flex items-center justify-center gap-2 group"
          >
            <Sparkles className="w-4 h-4 text-cyan-200" />
            <span>EXPLORE {selectedSpecies.name.toUpperCase()} JOURNEY →</span>
          </button>
        </div>
      </div>
    </div>
  );
};
