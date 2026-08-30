import React, { useState, useCallback } from 'react';
import { CycleProvider, useCycle } from './context/CycleContext';
import { ContinuousEngine } from './components/canvas/ContinuousEngine';
import { ContinuousHUD } from './components/hud/ContinuousHUD';
import { LandingScreen } from './components/views/LandingScreen';
import { LifeAtlasView } from './components/views/LifeAtlasView';
import { ComparisonView } from './components/views/ComparisonView';
import { SameNeedView } from './components/views/SameNeedView';
import { FinalLifeView } from './components/views/FinalLifeView';
import { Award, X } from 'lucide-react';
import { HitTarget } from './components/canvas/AnatomyDrawers';

interface OrganPopup {
  target: HitTarget;
  screenX: number;
  screenY: number;
}

const MainAppContent: React.FC = () => {
  const { viewMode, latestUnlocked, clearLatestUnlocked } = useCycle();
  const [organPopup, setOrganPopup] = useState<OrganPopup | null>(null);

  const handleOrganClick = useCallback((popup: OrganPopup | null) => {
    setOrganPopup(popup);
  }, []);

  const handleClosePopup = useCallback(() => {
    setOrganPopup(null);
  }, []);

  return (
    <div
      className="relative w-full h-screen overflow-hidden select-none"
      style={{ background: '#050810', color: '#e2e8f0', fontFamily: 'Inter, system-ui, sans-serif' }}
    >
      {/* Canvas Engine — always running behind everything */}
      <ContinuousEngine onOrganClick={handleOrganClick} />

      {/* Landing screen overlay */}
      {viewMode === 'landing' && <LandingScreen />}

      {/* Other view overlays */}
      {viewMode === 'life-atlas' && <LifeAtlasView />}
      {viewMode === 'comparison' && <ComparisonView />}
      {viewMode === 'same-need' && <SameNeedView />}
      {viewMode === 'final-life' && <FinalLifeView />}

      {/* HUD layer — only during simulation */}
      {viewMode === 'continuous-cycle' && (
        <ContinuousHUD
          organPopup={organPopup}
          onClosePopup={handleClosePopup}
        />
      )}

      {/* Discovery Toast */}
      {latestUnlocked && (
        <div
          className="fixed bottom-28 right-5 z-50 max-w-xs rounded-2xl p-4 flex items-start gap-3 animate-slide-up"
          style={{
            background: 'rgba(4, 7, 18, 0.95)',
            border: '1px solid rgba(250, 204, 21, 0.4)',
            boxShadow: '0 0 30px rgba(250, 204, 21, 0.2)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <div
            className="p-2.5 rounded-xl text-yellow-400"
            style={{ background: 'rgba(250, 204, 21, 0.12)', border: '1px solid rgba(250, 204, 21, 0.3)' }}
          >
            <Award className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[9px] font-mono font-bold text-yellow-400 uppercase tracking-widest">
              DISCOVERY UNLOCKED!
            </div>
            <h4 className="text-sm font-black text-white mt-0.5">{latestUnlocked.title}</h4>
            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{latestUnlocked.description}</p>
          </div>
          <button onClick={clearLatestUnlocked} className="text-slate-600 hover:text-white p-1 shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <CycleProvider>
      <MainAppContent />
    </CycleProvider>
  );
}
