'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const EXCLUDED_PREFIXES = [
  '/admin',
  '/club',
  '/mi-club',
  '/autorizaciones',
  '/inscripcion',
  '/acceso',
];

const STORAGE_KEY = 'cdv_christmas_fx_v1';

const LIGHT_COLORS = ['#ff3b3b', '#ffd166', '#22c55e', '#f8fafc'];

const LIGHT_BULBS = Array.from({ length: 32 }, (_, i) => ({
  x: Math.round(((i + 0.5) / 32) * 1440),
  y: i % 2 === 0 ? 18 : 26,
  color: LIGHT_COLORS[i % LIGHT_COLORS.length],
  delay: `${(i % 6) * 0.36}s`,
  duration: `${1.8 + (i % 3) * 0.55}s`,
}));

const PINE_CLUSTERS = Array.from({ length: 24 }, (_, i) => ({
  x: Math.round(((i + 0.5) / 24) * 1440),
  y: i % 2 === 0 ? 8 : 13,
}));

const SLEIGH_TRAIL = [
  { left: '-12px', top: '42%', size: 8, delay: '0s', color: '#fef08a' },
  { left: '-28px', top: '54%', size: 6, delay: '-0.25s', color: '#ffffff' },
  { left: '-46px', top: '48%', size: 9, delay: '-0.5s', color: '#fbbf24' },
  { left: '-62px', top: '60%', size: 5, delay: '-0.75s', color: '#fef9c3' },
  { left: '-80px', top: '50%', size: 7, delay: '-1.0s', color: '#ffffff' },
];

interface CanvasFlake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  opacity: number;
  layer: 0 | 1 | 2;
  crystal: boolean;
}

function drawCrystal(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = Math.max(0.7, r * 0.16);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(-r * 0.28, -r * 0.78);
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(r * 0.28, -r * 0.78);
    ctx.stroke();
    ctx.rotate(Math.PI / 3);
  }
  ctx.restore();
}

export default function ChristmasAtmosphere() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fxEnabled, setFxEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);

  const isExcluded = EXCLUDED_PREFIXES.some((prefix) => pathname?.startsWith(prefix));

  useEffect(() => {
    setMounted(true);
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'off') setFxEnabled(false);
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, []);

  const toggleFx = () => {
    setFxEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        // Ignorar errores de almacenamiento
      }
      return next;
    });
  };

  // Motor de nieve realista multicapa en <canvas> HTML5 (controlado por el toggle Navidad ON/OFF)
  useEffect(() => {
    if (!mounted || isExcluded || !fxEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = width < 640 ? 48 : 88;
    // PRNG determinista (LCG sin correlación entre X, Y y velocidad) para nieve orgánica
    let rngState = 20261223;
    const rand = () => {
      rngState = (Math.imul(rngState, 1664525) + 1013904223) >>> 0;
      return rngState / 0x100000000;
    };
    const flakes: CanvasFlake[] = Array.from({ length: count }, (_, i) => {
      const layer = (i % 3) as 0 | 1 | 2;
      const baseR = layer === 0 ? 1.5 + rand() * 1.4 : layer === 1 ? 2.6 + rand() * 2.0 : 4.2 + rand() * 3.0;
      return {
        x: rand() * width,
        y: rand() * height,
        r: baseR,
        speedY: layer === 0 ? 0.35 + rand() * 0.35 : layer === 1 ? 0.65 + rand() * 0.55 : 1.05 + rand() * 0.85,
        driftAmp: 12 + layer * 10 + rand() * 14,
        driftFreq: 0.004 + rand() * 0.008,
        phase: rand() * Math.PI * 2,
        opacity: layer === 0 ? 0.32 + rand() * 0.25 : layer === 1 ? 0.5 + rand() * 0.25 : 0.68 + rand() * 0.28,
        layer,
        crystal: layer === 2 && i % 2 === 0,
      };
    });

    let t = 0;
    const render = () => {
      if (document.hidden) {
        animId = window.requestAnimationFrame(render);
        return;
      }
      t += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        const swayX = Math.sin(t * f.driftFreq + f.phase) * (f.driftAmp * 0.03);
        f.x += swayX + (f.layer === 2 ? 0.18 : 0.08);

        if (f.y > height + 16) {
          f.y = -14;
          f.x = ((f.x + width * 0.37) % width + width) % width;
        }
        if (f.x > width + 16) f.x = -12;
        if (f.x < -16) f.x = width + 12;

        if (f.crystal) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${f.opacity.toFixed(2)})`;
          ctx.shadowColor = 'rgba(220, 240, 255, 0.7)';
          ctx.shadowBlur = 5;
          drawCrystal(ctx, f.x, f.y, f.r * 1.15);
        } else {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.6);
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity.toFixed(2)})`);
          grad.addColorStop(0.55, `rgba(235, 245, 255, ${(f.opacity * 0.55).toFixed(2)})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.shadowBlur = 0;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.shadowBlur = 0;
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mounted, isExcluded, fxEnabled]);

  if (isExcluded) return null;

  return (
    <>
      {/* Guirnalda frondosa de pino y luces cálidas bajo la cabecera fija */}
      {fxEnabled && (
        <div
          aria-hidden="true"
          className="fixed top-[116px] left-0 w-full h-10 pointer-events-none z-[46] overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 40"
            preserveAspectRatio="none"
            className="w-full h-full block drop-shadow-[0_4px_10px_rgba(0,0,0,0.75)]"
          >
            {/* Follaje de pino verde esmeralda */}
            {PINE_CLUSTERS.map((c, idx) => (
              <g key={`pine-${idx}`}>
                <ellipse
                  cx={c.x}
                  cy={c.y}
                  rx="42"
                  ry="11"
                  fill={idx % 2 === 0 ? '#0d4f2f' : '#145a32'}
                  fillOpacity="0.92"
                />
                <ellipse
                  cx={c.x - 14}
                  cy={c.y + 4}
                  rx="22"
                  ry="7"
                  fill="#196f3d"
                  fillOpacity="0.72"
                />
                <ellipse
                  cx={c.x + 14}
                  cy={c.y + 4}
                  rx="22"
                  ry="7"
                  fill="#117a65"
                  fillOpacity="0.58"
                />
                {/* Pequeñas bayas rojas o lazos dorados alternos */}
                {idx % 3 === 0 && (
                  <>
                    <circle cx={c.x - 4} cy={c.y + 4} r="2.6" fill="#e11d48" />
                    <circle cx={c.x + 2} cy={c.y + 6} r="2.4" fill="#e11d48" />
                    <circle cx={c.x - 1} cy={c.y + 1} r="2.2" fill="#fbbf24" />
                  </>
                )}
              </g>
            ))}

            {/* Cable ondulado */}
            <path
              d="M0 10 Q 30 28 60 10 T 120 10 T 180 10 T 240 10 T 300 10 T 360 10 T 420 10 T 480 10 T 540 10 T 600 10 T 660 10 T 720 10 T 780 10 T 840 10 T 900 10 T 960 10 T 1020 10 T 1080 10 T 1140 10 T 1200 10 T 1260 10 T 1320 10 T 1380 10 T 1440 10"
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.5"
            />

            {/* Bombillas con doble halo luminoso */}
            {LIGHT_BULBS.map((bulb, idx) => (
              <g key={`bulb-${idx}`}>
                <rect x={bulb.x - 1.5} y={bulb.y - 7} width="3" height="4" fill="#52525b" />
                <circle
                  cx={bulb.x}
                  cy={bulb.y}
                  r="8"
                  fill={bulb.color}
                  fillOpacity="0.22"
                  className="animate-christmas-twinkle"
                  style={{
                    transformOrigin: `${bulb.x}px ${bulb.y}px`,
                    animationDelay: bulb.delay,
                    animationDuration: bulb.duration,
                  }}
                />
                <circle
                  cx={bulb.x}
                  cy={bulb.y}
                  r="4.2"
                  fill={bulb.color}
                  className="animate-christmas-twinkle"
                  style={{
                    transformOrigin: `${bulb.x}px ${bulb.y}px`,
                    animationDelay: bulb.delay,
                    animationDuration: bulb.duration,
                    filter: `drop-shadow(0 0 8px ${bulb.color})`,
                  }}
                />
                <circle cx={bulb.x - 1.2} cy={bulb.y - 1.2} r="1.2" fill="#ffffff" fillOpacity="0.85" />
              </g>
            ))}
          </svg>
        </div>
      )}

      {/* Trineo de Papá Noel animado viajando por toda la web */}
      {fxEnabled && (
        <div
          aria-hidden="true"
          className="fixed top-[148px] sm:top-[152px] left-0 w-full h-[145px] pointer-events-none z-[47] overflow-hidden select-none"
        >
          <div className="animate-santa-sleigh relative inline-flex items-center">
            {/* Estela dorada y de nieve detrás del trineo */}
            {SLEIGH_TRAIL.map((dot, idx) => (
              <span
                key={`trail-${idx}`}
                className="animate-sleigh-trail absolute rounded-full pointer-events-none"
                style={{
                  left: dot.left,
                  top: dot.top,
                  width: `${dot.size}px`,
                  height: `${dot.size}px`,
                  background: dot.color,
                  boxShadow: `0 0 10px ${dot.color}`,
                  animationDelay: dot.delay,
                }}
              />
            ))}

            {/* Sprite PNG transparente generado con Nano Banana */}
            <img
              src="/images/navidad/santa-sleigh.png"
              alt=""
              width={420}
              height={145}
              className="w-[220px] sm:w-[310px] lg:w-[390px] h-auto object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.65)]"
            />
          </div>
        </div>
      )}

      {/* Adornos colgantes en esquinas superiores (solo escritorio xl+) */}
      {fxEnabled && (
        <>
          <div
            aria-hidden="true"
            className="hidden xl:block fixed top-[118px] left-1.5 z-[45] pointer-events-none select-none opacity-95"
          >
            <div className="animate-christmas-sway flex flex-col items-center">
              <div className="w-px h-8 bg-amber-300/70" />
              <svg width="28" height="36" viewBox="0 0 34 42" className="drop-shadow-[0_4px_12px_rgba(217,4,41,0.6)]">
                <rect x="13" y="0" width="8" height="6" rx="1" fill="#fbbf24" />
                <circle cx="17" cy="24" r="15" fill="#d90429" stroke="#fbbf24" strokeWidth="1.5" />
                <path d="M6 20 Q 17 28 28 20" fill="none" stroke="#fef08a" strokeWidth="1.8" strokeOpacity="0.88" />
                <circle cx="12" cy="17" r="3" fill="#ffffff" fillOpacity="0.35" />
                <circle cx="17" cy="29" r="1.6" fill="#fef08a" />
              </svg>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden xl:block fixed top-[118px] right-1.5 z-[45] pointer-events-none select-none opacity-95"
          >
            <div
              className="animate-christmas-sway flex flex-col items-center"
              style={{ animationDelay: '-1.8s' }}
            >
              <div className="w-px h-11 bg-amber-300/70" />
              <svg width="30" height="38" viewBox="0 0 34 42" className="drop-shadow-[0_4px_12px_rgba(251,191,36,0.6)]">
                <path
                  d="M17 2 L20.8 11.4 L31 12.3 L23.2 18.9 L25.6 29 L17 23.6 L8.4 29 L10.8 18.9 L3 12.3 L13.2 11.4 Z"
                  fill="#fbbf24"
                  stroke="#fef3c7"
                  strokeWidth="1.2"
                  className="animate-christmas-sparkle"
                  style={{ transformOrigin: '17px 16px' }}
                />
              </svg>
            </div>
          </div>
        </>
      )}

      {/* Nieve realista multicapa en <canvas> (no intercepta clics ni accesibilidad) */}
      {fxEnabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 w-full h-full pointer-events-none z-[44]"
        />
      )}

      {/* Control discreto para activar/pausar efectos navideños */}
      {mounted && (
        <button
          type="button"
          onClick={toggleFx}
          aria-pressed={fxEnabled}
          aria-label={fxEnabled ? 'Pausar efectos navideños' : 'Activar efectos navideños'}
          title={fxEnabled ? 'Pausar nieve y trineo navideño' : 'Activar nieve y trineo navideño'}
          className="fixed bottom-4 left-4 z-[48] inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#131313]/90 hover:bg-[#1f1215] border border-amber-300/45 text-amber-100 text-[11px] font-label-md font-bold uppercase tracking-wider shadow-[0_6px_18px_rgba(0,0,0,0.65)] backdrop-blur-sm transition-colors cursor-pointer"
        >
          <span aria-hidden="true" className={fxEnabled ? 'animate-christmas-sparkle text-amber-300' : 'text-zinc-400'}>
            ❄
          </span>
          <span className="hidden sm:inline">{fxEnabled ? 'Navidad ON' : 'Navidad OFF'}</span>
        </button>
      )}
    </>
  );
}
