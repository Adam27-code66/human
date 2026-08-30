// Canvas graphics drawers for biological organs and systems

export function drawHumanSilhouette(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  glowOrgan: string | null = null,
  pulse: number = 0
) {
  ctx.save();
  const cx = w / 2;
  const cy = h / 2;
  const scale = Math.min(w, h) / 750;

  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Outer Grid & Energy Field
  ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
  ctx.lineWidth = 1;
  for (let r = 80; r <= 320; r += 80) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Futuristic Head
  ctx.beginPath();
  ctx.arc(0, -220, 45, 0, Math.PI * 2);
  ctx.fillStyle = glowOrgan === 'BRAIN' ? 'rgba(138, 43, 226, 0.25)' : 'rgba(0, 243, 255, 0.04)';
  ctx.fill();
  ctx.strokeStyle = glowOrgan === 'BRAIN' ? '#a855f7' : 'rgba(0, 243, 255, 0.4)';
  ctx.lineWidth = glowOrgan === 'BRAIN' ? 3 : 1.5;
  ctx.stroke();

  // Neck
  ctx.beginPath();
  ctx.moveTo(-15, -175);
  ctx.lineTo(-15, -150);
  ctx.lineTo(15, -150);
  ctx.lineTo(15, -175);
  ctx.stroke();

  // Torso / Chest Cavity
  ctx.beginPath();
  ctx.moveTo(-75, -140);
  ctx.lineTo(-95, -20);
  ctx.lineTo(-65, 120);
  ctx.lineTo(65, 120);
  ctx.lineTo(95, -20);
  ctx.lineTo(75, -140);
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 100, 200, 0.05)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 243, 255, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Draw Lungs Silhouette
  ctx.beginPath();
  ctx.ellipse(-30, -60, 25, 45, -0.1, 0, Math.PI * 2);
  ctx.ellipse(30, -60, 25, 45, 0.1, 0, Math.PI * 2);
  ctx.fillStyle = glowOrgan === 'LUNGS' ? `rgba(0, 243, 255, ${0.3 + pulse * 0.2})` : 'rgba(0, 243, 255, 0.1)';
  ctx.fill();
  ctx.strokeStyle = glowOrgan === 'LUNGS' ? '#00f3ff' : 'rgba(0, 243, 255, 0.3)';
  ctx.stroke();

  // Draw Heart Silhouette
  ctx.beginPath();
  ctx.arc(-8, -40, 18, 0, Math.PI * 2);
  ctx.fillStyle = glowOrgan === 'HEART' ? `rgba(255, 42, 95, ${0.4 + pulse * 0.3})` : 'rgba(255, 42, 95, 0.2)';
  ctx.fill();
  ctx.strokeStyle = '#ff2a5f';
  ctx.lineWidth = glowOrgan === 'HEART' ? 3 : 1.5;
  ctx.stroke();

  // Vascular Pathways in torso
  ctx.beginPath();
  ctx.moveTo(-8, -40);
  ctx.lineTo(-8, 80);
  ctx.lineTo(-45, 180);
  ctx.moveTo(-8, -40);
  ctx.lineTo(15, 80);
  ctx.lineTo(45, 180);
  ctx.strokeStyle = 'rgba(0, 243, 255, 0.3)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();
}

export function drawAlveoliLungs(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  breathProgress: number
) {
  ctx.save();
  const cx = w / 2;
  const cy = h / 2;

  // Expanding Lung Chambers
  const expansion = 1 + breathProgress * 0.08;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(expansion, expansion);

  // Left & Right Lung Lobes
  [-160, 160].forEach((sideX) => {
    ctx.beginPath();
    ctx.ellipse(sideX, -20, 120, 180, sideX > 0 ? 0.15 : -0.15, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 243, 255, 0.04)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Bronchial Tree Branches
    ctx.beginPath();
    ctx.moveTo(sideX * 0.2, -120);
    ctx.lineTo(sideX * 0.6, -40);
    ctx.lineTo(sideX * 0.8, 40);
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.5)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Alveoli Clusters (Grapes)
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const rx = sideX * 0.6 + Math.cos(angle) * 50;
      const ry = -20 + Math.sin(angle) * 60;

      ctx.beginPath();
      ctx.arc(rx, ry, 16, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 243, 255, 0.15)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 243, 255, 0.6)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  });

  ctx.restore();
  ctx.restore();
}

export function drawBloodstreamVessel(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number
) {
  ctx.save();

  // Vessel Wall Curves
  const topY = h * 0.25;
  const bottomY = h * 0.75;

  // Outer Vessel Glow
  const grad = ctx.createLinearGradient(0, topY, 0, bottomY);
  grad.addColorStop(0, 'rgba(255, 42, 95, 0.15)');
  grad.addColorStop(0.5, 'rgba(10, 15, 30, 0.9)');
  grad.addColorStop(1, 'rgba(255, 42, 95, 0.15)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Top Vessel Boundary Line
  ctx.beginPath();
  ctx.moveTo(0, topY);
  for (let x = 0; x <= w; x += 30) {
    const wave = Math.sin(x * 0.01 + time * 2) * 12;
    ctx.lineTo(x, topY + wave);
  }
  ctx.strokeStyle = '#ff2a5f';
  ctx.lineWidth = 4;
  ctx.shadowColor = '#ff2a5f';
  ctx.shadowBlur = 15;
  ctx.stroke();

  // Bottom Vessel Boundary Line
  ctx.beginPath();
  ctx.moveTo(0, bottomY);
  for (let x = 0; x <= w; x += 30) {
    const wave = Math.cos(x * 0.01 + time * 2) * 12;
    ctx.lineTo(x, bottomY + wave);
  }
  ctx.strokeStyle = '#ff2a5f';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.restore();
}

export function drawHeartChambers(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pulse: number
) {
  ctx.save();
  const cx = w / 2;
  const cy = h / 2;

  const scale = 1 + pulse * 0.06;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Heart Main Body Outline
  ctx.beginPath();
  ctx.moveTo(0, 140);
  ctx.bezierCurveTo(-140, 80, -180, -60, -80, -120);
  ctx.bezierCurveTo(-20, -160, 0, -100, 0, -80);
  ctx.bezierCurveTo(0, -100, 20, -160, 80, -120);
  ctx.bezierCurveTo(180, -60, 140, 80, 0, 140);
  ctx.fillStyle = `rgba(255, 42, 95, ${0.1 + pulse * 0.1})`;
  ctx.fill();
  ctx.strokeStyle = '#ff2a5f';
  ctx.lineWidth = 4;
  ctx.stroke();

  // 4 Chamber Dividers (Atria & Ventricles)
  ctx.beginPath();
  ctx.moveTo(0, -80);
  ctx.lineTo(0, 120);
  ctx.moveTo(-100, -10);
  ctx.lineTo(100, -10);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Valves
  [-40, 40].forEach((vx) => {
    ctx.beginPath();
    ctx.arc(vx, -10, 12, 0, Math.PI);
    ctx.strokeStyle = '#00f3ff';
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  ctx.restore();
}

export function drawNerveNetwork(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number
) {
  ctx.save();
  const cx = w / 2;
  const cy = h / 2;

  ctx.translate(cx, cy);

  // Central Brain Node
  ctx.beginPath();
  ctx.arc(0, -150, 40, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(138, 43, 226, 0.2)';
  ctx.fill();
  ctx.strokeStyle = '#a855f7';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#a855f7';
  ctx.shadowBlur = 20;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Axon Pathways
  const targets = [
    { x: -200, y: 150 },
    { x: -100, y: 200 },
    { x: 100, y: 200 },
    { x: 200, y: 150 },
  ];

  targets.forEach((target, idx) => {
    ctx.beginPath();
    ctx.moveTo(0, -110);
    ctx.quadraticCurveTo((target.x) / 2, 0, target.x, target.y);
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Synaptic Impulse Bolt
    const progress = ((time * 1.5 + idx * 0.25) % 1);
    const px = (1 - progress) * (1 - progress) * 0 + 2 * (1 - progress) * progress * (target.x / 2) + progress * progress * target.x;
    const py = (1 - progress) * (1 - progress) * (-110) + 2 * (1 - progress) * progress * 0 + progress * progress * target.y;

    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#00f3ff';
    ctx.shadowColor = '#00f3ff';
    ctx.shadowBlur = 15;
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  ctx.restore();
}
