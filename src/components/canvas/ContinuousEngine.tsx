/**
 * LIFE FLOW — Main Canvas Rendering Engine
 *
 * Renders the anatomical body, particles, and camera transitions.
 * Camera system: smooth lerp between stage-specific anchors.
 * No sudden jumps. No random particles. No teleportation.
 */

import React, { useRef, useEffect, useCallback, useState } from 'react';
import { useCycle } from '../../context/CycleContext';
import {
  drawAnatomicalBody,
  drawStageAnnotation,
  HitTarget,
} from './AnatomyDrawers';
import {
  getStagePathPoint,
  getStagePath,
  drawAnatomicalParticle,
  drawParticleTrail,
  drawSecondaryParticles,
} from './ParticlePathEngine';

// Camera anchor for each stage
interface CameraAnchor {
  // Pan offset in body-space units
  panX: number;
  panY: number;
  // Zoom scale (1.0 = full body visible)
  zoom: number;
}

const STAGE_CAMERAS: CameraAnchor[] = [
  // 0: INHALATION — upper face / nose zone
  { panX: 20,  panY: -220, zoom: 2.4 },
  // 1: AIRWAYS — throat to mid-trachea
  { panX: 0,   panY: -165, zoom: 2.2 },
  // 2: LUNGS — chest overview
  { panX: -20, panY: -90,  zoom: 2.0 },
  // 3: O2 EXCHANGE — left lung alveoli  
  { panX: -40, panY: -65,  zoom: 2.8 },
  // 4: LEFT HEART — cardiac region
  { panX: -12, panY: -60,  zoom: 2.6 },
  // 5: ARTERIES — torso + descending aorta
  { panX: 12,  panY: 20,   zoom: 1.8 },
  // 6: BODY CELLS — lower torso / muscle
  { panX: 0,   panY: 195,  zoom: 2.8 },
  // 7: CO₂ VEINS — full torso return
  { panX: -10, panY: 60,   zoom: 1.8 },
  // 8: RIGHT HEART — cardiac region
  { panX: -8,  panY: -62,  zoom: 2.6 },
  // 9: PULMONARY — chest, left side
  { panX: -30, panY: -95,  zoom: 2.2 },
  // 10: EXHALATION — face / nose again
  { panX: 25,  panY: -230, zoom: 2.4 },
  // 11: FULL BODY
  { panX: 0,   panY: 0,    zoom: 1.0 },
];

interface OrganPopup {
  target: HitTarget;
  screenX: number;
  screenY: number;
}

export const ContinuousEngine: React.FC<{
  onOrganClick?: (popup: OrganPopup | null) => void;
}> = ({ onOrganClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const {
    currentStageIndex,
    isPlaying,
    simSpeed,
    followParticle,
    setLifeParticlePos,
    jumpToStage,
  } = useCycle();

  // Camera state (lerped each frame)
  const cameraRef = useRef<{ panX: number; panY: number; zoom: number }>({
    panX: 0, panY: 0, zoom: 1.0,
  });

  // Particle progress (0..1 along current stage path)
  const particleProgressRef = useRef<number>(0);

  // Global time
  const tRef = useRef<number>(0);

  // Hit targets from latest render
  const hitTargetsRef = useRef<HitTarget[]>([]);

  // Animation frame ref
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number>(performance.now());

  // ------------------------------------------------------------------
  // Canvas click handler — organ detection
  // ------------------------------------------------------------------
  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const cx = cameraRef.current;
    const scale = Math.min(canvas.width, canvas.height) / 750;
    const totalScale = scale * cx.zoom;

    // Convert screen coords to body-space coords
    const bodyX = (e.clientX - rect.left - canvas.width / 2) / totalScale + cx.panX;
    const bodyY = (e.clientY - rect.top - canvas.height / 2) / totalScale + cx.panY;

    // Check hit targets
    const hit = hitTargetsRef.current.find((t) => {
      const dx = bodyX - t.cx;
      const dy = bodyY - t.cy;
      return Math.sqrt(dx * dx + dy * dy) <= t.r * 1.4;
    });

    if (hit) {
      jumpToStage(hit.stageIndex);
      onOrganClick?.({
        target: hit,
        screenX: e.clientX,
        screenY: e.clientY,
      });
    } else {
      onOrganClick?.(null);
    }
  }, [jumpToStage, onOrganClick]);

  // ------------------------------------------------------------------
  // Draw scientific grid background
  // ------------------------------------------------------------------
  const drawBackground = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    // Deep navy-black gradient background
    const bg = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, Math.max(w, h) * 0.8);
    bg.addColorStop(0, '#070c1a');
    bg.addColorStop(0.5, '#050810');
    bg.addColorStop(1, '#030507');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Very faint scientific grid
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.04)';
    ctx.lineWidth = 0.5;
    const gridSize = 40;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.restore();

    // Subtle radial glow behind the human
    const bodyGlow = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, 300);
    bodyGlow.addColorStop(0, 'rgba(0, 60, 120, 0.15)');
    bodyGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bodyGlow;
    ctx.fillRect(0, 0, w, h);
  }, []);

  // ------------------------------------------------------------------
  // Main render loop
  // ------------------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const render = (now: number) => {
      const rawDelta = (now - lastFrameRef.current) / 1000;
      lastFrameRef.current = now;
      const delta = Math.min(rawDelta, 0.05); // cap at 50ms to prevent big jumps

      // Resize canvas to full window
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      const w = canvas.width;
      const h = canvas.height;

      // Advance time and particle progress
      if (isPlaying) {
        tRef.current += delta * simSpeed;
        particleProgressRef.current = (particleProgressRef.current + delta * simSpeed * 0.18) % 1;
      }

      // Camera lerp toward target
      const targetCam = STAGE_CAMERAS[Math.min(currentStageIndex, STAGE_CAMERAS.length - 1)];
      const lerpSpeed = 0.06; // smooth, never jumpy
      cameraRef.current.panX += (targetCam.panX - cameraRef.current.panX) * lerpSpeed;
      cameraRef.current.panY += (targetCam.panY - cameraRef.current.panY) * lerpSpeed;
      cameraRef.current.zoom += (targetCam.zoom - cameraRef.current.zoom) * lerpSpeed;

      // -----------------------------------------------
      // DRAW BACKGROUND
      // -----------------------------------------------
      drawBackground(ctx, w, h);

      // -----------------------------------------------
      // APPLY CAMERA TRANSFORM
      // -----------------------------------------------
      ctx.save();
      const scale = Math.min(w, h) / 750;
      const totalScale = scale * cameraRef.current.zoom;
      ctx.translate(w / 2, h / 2);
      ctx.scale(totalScale, totalScale);
      ctx.translate(-cameraRef.current.panX, -cameraRef.current.panY);

      // -----------------------------------------------
      // DRAW ANATOMICAL HUMAN BODY
      // -----------------------------------------------
      const breathPhase = Math.sin(tRef.current * 2.5) * 0.5 + 0.5;
      const cardiacPhase = Math.abs(Math.sin(tRef.current * 5.5));

      const targets = drawAnatomicalBody(
        ctx,
        currentStageIndex,
        breathPhase,
        cardiacPhase,
        tRef.current
      );
      hitTargetsRef.current = targets;

      // -----------------------------------------------
      // DRAW STAGE ANNOTATION LABEL
      // -----------------------------------------------
      drawStageAnnotation(ctx, currentStageIndex, tRef.current);

      // -----------------------------------------------
      // DRAW SECONDARY PARTICLES (stream)
      // -----------------------------------------------
      drawSecondaryParticles(ctx, currentStageIndex, particleProgressRef.current);

      // -----------------------------------------------
      // DRAW MOTION TRAIL behind lead particle
      // -----------------------------------------------
      const stagePath = getStagePath(currentStageIndex);
      drawParticleTrail(
        ctx,
        currentStageIndex,
        particleProgressRef.current,
        stagePath.trailColor.replace('0.3)', '0.4)')
      );

      // -----------------------------------------------
      // DRAW LEAD (followed) PARTICLE
      // -----------------------------------------------
      const leadPt = getStagePathPoint(currentStageIndex, particleProgressRef.current);
      drawAnatomicalParticle(
        ctx, leadPt.x, leadPt.y, stagePath.particleType, true, particleProgressRef.current
      );

      // Update external state for HUD display
      setLifeParticlePos({ x: Math.round(leadPt.x), y: Math.round(leadPt.y) });

      // Draw "FOLLOWING" label near lead particle
      ctx.save();
      ctx.font = 'bold 7px "JetBrains Mono", monospace';
      ctx.fillStyle = '#00d4ff';
      ctx.shadowColor = '#00d4ff';
      ctx.shadowBlur = 6;
      ctx.fillText('● FOLLOWING', leadPt.x + 10, leadPt.y - 4);
      ctx.restore();

      ctx.restore(); // end camera transform

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [currentStageIndex, isPlaying, simSpeed, followParticle, setLifeParticlePos, drawBackground]);

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      className="fixed inset-0 w-full h-full cursor-crosshair"
      style={{ display: 'block' }}
    />
  );
};
