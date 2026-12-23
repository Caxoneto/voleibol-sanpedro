import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin, Trophy } from 'lucide-react';
import { CLUB_INFO, CLUB_CATEGORIES_META, CLUB_TEAMS_META, getTeamColorTheme } from '@/lib/club-info';
import { INITIAL_ARTICLES } from '@/lib/public-content';
import { INITIAL_MATCHES } from '@/lib/data-store';
import { getFastFavbMatchesSnapshot } from '@/lib/favb-scraper';
import { formatMadridDate, formatMadridDateString, formatMadridTime } from '@/lib/date-utils';
import { calculateMatchScore } from '@/lib/volleyball-rules';
import { getTeamLogo } from '@/lib/team-logos';
import SponsorBanner from '@/components/SponsorBanner';
import HeroMatchesCarousel, { HeroCarouselMatchItem } from '@/components/HeroMatchesCarousel';
import HeroLiveBlock from '@/components/HeroLiveBlock';
import { isRestMatch } from '@/lib/match-utils';
import { getMatchRecordings, MatchRecordingsMap } from '@/lib/streaming-store';

export const revalidate = 30;

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default async function HomePage() {
  const syncedData = await getFastFavbMatchesSnapshot();
  const liveMap = new Map(syncedData.matches.map((m) => [m.id, m]));

  let recordings: MatchRecordingsMap = {};
  try {
    recordings = await getMatchRecordings();
  } catch {
    recordings = {};
  }

  const articles = [...INITIAL_ARTICLES]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 3);
  const categories = [...CLUB_CATEGORIES_META].sort((a, b) => a.order - b.order);
  const teams = CLUB_TEAMS_META;

  const teamMap = new Map(teams.map((t) => [t.id, t]));
  const catMap = new Map(categories.map((c) => [c.id, c]));
  const nowDate = new Date();
  const nowMs = nowDate.getTime();
  const todayStr = formatMadridDateString(nowDate);
  const yesterdayStr = formatMadridDateString(new Date(nowMs - 24 * 60 * 60 * 1000));
  const tomorrowStr = formatMadridDateString(new Date(nowMs + 24 * 60 * 60 * 1000));

  const seenMatchIds = new Set<string>();
  const mergedMatches = INITIAL_MATCHES.map((m) => {
    seenMatchIds.add(m.id);
    const live = liveMap.get(m.id);
    const videoUrl = recordings[m.id] || m.videoUrl;
    if (!live) return { ...m, videoUrl };
    const isDateUnconfirmed = Boolean(live.dateUnconfirmed || !live.matchDate);
    return {
      ...m,
      homeTeamName: live.homeTeam || m.homeTeamName,
      awayTeamName: live.awayTeam || m.awayTeamName,
      isClubHome: live.isClubHome ?? m.isClubHome,
      matchDate: isDateUnconfirmed ? '' : live.matchDate || m.matchDate,
      dateUnconfirmed: isDateUnconfirmed || undefined,
      timeUnconfirmed: live.timeUnconfirmed,
      venueName: live.venue || m.venueName,
      status: live.status,
      statusText: live.statusText ?? m.statusText,
      homeScore: live.homeScore ?? m.homeScore,
      awayScore: live.awayScore ?? m.awayScore,
      setScores: live.setScores && live.setScores.length > 0 ? live.setScores : m.setScores,
      currentSetScore: live.currentSetScore,
      videoUrl,
    };
  });

  // Incorporar también partidos presentes en el snapshot en vivo pero ausentes en el baseline estático
  for (const live of syncedData.matches) {
    if (seenMatchIds.has(live.id)) continue;
    seenMatchIds.add(live.id);
    const resolvedTeamId =
      live.teamId ||
      teams.find((t) => t.categoryId === live.categoryId)?.id ||
      'team-sf';
    const isDateUnconfirmed = Boolean(live.dateUnconfirmed || !live.matchDate);
    mergedMatches.push({
      id: live.id,
      teamId: resolvedTeamId,
      round: live.round,
      homeTeamName: live.homeTeam,
      awayTeamName: live.awayTeam,
      isClubHome: live.isClubHome,
      matchDate: isDateUnconfirmed ? '' : live.matchDate,
      dateUnconfirmed: isDateUnconfirmed || undefined,
      timeUnconfirmed: live.timeUnconfirmed,
      venueName: live.venue,
      status: live.status,
      statusText: live.statusText,
      homeScore: live.homeScore,
      awayScore: live.awayScore,
      setScores: live.setScores || [],
      currentSetScore: live.currentSetScore,
      videoUrl: recordings[live.id],
    });
  }

  const matches = mergedMatches.sort((a, b) => {
    const ta = a.dateUnconfirmed || !a.matchDate ? Number.POSITIVE_INFINITY : new Date(a.matchDate).getTime();
    const tb = b.dateUnconfirmed || !b.matchDate ? Number.POSITIVE_INFINITY : new Date(b.matchDate).getTime();
    return ta - tb;
  });

  // Seleccionar el partido destacado entre los partidos EN JUEGO (LIVE) o el PRÓXIMO pendiente (SCHEDULED) con fecha confirmada
  const pendingMatches = matches
    .filter((m) => {
      if (isRestMatch(m)) return false;
      if (m.status === 'LIVE') return true;
      if (m.status === 'SCHEDULED') {
        if (m.dateUnconfirmed || !m.matchDate) return false;
        const isPast12h = nowMs - new Date(m.matchDate).getTime() >= 12 * 60 * 60 * 1000;
        return !isPast12h;
      }
      return false;
    })
    .sort((a, b) => {
      if (a.status === 'LIVE' && b.status !== 'LIVE') return -1;
      if (b.status === 'LIVE' && a.status !== 'LIVE') return 1;
      const diff = new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime();
      if (diff !== 0) return diff;
      const catA = catMap.get(teamMap.get(a.teamId)?.categoryId || '')?.order ?? 99;
      const catB = catMap.get(teamMap.get(b.teamId)?.categoryId || '')?.order ?? 99;
      return catA - catB;
    });

  const featuredMatch = pendingMatches[0];
  const featuredTeam = featuredMatch ? teamMap.get(featuredMatch.teamId) : undefined;
  const featuredCat = featuredTeam ? catMap.get(featuredTeam.categoryId) : undefined;

  const recentMatches = matches
    .filter((m) => !isRestMatch(m) && m.status === 'FINISHED')
    .sort((a, b) => new Date(b.matchDate).getTime() - new Date(a.matchDate).getTime())
    .slice(0, 3);

  // Excluir rigurosamente partidos donde el equipo descansa y limitar el payload al subconjunto relevante del carrusel
  const allCarouselCandidates: HeroCarouselMatchItem[] = matches
    .filter((m) => !isRestMatch(m))
    .map((m) => {
      const team = teamMap.get(m.teamId);
      const cat = team ? catMap.get(team.categoryId) : undefined;
      return {
        id: m.id,
        round: m.round,
        categoryId: cat?.id || 'cat-senior-fem',
        categoryName: cat?.name || 'Categoría FAVB',
        categoryOrder: cat?.order ?? 99,
        homeTeamName: m.homeTeamName,
        awayTeamName: m.awayTeamName,
        isClubHome: m.isClubHome,
        matchDate: m.dateUnconfirmed || !m.matchDate ? '' : m.matchDate,
        dateStr: m.dateUnconfirmed || !m.matchDate ? '' : formatMadridDateString(m.matchDate),
        dateUnconfirmed: m.dateUnconfirmed || !m.matchDate || undefined,
        timeUnconfirmed: m.timeUnconfirmed,
        status: m.status,
        statusText: m.statusText,
        homeScore: 'homeScore' in m ? (m.homeScore as number | undefined) : undefined,
        awayScore: 'awayScore' in m ? (m.awayScore as number | undefined) : undefined,
        setScores: m.setScores,
        currentSetScore:
          'currentSetScore' in m
            ? (m.currentSetScore as { set: string; home: number; away: number } | undefined)
            : undefined,
        videoUrl: m.videoUrl,
      };
    });

  const selectedCarouselIds = new Set<string>();
  const carouselMatches: HeroCarouselMatchItem[] = [];
  const pushCarouselMatch = (item: HeroCarouselMatchItem) => {
    if (!selectedCarouselIds.has(item.id)) {
      selectedCarouselIds.add(item.id);
      carouselMatches.push(item);
    }
  };

  // 1) Todos los partidos EN VIVO, todos los de hoy y no finalizados en la ventana [ayer, mañana]
  for (const item of allCarouselCandidates) {
    const inNearWindow =
      item.status !== 'FINISHED' && item.dateStr >= yesterdayStr && item.dateStr <= tomorrowStr;
    if (item.status === 'LIVE' || item.dateStr === todayStr || inNearWindow) {
      pushCarouselMatch(item);
    }
  }

  // 2) Últimos 12 finalizados globales + al menos 1 finalizado reciente por categoría
  const allFinishedDesc = allCarouselCandidates
    .filter((item) => item.status === 'FINISHED')
    .sort((a, b) => new Date(b.matchDate).getTime() - new Date(a.matchDate).getTime());

  allFinishedDesc.slice(0, 12).forEach(pushCarouselMatch);

  const finishedPerCategory = new Set<string>();
  for (const item of allFinishedDesc) {
    if (!finishedPerCategory.has(item.categoryId)) {
      finishedPerCategory.add(item.categoryId);
      pushCarouselMatch(item);
    }
  }

  // 3) Hasta 2 próximos partidos programados por categoría
  const upcomingPerCategory = new Map<string, number>();
  for (const item of allCarouselCandidates) {
    if (item.status === 'SCHEDULED' || item.status === 'POSTPONED' || item.status === 'CANCELLED') {
      const count = upcomingPerCategory.get(item.categoryId) ?? 0;
      if (count < 2 && (item.dateStr >= todayStr || count === 0)) {
        upcomingPerCategory.set(item.categoryId, count + 1);
        pushCarouselMatch(item);
      }
    }
  }

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full overflow-clip bg-surface-container-lowest pt-2 pb-6 sm:pt-4 sm:pb-8 flex flex-col justify-start">
        {/* Background Image with Priority Discovery for LCP */}
        <Image
          src="/images/hero-spike.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center mix-blend-luminosity opacity-40 animate-hero-bg transition-transform duration-1000 pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent" />

        {/* Stadium Crimson Aura */}
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-primary-container/25 rounded-full blur-[140px] pointer-events-none animate-pulse-aura" />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 pt-2 pb-2 sm:pt-3 sm:pb-4 flex flex-col justify-start w-full min-w-0">
          {/* Cabecera Hero + Emblema Oficial "Yo Voley... ¿y tú?" */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
            <div className="relative max-w-2xl lg:max-w-3xl overflow-hidden py-1">
              {/* Nieve animada dedicada sobre el titular principal */}
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
                {[
                  { left: '4%', size: 12, duration: 4.8, delay: -0.6 },
                  { left: '16%', size: 9, duration: 5.5, delay: -2.4 },
                  { left: '29%', size: 14, duration: 4.4, delay: -1.3 },
                  { left: '43%', size: 10, duration: 6.0, delay: -3.2 },
                  { left: '56%', size: 13, duration: 4.9, delay: -0.9 },
                  { left: '70%', size: 9, duration: 5.2, delay: -2.8 },
                  { left: '84%', size: 12, duration: 4.6, delay: -1.7 },
                  { left: '94%', size: 10, duration: 5.8, delay: -3.8 },
                ].map((f, i) => (
                  <span
                    key={i}
                    className="animate-christmas-hero-snow absolute -top-3 text-white/85 leading-none"
                    style={{
                      left: f.left,
                      fontSize: `${f.size}px`,
                      animationDuration: `${f.duration}s`,
                      animationDelay: `${f.delay}s`,
                      textShadow: '0 0 8px rgba(255,255,255,0.75)',
                    }}
                  >
                    ❄
                  </span>
                ))}
              </div>

              <div className="relative z-10 inline-flex items-center gap-2 px-3 py-1 mb-3 bg-gradient-to-r from-[#8f021c]/90 via-primary-container/90 to-[#8f021c]/90 border border-amber-300/60 shadow-[0_0_16px_rgba(251,191,36,0.22)]">
                <span aria-hidden="true" className="text-amber-200 text-xs animate-christmas-sparkle">
                  ❄
                </span>
                <span className="font-label-sm text-[11px] font-bold uppercase tracking-widest text-white">
                  Felices Fiestas · Cierre 2026
                </span>
                <span aria-hidden="true" className="text-amber-200 text-xs animate-christmas-sparkle" style={{ animationDelay: '-1.2s' }}>
                  ✦
                </span>
              </div>

              <h1 className="relative z-10 font-display-xl text-[2.1rem] sm:text-5xl lg:text-6xl xl:text-7xl tracking-tight text-on-surface uppercase leading-[0.95]">
                PASIÓN, CANTERA <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container via-red-400 to-amber-300">
                  Y ORGULLO SAMPEDREÑO.
                </span>
              </h1>
            </div>

            {/* Bloque interactivo: Slogan + YouTube Live (si activo) */}
            <HeroLiveBlock />
          </div>

          {/* Banner Navideño enriquecido con nieve acumulada SVG, corona 3D y enlaces a las crónicas de cierre 2026 */}
          <div className="relative mt-6 overflow-visible">
            {/* Capa superior de nieve acumulada y carámbanos cristalinos */}
            <div aria-hidden="true" className="absolute -top-2.5 left-0 right-0 h-5 pointer-events-none select-none z-20 overflow-hidden">
              <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="w-full h-full block drop-shadow-[0_2px_4px_rgba(255,255,255,0.28)]">
                <path
                  d="M0 10 Q 55 2, 110 10 T 220 10 T 330 9 T 440 11 T 550 8 T 660 11 T 770 9 T 880 11 T 990 8 T 1100 10 T 1200 9 L 1200 0 L 0 0 Z"
                  fill="#f8fafc"
                  fillOpacity="0.92"
                />
                <path
                  d="M80 9 L84 22 L88 9 Z M215 10 L218 20 L221 10 Z M430 10 L434 23 L438 10 Z M665 10 L668 19 L671 10 Z M895 10 L899 22 L903 10 Z M1090 9 L1093 19 L1096 9 Z"
                  fill="#e0f2fe"
                  fillOpacity="0.8"
                />
              </svg>
            </div>

            <div className="relative overflow-hidden bg-gradient-to-r from-[#1f1215] via-[#2f1217] to-[#1a1812] border border-amber-300/45 px-4 py-4 sm:px-6 sm:py-5 shadow-[0_12px_36px_rgba(0,0,0,0.55),0_0_24px_rgba(251,191,36,0.12)]">
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
                {[
                  { left: '6%', size: 12, duration: 4.5, delay: -0.4 },
                  { left: '19%', size: 9, duration: 5.2, delay: -2.1 },
                  { left: '36%', size: 11, duration: 4.8, delay: -1.5 },
                  { left: '54%', size: 9, duration: 5.6, delay: -3.0 },
                  { left: '72%', size: 12, duration: 4.3, delay: -1.1 },
                  { left: '89%', size: 10, duration: 5.0, delay: -2.6 },
                ].map((f, i) => (
                  <span
                    key={i}
                    className="animate-christmas-hero-snow absolute -top-2 text-amber-100/70 leading-none"
                    style={{
                      left: f.left,
                      fontSize: `${f.size}px`,
                      animationDuration: `${f.duration}s`,
                      animationDelay: `${f.delay}s`,
                    }}
                  >
                    ❄
                  </span>
                ))}
              </div>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src="/images/navidad/christmas-wreath.png"
                    alt=""
                    aria-hidden="true"
                    width={64}
                    height={64}
                    className="animate-holly-pulse w-12 h-12 sm:w-16 sm:h-16 shrink-0 object-contain"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-sm sm:text-base uppercase tracking-wider text-amber-200 font-bold flex items-center gap-2">
                      <span aria-hidden="true" className="animate-christmas-sparkle">✦</span>
                      <span>¡Felices Fiestas y Próspero 2027!</span>
                    </p>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
                      Finaliza el voleibol oficial de 2026 tras 166 partidos y 48 victorias. ¡Gracias por vibrar con nuestros 28 equipos!
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Link
                    href="/noticias/felices-fiestas-2026-cd-voleibol-san-pedro"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-primary-container hover:bg-[#b80022] text-white font-label-md text-[11px] font-bold uppercase tracking-wider border border-amber-200/50 transition-colors"
                  >
                    <span>Felicitación</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/noticias/balance-inicio-temporada-2026-2027-cierre-ano-cd-voleibol-san-pedro"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-amber-100 font-label-md text-[11px] font-bold uppercase tracking-wider border border-white/25 transition-colors"
                  >
                    <span>Resumen 2026</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Carrusel Interactivo: Finalizados | Hoy (predeterminado) | Próximos */}
          <HeroMatchesCarousel initialMatches={carouselMatches} todayStr={todayStr} />
        </div>
      </section>

      {/* Sponsor Ribbon */}
      <SponsorBanner />

      {/* Centro de Competición & Marcadores */}
      <section className="w-full py-10 sm:py-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="font-label-sm text-xs uppercase tracking-widest text-primary block font-bold flex items-center gap-1.5">
                <span aria-hidden="true" className="text-amber-300 animate-christmas-sparkle">❄</span>
                <span>Centro de Competición</span>
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl uppercase tracking-wide text-on-surface mt-1">
                <span>Enfrentamientos y </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container via-red-500 to-secondary-fixed-dim">
                  Marcadores
                </span>
              </h2>
            </div>
            <Link
              href="/calendario"
              className="group font-label-md text-xs uppercase tracking-wider text-primary hover:text-white flex items-center gap-1.5 transition-colors font-bold"
            >
              <span>Ver Calendario Completo</span>
              <ArrowRight
                className="w-[18px] h-[18px] group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Featured Match Card (Left 7 Cols) */}
            {featuredMatch && (
              <div className="lg:col-span-7 bg-surface-container-low p-4 sm:p-8 flex flex-col justify-between border border-primary-container/30 shadow-[0px_0px_30px_rgba(217,4,41,0.15)] relative overflow-hidden">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/5 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-primary-container text-white text-[11px] font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      {featuredMatch.status === 'LIVE'
                        ? `En Juego • Jornada ${featuredMatch.round}`
                        : `Próxima Jornada ${featuredMatch.round}`}
                    </span>
                    <span className="text-[11px] sm:text-xs text-tertiary uppercase">
                      {formatMadridDate(featuredMatch.matchDate)} • {formatMadridTime(featuredMatch.matchDate)}h
                    </span>
                  </div>

                  {/* Team vs Team Header */}
                  <div className="py-5 sm:py-8 grid grid-cols-5 items-center text-center gap-1">
                    {/* Home Team */}
                    <div className="col-span-2 flex flex-col items-center">
                      <div
                        className={`w-14 h-14 sm:w-20 sm:h-20 bg-surface-container-high flex items-center justify-center p-2 mb-2.5 sm:mb-3 shadow-md ${
                          featuredMatch.isClubHome
                            ? 'border-2 border-primary-container'
                            : 'border border-white/10'
                        }`}
                      >
                        <Image
                          src={getTeamLogo(featuredMatch.homeTeamName)}
                          alt={featuredMatch.homeTeamName}
                          width={60}
                          height={60}
                          className="object-contain max-h-full max-w-full"
                        />
                      </div>
                      {featuredMatch.isClubHome ? (
                        <Link
                          href={`/plantillas?categoria=${featuredCat?.id || 'cat-senior-fem'}`}
                          className={`font-display-xl text-base sm:text-xl uppercase hover:underline underline-offset-4 leading-tight transition-colors ${
                            getTeamColorTheme(featuredCat?.name || featuredMatch.homeTeamName).colorKey
                              ? `${getTeamColorTheme(featuredCat?.name || featuredMatch.homeTeamName).textClass} decoration-current`
                              : 'text-white hover:text-primary decoration-primary'
                          }`}
                          title={`Ver plantilla de ${featuredCat?.name || 'nuestro equipo'}`}
                        >
                          {featuredMatch.homeTeamName}
                        </Link>
                      ) : (
                        <h3 className="font-display-xl text-base sm:text-xl uppercase text-white leading-tight">
                          {featuredMatch.homeTeamName}
                        </h3>
                      )}
                      <span
                        className={`text-[10px] sm:text-[11px] uppercase font-bold mt-1 ${
                          featuredMatch.isClubHome ? 'text-primary' : 'text-tertiary'
                        }`}
                      >
                        Local
                      </span>
                    </div>

                    {/* VS / Live Score Center */}
                    <div className="col-span-1 flex flex-col items-center">
                      {featuredMatch.status === 'LIVE' ? (
                        <span className="font-display-xl text-xl sm:text-3xl text-red-400 uppercase">
                          {featuredMatch.homeScore ?? 0} - {featuredMatch.awayScore ?? 0}
                        </span>
                      ) : (
                        <span className="font-display-xl text-2xl sm:text-3xl text-primary uppercase">VS</span>
                      )}
                      <span className="text-[10px] text-tertiary uppercase mt-1 leading-tight">
                        {featuredCat?.name || 'Liga FAVB'}
                      </span>
                      {(featuredMatch.status === 'POSTPONED' || featuredMatch.status === 'CANCELLED') && (
                        <span
                          className={`mt-2 px-2.5 py-0.5 border font-display-xl text-xs tracking-wider uppercase font-black rounded-[2px] ${
                            featuredMatch.status === 'CANCELLED'
                              ? 'bg-red-950/95 text-red-200 border-red-500'
                              : 'bg-amber-500/95 text-black border-amber-200'
                          }`}
                        >
                          {featuredMatch.statusText?.toUpperCase() ||
                            (featuredMatch.status === 'CANCELLED' ? 'CANCELADO' : 'APLAZADO')}
                        </span>
                      )}
                    </div>

                    {/* Away Team */}
                    <div className="col-span-2 flex flex-col items-center">
                      <div
                        className={`w-14 h-14 sm:w-20 sm:h-20 bg-surface-container-high flex items-center justify-center p-2 mb-2.5 sm:mb-3 shadow-md ${
                          !featuredMatch.isClubHome
                            ? 'border-2 border-primary-container'
                            : 'border border-white/10'
                        }`}
                      >
                        <Image
                          src={getTeamLogo(featuredMatch.awayTeamName)}
                          alt={featuredMatch.awayTeamName}
                          width={60}
                          height={60}
                          className="object-contain max-h-full max-w-full"
                        />
                      </div>
                      {!featuredMatch.isClubHome ? (
                        <Link
                          href={`/plantillas?categoria=${featuredCat?.id || 'cat-senior-fem'}`}
                          className={`font-display-xl text-base sm:text-xl uppercase hover:underline underline-offset-4 leading-tight transition-colors ${
                            getTeamColorTheme(featuredCat?.name || featuredMatch.awayTeamName).colorKey
                              ? `${getTeamColorTheme(featuredCat?.name || featuredMatch.awayTeamName).textClass} decoration-current`
                              : 'text-on-surface hover:text-primary decoration-primary'
                          }`}
                          title={`Ver plantilla de ${featuredCat?.name || 'nuestro equipo'}`}
                        >
                          {featuredMatch.awayTeamName}
                        </Link>
                      ) : (
                        <h3 className="font-display-xl text-base sm:text-xl uppercase text-on-surface leading-tight">
                          {featuredMatch.awayTeamName}
                        </h3>
                      )}
                      <span
                        className={`text-[10px] sm:text-[11px] uppercase font-bold mt-1 ${
                          !featuredMatch.isClubHome ? 'text-primary' : 'text-tertiary'
                        }`}
                      >
                        Visitante
                      </span>
                    </div>
                  </div>

                  {/* Venue info enlazado directamente a Google Maps */}
                  <div className="bg-surface-container-lowest p-4 border-l-4 border-primary-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <a
                      href={
                        featuredMatch.isClubHome
                          ? CLUB_INFO.venueMapsUrl
                          : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              `${featuredMatch.venueName} Andalucía`
                            )}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2.5 group/venue"
                      title={`Abrir ${featuredMatch.venueName} en Google Maps`}
                    >
                      <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-body-sm text-sm font-semibold text-white group-hover/venue:text-primary group-hover/venue:underline transition-colors">
                          {featuredMatch.venueName}
                        </p>
                        <p className="text-xs text-tertiary">
                          {featuredMatch.isClubHome
                            ? 'Diseminado Ensanche Sur I, 16S, Marbella (Málaga)'
                            : 'Desplazamiento Oficial • Partido Visitante'}
                        </p>
                      </div>
                    </a>
                    <span
                      className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border ${
                        getTeamColorTheme(featuredCat?.name || '').colorKey
                          ? `${getTeamColorTheme(featuredCat?.name || '').activeBgClass} ${getTeamColorTheme(featuredCat?.name || '').borderClass} ${getTeamColorTheme(featuredCat?.name || '').activeTextClass}`
                          : 'bg-white/10 text-white border-white/10'
                      }`}
                    >
                      {featuredCat?.name || 'Competición FAVB'}
                    </span>
                  </div>
                </div>

                {/* Match Actions */}
                <div className="pt-6 mt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/partidos?categoria=${featuredCat?.id || 'cat-senior-fem'}&match=${featuredMatch.id}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-white"
                  >
                    <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Ver en Centro de Partidos
                  </Link>
                </div>
              </div>
            )}

            {/* Recent Results Breakdown (Right 5 Cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-sm text-base uppercase text-white font-bold flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary-container" />
                  Últimos Resultados Oficiales
                </h3>
                <Link href="/partidos" className="text-xs text-tertiary hover:text-primary uppercase font-bold">
                  Ver todos
                </Link>
              </div>

              {recentMatches.map((match) => {
                const scoreResult = calculateMatchScore(match.setScores);
                const matchTeam = teamMap.get(match.teamId);
                const matchCat = matchTeam ? catMap.get(matchTeam.categoryId) : undefined;
                const matchCatId = matchCat?.id || 'cat-senior-fem';
                const getScoreColor = (myVal: number, oppVal: number) => {
                  if (myVal > oppVal) return 'text-emerald-400';
                  if (myVal < oppVal) return 'text-white';
                  return 'text-amber-300';
                };
                return (
                  <div
                    key={match.id}
                    className="relative bg-surface-container-low border border-white/5 hover:border-primary-container/40 p-3.5 sm:p-4 transition-all"
                  >
                    <Link
                      href={`/partidos?categoria=${matchCatId}&match=${match.id}`}
                      className="absolute inset-0 z-0"
                      aria-label={`Ver detalles del resultado ${match.homeTeamName} contra ${match.awayTeamName}`}
                    />

                    {/* Cabecera con Jornada, Fecha y Encabezados de Sets formato tenis */}
                    <div className="relative z-10 pointer-events-none flex items-center justify-between gap-2 text-[11px] text-tertiary uppercase pb-2 border-b border-white/5">
                      <span className="truncate">
                        <strong
                          className={`font-bold ${
                            getTeamColorTheme(matchCat?.name || '').colorKey
                              ? getTeamColorTheme(matchCat?.name || '').textClass
                              : 'text-primary'
                          }`}
                        >
                          {matchCat?.name || 'FAVB'}
                        </strong>{' '}
                        • J{match.round} • {formatMadridDate(match.matchDate)}
                      </span>

                      <div className="flex items-center gap-1 shrink-0">
                        {match.setScores.map((_, sIdx) => (
                          <span
                            key={`recent-hdr-${sIdx}`}
                            className="w-6 sm:w-7 text-center font-mono text-[10px] font-extrabold text-tertiary"
                          >
                            S{sIdx + 1}
                          </span>
                        ))}
                        <span className="w-7 sm:w-8 ml-0.5 pl-1 border-l border-white/15 text-center font-mono text-[10px] font-extrabold text-primary">
                          SETS
                        </span>
                      </div>
                    </div>

                    {/* Filas de Equipos + Puntos de cada Set + Total de Sets */}
                    <div className="relative z-10 pointer-events-none pt-2.5 space-y-2">
                      {/* Equipo Local */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <Image
                            src={getTeamLogo(match.homeTeamName)}
                            alt={match.homeTeamName}
                            width={32}
                            height={32}
                            className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
                          />
                          {match.isClubHome ? (
                            <Link
                              href={`/plantillas?categoria=${matchCatId}`}
                              className={`pointer-events-auto inline-flex items-center min-h-[28px] py-1 text-xs sm:text-sm font-bold truncate hover:underline underline-offset-2 ${
                                getTeamColorTheme(matchCat?.name || match.homeTeamName).colorKey
                                  ? `${getTeamColorTheme(matchCat?.name || match.homeTeamName).textClass} decoration-current`
                                  : 'text-primary decoration-primary'
                              }`}
                              title={`Ver plantilla de ${matchCat?.name || 'nuestro equipo'}`}
                            >
                              {match.homeTeamName}
                            </Link>
                          ) : (
                            <span className="text-xs sm:text-sm font-semibold text-on-surface truncate">
                              {match.homeTeamName}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {match.setScores.map((set, sIdx) => (
                            <span
                              key={`recent-home-${sIdx}`}
                              className={`w-6 sm:w-7 h-7 flex items-center justify-center font-mono text-xs sm:text-sm font-extrabold leading-none bg-white/[0.04] rounded-[2px] ${getScoreColor(
                                set.home,
                                set.away
                              )}`}
                            >
                              {set.home}
                            </span>
                          ))}
                          <span
                            className={`w-7 sm:w-8 ml-0.5 pl-1 border-l border-white/15 h-7 flex items-center justify-center font-display-xl text-base sm:text-lg font-bold leading-none bg-white/[0.08] ${getScoreColor(
                              scoreResult.homeSetsWon,
                              scoreResult.awaySetsWon
                            )}`}
                          >
                            {scoreResult.homeSetsWon}
                          </span>
                        </div>
                      </div>

                      {/* Equipo Visitante */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <Image
                            src={getTeamLogo(match.awayTeamName)}
                            alt={match.awayTeamName}
                            width={32}
                            height={32}
                            className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
                          />
                          {!match.isClubHome ? (
                            <Link
                              href={`/plantillas?categoria=${matchCatId}`}
                              className={`pointer-events-auto inline-flex items-center min-h-[28px] py-1 text-xs sm:text-sm font-bold truncate hover:underline underline-offset-2 ${
                                getTeamColorTheme(matchCat?.name || match.awayTeamName).colorKey
                                  ? `${getTeamColorTheme(matchCat?.name || match.awayTeamName).textClass} decoration-current`
                                  : 'text-primary decoration-primary'
                              }`}
                              title={`Ver plantilla de ${matchCat?.name || 'nuestro equipo'}`}
                            >
                              {match.awayTeamName}
                            </Link>
                          ) : (
                            <span className="text-xs sm:text-sm font-semibold text-on-surface truncate">
                              {match.awayTeamName}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {match.setScores.map((set, sIdx) => (
                            <span
                              key={`recent-away-${sIdx}`}
                              className={`w-6 sm:w-7 h-7 flex items-center justify-center font-mono text-xs sm:text-sm font-extrabold leading-none bg-white/[0.04] rounded-[2px] ${getScoreColor(
                                set.away,
                                set.home
                              )}`}
                            >
                              {set.away}
                            </span>
                          ))}
                          <span
                            className={`w-7 sm:w-8 ml-0.5 pl-1 border-l border-white/15 h-7 flex items-center justify-center font-display-xl text-base sm:text-lg font-bold leading-none bg-white/[0.08] ${getScoreColor(
                              scoreResult.awaySetsWon,
                              scoreResult.homeSetsWon
                            )}`}
                          >
                            {scoreResult.awaySetsWon}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Noticias Destacadas */}
      <section className="w-full py-16 bg-surface-container-low border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-label-sm text-xs uppercase tracking-widest text-primary block font-bold flex items-center gap-1.5">
                <span aria-hidden="true" className="text-amber-300 animate-christmas-sparkle">✦</span>
                <span>Actualidad Sampedreña</span>
              </span>
              <h2 className="font-headline-lg text-3xl sm:text-4xl uppercase tracking-wide text-on-surface mt-1">
                <span>Crónicas y </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container via-red-500 to-secondary-fixed-dim">
                  Noticias del Club
                </span>
              </h2>
            </div>
            <Link
              href="/noticias"
              className="font-label-md text-xs uppercase tracking-wider text-primary hover:text-white flex items-center gap-1.5 transition-colors font-bold"
            >
              <span>Ir a Sala de Prensa</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((art) => (
              <Link
                key={art.id}
                href={`/noticias/${art.slug}`}
                className="group bg-surface-container-lowest border border-white/5 hover:border-primary-container transition-all flex flex-col justify-between block cursor-pointer overflow-hidden shadow-lg hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-surface-container-low">
                    <Image
                      src={art.coverImageUrl}
                      alt={art.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`${art.coverImageUrl.includes('loteria') ? 'object-contain p-2' : 'object-cover'} transition-transform duration-500 group-hover:scale-105`}
                    />
                    <div className="absolute top-3 left-3 px-2 py-1 bg-primary-container text-white text-[10px] font-bold uppercase tracking-wider shadow">
                      {art.categoryName}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-xs text-tertiary mb-2">
                      <span>{formatMadridDate(art.publishedAt, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span>•</span>
                      <span>{art.readingTimeMinutes} min de lectura</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 line-clamp-3">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary group-hover:text-white transition-colors"
                  >
                    <span>Leer Noticia Completa</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
