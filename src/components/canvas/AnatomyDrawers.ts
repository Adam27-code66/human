/**
 * LIFE FLOW — Premium Anatomical Body Renderer
 *
 * Draws a medically recognizable, semi-transparent human body.
 * All geometry is in "body space" coordinates with:
 *   - 0,0 at the navel (vertical center of mass)
 *   - Units in "body units" where full height ≈ 700bu
 *   - Head top ≈ y=-340, feet ≈ y=360
 *
 * The caller applies ctx translate + scale before invoking.
 */

export interface HitTarget {
  id: string;
  label: string;
  cx: number;
  cy: number;
  r: number;
  stageIndex: number;
  description: string;
  importance: string;
}

// ------------------------------------------------------------------
// Entry point — draw the full anatomical body
// ------------------------------------------------------------------
export function drawAnatomicalBody(
  ctx: CanvasRenderingContext2D,
  stageIndex: number,
  breathPhase: number,   // 0..1 (0=inhale peak, 1=exhale peak)
  cardiacPhase: number,  // 0..1 heartbeat phase
  t: number              // global time in seconds
): HitTarget[] {
  const targets: HitTarget[] = [];

  ctx.save();

  // Faint body glow backdrop
  const bgGlow = ctx.createRadialGradient(0, 0, 60, 0, 0, 280);
  bgGlow.addColorStop(0, 'rgba(0, 212, 255, 0.04)');
  bgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bgGlow;
  ctx.beginPath();
  ctx.ellipse(0, 0, 200, 320, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw layers back-to-front
  drawBodySilhouette(ctx);
  drawRibcage(ctx);
  drawTrachea(ctx, stageIndex);
  drawLungs(ctx, stageIndex, breathPhase);
  drawHeart(ctx, stageIndex, cardiacPhase);
  drawMajorVessels(ctx, stageIndex);
  drawBodyCells(ctx, stageIndex);
  drawHeadDetails(ctx, stageIndex);
  drawBodyOutline(ctx);

  // Register organ hit targets
  targets.push(
    { id: 'nose', label: 'NOSE', cx: 30, cy: -260, r: 22, stageIndex: 0,
      description: 'Air enters through the nostrils. The nasal cavity filters, warms, and humidifies incoming air.',
      importance: 'First point of contact between the outside world and your respiratory system.' },
    { id: 'trachea', label: 'TRACHEA', cx: 0, cy: -175, r: 20, stageIndex: 1,
      description: 'The windpipe carries filtered air from the throat down to the bronchi.',
      importance: 'Critical airway passage — 10–12 cm long tube reinforced with cartilage C-rings.' },
    { id: 'left-lung', label: 'LEFT LUNG', cx: -55, cy: -100, r: 40, stageIndex: 2,
      description: 'Spongy tissue containing 300 million alveoli for gas exchange.',
      importance: 'Provides the enormous surface area (70m²) needed for oxygen-CO2 exchange.' },
    { id: 'right-lung', label: 'RIGHT LUNG', cx: 55, cy: -100, r: 45, stageIndex: 2,
      description: 'Slightly larger than the left lung, has 3 lobes vs the left\'s 2.',
      importance: 'Together with the left lung, inflates and deflates ~20,000 times per day.' },
    { id: 'heart', label: 'HEART', cx: -15, cy: -60, r: 35, stageIndex: 4,
      description: '4-chamber muscular pump: Right side receives deoxygenated blood, Left side pumps oxygenated blood.',
      importance: 'Beats ~100,000 times per day, pumping 7,500 liters of blood.' },
    { id: 'aorta', label: 'AORTA', cx: 10, cy: -10, r: 20, stageIndex: 5,
      description: 'Largest artery in the body — carries oxygenated blood from the left ventricle to the body.',
      importance: 'Blood leaves at ~120mmHg pressure, reaching all tissues.' },
    { id: 'cells', label: 'MUSCLE CELLS', cx: 0, cy: 180, r: 35, stageIndex: 6,
      description: 'Skeletal muscle cells contain mitochondria that use O₂ + glucose to produce ATP energy.',
      importance: 'Each cell can contain thousands of mitochondria — the powerhouses of the body.' },
  );

  ctx.restore();
  return targets;
}

// ------------------------------------------------------------------
// Body Silhouette — semi-transparent skin layer
// ------------------------------------------------------------------
function drawBodySilhouette(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.beginPath();

  // Head
  ctx.arc(0, -280, 58, Math.PI, 0); // top arc
  ctx.bezierCurveTo(58, -252, 62, -240, 55, -225); // right cheek
  // Nose bump (right profile)
  ctx.bezierCurveTo(52, -220, 56, -215, 48, -210);
  // Mouth/chin
  ctx.bezierCurveTo(40, -205, 38, -198, 32, -192);
  // Neck right
  ctx.lineTo(28, -180);
  ctx.bezierCurveTo(32, -173, 36, -170, 42, -165);
  // Right shoulder
  ctx.bezierCurveTo(90, -162, 120, -145, 122, -100);
  // Right torso & arm
  ctx.bezierCurveTo(125, -60, 118, 20, 112, 60);
  ctx.bezierCurveTo(110, 90, 108, 120, 95, 140);
  // Right hip
  ctx.bezierCurveTo(85, 165, 75, 175, 72, 195);
  // Right thigh
  ctx.bezierCurveTo(70, 220, 68, 270, 55, 320);
  ctx.bezierCurveTo(50, 340, 48, 355, 30, 360);
  // Right foot
  ctx.bezierCurveTo(15, 362, -10, 362, -30, 360);
  // Left foot
  ctx.bezierCurveTo(-48, 355, -50, 340, -55, 320);
  // Left thigh
  ctx.bezierCurveTo(-68, 270, -70, 220, -72, 195);
  // Left hip
  ctx.bezierCurveTo(-75, 175, -85, 165, -95, 140);
  ctx.bezierCurveTo(-108, 120, -110, 90, -112, 60);
  ctx.bezierCurveTo(-118, 20, -125, -60, -122, -100);
  ctx.bezierCurveTo(-120, -145, -90, -162, -42, -165);
  // Neck left
  ctx.bezierCurveTo(-36, -170, -32, -173, -28, -180);
  ctx.lineTo(-32, -192);
  ctx.bezierCurveTo(-38, -198, -40, -205, -48, -210);
  ctx.bezierCurveTo(-56, -215, -52, -220, -55, -225);
  ctx.bezierCurveTo(-62, -240, -58, -252, -58, -280);
  ctx.closePath();

  // Skin fill — very dark, slightly warm
  const skinGrad = ctx.createLinearGradient(-120, -340, 120, 360);
  skinGrad.addColorStop(0, 'rgba(10, 20, 45, 0.70)');
  skinGrad.addColorStop(0.5, 'rgba(8, 16, 38, 0.80)');
  skinGrad.addColorStop(1, 'rgba(12, 20, 50, 0.70)');
  ctx.fillStyle = skinGrad;
  ctx.fill();

  ctx.restore();
}

// ------------------------------------------------------------------
// Body Outer Outline — crisp edge
// ------------------------------------------------------------------
function drawBodyOutline(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.beginPath();

  // Head
  ctx.arc(0, -280, 58, Math.PI, 0);
  ctx.bezierCurveTo(58, -252, 62, -240, 55, -225);
  ctx.bezierCurveTo(52, -220, 56, -215, 48, -210);
  ctx.bezierCurveTo(40, -205, 38, -198, 32, -192);
  ctx.lineTo(28, -180);
  ctx.bezierCurveTo(32, -173, 36, -170, 42, -165);
  ctx.bezierCurveTo(90, -162, 120, -145, 122, -100);
  ctx.bezierCurveTo(125, -60, 118, 20, 112, 60);
  ctx.bezierCurveTo(110, 90, 108, 120, 95, 140);
  ctx.bezierCurveTo(85, 165, 75, 175, 72, 195);
  ctx.bezierCurveTo(70, 220, 68, 270, 55, 320);
  ctx.bezierCurveTo(50, 340, 48, 355, 30, 360);
  ctx.bezierCurveTo(15, 362, -10, 362, -30, 360);
  ctx.bezierCurveTo(-48, 355, -50, 340, -55, 320);
  ctx.bezierCurveTo(-68, 270, -70, 220, -72, 195);
  ctx.bezierCurveTo(-75, 175, -85, 165, -95, 140);
  ctx.bezierCurveTo(-108, 120, -110, 90, -112, 60);
  ctx.bezierCurveTo(-118, 20, -125, -60, -122, -100);
  ctx.bezierCurveTo(-120, -145, -90, -162, -42, -165);
  ctx.bezierCurveTo(-36, -170, -32, -173, -28, -180);
  ctx.lineTo(-32, -192);
  ctx.bezierCurveTo(-38, -198, -40, -205, -48, -210);
  ctx.bezierCurveTo(-56, -215, -52, -220, -55, -225);
  ctx.bezierCurveTo(-62, -240, -58, -252, -58, -280);
  ctx.closePath();

  ctx.strokeStyle = 'rgba(0, 212, 255, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

// ------------------------------------------------------------------
// Head Details: Eyes, Nose, Mouth
// ------------------------------------------------------------------
// ------------------------------------------------------------------
// Head Details: Realistic Anatomical Face & Sculpted Nose Structure
// ------------------------------------------------------------------
function drawHeadDetails(ctx: CanvasRenderingContext2D, stageIndex: number) {
  ctx.save();

  const noseActive = stageIndex === 0 || stageIndex === 10;
  const cyanGlow = noseActive ? '#00f3ff' : 'rgba(0, 212, 255, 0.4)';

  ctx.shadowColor = cyanGlow;
  ctx.shadowBlur = noseActive ? 12 : 0;

  // 1. Nose Bridge & Profile Line
  ctx.beginPath();
  ctx.moveTo(10, -255); // Forehead / Glabella
  ctx.lineTo(18, -242); // Nasal bridge
  ctx.bezierCurveTo(28, -238, 36, -228, 34, -218); // Nose tip
  ctx.bezierCurveTo(32, -212, 24, -210, 18, -212); // Nostril base / Columella
  ctx.strokeStyle = noseActive ? '#00f3ff' : 'rgba(0, 212, 255, 0.55)';
  ctx.lineWidth = noseActive ? 2.5 : 1.5;
  ctx.stroke();

  // 2. Nostril Wing (Ala of Nose)
  ctx.beginPath();
  ctx.arc(24, -215, 6, -Math.PI * 0.4, Math.PI * 0.7);
  ctx.strokeStyle = noseActive ? '#00f3ff' : 'rgba(0, 212, 255, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 3. Highlighted Nostril Opening (Air Entrance Point)
  ctx.beginPath();
  ctx.ellipse(26, -211, 4.5, 3, 0.2, 0, Math.PI * 2);
  ctx.fillStyle = noseActive ? '#00f3ff' : 'rgba(0, 212, 255, 0.35)';
  ctx.fill();

  // 4. Nasal Cavity Channel Entry (Glow Tube)
  ctx.beginPath();
  ctx.moveTo(26, -211);
  ctx.quadraticCurveTo(12, -215, 6, -198);
  ctx.strokeStyle = noseActive ? 'rgba(0, 243, 255, 0.85)' : 'rgba(0, 212, 255, 0.25)';
  ctx.lineWidth = noseActive ? 4 : 2;
  ctx.stroke();

  // 5. Sculpted Upper & Lower Lips
  ctx.beginPath();
  ctx.moveTo(14, -204);
  ctx.bezierCurveTo(20, -203, 26, -205, 24, -200); // Upper lip
  ctx.bezierCurveTo(20, -196, 14, -197, 12, -196); // Lower lip
  ctx.strokeStyle = 'rgba(255, 180, 200, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 6. Jawline & Chin Outline
  ctx.beginPath();
  ctx.moveTo(12, -196);
  ctx.quadraticCurveTo(18, -188, 10, -182); // Chin contour
  ctx.quadraticCurveTo(-15, -180, -32, -192); // Jawline
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.25)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // 7. Anatomical Eyes & Eyelids
  [-16, 16].forEach((ex) => {
    ctx.beginPath();
    ctx.ellipse(ex, -252, 9, 5.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 212, 255, 0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Iris & Pupil
    ctx.beginPath();
    ctx.arc(ex, -252, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#00f3ff';
    ctx.shadowColor = '#00f3ff';
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Eyebrow Arch
    ctx.beginPath();
    ctx.quadraticCurveTo(ex, -263, ex + (ex > 0 ? 8 : -8), -260);
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // 8. Neck Lines
  ctx.beginPath();
  ctx.moveTo(-12, -182); ctx.lineTo(-12, -165);
  ctx.moveTo(12, -182); ctx.lineTo(12, -165);
  ctx.strokeStyle = 'rgba(0, 212, 255, 0.2)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();
}

// ------------------------------------------------------------------
// Ribcage
// ------------------------------------------------------------------
function drawRibcage(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.strokeStyle = 'rgba(140, 180, 220, 0.18)';
  ctx.lineWidth = 1.2;

  // Sternum
  ctx.beginPath();
  ctx.moveTo(0, -155);
  ctx.lineTo(0, -60);
  ctx.stroke();

  // Rib pairs
  const ribs = [
    { y: -148, rx: 50, ry: 12, angle: 0.12 },
    { y: -135, rx: 60, ry: 14, angle: 0.18 },
    { y: -120, rx: 68, ry: 16, angle: 0.22 },
    { y: -104, rx: 72, ry: 17, angle: 0.24 },
    { y: -88,  rx: 72, ry: 17, angle: 0.26 },
    { y: -72,  rx: 68, ry: 16, angle: 0.22 },
  ];

  ribs.forEach(({ y, rx, ry }) => {
    ctx.beginPath();
    ctx.ellipse(-8, y, rx, ry, 0.1, -Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(8, y, rx, ry, -0.1, 0, Math.PI);
    ctx.stroke();
  });

  ctx.restore();
}

// ------------------------------------------------------------------
// Trachea & Bronchi
// ------------------------------------------------------------------
function drawTrachea(ctx: CanvasRenderingContext2D, stageIndex: number) {
  ctx.save();

  const active = stageIndex === 0 || stageIndex === 1;
  const color = active ? '#00d4ff' : 'rgba(0, 212, 255, 0.45)';
  const glow = active ? 10 : 0;

  ctx.shadowColor = '#00d4ff';
  ctx.shadowBlur = glow;

  // Trachea tube
  ctx.strokeStyle = color;
  ctx.lineWidth = active ? 5 : 3.5;
  ctx.beginPath();
  ctx.moveTo(0, -200);  // below the throat
  ctx.lineTo(0, -140);  // top of bronchi
  ctx.stroke();

  // C-ring cartilages
  ctx.lineWidth = 1;
  ctx.strokeStyle = active ? 'rgba(200, 240, 255, 0.7)' : 'rgba(200, 240, 255, 0.3)';
  ctx.shadowBlur = 0;
  for (let y = -198; y > -145; y -= 11) {
    ctx.beginPath();
    ctx.arc(0, y, 6, -Math.PI * 0.75, Math.PI * 0.75);
    ctx.stroke();
  }

  // Bronchi split
  ctx.shadowBlur = glow * 0.6;
  ctx.shadowColor = '#00d4ff';
  ctx.lineWidth = active ? 4 : 3;
  ctx.strokeStyle = color;

  // Right main bronchus
  ctx.beginPath();
  ctx.moveTo(0, -140);
  ctx.bezierCurveTo(15, -138, 35, -132, 55, -128);
  ctx.stroke();

  // Left main bronchus
  ctx.beginPath();
  ctx.moveTo(0, -140);
  ctx.bezierCurveTo(-15, -138, -35, -132, -50, -128);
  ctx.stroke();

  // Secondary bronchioles (finer)
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = active ? 'rgba(0, 212, 255, 0.65)' : 'rgba(0, 212, 255, 0.25)';
  ctx.shadowBlur = 0;

  // Right side
  ctx.beginPath(); ctx.moveTo(55, -128); ctx.bezierCurveTo(65, -118, 72, -105, 68, -90); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(55, -128); ctx.bezierCurveTo(62, -122, 72, -130, 76, -145); ctx.stroke();

  // Left side
  ctx.beginPath(); ctx.moveTo(-50, -128); ctx.bezierCurveTo(-60, -118, -68, -105, -64, -90); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, -128); ctx.bezierCurveTo(-58, -122, -68, -130, -72, -145); ctx.stroke();

  ctx.restore();
}

// ------------------------------------------------------------------
// Lungs
// ------------------------------------------------------------------
function drawLungs(ctx: CanvasRenderingContext2D, stageIndex: number, breathPhase: number) {
  ctx.save();

  const active = stageIndex >= 2 && stageIndex <= 3;
  const expand = 1 + breathPhase * 0.05;

  ctx.scale(1, expand);

  // RIGHT LUNG (3 lobes)
  const rightActive = active;
  const rightColor = rightActive ? 'rgba(0, 212, 255, 0.22)' : 'rgba(0, 212, 255, 0.08)';
  const rightBorder = rightActive ? 'rgba(0, 212, 255, 0.8)' : 'rgba(0, 212, 255, 0.35)';

  ctx.shadowColor = '#00d4ff';
  ctx.shadowBlur = rightActive ? 12 : 0;

  ctx.beginPath();
  ctx.moveTo(10, -145);
  ctx.bezierCurveTo(40, -150, 88, -138, 92, -100);
  ctx.bezierCurveTo(96, -62, 90, -30, 82, 5);
  ctx.bezierCurveTo(76, 25, 60, 35, 42, 32);
  ctx.bezierCurveTo(22, 29, 8, 10, 5, -10);
  ctx.closePath();
  ctx.fillStyle = rightColor;
  ctx.fill();
  ctx.strokeStyle = rightBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // LEFT LUNG (2 lobes)
  const leftColor = active ? 'rgba(0, 180, 255, 0.22)' : 'rgba(0, 180, 255, 0.08)';
  const leftBorder = active ? 'rgba(0, 200, 255, 0.8)' : 'rgba(0, 200, 255, 0.35)';

  ctx.beginPath();
  ctx.moveTo(-10, -145);
  ctx.bezierCurveTo(-38, -150, -84, -138, -88, -100);
  ctx.bezierCurveTo(-92, -62, -86, -30, -78, 5);
  ctx.bezierCurveTo(-72, 25, -55, 33, -40, 28);
  ctx.bezierCurveTo(-22, 22, -8, 5, -5, -15);
  ctx.closePath();
  ctx.fillStyle = leftColor;
  ctx.fill();
  ctx.strokeStyle = leftBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.shadowBlur = 0;

  // Internal lung texture — faint lobar fissures
  ctx.strokeStyle = active ? 'rgba(0, 212, 255, 0.3)' : 'rgba(0, 212, 255, 0.12)';
  ctx.lineWidth = 0.8;

  // Right horizontal fissure
  ctx.beginPath();
  ctx.moveTo(10, -80);
  ctx.bezierCurveTo(40, -78, 72, -75, 82, -70);
  ctx.stroke();

  // Right oblique fissure
  ctx.beginPath();
  ctx.moveTo(20, -145);
  ctx.bezierCurveTo(50, -120, 70, -90, 75, -40);
  ctx.stroke();

  // Left oblique fissure
  ctx.beginPath();
  ctx.moveTo(-18, -145);
  ctx.bezierCurveTo(-48, -120, -68, -90, -70, -40);
  ctx.stroke();

  ctx.restore();
}

// ------------------------------------------------------------------
// Heart (4-chamber anatomical)
// ------------------------------------------------------------------
function drawHeart(ctx: CanvasRenderingContext2D, stageIndex: number, cardiacPhase: number) {
  ctx.save();
  ctx.translate(-15, -58);

  const active = stageIndex === 4 || stageIndex === 8;
  const beat = 1 + cardiacPhase * (active ? 0.1 : 0.06);
  ctx.scale(beat, beat);

  ctx.shadowColor = '#ff3366';
  ctx.shadowBlur = active ? 18 : 6;

  // Overall heart shape
  ctx.beginPath();
  ctx.moveTo(0, 22);
  ctx.bezierCurveTo(-28, 10, -38, -18, -22, -30);
  ctx.bezierCurveTo(-10, -38, 0, -28, 0, -22);
  ctx.bezierCurveTo(0, -28, 10, -38, 22, -30);
  ctx.bezierCurveTo(38, -18, 28, 10, 0, 22);
  ctx.closePath();

  const heartFill = ctx.createRadialGradient(-5, -10, 2, -5, -10, 36);
  heartFill.addColorStop(0, active ? 'rgba(255, 80, 120, 0.40)' : 'rgba(220, 50, 80, 0.25)');
  heartFill.addColorStop(1, active ? 'rgba(180, 20, 50, 0.30)' : 'rgba(160, 20, 40, 0.15)');
  ctx.fillStyle = heartFill;
  ctx.fill();
  ctx.strokeStyle = active ? '#ff3366' : '#c0294d';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Interventricular septum (vertical divider)
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.moveTo(2, -25);
  ctx.bezierCurveTo(4, 0, 2, 10, 0, 22);
  ctx.strokeStyle = active ? 'rgba(255, 180, 200, 0.5)' : 'rgba(255, 180, 200, 0.25)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Atrioventricular septum (horizontal divider)
  ctx.beginPath();
  ctx.moveTo(-28, -12);
  ctx.bezierCurveTo(-10, -10, 10, -10, 28, -12);
  ctx.stroke();

  // Chamber labels (tiny)
  ctx.shadowBlur = 0;
  const labelStyle = 'rgba(255, 200, 200, 0.55)';
  ctx.fillStyle = labelStyle;
  ctx.font = '5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('LA', -14, -18);
  ctx.fillText('RA', 14, -18);
  ctx.fillText('LV', -12, 10);
  ctx.fillText('RV', 12, 10);

  ctx.restore();
}

// ------------------------------------------------------------------
// Major Vessels (Aorta, Pulmonary, Vena Cava, Veins)
// ------------------------------------------------------------------
function drawMajorVessels(ctx: CanvasRenderingContext2D, stageIndex: number) {
  ctx.save();

  const arteryActive = stageIndex === 5;
  const veinActive = stageIndex === 7 || stageIndex === 8 || stageIndex === 9;

  // ARTERIES (crimson red)
  ctx.strokeStyle = arteryActive ? '#ff3366' : 'rgba(220, 60, 100, 0.55)';
  ctx.lineWidth = arteryActive ? 4 : 2.5;
  ctx.shadowColor = '#ff3366';
  ctx.shadowBlur = arteryActive ? 10 : 0;

  // Aorta arch
  ctx.beginPath();
  ctx.moveTo(-18, -80);
  ctx.bezierCurveTo(-20, -100, -5, -110, 10, -100);
  ctx.bezierCurveTo(22, -90, 22, -70, 18, -30);
  ctx.stroke();

  // Descending aorta
  ctx.beginPath();
  ctx.moveTo(18, -30);
  ctx.lineTo(18, 80);
  ctx.bezierCurveTo(18, 110, 22, 140, 28, 190);  // right iliac
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(18, 80);
  ctx.bezierCurveTo(10, 110, -5, 140, -14, 190);  // left iliac
  ctx.stroke();

  // Carotid arteries (to head)
  ctx.beginPath();
  ctx.moveTo(10, -100);
  ctx.bezierCurveTo(15, -130, 16, -160, 12, -200);
  ctx.lineWidth = arteryActive ? 2 : 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(8, -100);
  ctx.bezierCurveTo(2, -130, -4, -160, -6, -200);
  ctx.stroke();

  // VEINS (deep blue)
  ctx.strokeStyle = veinActive ? '#4080ff' : 'rgba(60, 100, 220, 0.55)';
  ctx.lineWidth = veinActive ? 4 : 2.5;
  ctx.shadowColor = '#4080ff';
  ctx.shadowBlur = veinActive ? 10 : 0;

  // Superior Vena Cava
  ctx.beginPath();
  ctx.moveTo(-24, -130);
  ctx.bezierCurveTo(-24, -110, -22, -95, -20, -82);
  ctx.stroke();

  // Inferior Vena Cava
  ctx.beginPath();
  ctx.moveTo(-20, -82);
  ctx.lineTo(-22, 80);
  ctx.bezierCurveTo(-22, 110, -25, 140, -30, 190);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-22, 80);
  ctx.bezierCurveTo(-14, 110, -2, 140, 5, 190);
  ctx.stroke();

  // Pulmonary arteries (right heart to lungs)
  ctx.strokeStyle = veinActive ? '#5090ff' : 'rgba(80, 120, 240, 0.45)';
  ctx.lineWidth = 1.8;
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.moveTo(-15, -68);
  ctx.bezierCurveTo(-30, -80, -52, -85, -60, -110);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-15, -68);
  ctx.bezierCurveTo(-5, -80, 40, -82, 50, -110);
  ctx.stroke();

  // Pulmonary veins (lungs to left heart)
  ctx.strokeStyle = arteryActive ? 'rgba(255, 80, 130, 0.5)' : 'rgba(200, 60, 100, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-12, -60);
  ctx.bezierCurveTo(-35, -70, -55, -80, -62, -100);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-12, -60);
  ctx.bezierCurveTo(22, -72, 40, -78, 48, -100);
  ctx.stroke();

  ctx.restore();
}

// ------------------------------------------------------------------
// Body Tissue Cells (bottom center — muscle region)
// ------------------------------------------------------------------
function drawBodyCells(ctx: CanvasRenderingContext2D, stageIndex: number) {
  ctx.save();

  const active = stageIndex === 6;
  ctx.shadowColor = '#00c9a7';
  ctx.shadowBlur = active ? 12 : 0;

  const positions = [
    [-25, 190], [0, 185], [25, 190],
    [-38, 210], [-12, 207], [14, 207], [38, 210],
  ];

  positions.forEach(([cx, cy]) => {
    // Cell membrane
    ctx.beginPath();
    ctx.ellipse(cx, cy, 14, 10, cx * 0.01, 0, Math.PI * 2);
    ctx.fillStyle = active ? 'rgba(0, 201, 167, 0.20)' : 'rgba(0, 201, 167, 0.08)';
    ctx.fill();
    ctx.strokeStyle = active ? '#00c9a7' : 'rgba(0, 201, 167, 0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Nucleus
    ctx.beginPath();
    ctx.ellipse(cx, cy, 4, 3, 0, 0, Math.PI * 2);
    ctx.fillStyle = active ? 'rgba(0, 201, 167, 0.5)' : 'rgba(0, 201, 167, 0.2)';
    ctx.fill();

    // Mitochondrion (small bean)
    ctx.beginPath();
    ctx.ellipse(cx + 7, cy - 2, 3.5, 2, 0.5, 0, Math.PI * 2);
    ctx.strokeStyle = active ? 'rgba(255, 179, 0, 0.8)' : 'rgba(255, 179, 0, 0.25)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  });

  ctx.restore();
}

// ------------------------------------------------------------------
// Stage-specific annotation label
// ------------------------------------------------------------------
export function drawStageAnnotation(
  ctx: CanvasRenderingContext2D,
  stageIndex: number,
  t: number
) {
  const annotations: Record<number, { text: string; sub?: string; cx: number; cy: number; color: string }> = {
    0:  { text: 'INHALATION', sub: 'OXYGEN ENTERS THROUGH NOSE', cx: 75, cy: -245, color: '#00d4ff' },
    1:  { text: 'TRACHEA AIRWAY', sub: 'WINDPIPE → BRONCHI', cx: 22, cy: -175, color: '#00d4ff' },
    2:  { text: 'LUNG ALVEOLI', sub: 'BRONCHIOLES → GAS EXCHANGE', cx: 100, cy: -120, color: '#00d4ff' },
    3:  { text: 'O₂ ENTERS BLOOD', sub: 'ALVEOLUS → CAPILLARY WALL', cx: 100, cy: -80, color: '#00c9a7' },
    4:  { text: 'HEART PUMP', sub: 'OXYGEN-RICH BLOOD → AORTA', cx: 35, cy: -68, color: '#ff3366' },
    5:  { text: 'SYSTEMIC CIRCULATION', sub: 'AORTA → ARTERIES → CAPILLARIES', cx: 30, cy: 10, color: '#ff3366' },
    6:  { text: 'CELLULAR ENERGY', sub: 'O₂ + GLUCOSE → ATP + CO₂', cx: 55, cy: 210, color: '#00c9a7' },
    7:  { text: 'CO₂ RETURN', sub: 'VEINS → HEART', cx: -110, cy: 100, color: '#4080ff' },
    8:  { text: 'RIGHT HEART', sub: 'RECIRCULATION → LUNGS', cx: 35, cy: -50, color: '#4080ff' },
    9:  { text: 'PULMONARY ARTERIES', sub: 'CO₂ BLOOD → LUNGS', cx: 60, cy: -110, color: '#4080ff' },
    10: { text: 'EXHALATION', sub: 'CO₂ LEAVES THROUGH NOSE', cx: 70, cy: -250, color: '#ffb300' },
  };

  const ann = annotations[stageIndex];
  if (!ann) return;

  ctx.save();

  const alpha = Math.min(1, (Math.sin(t * 0.5) * 0.1 + 0.9));

  // Main label
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.fillStyle = ann.color;
  ctx.shadowColor = ann.color;
  ctx.shadowBlur = 10;
  ctx.globalAlpha = alpha;
  ctx.fillText(ann.text, ann.cx, ann.cy);

  // Sub label
  if (ann.sub) {
    ctx.font = '8.5px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(200, 230, 255, 0.75)';
    ctx.shadowBlur = 0;
    ctx.fillText(ann.sub, ann.cx, ann.cy + 12);
  }

  ctx.restore();
}
