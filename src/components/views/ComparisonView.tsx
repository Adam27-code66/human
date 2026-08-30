import React, { useState } from 'react';
import { useCycle } from '../../context/CycleContext';
import { SPECIES_DATA } from '../../data/speciesData';
import { SpeciesId } from '../../types';
import { Layers, ArrowLeftRight, CheckCircle2 } from 'lucide-react';
import { audioEngine } from '../../services/AudioEngine';

export const ComparisonView: React.FC = () => {
  const { setViewMode } = useCycle();
  const [leftId, setLeftId] = useState<SpeciesId>('human');
  const [rightId, setRightId] = useState<SpeciesId>('fish');

  const left = SPECIES_DATA[leftId] || SPECIES_DATA.human;
  const right = SPECIES_DATA[rightId] || SPECIES_DATA.fish;

  return (
    <div className="relative min-h-screen w-full flex flex-col p-6 z-50 bg-slate-950/90 text-white overflow-y-auto">
      {/* Header */}
      <div className="max-w-5xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-4 mb-6 border-b border-cyan-500/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 text-xs font-mono mb-1">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>SIDE-BY-SIDE INTERACTIVE COMPARISON</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-purple-400">
            SPECIES COMPARISON
          </h1>
        </div>

        <button
          onClick={() => {
            audioEngine.playClick();
            setViewMode('life-atlas');
          }}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 rounded-xl text-xs font-bold transition"
        >
          ← Back to Life Atlas
        </button>
      </div>

      {/* Dual Selector Bar */}
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Left Species Picker */}
        <div className="bg-slate-900/60 border border-cyan-500/30 rounded-2xl p-4 flex items-center justify-between">
          <span className="text-xs font-mono text-cyan-400">ORGANISM A:</span>
          <select
            value={leftId}
            onChange={(e) => {
              audioEngine.playClick();
              setLeftId(e.target.value as SpeciesId);
            }}
            className="bg-slate-950 text-white font-bold text-sm px-4 py-2 rounded-xl border border-cyan-500/40 focus:outline-none focus:border-cyan-400"
          >
            {Object.values(SPECIES_DATA).map((s) => (
              <option key={s.id} value={s.id}>
                {s.icon} {s.name} ({s.scientificName})
              </option>
            ))}
          </select>
        </div>

        {/* Right Species Picker */}
        <div className="bg-slate-900/60 border border-purple-500/30 rounded-2xl p-4 flex items-center justify-between">
          <span className="text-xs font-mono text-purple-400">ORGANISM B:</span>
          <select
            value={rightId}
            onChange={(e) => {
              audioEngine.playClick();
              setRightId(e.target.value as SpeciesId);
            }}
            className="bg-slate-950 text-white font-bold text-sm px-4 py-2 rounded-xl border border-purple-500/40 focus:outline-none focus:border-purple-400"
          >
            {Object.values(SPECIES_DATA).map((s) => (
              <option key={s.id} value={s.id}>
                {s.icon} {s.name} ({s.scientificName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Left Organism Card */}
        <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl">{left.icon}</span>
              <div>
                <h2 className="text-2xl font-black text-white">{left.name}</h2>
                <span className="text-xs font-mono italic text-cyan-400">{left.scientificName}</span>
              </div>
            </div>

            <div className="bg-cyan-950/40 border border-cyan-500/20 rounded-xl p-3 mb-4 text-xs font-semibold text-cyan-300">
              "{left.tagline}"
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">ENVIRONMENT MEDIUM</span>
                <span className="font-bold text-white text-sm">{left.environment}</span>
              </div>

              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">GAS EXCHANGE MECHANISM</span>
                <span className="font-bold text-cyan-300">{left.mechanismTitle}</span>
              </div>

              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">SYSTEM SUMMARY</span>
                <p className="text-slate-300 mt-1 leading-relaxed">{left.mechanismDescription}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Organism Card */}
        <div className="bg-slate-900/80 backdrop-blur-md border border-purple-500/30 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl">{right.icon}</span>
              <div>
                <h2 className="text-2xl font-black text-white">{right.name}</h2>
                <span className="text-xs font-mono italic text-purple-400">{right.scientificName}</span>
              </div>
            </div>

            <div className="bg-purple-950/40 border border-purple-500/20 rounded-xl p-3 mb-4 text-xs font-semibold text-purple-300">
              "{right.tagline}"
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">ENVIRONMENT MEDIUM</span>
                <span className="font-bold text-white text-sm">{right.environment}</span>
              </div>

              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">GAS EXCHANGE MECHANISM</span>
                <span className="font-bold text-purple-300">{right.mechanismTitle}</span>
              </div>

              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block font-mono text-[10px] uppercase">SYSTEM SUMMARY</span>
                <p className="text-slate-300 mt-1 leading-relaxed">{right.mechanismDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Evolutionary Conclusion Highlight Box */}
      <div className="max-w-5xl mx-auto w-full bg-gradient-to-r from-cyan-950/80 via-slate-900 to-purple-950/80 border border-cyan-500/40 rounded-3xl p-6 shadow-2xl flex items-start gap-4">
        <div className="p-3 bg-cyan-500/20 rounded-2xl border border-cyan-400/30">
          <ArrowLeftRight className="w-6 h-6 text-cyan-300" />
        </div>
        <div>
          <h3 className="text-lg font-black text-white mb-1 flex items-center gap-2">
            <span>EVOLUTIONARY INSIGHT</span>
            <CheckCircle2 className="w-4 h-4 text-green-400" />
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            While <strong className="text-cyan-300">{left.name}</strong> evolved {left.mechanismTitle.toLowerCase()}, <strong className="text-purple-300">{right.name}</strong> adapted with {right.mechanismTitle.toLowerCase()} to master its specific environmental niche ({right.environment}).
          </p>
        </div>
      </div>
    </div>
  );
};
