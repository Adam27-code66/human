import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { StageId, SpeciesId, ViewMode, Discovery } from '../types';
import { STAGES_LIST } from '../data/stagesData';
import { audioEngine } from '../services/AudioEngine';

interface CycleContextType {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  activeSpecies: SpeciesId;
  setActiveSpecies: (species: SpeciesId) => void;
  currentStageIndex: number;
  currentStage: typeof STAGES_LIST[number];
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  togglePlay: () => void;
  followParticle: boolean;
  setFollowParticle: (follow: boolean) => void;
  showInvisible: boolean;
  setShowInvisible: (show: boolean) => void;
  soundMuted: boolean;
  toggleSound: () => void;
  reduceMotion: boolean;
  setReduceMotion: (reduce: boolean) => void;
  autoExperience: boolean;
  setAutoExperience: (autoExp: boolean) => void;
  simSpeed: number;
  setSimSpeed: (speed: number) => void;
  discoveries: Discovery[];
  unlockDiscovery: (id: string) => void;
  nextStage: () => void;
  prevStage: () => void;
  jumpToStage: (index: number) => void;
  restartCycle: () => void;
  lifeParticlePos: { x: number; y: number };
  setLifeParticlePos: (pos: { x: number; y: number }) => void;
  latestUnlocked: Discovery | null;
  clearLatestUnlocked: () => void;
}

const INITIAL_DISCOVERIES: Discovery[] = [
  { id: 'DISCOVERY_BREATH', title: 'The First Breath', species: 'human', description: 'Air enters nostril passage initiating the journey.', unlocked: true, icon: '👃' },
  { id: 'DISCOVERY_AIRWAYS', title: 'The Windpipe Passage', species: 'human', description: 'Air travels down trachea windpipe to bronchi.', unlocked: false, icon: '🫁' },
  { id: 'DISCOVERY_LUNGS', title: 'Alveolar Diffusion', species: 'human', description: 'Oxygen crosses alveolar capillary membrane.', unlocked: false, icon: '🫁' },
  { id: 'DISCOVERY_MEMBRANE', title: 'Capillary Crossing', species: 'human', description: 'Oxygen diffuses into pulmonary blood vessel.', unlocked: false, icon: '🩸' },
  { id: 'DISCOVERY_HEART', title: 'The Engine Never Stops', species: 'human', description: 'Left heart chambers pump oxygenated blood into aorta.', unlocked: false, icon: '❤️' },
  { id: 'DISCOVERY_CIRCULATION', title: 'Branching Arteries', species: 'human', description: 'High pressure arterial branches distribute blood.', unlocked: false, icon: '🚗' },
  { id: 'DISCOVERY_CELLS', title: 'Cellular Delivery', species: 'human', description: 'Tissue cells absorb oxygen for mitochondria respiration.', unlocked: false, icon: '🧬' },
  { id: 'DISCOVERY_VEINS', title: 'The Return Highway', species: 'human', description: 'Systemic veins transport deoxygenated blood back to heart.', unlocked: false, icon: '🩸' },
  { id: 'DISCOVERY_HEART_RETURN', title: 'Right Heart Recirculation', species: 'human', description: 'Right atrium and ventricle pump blood to lungs.', unlocked: false, icon: '❤️' },
  { id: 'DISCOVERY_PULMONARY', title: 'Pulmonary Re-oxygenation', species: 'human', description: 'Pulmonary arteries re-enter lungs for fresh oxygen.', unlocked: false, icon: '🫁' },
  { id: 'DISCOVERY_FULL_SYSTEM', title: 'One Living Loop', species: 'human', description: 'All 11 anatomical stages operate as one connected system.', unlocked: false, icon: '🔄' },
];

const CycleContext = createContext<CycleContextType | undefined>(undefined);

export const CycleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [activeSpecies, setActiveSpecies] = useState<SpeciesId>('human');
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [followParticle, setFollowParticle] = useState<boolean>(true);
  const [showInvisible, setShowInvisible] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [reduceMotion, setReduceMotion] = useState<boolean>(false);
  const [autoExperience, setAutoExperience] = useState<boolean>(false);
  const [simSpeed, setSimSpeed] = useState<number>(1.0);
  const [discoveries, setDiscoveries] = useState<Discovery[]>(INITIAL_DISCOVERIES);
  const [latestUnlocked, setLatestUnlocked] = useState<Discovery | null>(null);
  const [lifeParticlePos, setLifeParticlePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const currentStage = STAGES_LIST[currentStageIndex] || STAGES_LIST[0];

  const unlockDiscovery = useCallback((id: string) => {
    setDiscoveries((prev) => {
      const idx = prev.findIndex((d) => d.id === id);
      if (idx !== -1 && !prev[idx].unlocked) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], unlocked: true };
        setLatestUnlocked(updated[idx]);
        audioEngine.playUnlockChime();
        return updated;
      }
      return prev;
    });
  }, []);

  const clearLatestUnlocked = () => setLatestUnlocked(null);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
    audioEngine.playClick();
  };

  const toggleSound = () => {
    const nextMuted = !soundMuted;
    setSoundMuted(nextMuted);
    audioEngine.setMuted(nextMuted);
    audioEngine.playClick();
  };

  const jumpToStage = useCallback((index: number) => {
    const safeIdx = (index + STAGES_LIST.length) % STAGES_LIST.length;
    setCurrentStageIndex(safeIdx);
    const stage = STAGES_LIST[safeIdx];
    if (stage) {
      unlockDiscovery(stage.discoveryKey);
    }
  }, [unlockDiscovery]);

  const nextStage = useCallback(() => {
    jumpToStage(currentStageIndex + 1);
  }, [currentStageIndex, jumpToStage]);

  const prevStage = useCallback(() => {
    jumpToStage(currentStageIndex - 1);
  }, [currentStageIndex, jumpToStage]);

  const restartCycle = useCallback(() => {
    setCurrentStageIndex(0);
    setIsPlaying(true);
    unlockDiscovery('DISCOVERY_BREATH');
  }, [unlockDiscovery]);

  // Auto experience timer effect (Continuous Infinite Loop)
  useEffect(() => {
    if (!autoExperience || !isPlaying || viewMode !== 'continuous-cycle') return;

    const timer = setTimeout(() => {
      jumpToStage((currentStageIndex + 1) % STAGES_LIST.length);
    }, (currentStage.durationSec || 6) * (1 / simSpeed) * 1000);

    return () => clearTimeout(timer);
  }, [autoExperience, isPlaying, currentStageIndex, currentStage, viewMode, jumpToStage, simSpeed]);

  return (
    <CycleContext.Provider
      value={{
        viewMode,
        setViewMode,
        activeSpecies,
        setActiveSpecies,
        currentStageIndex,
        currentStage,
        isPlaying,
        setIsPlaying,
        togglePlay,
        followParticle,
        setFollowParticle,
        showInvisible,
        setShowInvisible,
        soundMuted,
        toggleSound,
        reduceMotion,
        setReduceMotion,
        autoExperience,
        setAutoExperience,
        simSpeed,
        setSimSpeed,
        discoveries,
        unlockDiscovery,
        nextStage,
        prevStage,
        jumpToStage,
        restartCycle,
        lifeParticlePos,
        setLifeParticlePos,
        latestUnlocked,
        clearLatestUnlocked,
      }}
    >
      {children}
    </CycleContext.Provider>
  );
};

export const useCycle = () => {
  const ctx = useContext(CycleContext);
  if (!ctx) throw new Error('useCycle must be used within CycleProvider');
  return ctx;
};
