export type SpeciesId = 'human' | 'fish' | 'bird' | 'frog' | 'whale' | 'insect';

export type StageId = 
  | 'BREATHING'
  | 'LUNGS'
  | 'OXYGEN_TRANSFER'
  | 'BLOODSTREAM'
  | 'HEART'
  | 'CIRCULATION'
  | 'BODY_CELLS'
  | 'CELL_ENERGY'
  | 'NERVES'
  | 'REGULATION'
  | 'FULL_BODY';

export type ViewMode = 
  | 'landing' 
  | 'continuous-cycle' 
  | 'life-atlas' 
  | 'comparison' 
  | 'same-need' 
  | 'final-life' 
  | 'presentation';

export interface StageInfo {
  id: StageId;
  title: string;
  subtitle: string;
  quote: string;
  durationSec: number;
  organName: string;
  nextStage: StageId;
  prevStage: StageId;
  discoveryKey: string;
  discoveryTitle: string;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  type: 'air' | 'oxygen' | 'rbc' | 'wbc' | 'nerve' | 'heat' | 'water' | 'tracheal' | 'life_particle';
  life?: number;
  maxLife?: number;
  progress?: number; // 0 to 1 along path
  pathIndex?: number;
}

export interface Discovery {
  id: string;
  title: string;
  species: SpeciesId;
  description: string;
  unlocked: boolean;
  icon: string;
}

export interface SpeciesConfig {
  id: SpeciesId;
  name: string;
  scientificName: string;
  tagline: string;
  environment: string;
  accentColor: string;
  icon: string;
  mechanismTitle: string;
  mechanismDescription: string;
  stages: {
    name: string;
    description: string;
    flow: string[];
  }[];
}
