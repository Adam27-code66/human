/**
 * LIFE FLOW — Redesigned HUD (Heads-Up Display)
 * Fixed layout using position:fixed for each panel independently.
 */

import React, { useState, useEffect } from 'react';
import { useCycle } from '../../context/CycleContext';
import {
  Play, Pause, RotateCcw, Eye, EyeOff, Volume2, VolumeX,
  FastForward, ChevronLeft, ChevronRight, Info, X, Globe, Layers, Activity
} from 'lucide-react';
import { HitTarget } from '../canvas/AnatomyDrawers';

interface OrganPopup {
  target: HitTarget;
  screenX: number;
  screenY: number;
}

const STAGE_DISPLAY = [
  {
    emoji: '🌬️', short: 'INHALATION', color: '#00d4ff',
    description: 'Air containing oxygen enters through the nostrils. The nasal cavity filters, warms, and humidifies the air before it travels further.',
    o2path: 'AIR → NOSE → NASAL CAVITY → THROAT',
    co2path: '— (entering phase)',
  },
  {
    emoji: '🫁', short: 'AIRWAYS', color: '#00c4f0',
    description: 'Air travels down the trachea windpipe (reinforced with cartilage C-rings), then splits at the carina into right and left main bronchi.',
    o2path: 'TRACHEA → BRONCHI → BRONCHIOLES',
    co2path: '— (entering phase)',
  },
  {
    emoji: '🫁', short: 'LUNGS', color: '#00b8e0',
    description: 'Bronchioles branch into millions of tiny alveoli — thin-walled air sacs surrounded by dense capillary networks where gas exchange occurs.',
    o2path: 'BRONCHIOLES → ALVEOLI',
    co2path: '— (entering phase)',
  },
  {
    emoji: '🩸', short: 'O₂ EXCHANGE', color: '#00c9a7',
    description: 'Oxygen diffuses across the thin alveolar wall into surrounding capillaries, binding to hemoglobin in red blood cells.',
    o2path: 'ALVEOLUS → CAPILLARY WALL → BLOOD',
    co2path: 'BLOOD → ALVEOLUS (CO₂ out)',
  },
  {
    emoji: '❤️', short: 'LEFT HEART', color: '#ff3366',
    description: 'Oxygen-rich blood flows from the lungs into the Left Atrium → Mitral Valve → Left Ventricle → Aortic Valve → Aorta.',
    o2path: 'PULMONARY VEINS → LEFT ATRIUM → LEFT VENTRICLE → AORTA',
    co2path: '— (oxygenated phase)',
  },
  {
    emoji: '🩸', short: 'ARTERIES', color: '#ff2a5a',
    description: 'The heart pumps oxygenated blood through the Aorta into branching arteries, arterioles, and finally into the finest capillaries.',
    o2path: 'AORTA → ARTERIES → ARTERIOLES → CAPILLARIES',
    co2path: '— (arterial phase)',
  },
  {
    emoji: '🔬', short: 'CELLS', color: '#00c9a7',
    description: 'In the capillary bed, oxygen enters muscle cells. Inside mitochondria, O₂ + glucose undergo cellular respiration producing ATP energy and CO₂ waste.',
    o2path: 'CAPILLARY → CELL → MITOCHONDRIA',
    co2path: 'MITOCHONDRIA → CO₂ → CELL → BLOOD',
  },
  {
    emoji: '🩸', short: 'CO₂ VEINS', color: '#4080ff',
    description: 'CO₂-laden deoxygenated blood is collected in venules then veins, traveling through the Inferior Vena Cava back to the right heart.',
    o2path: '— (return phase)',
    co2path: 'CAPILLARY → VENULES → VEINS → VENA CAVA',
  },
  {
    emoji: '❤️', short: 'RIGHT HEART', color: '#5090ff',
    description: 'Deoxygenated blood enters the Right Atrium → Tricuspid Valve → Right Ventricle → Pulmonic Valve → Pulmonary Arteries.',
    o2path: '— (return phase)',
    co2path: 'RIGHT ATRIUM → RIGHT VENTRICLE → PULMONARY ARTERY',
  },
  {
    emoji: '🫁', short: 'PULMONARY', color: '#6090ff',
    description: 'The Pulmonary Arteries carry CO₂-rich blood to the lungs. CO₂ diffuses across the alveolar membrane, ready to be expelled.',
    o2path: '— (return phase)',
    co2path: 'PULMONARY ARTERY → LUNG CAPILLARIES → ALVEOLUS',
  },
  {
    emoji: '💨', short: 'EXHALATION', color: '#ffb300',
    description: 'CO₂ travels from the alveoli back up through bronchioles, bronchi, trachea, and out through the nose/mouth into surrounding air.',
    o2path: '— (exhale phase)',
    co2path: 'ALVEOLI → BRONCHI → TRACHEA → NOSE → AIR',
  },
];

interface Props {
  organPopup: OrganPopup | null;
  onClosePopup: () => void;
}

export const ContinuousHUD: React.FC<Props> = ({ organPopup, onClosePopup }) => {
  const {
    currentStageIndex,
    isPlaying,
    togglePlay,
    followParticle,
    setFollowParticle,
    soundMuted,
    toggleSound,
    autoExperience,
    setAutoExperience,
    simSpeed,
    setSimSpeed,
    viewMode,
    setViewMode,
    nextStage,
    prevStage,
    jumpToStage,
    restartCycle,
  } = useCycle();

  const [breathProgress, setBreathProgress] = useState(0);
  const stage = STAGE_DISPLAY[Math.min(currentStageIndex, STAGE_DISPLAY.length - 1)];

  useEffect(() => {
    if (!isPlaying) return;
    let t = 0;
    const interval = setInterval(() => {
      t += 0.05 * simSpeed;
      setBreathProgress((Math.sin(t * 2) + 1) / 2);
    }, 80);
    return () => clearInterval(interval);
  }, [isPlaying, simSpeed]);

  // Panel shared styles
  const panelStyle: React.CSSProperties = {
    background: 'rgba(4, 7, 18, 0.92)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(0,212,255,0.14)',
    boxShadow: '0 4px 24px rgba(0,0,0,0.6)',
  };

  return (
    <>
      {/* =====================================================
          TOP BAR — fixed at top of screen
          ===================================================== */}
      <div
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-2.5 gap-4 pointer-events-auto"
        style={{ ...panelStyle, borderBottom: '1px solid rgba(0,212,255,0.14)', borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}
      >
        {/* Branding */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-2 h-2 rounded-full bg-cyan-400" style={{ boxShadow: '0 0 8px #00d4ff', animation: 'pulse 2s infinite' }} />
          <span className="font-black text-lg tracking-wider" style={{ background: 'linear-gradient(135deg, #fff, #00d4ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            LIFE FLOW
          </span>
          <span className="hidden sm:block text-[10px] font-mono text-slate-500 border border-slate-700 rounded px-2 py-0.5 uppercase tracking-widest">
            Medical Simulator
          </span>
        </div>

        {/* Nav mode buttons */}
        <div className="flex items-center gap-1">
          {[
            { mode: 'continuous-cycle', label: 'O₂/CO₂ Simulator', icon: <Activity className="w-3.5 h-3.5" /> },
            { mode: 'life-atlas', label: 'Species Atlas', icon: <Globe className="w-3.5 h-3.5" /> },
            { mode: 'comparison', label: 'Compare', icon: <Layers className="w-3.5 h-3.5" /> },
          ].map(({ mode, label, icon }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode as any)}
              className="ctrl-btn"
              style={viewMode === mode ? {
                background: 'rgba(0,212,255,0.12)',
                color: '#00d4ff',
                borderColor: 'rgba(0,212,255,0.4)',
              } : {}}
            >
              {icon}
              <span className="hidden md:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Stage counter & Auto Simulation Button */}
        <div className="flex items-center gap-3 text-xs font-mono shrink-0">
          <button
            onClick={() => setAutoExperience(!autoExperience)}
            className={`ctrl-btn font-bold transition-all flex items-center gap-1.5 px-3 py-1 rounded-xl ${
              autoExperience
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(0,243,255,0.4)] animate-pulse'
                : 'text-cyan-400 border border-cyan-500/30 hover:border-cyan-400'
            }`}
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>{autoExperience ? 'AUTO SIMULATION: ON' : '▶ AUTO SIMULATION'}</span>
          </button>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">STAGE</span>
            <span className="font-bold" style={{ color: stage.color }}>
              {String(currentStageIndex + 1).padStart(2, '0')} / 11
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================
          LEFT PANEL — Current Stage Info (fixed left, below top bar)
          ===================================================== */}
      <div
        className="fixed left-0 z-40 flex flex-col gap-3 p-4 pointer-events-auto"
        style={{
          top: '52px',
          bottom: '110px',
          width: '260px',
          overflowY: 'auto',
          ...panelStyle,
          borderTop: 'none',
          borderBottom: 'none',
          borderLeft: 'none',
        }}
      >
        <div>
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">CURRENT STAGE</div>
          <div className="text-xl font-black tracking-wide flex items-center gap-2" style={{ color: stage.color }}>
            <span>{stage.emoji}</span>
            <span>{stage.short}</span>
          </div>
        </div>

        {/* Breathing meter */}
        <div>
          <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-1.5">
            <span>BREATH CYCLE</span>
            <span style={{ color: stage.color }}>{breathProgress < 0.5 ? 'INHALE ▲' : 'EXHALE ▼'}</span>
          </div>
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div
              className="h-full rounded-full"
              style={{ width: `${breathProgress * 100}%`, background: `linear-gradient(90deg, ${stage.color}, #4080ff)`, boxShadow: `0 0 8px ${stage.color}60`, transition: 'width 0.1s' }}
            />
          </div>
        </div>

        <p className="text-xs leading-relaxed" style={{ color: '#94a3b8' }}>{stage.description}</p>

        <div className="rounded-xl p-3" style={{ background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.12)' }}>
          <div className="text-[9px] font-mono font-bold text-cyan-400 mb-1">O₂ PATHWAY</div>
          <div className="text-[10px] font-mono text-cyan-300 leading-relaxed">{stage.o2path}</div>
        </div>

        <div className="rounded-xl p-3" style={{ background: 'rgba(64,128,255,0.06)', border: '1px solid rgba(64,128,255,0.12)' }}>
          <div className="text-[9px] font-mono font-bold text-blue-400 mb-1">CO₂ PATHWAY</div>
          <div className="text-[10px] font-mono text-blue-300 leading-relaxed">{stage.co2path}</div>
        </div>

        <div className="flex gap-2 mt-auto pt-2">
          <button onClick={prevStage} className="ctrl-btn flex-1" style={{ justifyContent: 'center' }}>
            <ChevronLeft className="w-3.5 h-3.5" />PREV
          </button>
          <button onClick={nextStage} className="ctrl-btn flex-1 primary" style={{ justifyContent: 'center' }}>
            NEXT<ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* =====================================================
          RIGHT PANEL — Live Biological Flow (fixed right, below top bar)
          ===================================================== */}
      <div
        className="fixed right-0 z-40 flex flex-col gap-3 p-4 pointer-events-auto"
        style={{
          top: '52px',
          bottom: '110px',
          width: '240px',
          overflowY: 'auto',
          ...panelStyle,
          borderTop: 'none',
          borderBottom: 'none',
          borderRight: 'none',
        }}
      >
        <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">LIVE BIOLOGICAL FLOW</div>

        <div className="rounded-xl p-3" style={{ background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.12)' }}>
          <div className="text-[9px] font-mono font-bold text-cyan-400 mb-2">OXYGEN JOURNEY</div>
          {['NOSE → NASAL CAVITY', 'TRACHEA → BRONCHI', 'BRONCHIOLES → ALVEOLI', 'O₂ CROSSES TO BLOOD', 'PULMONARY VEINS → LEFT HEART', 'AORTA → ARTERIES', 'CAPILLARIES → CELLS'].map((step, i) => (
            <div key={i} className="flex items-center gap-1.5 py-0.5">
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{
                background: i < currentStageIndex ? '#00d4ff' : i === currentStageIndex ? stage.color : '#1e293b',
                boxShadow: i === currentStageIndex ? `0 0 6px ${stage.color}` : 'none',
              }} />
              <span className="text-[9px] font-mono leading-tight" style={{
                color: i < currentStageIndex ? 'rgba(0,212,255,0.55)' : i === currentStageIndex ? '#e2e8f0' : '#334155',
              }}>{step}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl p-3" style={{ background: 'rgba(64,128,255,0.06)', border: '1px solid rgba(64,128,255,0.12)' }}>
          <div className="text-[9px] font-mono font-bold text-blue-400 mb-2">CO₂ RETURN</div>
          {['CELLS → CO₂ WASTE', 'VEINS → VENA CAVA', 'RIGHT HEART PUMP', 'PULMONARY ARTERIES', 'CO₂ → ALVEOLI', 'TRACHEA → NOSE', 'EXHALATION → AIR'].map((step, i) => {
            const co2Stage = i + 6;
            return (
              <div key={i} className="flex items-center gap-1.5 py-0.5">
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{
                  background: currentStageIndex > co2Stage ? '#4080ff' : currentStageIndex === co2Stage ? '#60a0ff' : '#1e293b',
                  boxShadow: currentStageIndex === co2Stage ? '0 0 6px #4080ff' : 'none',
                }} />
                <span className="text-[9px] font-mono leading-tight" style={{
                  color: currentStageIndex > co2Stage ? 'rgba(64,128,255,0.55)' : currentStageIndex === co2Stage ? '#e2e8f0' : '#334155',
                }}>{step}</span>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => setFollowParticle(!followParticle)}
          className="ctrl-btn w-full justify-center mt-auto"
          style={followParticle ? { background: 'rgba(0,212,255,0.12)', color: '#00d4ff', borderColor: 'rgba(0,212,255,0.4)' } : {}}
        >
          {followParticle ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          {followParticle ? 'FOLLOWING O₂' : 'FOLLOW PARTICLE'}
        </button>
      </div>

      {/* =====================================================
          BOTTOM BAR — Timeline + Controls (fixed at bottom)
          ===================================================== */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 flex flex-col gap-2 px-4 pt-2.5 pb-3 pointer-events-auto"
        style={{ ...panelStyle, borderBottom: 'none', borderLeft: 'none', borderRight: 'none', borderTop: '1px solid rgba(0,212,255,0.14)' }}
      >
        {/* Stage timeline pills */}
        <div className="flex items-center gap-1 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {STAGE_DISPLAY.map((s, i) => (
            <button
              key={i}
              onClick={() => jumpToStage(i)}
              className="stage-pill"
              style={i === currentStageIndex ? {
                background: 'rgba(0,212,255,0.15)',
                color: '#00d4ff',
                border: '1px solid rgba(0,212,255,0.5)',
                boxShadow: '0 0 10px rgba(0,212,255,0.3)',
              } : i < currentStageIndex ? {
                color: 'rgba(0,212,255,0.45)',
                border: '1px solid rgba(0,212,255,0.15)',
              } : {}}
            >
              <span>{s.emoji}</span>
              <span className="hidden lg:inline">{s.short}</span>
              {i < STAGE_DISPLAY.length - 1 && <span style={{ color: '#1e293b', marginLeft: 2 }}>›</span>}
            </button>
          ))}
        </div>

        {/* Controls row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button onClick={togglePlay} className="ctrl-btn primary">
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
            </button>
            <button onClick={restartCycle} className="ctrl-btn">
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">RESTART</span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono text-slate-600 mr-1">SPEED</span>
            {[0.5, 1.0, 2.0].map((s) => (
              <button
                key={s}
                onClick={() => setSimSpeed(s)}
                className="ctrl-btn"
                style={simSpeed === s ? { background: '#00d4ff', color: '#040712', borderColor: '#00d4ff', fontWeight: 900 } : {}}
              >
                {s}×
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono text-slate-600 mr-1">CAMERA</span>
            <button onClick={() => jumpToStage(10)} className="ctrl-btn">OVERVIEW</button>
            <button
              onClick={() => setFollowParticle(!followParticle)}
              className={`ctrl-btn ${followParticle ? 'active' : ''}`}
            >
              FOLLOW
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={toggleSound} className="ctrl-btn">
              {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setAutoExperience(!autoExperience)}
              className={`ctrl-btn ${autoExperience ? 'active' : ''}`}
            >
              <FastForward className="w-3.5 h-3.5" />
              <span>AUTO</span>
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================
          ORGAN INFO POPUP
          ===================================================== */}
      {organPopup && (
        <div
          className="fixed z-50 pointer-events-auto organ-popup"
          style={{
            left: Math.min(organPopup.screenX + 16, window.innerWidth - 350),
            top: Math.max(60, Math.min(organPopup.screenY - 20, window.innerHeight - 220)),
          }}
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest mb-0.5">ORGAN</div>
              <h3 className="text-base font-black text-white">{organPopup.target.label}</h3>
            </div>
            <button onClick={onClosePopup} className="p-1 text-slate-500 hover:text-white ml-3">
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">{organPopup.target.description}</p>
          <div className="text-[10px] font-mono text-cyan-400 p-2 rounded-lg mb-3" style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)' }}>
            <Info className="w-3 h-3 inline mr-1.5 mb-0.5" />
            {organPopup.target.importance}
          </div>
          <button
            onClick={() => { jumpToStage(organPopup.target.stageIndex); onClosePopup(); }}
            className="ctrl-btn primary w-full justify-center"
          >
            <Play className="w-3 h-3" /> JUMP TO THIS STAGE
          </button>
        </div>
      )}
    </>
  );
};
