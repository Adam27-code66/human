/**
 * LIFE FLOW — Anatomical Particle Path Engine
 *
 * Defines precise parametric paths through the body for each stage.
 * Coordinates match AnatomyDrawers.ts body-space (navel = 0,0).
 *
 * Each stage has:
 *   - A named PATH through the anatomy
 *   - Entry point and exit point
 *   - Particle TYPE and COLOR relevant to biological process
 */

export interface PathPoint {
  x: number;
  y: number;
}

export interface StagePath {
  points: PathPoint[];
  color: string;
  trailColor: string;
  particleType: 'air' | 'oxygen' | 'rbc_oxy' | 'rbc_deoxy' | 'co2';
  label: string;
}

// ------------------------------------------------------------------
// Cubic Bezier Interpolation
// ------------------------------------------------------------------
function cubicBezier(t: number, p0: PathPoint, p1: PathPoint, p2: PathPoint, p3: PathPoint): PathPoint {
  const u = 1 - t;
  return {
    x: u*u*u*p0.x + 3*u*u*t*p1.x + 3*u*t*t*p2.x + t*t*t*p3.x,
    y: u*u*u*p0.y + 3*u*u*t*p1.y + 3*u*t*t*p2.y + t*t*t*p3.y,
  };
}

// Catmull-Rom spline through waypoints
function catmullRom(points: PathPoint[], t: number): PathPoint {
  if (points.length < 2) return points[0] || { x: 0, y: 0 };

  const segments = points.length - 1;
  const seg = Math.min(Math.floor(t * segments), segments - 1);
  const u = (t * segments) - seg;

  const p0 = points[Math.max(seg - 1, 0)];
  const p1 = points[seg];
  const p2 = points[Math.min(seg + 1, points.length - 1)];
  const p3 = points[Math.min(seg + 2, points.length - 1)];

  return {
    x: 0.5 * (
      2*p1.x +
      (-p0.x + p2.x) * u +
      (2*p0.x - 5*p1.x + 4*p2.x - p3.x) * u*u +
      (-p0.x + 3*p1.x - 3*p2.x + p3.x) * u*u*u
    ),
    y: 0.5 * (
      2*p1.y +
      (-p0.y + p2.y) * u +
      (2*p0.y - 5*p1.y + 4*p2.y - p3.y) * u*u +
      (-p0.y + 3*p1.y - 3*p2.y + p3.y) * u*u*u
    ),
  };
}

// ------------------------------------------------------------------
// Stage Paths — Anatomically Correct Routes
// ------------------------------------------------------------------
const STAGE_PATHS: StagePath[] = [
  // STAGE 0: INHALATION — Air enters through nose, down trachea
  {
    color: 'rgba(140, 230, 255, 0.9)',
    trailColor: 'rgba(140, 230, 255, 0.3)',
    particleType: 'air',
    label: 'OXYGEN AIR',
    points: [
      { x: 65, y: -245 },   // outside nose (far right)
      { x: 50, y: -248 },   // approaching nostril
      { x: 32, y: -240 },   // entering nostril
      { x: 25, y: -232 },   // nasal cavity entrance
      { x: 18, y: -225 },   // nasal cavity
      { x: 12, y: -218 },   // posterior nares / pharynx
      { x: 6, y: -210 },    // nasopharynx
      { x: 2, y: -202 },    // oropharynx
      { x: 0, y: -195 },    // larynx / vocal cords
      { x: 0, y: -185 },    // top of trachea
      { x: 0, y: -168 },    // mid trachea
      { x: 0, y: -155 },    // lower trachea
      { x: 0, y: -145 },    // carina (bifurcation)
    ],
  },

  // STAGE 1: AIRWAYS — Down trachea and into bronchi
  {
    color: 'rgba(100, 220, 255, 0.9)',
    trailColor: 'rgba(100, 220, 255, 0.3)',
    particleType: 'air',
    label: 'TRACHEA → BRONCHI',
    points: [
      { x: 0, y: -145 },   // carina
      { x: -15, y: -138 }, // left main bronchus start
      { x: -32, y: -132 }, // left bronchus mid
      { x: -50, y: -128 }, // left main bronchus end
      { x: -60, y: -120 }, // left secondary bronchus
      { x: -65, y: -108 }, // left bronchiole
      { x: -68, y: -95 },  // deep bronchiole
    ],
  },

  // STAGE 2: LUNGS — Bronchioles to alveoli
  {
    color: 'rgba(0, 212, 255, 0.9)',
    trailColor: 'rgba(0, 212, 255, 0.3)',
    particleType: 'air',
    label: 'BRONCHIOLES → ALVEOLI',
    points: [
      { x: -68, y: -95 },
      { x: -70, y: -82 },
      { x: -68, y: -68 },
      { x: -65, y: -58 },
      { x: -62, y: -48 },   // alveolar sac
      { x: -60, y: -40 },   // alveolus center
    ],
  },

  // STAGE 3: O2 EXCHANGE — Alveolus → Capillary → Pulmonary vein → Left atrium
  {
    color: 'rgba(0, 255, 180, 0.9)',
    trailColor: 'rgba(0, 255, 180, 0.3)',
    particleType: 'oxygen',
    label: 'O₂ → BLOOD',
    points: [
      { x: -60, y: -40 },   // alveolus
      { x: -55, y: -42 },   // crossing wall
      { x: -48, y: -45 },   // capillary
      { x: -40, y: -50 },   // pulmonary capillary
      { x: -32, y: -55 },   // pulmonary vein
      { x: -24, y: -62 },   // left atrium entrance
      { x: -18, y: -70 },   // left atrium
    ],
  },

  // STAGE 4: LEFT HEART — Left atrium → Left ventricle → Aorta
  {
    color: 'rgba(255, 80, 130, 0.9)',
    trailColor: 'rgba(255, 80, 130, 0.3)',
    particleType: 'rbc_oxy',
    label: 'HEART PUMP → AORTA',
    points: [
      { x: -18, y: -70 },  // left atrium
      { x: -22, y: -62 },  // mitral valve
      { x: -20, y: -52 },  // left ventricle
      { x: -18, y: -42 },  // LV deep
      { x: -16, y: -36 },  // LV apex
      { x: -14, y: -30 },  // aortic valve
      { x: -8, y: -55 },   // ascending aorta
      { x: 2, y: -78 },    // aortic arch start
      { x: 10, y: -92 },   // aortic arch peak
      { x: 18, y: -82 },   // descending aorta start
      { x: 18, y: -60 },   // descending aorta
    ],
  },

  // STAGE 5: ARTERIES — Aorta → Major arteries → Capillary bed
  {
    color: 'rgba(255, 60, 100, 0.9)',
    trailColor: 'rgba(255, 60, 100, 0.3)',
    particleType: 'rbc_oxy',
    label: 'SYSTEMIC ARTERIES',
    points: [
      { x: 18, y: -60 },
      { x: 18, y: -30 },
      { x: 18, y: 0 },
      { x: 18, y: 30 },
      { x: 18, y: 60 },
      { x: 20, y: 100 },
      { x: 22, y: 140 },
      { x: 20, y: 165 },
      { x: 14, y: 183 }, // capillary approach
    ],
  },

  // STAGE 6: BODY CELLS — Capillary → Muscle cell energy production → CO₂
  {
    color: 'rgba(0, 201, 167, 0.9)',
    trailColor: 'rgba(0, 201, 167, 0.3)',
    particleType: 'oxygen',
    label: 'CELL → ATP + CO₂',
    points: [
      { x: 14, y: 183 },
      { x: 8, y: 188 },
      { x: 0, y: 190 },   // capillary to cell
      { x: -6, y: 193 },
      { x: -10, y: 198 }, // entering cell
      { x: -8, y: 205 },  // mitochondria zone
      { x: -4, y: 210 },  // energy production
      { x: 0, y: 208 },
      { x: 4, y: 205 },
      { x: -6, y: 200 },  // CO₂ being produced
      { x: -14, y: 194 }, // CO₂ exits cell
      { x: -20, y: 188 }, // back to capillary
    ],
  },

  // STAGE 7: CO₂ VEINS — Capillary → Veins → Inferior Vena Cava
  {
    color: 'rgba(80, 130, 255, 0.9)',
    trailColor: 'rgba(80, 130, 255, 0.3)',
    particleType: 'rbc_deoxy',
    label: 'CO₂ VEINS RETURN',
    points: [
      { x: -20, y: 188 },
      { x: -22, y: 160 },
      { x: -22, y: 130 },
      { x: -22, y: 100 },
      { x: -22, y: 70 },
      { x: -22, y: 40 },
      { x: -22, y: 10 },
      { x: -22, y: -20 },
      { x: -22, y: -50 },
      { x: -22, y: -70 },
      { x: -20, y: -82 }, // right atrium
    ],
  },

  // STAGE 8: RIGHT HEART — Right atrium → Right ventricle → Pulmonary artery
  {
    color: 'rgba(100, 150, 255, 0.9)',
    trailColor: 'rgba(100, 150, 255, 0.3)',
    particleType: 'rbc_deoxy',
    label: 'RIGHT HEART PUMP',
    points: [
      { x: -20, y: -82 },  // right atrium in
      { x: -14, y: -75 },  // tricuspid valve
      { x: -12, y: -65 },  // right ventricle
      { x: -10, y: -55 },
      { x: -12, y: -78 },  // pulmonic valve
      { x: -14, y: -90 },  // pulmonary artery start
      { x: -22, y: -100 },
      { x: -35, y: -108 }, // left pulmonary artery
    ],
  },

  // STAGE 9: PULMONARY RETURN — Pulmonary artery → Lungs (CO₂ in)
  {
    color: 'rgba(120, 160, 255, 0.9)',
    trailColor: 'rgba(120, 160, 255, 0.3)',
    particleType: 'rbc_deoxy',
    label: 'PULMONARY → LUNGS',
    points: [
      { x: -35, y: -108 },
      { x: -45, y: -112 },
      { x: -55, y: -115 },
      { x: -62, y: -108 },
      { x: -65, y: -95 },
      { x: -64, y: -82 },  // CO₂ reaching alveoli
      { x: -62, y: -68 },
      { x: -60, y: -55 },  // alveolus
    ],
  },

  // STAGE 10: EXHALATION — CO₂ from alveoli up trachea and out nose
  {
    color: 'rgba(255, 179, 0, 0.9)',
    trailColor: 'rgba(255, 179, 0, 0.3)',
    particleType: 'co2',
    label: 'CO₂ EXHALATION',
    points: [
      { x: -60, y: -55 },  // alveolus
      { x: -55, y: -80 },  // bronchiole
      { x: -50, y: -110 }, // bronchus
      { x: -25, y: -128 }, // main bronchus
      { x: 0, y: -140 },   // carina
      { x: 0, y: -155 },   // trachea
      { x: 0, y: -170 },
      { x: 0, y: -185 },
      { x: 0, y: -196 },   // larynx
      { x: 4, y: -204 },   // oropharynx
      { x: 10, y: -212 },  // nasopharynx
      { x: 18, y: -220 },  // nasal cavity
      { x: 25, y: -228 },  // nostril exit
      { x: 35, y: -235 },  // just outside nose
      { x: 50, y: -242 },  // exhaled into air
      { x: 68, y: -248 },  // dispersing in air
    ],
  },
];

// ------------------------------------------------------------------
// Get position along stage path (t = 0..1)
// ------------------------------------------------------------------
export function getStagePathPoint(stageIndex: number, t: number): PathPoint {
  const clampedIndex = Math.min(stageIndex, STAGE_PATHS.length - 1);
  const path = STAGE_PATHS[clampedIndex];
  const clamped = Math.max(0, Math.min(1, t));
  return catmullRom(path.points, clamped);
}

// ------------------------------------------------------------------
// Get stage path start/end points (for path trail rendering)
// ------------------------------------------------------------------
export function getStagePath(stageIndex: number): StagePath {
  const clampedIndex = Math.min(stageIndex, STAGE_PATHS.length - 1);
  return STAGE_PATHS[clampedIndex];
}

// ------------------------------------------------------------------
// Draw a crisp anatomical particle
// ------------------------------------------------------------------
export function drawAnatomicalParticle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  type: string,
  isLead: boolean,
  progress: number // 0..1 along path, for motion trail fading
) {
  ctx.save();

  const configs: Record<string, { radius: number; fill: string; glow: string; glowSize: number }> = {
    air:       { radius: 3.5, fill: 'rgba(180, 235, 255, 0.85)', glow: '#a0e8ff', glowSize: 6 },
    oxygen:    { radius: 3.5, fill: 'rgba(0, 230, 200, 0.90)',   glow: '#00c9a7', glowSize: 7 },
    rbc_oxy:   { radius: 4.0, fill: 'rgba(255, 80, 120, 0.90)',  glow: '#ff3366', glowSize: 8 },
    rbc_deoxy: { radius: 4.0, fill: 'rgba(60, 100, 220, 0.90)',  glow: '#4080ff', glowSize: 8 },
    co2:       { radius: 3.5, fill: 'rgba(255, 190, 50, 0.90)',  glow: '#ffb300', glowSize: 7 },
    life_particle: { radius: isLead ? 5.5 : 4, fill: '#ffffff', glow: '#00d4ff', glowSize: 12 },
  };

  const cfg = configs[type] || configs.air;

  if (isLead) {
    // Outer glow ring
    ctx.beginPath();
    ctx.arc(x, y, cfg.radius * 2.8, 0, Math.PI * 2);
    ctx.fillStyle = cfg.glow.replace(')', ', 0.12)').replace('rgb(', 'rgba(').replace('#', 'rgba(') + ')';
    ctx.fill();

    // Mid glow
    ctx.beginPath();
    ctx.arc(x, y, cfg.radius * 1.8, 0, Math.PI * 2);
    const midGrad = ctx.createRadialGradient(x, y, 0, x, y, cfg.radius * 1.8);
    midGrad.addColorStop(0, cfg.fill);
    midGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = midGrad;
    ctx.fill();

    // Core shadow
    ctx.shadowColor = cfg.glow;
    ctx.shadowBlur = cfg.glowSize;
  }

  // Solid core
  ctx.beginPath();
  ctx.arc(x, y, isLead ? cfg.radius : cfg.radius * 0.75, 0, Math.PI * 2);
  ctx.fillStyle = cfg.fill;
  ctx.fill();

  if (isLead) {
    // White highlight dot
    ctx.beginPath();
    ctx.arc(x - cfg.radius * 0.3, y - cfg.radius * 0.3, cfg.radius * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fill();
  }

  ctx.restore();
}

// ------------------------------------------------------------------
// Draw motion trail behind lead particle
// ------------------------------------------------------------------
export function drawParticleTrail(
  ctx: CanvasRenderingContext2D,
  stageIndex: number,
  currentT: number,
  color: string
) {
  ctx.save();

  const TRAIL_LENGTH = 0.18; // fraction of path
  const STEPS = 20;

  for (let i = 0; i < STEPS; i++) {
    const trailT = currentT - (i / STEPS) * TRAIL_LENGTH;
    if (trailT < 0) continue;

    const pt = getStagePathPoint(stageIndex, trailT);
    const alpha = (1 - i / STEPS) * 0.5;
    const r = 2.5 * (1 - i / STEPS);

    ctx.beginPath();
    ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    ctx.fillStyle = color.replace('0.9)', `${alpha})`);
    ctx.fill();
  }

  ctx.restore();
}

// ------------------------------------------------------------------
// Draw secondary "follower" particles at staggered positions
// ------------------------------------------------------------------
export function drawSecondaryParticles(
  ctx: CanvasRenderingContext2D,
  stageIndex: number,
  baseT: number
) {
  const path = getStagePath(stageIndex);
  const offsets = [0.12, 0.24, 0.38, 0.52, 0.68, 0.8, 0.92];

  offsets.forEach((offset) => {
    const t = (baseT + offset) % 1;
    const pt = getStagePathPoint(stageIndex, t);
    drawAnatomicalParticle(ctx, pt.x, pt.y, path.particleType, false, t);
  });
}
