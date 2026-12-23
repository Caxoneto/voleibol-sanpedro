'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { CLUB_INFO } from '@/lib/club-info';
import { useStreaming } from '@/lib/use-streaming';
import { formatDisplayDate } from '@/lib/date-utils';

export default function TopMarquee() {
  const { todayMatches, upcomingMatches, hydrated } = useStreaming();
  const [isPaused, setIsPaused] = useState(false);

  const nextPending = hydrated ? todayMatches[0] || upcomingMatches[0] : undefined;

  let nextMatchText = 'PARÓN NAVIDEÑO — ¡VOLVEMOS A LA PISTA EN ENERO 2027!';
  if (nextPending) {
    const formattedDate = formatDisplayDate(nextPending.dateStr);
    nextMatchText = `PRÓXIMO PARTIDO 2027: ${nextPending.homeTeam} vs. ${nextPending.awayTeam} — ${formattedDate} ${nextPending.timeStr}h (${nextPending.venue})`;
  }

  const marqueeItems = [
    'FELICES FIESTAS Y PRÓSPERO 2027 · C.D. VOLEIBOL SAN PEDRO',
    'YO VOLEY... ¿Y TÚ? ♡',
    nextMatchText,
    'GRACIAS A NUESTROS 28 EQUIPOS, FAMILIAS Y AFICIÓN',
    CLUB_INFO.socialHashtag.toUpperCase(),
  ];

  const effectivePaused = isPaused;

  return (
    <div
      className={`w-full h-9 bg-gradient-to-r from-[#a60320] via-primary-container to-[#a60320] text-white relative shadow-[0px_4px_16px_rgba(217,4,41,0.4)] z-50 flex items-center ${
        effectivePaused ? 'marquee-paused' : ''
      }`}
    >
      <div className="flex-1 overflow-hidden flex items-center min-w-0">
        <div
          className={`flex items-center whitespace-nowrap cursor-default ${
            effectivePaused ? 'px-4 overflow-x-auto no-scrollbar' : 'animate-marquee-smooth'
          }`}
        >
          <div className="flex items-center gap-8 whitespace-nowrap font-label-md text-label-md tracking-widest uppercase pr-8 font-semibold">
            {marqueeItems.map((item, idx) => (
              <span key={`m1-${idx}`} className="inline-flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`inline-block text-xs text-amber-200 ${
                    effectivePaused ? '' : 'animate-christmas-sparkle'
                  }`}
                >
                  ❄
                </span>
                <span>{item}</span>
                <span className="text-amber-200/80" aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
          {!effectivePaused && (
            <div
              aria-hidden="true"
              className="flex items-center gap-8 whitespace-nowrap font-label-md text-label-md tracking-widest uppercase pr-8 font-semibold"
            >
              {marqueeItems.map((item, idx) => (
                <span key={`m2-${idx}`} className="inline-flex items-center gap-3">
                  <span className="inline-block text-xs text-amber-200 animate-christmas-sparkle">❄</span>
                  <span>{item}</span>
                  <span className="text-amber-200/80">✦</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Control accesible de pausa/reanudación (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-pressed={effectivePaused}
        aria-label={effectivePaused ? 'Reanudar cinta informativa' : 'Pausar cinta informativa'}
        title={effectivePaused ? 'Reanudar cinta informativa' : 'Pausar cinta informativa'}
        className="shrink-0 mr-1.5 sm:mr-2.5 w-9 h-9 flex items-center justify-center rounded-none bg-black/35 hover:bg-black/55 border-l border-white/25 text-white transition-colors active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
      >
        {effectivePaused ? (
          <Play className="w-4 h-4 fill-current" aria-hidden="true" />
        ) : (
          <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
