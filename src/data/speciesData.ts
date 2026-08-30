import { SpeciesConfig } from '../types';

export const SPECIES_DATA: Record<string, SpeciesConfig> = {
  human: {
    id: 'human',
    name: 'Human',
    scientificName: 'Homo sapiens',
    tagline: 'A world of invisible interconnected systems.',
    environment: 'Terrestrial Chamber',
    accentColor: '#00f3ff',
    icon: '🧑',
    mechanismTitle: 'Alveolar Lungs & Closed Double-Loop Heart',
    mechanismDescription: 'Air enters lungs through negative pressure breathing. Millions of microscopic alveoli exchange O2 into a closed dual-loop circulatory engine.',
    stages: [
      { name: 'Breathing & Lungs', description: 'Diaphragm expands chest cavity drawing oxygen-rich air into 300 million alveoli.', flow: ['Inhale', 'Alveoli', 'Capillaries'] },
      { name: 'Cardiac Pump', description: 'Four-chambered muscular pump drives oxygenated blood through arterial networks at 70 bpm.', flow: ['Atrium', 'Ventricle', 'Aorta'] },
      { name: 'Neural Transmission', description: 'Electrochemical spikes propagate along myelinated nerve fibers at up to 120 meters per second.', flow: ['Brain', 'Spinal Cord', 'Peripheral'] }
    ]
  },
  fish: {
    id: 'fish',
    name: 'Fish',
    scientificName: 'Aquatic Organisms',
    tagline: 'The water around it is its air.',
    environment: 'Deep Hydrodynamic World',
    accentColor: '#00aeff',
    icon: '🐟',
    mechanismTitle: 'Counter-Current Gill Exchange',
    mechanismDescription: 'Water flows across delicate gill filaments in the opposite direction of blood flow, extracting up to 80% of dissolved oxygen from water.',
    stages: [
      { name: 'Buccal Pumping', description: 'Water enters mouth and is forced across vascularized gill arches.', flow: ['Mouth', 'Gill Arches', 'Water Exit'] },
      { name: 'Counter-Current Flow', description: 'Water and blood flow in opposing directions to maintain oxygen concentration gradient.', flow: ['High O2 Water', 'Filaments', 'Oxygenated Blood'] },
      { name: 'Single-Loop Circulation', description: 'Two-chambered heart pumps deoxygenated blood straight to gills then to body tissues.', flow: ['Heart', 'Gills', 'Systemic Circulation'] }
    ]
  },
  bird: {
    id: 'bird',
    name: 'Bird',
    scientificName: 'Aves',
    tagline: 'Flight demands continuous oxygen flow.',
    environment: 'Atmospheric Stratosphere',
    accentColor: '#a855f7',
    icon: '🦅',
    mechanismTitle: 'One-Way Continuous Air Sac Respiration',
    mechanismDescription: 'Birds use a system of anterior and posterior air sacs so fresh oxygenated air flows through rigid lungs in a single direction during both inhale AND exhale!',
    stages: [
      { name: 'Inhale 1 -> Posterior Sacs', description: 'Air bypasses lungs directly into rear air sacs.', flow: ['Trachea', 'Posterior Sacs'] },
      { name: 'Exhale 1 -> Parabronchi', description: 'Air moves from posterior sacs into lung tubules where gas exchange occurs.', flow: ['Lung Tubules', 'Cross-Current Exchange'] },
      { name: 'Inhale 2 & Exhale 2 -> Exit', description: 'Used air moves into anterior sacs and exits without mixing with new incoming air.', flow: ['Anterior Sacs', 'Trachea', 'Exit'] }
    ]
  },
  frog: {
    id: 'frog',
    name: 'Frog',
    scientificName: 'Amphibia',
    tagline: 'Breathing has more than one path.',
    environment: 'Futuristic Wetland',
    accentColor: '#10b981',
    icon: '🐸',
    mechanismTitle: 'Dual Respiration (Cutaneous + Positive Pressure Lungs)',
    mechanismDescription: 'Frogs absorb oxygen directly through moist skin when submerged, and use buccal swallowing to push air into simple lungs on land.',
    stages: [
      { name: 'Cutaneous Absorption', description: 'Dissolved oxygen passes directly through moist skin layers into superficial capillaries.', flow: ['Submerged Skin', 'Direct Capillary Absorption'] },
      { name: 'Buccal Force Breathing', description: 'Frog lowers floor of mouth to gulp air, then forces air down into lungs by contracting throat.', flow: ['Mouth Gulp', 'Positive Throat Pressure', 'Simple Lungs'] },
      { name: 'Three-Chambered Heart', description: 'Two atria and one ventricle flexibly direct blood to skin or lungs based on environment.', flow: ['Right Atrium', 'Single Ventricle', 'Skin/Lungs'] }
    ]
  },
  whale: {
    id: 'whale',
    name: 'Whale',
    scientificName: 'Cetacea',
    tagline: 'The dive begins with a single breath.',
    environment: 'Abyssal Ocean Depth',
    accentColor: '#3b82f6',
    icon: '🐋',
    mechanismTitle: 'Myoglobin Storage & Bradycardia Deep Diving',
    mechanismDescription: 'Whales store up to 90% of their oxygen inside muscle myoglobin rather than blood, while slowing heart rate down to 3 beats per minute during abyssal dives.',
    stages: [
      { name: 'Surface Blowhole Inhale', description: 'Exchanges 90% of lung air in a single massive blowhole burst.', flow: ['Surface Explosive Inhale', 'High Density Alveoli'] },
      { name: 'Myoglobin Oxygen Binding', description: 'Oxygen binds tightly to dark muscle tissue myoglobin proteins for long-term storage.', flow: ['Blood Transport', 'Myoglobin Storage'] },
      { name: 'Diving Reflex & Bradycardia', description: 'Heart rate drops to 4 bpm, constricting peripheral blood vessels to conserve oxygen for brain and heart.', flow: ['Bradycardia', 'Vasoconstriction', 'Deep Dive'] }
    ]
  },
  insect: {
    id: 'insect',
    name: 'Insect',
    scientificName: 'Hexapoda',
    tagline: 'A different way to move air without blood.',
    environment: 'Macro Microscopic World',
    accentColor: '#f59e0b',
    icon: '🐜',
    mechanismTitle: 'Direct Tracheal Tube Network Diffusion',
    mechanismDescription: 'Insects do not use red blood cells to transport oxygen! Instead, air enters lateral spiracles and travels directly to every cell through branching tracheal tubes.',
    stages: [
      { name: 'Spiracle Valves', description: 'Tiny muscular valves along thorax and abdomen open to allow ambient air entrance.', flow: ['Exterior Spiracle', 'Main Trachea'] },
      { name: 'Tracheolar Branching', description: 'Air channels branch into microscopically thin tracheoles filled with fluid.', flow: ['Tracheal Trunk', 'Fluid Tracheoles'] },
      { name: 'Direct Cellular Diffusion', description: 'Oxygen diffuses directly from air tubes into muscle fibers and organs without blood vessels.', flow: ['Fluid Interface', 'Direct Mitochondria Exchange'] }
    ]
  }
};
