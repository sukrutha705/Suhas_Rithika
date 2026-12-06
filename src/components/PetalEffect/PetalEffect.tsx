import React, { MutableRefObject, useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type FloralPhase = 'closed' | 'cascade' | 'reveal' | 'grand' | 'settle';

interface PetalEffectProps {
  phase: FloralPhase;
  openingProgress: MutableRefObject<number>;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  rotation: number;
  vr: number;
  flip: number;
  vFlip: number;
  swayPhase: number;
  swayAmp: number;
  alpha: number;
  color: string;
  accentColor: string;
  depth: number;
  shape: number;
  entryPhase: FloralPhase;
  active: boolean;
  revealAt: number;
}

const PHASE_ORDER: FloralPhase[] = ['closed', 'cascade', 'reveal', 'grand', 'settle'];
const PETAL_PALETTE = [
  { fill: '#E8CECA', accent: '#C99595' }, // dusty blush
  { fill: '#D9A7A7', accent: '#B97D83' }, // soft rose
  { fill: '#FAF4EA', accent: '#D9CBB3' }, // warm ivory
  { fill: '#EDE0C7', accent: '#C7AD80' }, // champagne
  { fill: '#E2B9B6', accent: '#BD8688' }, // antique rose
  { fill: '#D8C49E', accent: '#AA8955' }, // muted antique gold
];

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const random = (min: number, max: number) => min + Math.random() * (max - min);

function createPetal(index: number, entryPhase: FloralPhase, mobile: boolean, revealAt: number): Petal {
  const palette = PETAL_PALETTE[index % PETAL_PALETTE.length];
  const layerRoll = Math.random();
  const depth = layerRoll > 0.82 ? random(1.15, 1.72) : layerRoll > 0.32 ? random(0.78, 1.18) : random(0.42, 0.82);
  const sizeBase = mobile ? 8 : 10;
  const sizeRange = depth > 1.15 ? (mobile ? 24 : 38) : depth < 0.72 ? (mobile ? 12 : 18) : (mobile ? 18 : 28);
  return {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    size: sizeBase + Math.random() * sizeRange,
    aspect: random(0.58, 0.94),
    rotation: random(0, Math.PI * 2),
    vr: random(-0.028, 0.028),
    flip: random(0, Math.PI * 2),
    vFlip: random(0.022, 0.052),
    swayPhase: random(0, Math.PI * 2),
    swayAmp: random(0.3, 0.9) * depth,
    alpha: entryPhase === 'settle' ? 0.3 : random(depth > 1.15 ? 0.64 : 0.5, depth > 1.15 ? 0.92 : 0.82),
    color: palette.fill,
    accentColor: palette.accent,
    depth,
    shape: Math.random() < 0.07 ? 3 : Math.floor(Math.random() * 3),
    entryPhase,
    active: false,
    revealAt,
  };
}

function spawnPetal(petal: Petal, width: number, height: number, openingWave = false) {
  const revealAt = petal.revealAt;
  const sideSpawn = petal.entryPhase === 'settle'
    ? Math.random() < 0.9
    : openingWave
      ? revealAt < 0.18 || (revealAt > 0.42 && Math.random() < 0.65)
      : Math.random() < 0.64;
  const fromLeft = Math.random() < 0.5;
  const isSettle = petal.entryPhase === 'settle';
  const isOpeningWave = petal.entryPhase === 'cascade' || petal.entryPhase === 'grand';

  if (isSettle) {
    petal.x = fromLeft ? random(0, width * 0.13) : random(width * 0.87, width);
    petal.y = random(0, height);
    petal.vy = random(0.22, 0.62) * petal.depth;
    petal.vx = random(-0.2, 0.2);
  } else if (sideSpawn) {
    petal.x = fromLeft ? random(-petal.size * 1.4, width * 0.16) : random(width * 0.84, width + petal.size * 1.4);
    petal.y = openingWave
      ? random(-height * (revealAt > 0.75 ? 0.08 : 0.18), height * (revealAt < 0.18 ? 0.56 : 0.42))
      : random(-height * 0.34, -petal.size);
    const wind = random(0.25, isOpeningWave ? 2.2 : 0.65);
    petal.vx = fromLeft ? wind : -wind;
    petal.vy = random(petal.depth > 1.15 ? 1.8 : 0.75, petal.depth > 1.15 ? 4.4 : 2.6) * petal.depth;
  } else {
    petal.x = random(0, width);
    petal.y = openingWave
      ? random(-height * 0.22, height * (revealAt > 0.75 ? 0.52 : 0.36))
      : random(-height * 0.38, -petal.size);
    petal.vx = random(-1.25, 1.25);
    petal.vy = random(petal.depth > 1.15 ? 2.1 : 0.8, petal.depth > 1.15 ? 4.8 : 2.9) * petal.depth;
  }

  petal.swayPhase = random(0, Math.PI * 2);
  petal.rotation = random(0, Math.PI * 2);
}

function drawPetal(ctx: CanvasRenderingContext2D, petal: Petal, alpha: number) {
  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.rotation);
  const tilt = 0.3 + 0.7 * Math.abs(Math.cos(petal.flip));
  ctx.scale(1, tilt);
  ctx.globalAlpha = alpha;
  if (petal.depth > 1.52) ctx.filter = 'blur(1.5px)';

  const s = petal.size;
  const w = s * petal.aspect;
  ctx.fillStyle = petal.color;
  ctx.strokeStyle = petal.accentColor;
  ctx.lineWidth = Math.max(0.45, s * 0.025);

  if (petal.shape === 3) {
    // A small, quiet five-petal blossom among the falling rose petals.
    for (let i = 0; i < 5; i += 1) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / 5);
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.32, w * 0.3, s * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = '#E5D2A9';
    ctx.fill();
  } else {
    ctx.beginPath();
    if (petal.shape === 0) {
      ctx.moveTo(0, -s * 0.92);
      ctx.bezierCurveTo(w * 1.18, -s * 0.52, w * 1.02, s * 0.42, 0, s * 0.9);
      ctx.bezierCurveTo(-w * 1.02, s * 0.42, -w * 1.18, -s * 0.52, 0, -s * 0.92);
    } else if (petal.shape === 1) {
      ctx.moveTo(-w * 0.12, -s * 0.9);
      ctx.bezierCurveTo(w * 1.4, -s * 0.7, w * 1.15, s * 0.55, w * 0.08, s * 0.82);
      ctx.bezierCurveTo(-w * 1.28, s * 0.62, -w * 1.08, -s * 0.45, -w * 0.12, -s * 0.9);
    } else {
      ctx.moveTo(0, -s * 0.86);
      ctx.bezierCurveTo(w * 1.12, -s * 0.82, w * 1.15, s * 0.2, w * 0.42, s * 0.6);
      ctx.quadraticCurveTo(0, s * 1.02, -w * 0.42, s * 0.6);
      ctx.bezierCurveTo(-w * 1.15, s * 0.2, -w * 1.12, -s * 0.82, 0, -s * 0.86);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.56);
    ctx.quadraticCurveTo(w * 0.08, 0, 0, s * 0.57);
    ctx.strokeStyle = `${petal.accentColor}88`;
    ctx.stroke();
  }

  ctx.restore();
}

/** Multi-depth canvas cascade coordinated with the parchment's opening phases. */
export const PetalEffect: React.FC<PetalEffectProps> = ({ phase, openingProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<FloralPhase>(phase);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !ctx) return;

    const mobile = window.innerWidth < 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    const cores = navigator.hardwareConcurrency || 8;
    const constrained = cores <= 4;
    const narrowTablet = !mobile && window.innerWidth < 900;
    const counts = mobile
      ? { closed: 0, cascade: constrained ? 104 : 140, grand: constrained ? 36 : 50, settle: 6 }
      : narrowTablet
        ? { closed: 0, cascade: 196, grand: 76, settle: 8 }
        : constrained
          ? { closed: 0, cascade: 210, grand: 78, settle: 8 }
          : { closed: 0, cascade: 260, grand: 100, settle: 10 };
    const particles: Petal[] = [];
    let index = 0;
    for (const phaseName of PHASE_ORDER) {
      const count = phaseName === 'reveal' ? 0 : counts[phaseName];
      for (let i = 0; i < count; i += 1) {
        const revealAt = phaseName === 'cascade'
          ? 0.001 + (i / Math.max(count - 1, 1)) * 0.749
          : phaseName === 'grand'
            ? 0.74 + ((i + 1) / count) * 0.25
            : 1;
        particles.push(createPetal(index, phaseName, mobile, revealAt));
        index += 1;
      }
    }

    let width = 0;
    let height = 0;
    let animationId = 0;
    let lastFrame = 0;
    let lastPhase = phaseRef.current;
    let phaseStartedAt = performance.now();
    const startTime = phaseStartedAt;
    const frameInterval = mobile ? 1000 / 28 : 1000 / 32;
    let openingCompleteAt: number | null = null;

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      if (width && height) {
        const ratioX = nextWidth / width;
        const ratioY = nextHeight / height;
        for (const petal of particles) {
          if (petal.active) {
            petal.x *= ratioX;
            petal.y *= ratioY;
          }
        }
      }
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const activatePhase = (current: FloralPhase, now: number) => {
      for (const petal of particles) {
        const shouldActivate = current === 'settle' && petal.entryPhase === 'settle';
        if (!petal.active && shouldActivate) {
          petal.active = true;
          spawnPetal(petal, width, height, false);
        }
      }
      phaseStartedAt = now;
    };

    resize();
    activatePhase(phaseRef.current, startTime);
    window.addEventListener('resize', resize);

    const tick = (now: number) => {
      animationId = requestAnimationFrame(tick);
      if (now - lastFrame < frameInterval) return;
      lastFrame = now;

      const progress = clamp(openingProgress.current, 0, 1);
      let currentPhase = phaseRef.current;
      if (progress >= 1 && currentPhase !== 'settle') {
        currentPhase = 'settle';
        if (openingCompleteAt === null) {
          openingCompleteAt = now;
          phaseStartedAt = now;
        }
      }
      if (currentPhase !== lastPhase) {
        lastPhase = currentPhase;
        activatePhase(currentPhase, now);
      }

      if (progress > 0 && currentPhase !== 'settle') {
        for (const petal of particles) {
          if (!petal.active && petal.entryPhase !== 'settle' && petal.revealAt <= progress) {
            petal.active = true;
            spawnPetal(petal, width, height, true);
          }
        }
      }

      const phaseElapsed = now - phaseStartedAt;
      const settleProgress = currentPhase === 'settle' ? clamp(phaseElapsed / 2300, 0, 1) : 0;
      ctx.clearRect(0, 0, width, height);

      for (const petal of particles) {
        if (!petal.active) continue;

        petal.vx = petal.vx * 0.992 + Math.sin(petal.swayPhase) * 0.012;
        petal.vy = Math.min(petal.vy * 0.997 + 0.012 * petal.depth, petal.entryPhase === 'settle' ? 0.75 : 2.2 * petal.depth);
        petal.swayPhase += 0.024 + petal.depth * 0.008;
        petal.x += petal.vx + Math.sin(petal.swayPhase) * petal.swayAmp;
        petal.y += petal.vy;
        petal.rotation += petal.vr;
        petal.flip += petal.vFlip;

        if (petal.entryPhase === 'settle') {
          const edgeDistance = Math.min(petal.x, width - petal.x) / Math.max(width * 0.13, 1);
          const edgeAlpha = clamp(1.1 - edgeDistance, 0, 1);
          if (petal.y > height + petal.size || petal.x < -petal.size || petal.x > width + petal.size) {
            spawnPetal(petal, width, height, false);
          }
          drawPetal(ctx, petal, petal.alpha * 0.55 * edgeAlpha);
          continue;
        }

        if (petal.y > height + petal.size * 2 || petal.x < -petal.size * 2 || petal.x > width + petal.size * 2) {
          if (currentPhase === 'settle') {
            petal.active = false;
            continue;
          }
          spawnPetal(petal, width, height, false);
        }

        let alpha = petal.alpha;
        if (currentPhase === 'reveal' || currentPhase === 'grand' || currentPhase === 'settle') {
          const centerX = Math.abs(petal.x - width / 2) / (width / 2);
          const textTop = height * 0.26;
          const textBottom = height * 0.78;
          if (centerX < 0.44 && petal.y > textTop && petal.y < textBottom) {
            alpha *= currentPhase === 'settle' ? 0.06 : 0.1 + centerX * 0.32;
          }
        }
        if (currentPhase === 'settle') {
          alpha *= 1 - settleProgress * 0.96;
        }
        drawPetal(ctx, petal, alpha);
      }

      // Keep a handful of low-opacity edge petals gently drifting after the cascade.
      if (currentPhase === 'settle' && settleProgress > 0.96) {
        for (const petal of particles) {
          if (petal.entryPhase !== 'settle') petal.active = false;
        }
      }
    };

    animationId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
};
