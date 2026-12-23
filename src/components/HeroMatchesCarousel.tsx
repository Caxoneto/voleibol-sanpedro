'use client';

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Filter, Home, Plane, RefreshCw } from 'lucide-react';
import { formatMadridDate, formatMadridDateString, formatMadridTime } from '@/lib/date-utils';
import {
  CLUB_CATEGORIES_META,
  CLUB_CATEGORY_FAMILIES,
  CLUB_TEAMS_META,
  ClubCategoryFamilyCode,
  doesMatchBelongToCategory,
  doesMatchBelongToCategoryFamily,
  getCategoryFamilyCode,
  getShortTeamLabelInFamily,
  getTeamColorTheme,
} from '@/lib/club-info';
import { getTeamLogo, getTeamInitials } from '@/lib/team-logos';
import { isRestMatch } from '@/lib/match-utils';
import { useStreaming, isValidYouTubeUrl } from '@/lib/use-streaming';

export interface HeroCarouselMatchItem {
  id: string;
  round: number;
  categoryId: string;
  categoryName: string;
  categoryOrder: number;
  homeTeamName: string;
  awayTeamName: string;
  isClubHome: boolean;
  matchDate: string;
  dateStr: string;
  dateUnconfirmed?: boolean;
  timeUnconfirmed?: boolean;
  status: 'SCHEDULED' | 'FINISHED' | 'LIVE' | 'POSTPONED' | 'CANCELLED';
  statusText?: string;
  homeScore?: number;
  awayScore?: number;
  setScores?: { home: number; away: number }[];
  currentSetScore?: { set: string; home: number; away: number };
  videoUrl?: string;
}

interface HeroMatchesCarouselProps {
  initialMatches: HeroCarouselMatchItem[];
  todayStr: string;
}

type FilterTab = 'finished' | 'today' | 'upcoming';
type CategoryFamilyFilter = 'ALL' | ClubCategoryFamilyCode;

interface DisplaySetColumn {
  label: string;
  home: number;
  away: number;
  isCurrent: boolean;
}

const VALID_MATCH_STATUSES = new Set<HeroCarouselMatchItem['status']>([
  'SCHEDULED',
  'FINISHED',
  'LIVE',
  'POSTPONED',
  'CANCELLED',
]);

const TEAM_META_BY_ID = new Map(CLUB_TEAMS_META.map((t) => [t.id, t]));
const CATEGORY_META_BY_ID = new Map(CLUB_CATEGORIES_META.map((c) => [c.id, c]));

function parseMatchStatus(
  raw: unknown,
  fallback: HeroCarouselMatchItem['status']
): HeroCarouselMatchItem['status'] {
  if (typeof raw === 'string' && VALID_MATCH_STATUSES.has(raw as HeroCarouselMatchItem['status'])) {
    return raw as HeroCarouselMatchItem['status'];
  }
  return fallback;
}

function mapSyncRecordToCarouselItem(
  live: Record<string, unknown>,
  existing?: HeroCarouselMatchItem
): HeroCarouselMatchItem | null {
  const id = typeof live.id === 'string' && live.id ? live.id : existing?.id || '';
  if (!id) return null;

  const homeTeamName =
    (typeof live.homeTeam === 'string' && live.homeTeam) ||
    (typeof live.homeTeamName === 'string' && live.homeTeamName) ||
    existing?.homeTeamName ||
    '';
  const awayTeamName =
    (typeof live.awayTeam === 'string' && live.awayTeam) ||
    (typeof live.awayTeamName === 'string' && live.awayTeamName) ||
    existing?.awayTeamName ||
    '';

  if (!homeTeamName || !awayTeamName || isRestMatch({ homeTeamName, awayTeamName })) {
    return null;
  }

  const teamId = typeof live.teamId === 'string' ? live.teamId : '';
  const teamMeta = TEAM_META_BY_ID.get(teamId);
  const resolvedCatId =
    (typeof live.categoryId === 'string' && live.categoryId) ||
    teamMeta?.categoryId ||
    existing?.categoryId ||
    'cat-senior-fem';
  const catMeta = CATEGORY_META_BY_ID.get(resolvedCatId);

  const dateUnconfirmed =
    typeof live.dateUnconfirmed === 'boolean'
      ? live.dateUnconfirmed
      : !live.matchDate && Boolean(existing?.dateUnconfirmed);
  const timeUnconfirmed =
    typeof live.timeUnconfirmed === 'boolean'
      ? live.timeUnconfirmed
      : dateUnconfirmed || existing?.timeUnconfirmed;

  const matchDate = dateUnconfirmed
    ? ''
    : (typeof live.matchDate === 'string' && live.matchDate) ||
      existing?.matchDate ||
      new Date().toISOString();
  const dateStr = dateUnconfirmed
    ? ''
    : (typeof live.dateStr === 'string' && live.dateStr) ||
      formatMadridDateString(matchDate) ||
      existing?.dateStr ||
      '';

  const status = parseMatchStatus(live.status, existing?.status || 'SCHEDULED');

  const setScores =
    Array.isArray(live.setScores) && live.setScores.length > 0
      ? (live.setScores as { home: number; away: number }[])
      : existing?.setScores;

  const currentSetScore =
    live.currentSetScore && typeof live.currentSetScore === 'object'
      ? (live.currentSetScore as { set: string; home: number; away: number })
      : status === 'LIVE'
      ? existing?.currentSetScore
      : undefined;

  return {
    id,
    round: typeof live.round === 'number' ? live.round : existing?.round ?? 1,
    categoryId: resolvedCatId,
    categoryName:
      catMeta?.name ||
      (typeof live.categoryName === 'string' && live.categoryName) ||
      existing?.categoryName ||
      'Categoría FAVB',
    categoryOrder: catMeta?.order ?? existing?.categoryOrder ?? 99,
    homeTeamName,
    awayTeamName,
    isClubHome: typeof live.isClubHome === 'boolean' ? live.isClubHome : existing?.isClubHome ?? false,
    matchDate,
    dateStr,
    dateUnconfirmed: dateUnconfirmed || undefined,
    timeUnconfirmed: timeUnconfirmed || undefined,
    status,
    statusText: typeof live.statusText === 'string' ? live.statusText : existing?.statusText,
    homeScore: typeof live.homeScore === 'number' ? live.homeScore : existing?.homeScore,
    awayScore: typeof live.awayScore === 'number' ? live.awayScore : existing?.awayScore,
    setScores,
    currentSetScore,
    videoUrl: existing?.videoUrl,
  };
}

function matchesCategoryFilter(
  match: HeroCarouselMatchItem,
  family: CategoryFamilyFilter,
  categoryId: string
): boolean {
  if (family === 'ALL') return true;
  if (categoryId !== 'ALL') {
    return doesMatchBelongToCategory(
      {
        categoryId: match.categoryId,
        homeTeamName: match.homeTeamName,
        awayTeamName: match.awayTeamName,
      },
      categoryId
    );
  }
  return doesMatchBelongToCategoryFamily(
    {
      categoryId: match.categoryId,
      homeTeamName: match.homeTeamName,
      awayTeamName: match.awayTeamName,
    },
    family
  );
}

function getTodayPriorityRank(status: HeroCarouselMatchItem['status']): number {
  if (status === 'LIVE') return 0;
  if (status === 'SCHEDULED') return 1;
  if (status === 'FINISHED') return 2;
  return 3;
}

function getTabMatches(
  allMatches: HeroCarouselMatchItem[],
  tab: FilterTab,
  todayStr: string,
  family: CategoryFamilyFilter,
  categoryId: string
): HeroCarouselMatchItem[] {
  const candidates = allMatches.filter(
    (m) => !isRestMatch(m) && matchesCategoryFilter(m, family, categoryId)
  );

  if (tab === 'today') {
    return candidates
      .filter((m) => m.status === 'LIVE' || (!m.dateUnconfirmed && Boolean(m.dateStr) && m.dateStr === todayStr))
      .sort((a, b) => {
        const rankDiff = getTodayPriorityRank(a.status) - getTodayPriorityRank(b.status);
        if (rankDiff !== 0) return rankDiff;
        const timeA = new Date(a.matchDate).getTime();
        const timeB = new Date(b.matchDate).getTime();
        if (a.status === 'FINISHED') {
          if (timeB !== timeA) return timeB - timeA;
        } else if (timeA !== timeB) {
          return timeA - timeB;
        }
        return a.categoryOrder - b.categoryOrder;
      });
  }

  if (tab === 'finished') {
    const todayFinished = candidates
      .filter((m) => m.status === 'FINISHED' && !m.dateUnconfirmed && m.dateStr === todayStr)
      .sort((a, b) => {
        const tDiff = new Date(b.matchDate).getTime() - new Date(a.matchDate).getTime();
        if (tDiff !== 0) return tDiff;
        return a.categoryOrder - b.categoryOrder;
      });

    const pastFinished = candidates
      .filter((m) => m.status === 'FINISHED' && !m.dateUnconfirmed && Boolean(m.dateStr) && m.dateStr < todayStr)
      .sort((a, b) => {
        const tDiff = new Date(b.matchDate).getTime() - new Date(a.matchDate).getTime();
        if (tDiff !== 0) return tDiff;
        return a.categoryOrder - b.categoryOrder;
      });

    const targetCount = 6;
    const neededFromPast = Math.max(0, targetCount - todayFinished.length);
    return [...todayFinished, ...pastFinished.slice(0, neededFromPast)];
  }

  // tab === 'upcoming' (excluir partidos sin fecha confirmada para no mostrar fechas ficticias en portada)
  if (categoryId !== 'ALL') {
    const futureForCat = candidates
      .filter((m) => m.status === 'SCHEDULED' && !m.dateUnconfirmed && Boolean(m.dateStr) && m.dateStr > todayStr)
      .sort((a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime());
    const fallbackForCat = candidates
      .filter((m) => m.status === 'SCHEDULED' && !m.dateUnconfirmed && Boolean(m.dateStr) && m.dateStr >= todayStr)
      .sort((a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime());
    const source = futureForCat.length > 0 ? futureForCat : fallbackForCat;
    return source.slice(0, 4);
  }

  const byCategory = new Map<string, HeroCarouselMatchItem>();
  const scheduledFuture = candidates
    .filter((m) => m.status === 'SCHEDULED' && !m.dateUnconfirmed && Boolean(m.dateStr) && m.dateStr > todayStr)
    .sort((a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime());

  for (const m of scheduledFuture) {
    if (!byCategory.has(m.categoryId)) {
      byCategory.set(m.categoryId, m);
    }
  }

  const allScheduled = candidates
    .filter((m) => m.status === 'SCHEDULED' && !m.dateUnconfirmed && Boolean(m.matchDate))
    .sort((a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime());

  for (const m of allScheduled) {
    if (!byCategory.has(m.categoryId)) {
      byCategory.set(m.categoryId, m);
    }
  }

  return Array.from(byCategory.values()).sort((a, b) => {
    const timeA = new Date(a.matchDate).getTime();
    const timeB = new Date(b.matchDate).getTime();
    if (timeA !== timeB) return timeA - timeB;
    return a.categoryOrder - b.categoryOrder;
  });
}

export default function HeroMatchesCarousel({
  initialMatches,
  todayStr,
}: HeroMatchesCarouselProps) {
  const { status: streamingStatus, recordings } = useStreaming();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredInitial = useMemo(
    () => initialMatches.filter((m) => !isRestMatch(m)),
    [initialMatches]
  );

  const initialHasToday = useMemo(
    () => filteredInitial.some((m) => m.dateStr === todayStr),
    [filteredInitial, todayStr]
  );

  const [matches, setMatches] = useState<HeroCarouselMatchItem[]>(filteredInitial);
  const matchesRef = useRef<HeroCarouselMatchItem[]>(filteredInitial);
  useEffect(() => {
    matchesRef.current = matches;
  }, [matches]);

  const [effectiveTodayStr, setEffectiveTodayStr] = useState<string>(todayStr);
  const effectiveTodayStrRef = useRef<string>(todayStr);
  useEffect(() => {
    const clientToday = formatMadridDateString(new Date());
    if (clientToday) {
      effectiveTodayStrRef.current = clientToday;
      setEffectiveTodayStr(clientToday);
    }
  }, []);

  const [activeTab, setActiveTab] = useState<FilterTab>(initialHasToday ? 'today' : 'upcoming');
  const [selectedFamily, setSelectedFamily] = useState<CategoryFamilyFilter>('ALL');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('ALL');
  const [refreshingIds, setRefreshingIds] = useState<Set<string>>(new Set());
  const userChangedTabRef = useRef<boolean>(false);
  const lastAutoScrollKeyRef = useRef<string | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Estados de navegación y desplazamiento para Desktop
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const startXRef = useRef<number>(0);
  const scrollLeftStartRef = useRef<number>(0);
  const hasDraggedRef = useRef<boolean>(false);

  // Comprobar si se puede seguir haciendo scroll en los extremos
  const checkScrollLimits = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 6);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
  };

  // Desplazar el carrusel una tarjeta o cantidad determinada
  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const scrollAmount = 405; // Ancho aproximado de tarjeta (390px) + gap (12px)
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
    setTimeout(checkScrollLimits, 320);
  };

  // Convertir el desplazamiento de rueda vertical (mouse wheel) a scroll horizontal en Desktop
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const canScrollH =
          (e.deltaY > 0 && el.scrollLeft < el.scrollWidth - el.clientWidth - 1) ||
          (e.deltaY < 0 && el.scrollLeft > 0);
        if (canScrollH) {
          e.preventDefault();
          el.scrollBy({ left: e.deltaY * 1.5, behavior: 'auto' });
          checkScrollLimits();
        }
      }
    };

    const handleScroll = () => {
      checkScrollLimits();
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    checkScrollLimits();

    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Reiniciar scroll horizontal al cambiar de pestaña o filtro de categoría y recalcular límites
  useEffect(() => {
    const el = carouselRef.current;
    if (el) {
      el.scrollLeft = 0;
      setTimeout(checkScrollLimits, 120);
    }
  }, [activeTab, selectedFamily, selectedCategoryId]);

  // Manejo de arrastre con ratón (drag to scroll) en Desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    const el = carouselRef.current;
    if (!el) return;
    setIsDragging(true);
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftStartRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const el = carouselRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 6) {
      hasDraggedRef.current = true;
    }
    el.scrollLeft = scrollLeftStartRef.current - walk;
    checkScrollLimits();
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Actualizar un partido individual (con ?force=true en pulsación manual del usuario)
  const refreshSingleMatch = useCallback(async (matchId: string, silent = false) => {
    if (!silent) {
      setRefreshingIds((prev) => new Set(prev).add(matchId));
    }
    try {
      const res = await fetch(
        `/api/favb/match/${encodeURIComponent(matchId)}${silent ? '' : '?force=true'}`,
        { cache: 'no-store' }
      );
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.success && data.match) {
        const updated = data.match as Record<string, unknown>;
        const updatedId = String(updated.id || matchId);
        const updatedStatus = parseMatchStatus(updated.status, 'SCHEDULED');

        setMatches((prev) => {
          const exists = prev.some((m) => m.id === updatedId);
          if (exists) {
            return prev
              .map((m) => (m.id === updatedId ? mapSyncRecordToCarouselItem(updated, m) || m : m))
              .filter((m) => !isRestMatch(m));
          }
          const created = mapSyncRecordToCarouselItem(updated);
          return created ? [...prev, created] : prev;
        });

        try {
          const cachedRaw = window.localStorage.getItem('cdv_synced_matches_v9');
          if (cachedRaw) {
            const parsed = JSON.parse(cachedRaw);
            if (Array.isArray(parsed.matches)) {
              const updatedList = parsed.matches.map((cm: Record<string, unknown>) =>
                cm.id === updatedId || (updated.favbId && cm.favbId === updated.favbId)
                  ? {
                      ...cm,
                      homeTeam: updated.homeTeam ?? cm.homeTeam,
                      awayTeam: updated.awayTeam ?? cm.awayTeam,
                      isClubHome: updated.isClubHome ?? cm.isClubHome,
                      matchDate: updated.matchDate ?? cm.matchDate,
                      dateStr: updated.dateStr ?? cm.dateStr,
                      dateUnconfirmed: updated.dateUnconfirmed,
                      timeUnconfirmed: updated.timeUnconfirmed,
                      status: updatedStatus,
                      statusText: updated.statusText ?? cm.statusText,
                      homeScore: updated.homeScore ?? cm.homeScore,
                      awayScore: updated.awayScore ?? cm.awayScore,
                      setScores:
                        Array.isArray(updated.setScores) && updated.setScores.length > 0
                          ? updated.setScores
                          : cm.setScores,
                      currentSetScore: updated.currentSetScore,
                    }
                  : cm
              );
              window.localStorage.setItem(
                'cdv_synced_matches_v9',
                JSON.stringify({
                  matches: updatedList,
                  lastSync: new Date().toISOString(),
                })
              );
            }
          }
        } catch {
          // Ignorar cuota de localStorage
        }
      }
    } catch (err) {
      console.error(`Error actualizando partido ${matchId}:`, err);
    } finally {
      if (!silent) {
        setRefreshingIds((prev) => {
          const next = new Set(prev);
          next.delete(matchId);
          return next;
        });
      }
    }
  }, []);

  // Sincronización inmediata al montar + refresco periódico y polling escalonado sin ráfagas 429
  useEffect(() => {
    let cancelled = false;
    const pollTimeouts: Array<ReturnType<typeof setTimeout>> = [];

    const mergeSyncedMatches = (liveList: Array<Record<string, unknown>>) => {
      const liveMap = new Map<string, Record<string, unknown>>();
      for (const lm of liveList) {
        if (typeof lm.id === 'string' && lm.id) {
          liveMap.set(lm.id, lm);
        }
      }

      setMatches((prev) => {
        const seenIds = new Set<string>();
        const updatedList: HeroCarouselMatchItem[] = [];

        for (const existing of prev) {
          seenIds.add(existing.id);
          const live = liveMap.get(existing.id);
          if (!live) {
            if (!isRestMatch(existing)) updatedList.push(existing);
            continue;
          }
          const mapped = mapSyncRecordToCarouselItem(live, existing);
          if (mapped) updatedList.push(mapped);
        }

        // Añadir cualquier partido del snapshot en vivo ausente en el SSR inicial (reprogramados o nuevos en juego)
        for (const live of liveList) {
          const id = typeof live.id === 'string' ? live.id : '';
          if (!id || seenIds.has(id)) continue;
          seenIds.add(id);
          const created = mapSyncRecordToCarouselItem(live);
          if (created) updatedList.push(created);
        }

        return updatedList;
      });
    };

    try {
      window.localStorage.removeItem('cdv_synced_matches_v8');
      const cached = window.localStorage.getItem('cdv_synced_matches_v9');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed.matches) && parsed.matches.length > 0) {
          mergeSyncedMatches(parsed.matches);
        }
      }
    } catch {
      // Ignorar errores de localStorage
    }

    const runSyncFetch = () => {
      fetch('/api/favb/sync', { cache: 'no-store' })
        .then((r) => r.json())
        .then((data) => {
          if (cancelled) return;
          if (data.success && Array.isArray(data.matches) && data.matches.length > 0) {
            mergeSyncedMatches(data.matches);
            try {
              const safeMatches = (data.matches as Array<Record<string, unknown>>).map(
                ({ homeRoster: _h, awayRoster: _a, ...rest }) => rest
              );
              window.localStorage.setItem(
                'cdv_synced_matches_v9',
                JSON.stringify({
                  matches: safeMatches,
                  lastSync: data.lastSync || new Date().toISOString(),
                })
              );
            } catch {
              // Ignorar cuota de localStorage
            }
          }
        })
        .catch(() => {});
    };

    runSyncFetch();

    const pollActiveOrToday = () => {
      const todayKey = effectiveTodayStrRef.current;
      const nowTime = Date.now();
      const liveMatches = matchesRef.current.filter((m) => m.status === 'LIVE');
      const nearTodayScheduled = matchesRef.current
        .filter((m) => m.status === 'SCHEDULED' && m.dateStr === todayKey)
        .sort((a, b) => {
          const aTime = new Date(a.matchDate).getTime();
          const bTime = new Date(b.matchDate).getTime();
          const aNear = nowTime >= aTime - 30 * 60 * 1000 && nowTime <= aTime + 4 * 60 * 60 * 1000;
          const bNear = nowTime >= bTime - 30 * 60 * 1000 && nowTime <= bTime + 4 * 60 * 60 * 1000;
          if (aNear !== bNear) return aNear ? -1 : 1;
          return Math.abs(aTime - nowTime) - Math.abs(bTime - nowTime);
        });

      const targets = [...liveMatches, ...nearTodayScheduled].slice(0, 6);
      targets.forEach((m, idx) => {
        const tid = setTimeout(() => {
          if (!cancelled && typeof document !== 'undefined' && document.visibilityState === 'visible') {
            void refreshSingleMatch(m.id, true);
          }
        }, idx * 450);
        pollTimeouts.push(tid);
      });
    };

    const matchPollTimer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        pollActiveOrToday();
      }
    }, 45000);

    const syncRefreshTimer = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        runSyncFetch();
      }
    }, 120000);

    return () => {
      cancelled = true;
      clearInterval(matchPollTimer);
      clearInterval(syncRefreshTimer);
      pollTimeouts.forEach((tid) => clearTimeout(tid));
    };
  }, [refreshSingleMatch]);

  // Totales globales en "Hoy" (para badge en pestaña Hoy e indicadores de directo)
  const todayMatchesAll = useMemo(
    () => getTabMatches(matches, 'today', effectiveTodayStr, 'ALL', 'ALL'),
    [matches, effectiveTodayStr]
  );

  // Lista visible según pestaña activa y filtros de categoría/equipo
  const currentList = useMemo(
    () =>
      getTabMatches(
        matches,
        activeTab,
        effectiveTodayStr,
        selectedFamily,
        selectedCategoryId
      ),
    [matches, activeTab, effectiveTodayStr, selectedFamily, selectedCategoryId]
  );

  const tabTotalCount = useMemo(
    () => getTabMatches(matches, activeTab, effectiveTodayStr, 'ALL', 'ALL').length,
    [matches, activeTab, effectiveTodayStr]
  );

  // Contadores e indicador en directo para las 6 categorías principales en la pestaña activa
  const familyChips = useMemo(() => {
    return CLUB_CATEGORY_FAMILIES.map((family) => {
      const list = getTabMatches(matches, activeTab, effectiveTodayStr, family.code, 'ALL');
      const hasLive = todayMatchesAll.some(
        (m) =>
          m.status === 'LIVE' &&
          doesMatchBelongToCategoryFamily(
            {
              categoryId: m.categoryId,
              homeTeamName: m.homeTeamName,
              awayTeamName: m.awayTeamName,
            },
            family.code
          )
      );
      return {
        family,
        count: list.length,
        hasLive,
      };
    });
  }, [matches, activeTab, effectiveTodayStr, todayMatchesAll]);

  // Equipos disponibles dentro de la categoría seleccionada (solo si > 1 equipo tiene partidos en la pestaña activa)
  const familyTeamSubChips = useMemo(() => {
    if (selectedFamily === 'ALL') return [];
    const familyList = getTabMatches(matches, activeTab, effectiveTodayStr, selectedFamily, 'ALL');
    const familyCategories = CLUB_CATEGORIES_META.filter(
      (c) => getCategoryFamilyCode(c.id) === selectedFamily
    ).sort((a, b) => a.order - b.order);

    const chips = familyCategories
      .map((cat) => {
        const catMatches = familyList.filter((m) =>
          doesMatchBelongToCategory(
            {
              categoryId: m.categoryId,
              homeTeamName: m.homeTeamName,
              awayTeamName: m.awayTeamName,
            },
            cat.id
          )
        );
        return {
          category: cat,
          shortLabel: getShortTeamLabelInFamily(cat.name, selectedFamily),
          count: catMatches.length,
          hasLive: catMatches.some((m) => m.status === 'LIVE'),
        };
      })
      .filter((item) => item.count > 0);

    return chips.length > 1 ? chips : [];
  }, [matches, activeTab, effectiveTodayStr, selectedFamily]);

  // Si se cambió a una pestaña/estado donde el equipo concreto no es válido, volver a Todos en la categoría
  useEffect(() => {
    if (selectedCategoryId === 'ALL') return;
    if (selectedFamily === 'ALL' || getCategoryFamilyCode(selectedCategoryId) !== selectedFamily) {
      setSelectedCategoryId('ALL');
    }
  }, [selectedFamily, selectedCategoryId]);

  const liveMatchesCount = useMemo(
    () => todayMatchesAll.filter((m) => m.status === 'LIVE').length,
    [todayMatchesAll]
  );

  const hasLiveToday = liveMatchesCount > 0;

  // Si hay partidos en directo o partidos hoy (y el usuario aún no tocó pestañas), priorizar "Hoy"
  useEffect(() => {
    if (userChangedTabRef.current) return;
    if (todayMatchesAll.length > 0) {
      setActiveTab('today');
    } else {
      setActiveTab('upcoming');
    }
  }, [todayMatchesAll.length]);

  // Posicionar el carrusel al cambiar de pestaña/filtro o cuando entra un nuevo LIVE
  useEffect(() => {
    const container = carouselRef.current;
    if (!container || currentList.length === 0) return;

    const liveIdsKey = currentList
      .filter((m) => m.status === 'LIVE')
      .map((m) => m.id)
      .join(',');
    const scrollKey = `${activeTab}::${selectedFamily}::${selectedCategoryId}::${liveIdsKey}`;
    if (lastAutoScrollKeyRef.current === scrollKey) return;
    lastAutoScrollKeyRef.current = scrollKey;

    const liveMatch = currentList.find((m) => m.status === 'LIVE');
    if (liveMatch) {
      // Con orden LIVE-first, los partidos en directo están al principio a la izquierda
      container.scrollTo({ left: 0, behavior: 'smooth' });
      setTimeout(checkScrollLimits, 280);
      return;
    }

    if (activeTab === 'today') {
      const currentTimeMs = Date.now();
      const targetMatch =
        currentList.find((m) => {
          if (m.status === 'FINISHED') return false;
          const startMs = new Date(m.matchDate).getTime();
          return currentTimeMs >= startMs - 15 * 60 * 1000 && currentTimeMs <= startMs + 135 * 60 * 1000;
        }) || currentList.find((m) => m.status !== 'FINISHED');

      if (targetMatch) {
        const cardEl = document.getElementById(`hero-card-${activeTab}-${targetMatch.id}`);
        if (cardEl) {
          const targetLeft = cardEl.offsetLeft - (container.clientWidth - cardEl.clientWidth) / 2;
          container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
          setTimeout(checkScrollLimits, 280);
          return;
        }
      }
    }

    container.scrollTo({ left: 0, behavior: 'smooth' });
    setTimeout(checkScrollLimits, 280);
  }, [activeTab, selectedFamily, selectedCategoryId, currentList]);

  // Regla de colores solicitada: verde ganando, blanco perdiendo, amarillo empate
  const getPointColorClass = (myVal: number, oppVal: number) => {
    if (myVal > oppVal) return 'text-emerald-400';
    if (myVal < oppVal) return 'text-white';
    return 'text-amber-300';
  };

  // Construye las columnas de sets estilo tenis (S1, S2, S3...)
  const getTennisSetColumns = (m: HeroCarouselMatchItem): DisplaySetColumn[] => {
    const isLive = m.status === 'LIVE';
    const cols: DisplaySetColumn[] = (m.setScores || []).map((s, idx) => ({
      label: `S${idx + 1}`,
      home: s.home,
      away: s.away,
      isCurrent: false,
    }));

    if (isLive) {
      if (m.currentSetScore) {
        const numMatch = m.currentSetScore.set.match(/(\d+)/);
        const setNumber = numMatch ? parseInt(numMatch[1], 10) : cols.length || 1;
        if (cols.length >= setNumber && setNumber >= 1) {
          cols[setNumber - 1] = {
            label: `S${setNumber}`,
            home: m.currentSetScore.home,
            away: m.currentSetScore.away,
            isCurrent: true,
          };
        } else {
          cols.push({
            label: `S${setNumber}`,
            home: m.currentSetScore.home,
            away: m.currentSetScore.away,
            isCurrent: true,
          });
        }
      } else if (cols.length > 0) {
        cols[cols.length - 1].isCurrent = true;
      } else {
        cols.push({
          label: 'S1',
          home: 0,
          away: 0,
          isCurrent: true,
        });
      }
    }

    return cols;
  };

  // Obtiene el marcador global de sets ganados
  const getTotalSetsDisplay = (m: HeroCarouselMatchItem) => {
    if (m.homeScore !== undefined && m.awayScore !== undefined) {
      return { home: m.homeScore, away: m.awayScore };
    }
    if (m.setScores && m.setScores.length > 0) {
      const completedSets =
        m.status === 'LIVE' ? m.setScores.slice(0, Math.max(0, m.setScores.length - 1)) : m.setScores;
      const home = completedSets.filter((s) => s.home > s.away).length;
      const away = completedSets.filter((s) => s.away > s.home).length;
      return { home, away };
    }
    return { home: 0, away: 0 };
  };

  return (
    <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-white/10 w-full max-w-full min-w-0">
      {/* Cabecera con los 3 botones de filtro y enlace Ver todos */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Botón 1: Finalizados */}
          <button
            type="button"
            onClick={() => {
              userChangedTabRef.current = true;
              setActiveTab('finished');
            }}
            className={`px-3 py-1.5 text-[11px] sm:text-xs font-label-md uppercase tracking-wider font-bold transition-all border active:translate-x-[1px] active:translate-y-[1px] cursor-pointer ${
              activeTab === 'finished'
                ? 'bg-primary-container text-white border-primary-container shadow-[2px_2px_0px_0px_#0e0e0e]'
                : 'bg-surface-container-high/80 text-tertiary hover:text-white border-white/10'
            }`}
          >
            Finalizados
          </button>

          {/* Botón 2: Hoy */}
          <button
            type="button"
            onClick={() => {
              userChangedTabRef.current = true;
              setActiveTab('today');
            }}
            className={`px-3 py-1.5 text-[11px] sm:text-xs font-label-md uppercase tracking-wider font-bold transition-all border flex items-center gap-1.5 active:translate-x-[1px] active:translate-y-[1px] cursor-pointer ${
              activeTab === 'today'
                ? 'bg-primary-container text-white border-primary-container shadow-[2px_2px_0px_0px_#0e0e0e]'
                : 'bg-surface-container-high/80 text-tertiary hover:text-white border-white/10'
            }`}
          >
            {hasLiveToday && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-300"></span>
              </span>
            )}
            <span>Hoy</span>
            {todayMatchesAll.length > 0 && (
              <span
                className={`px-1 py-0.5 text-[10px] font-mono ${
                  activeTab === 'today' ? 'bg-black/30 text-white' : 'bg-white/10 text-tertiary'
                }`}
              >
                {todayMatchesAll.length}
              </span>
            )}
          </button>

          {/* Botón 3: Próximos */}
          <button
            type="button"
            onClick={() => {
              userChangedTabRef.current = true;
              setActiveTab('upcoming');
            }}
            className={`px-3 py-1.5 text-[11px] sm:text-xs font-label-md uppercase tracking-wider font-bold transition-all border active:translate-x-[1px] active:translate-y-[1px] cursor-pointer ${
              activeTab === 'upcoming'
                ? 'bg-primary-container text-white border-primary-container shadow-[2px_2px_0px_0px_#0e0e0e]'
                : 'bg-surface-container-high/80 text-tertiary hover:text-white border-white/10'
            }`}
          >
            Próximos
          </button>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Controles de flechas izquierda/derecha para Desktop */}
          {currentList.length > 1 && (
            <div className="hidden sm:flex items-center gap-1 bg-surface-container-high/90 border border-white/10 rounded-none p-0.5 shadow-sm">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                disabled={!canScrollLeft}
                aria-label="Desplazar partidos hacia la izquierda"
                title="Partidos anteriores"
                className="w-9 h-9 flex items-center justify-center text-tertiary hover:text-white hover:bg-white/10 disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-tertiary transition-all rounded-none cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-px h-4 bg-white/10" aria-hidden="true" />
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                disabled={!canScrollRight}
                aria-label="Desplazar partidos hacia la derecha"
                title="Siguientes partidos"
                className="w-9 h-9 flex items-center justify-center text-tertiary hover:text-white hover:bg-white/10 disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-tertiary transition-all rounded-none cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}

          <Link
            href={selectedCategoryId !== 'ALL' ? `/partidos?categoria=${selectedCategoryId}` : '/partidos'}
            className="text-[11px] sm:text-xs text-tertiary hover:text-white uppercase font-bold flex items-center gap-1 group transition-colors"
          >
            <span>Ver todos</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Filtro rápido por categoría en el carrusel */}
      <div
        role="region"
        aria-label="Filtrar partidos del carrusel por categoría"
        className="w-full max-w-full min-w-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 mb-2.5"
      >
        <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-tertiary shrink-0 mr-1">
          <Filter className="w-3 h-3 text-primary" aria-hidden="true" />
          <span>Categoría:</span>
        </span>

        <button
          type="button"
          onClick={() => {
            setSelectedFamily('ALL');
            setSelectedCategoryId('ALL');
          }}
          aria-pressed={selectedFamily === 'ALL'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap border transition-all shrink-0 cursor-pointer ${
            selectedFamily === 'ALL'
              ? 'bg-primary-container text-white border-primary-container shadow-[2px_2px_0px_0px_#0e0e0e]'
              : 'bg-surface-container-high/80 text-zinc-200 hover:text-white border-white/10'
          }`}
        >
          <span>Todas</span>
          <span
            className={`px-1 py-0.5 text-[10px] font-mono leading-none ${
              selectedFamily === 'ALL' ? 'bg-black/30 text-white' : 'bg-white/10 text-zinc-300'
            }`}
          >
            {tabTotalCount}
          </span>
        </button>

        {familyChips.map(({ family, count, hasLive }) => {
          const isSelected = selectedFamily === family.code;
          return (
            <button
              key={family.code}
              type="button"
              onClick={() => {
                setSelectedFamily(family.code);
                setSelectedCategoryId('ALL');
              }}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap border transition-all shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-primary-container text-white border-primary-container shadow-[2px_2px_0px_0px_#0e0e0e]'
                  : count > 0
                  ? 'bg-surface-container-high/80 text-zinc-200 hover:text-white border-white/10'
                  : 'bg-surface-container/60 text-tertiary/70 hover:text-white border-white/5'
              }`}
            >
              {hasLive && (
                <span className="relative flex h-2 w-2 shrink-0" title="Partido en juego">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
              )}
              <span>{family.shortLabel}</span>
              <span
                className={`px-1 py-0.5 text-[10px] font-mono leading-none ${
                  isSelected ? 'bg-black/30 text-white' : 'bg-white/10 text-zinc-300'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sub-filtro por equipo concreto cuando la categoría seleccionada tiene múltiples equipos con partidos */}
      {familyTeamSubChips.length > 0 && (
        <div
          role="region"
          aria-label="Filtrar por equipo dentro de la categoría"
          className="flex flex-wrap items-center gap-1.5 mb-2.5"
        >
          <button
            type="button"
            onClick={() => setSelectedCategoryId('ALL')}
            aria-pressed={selectedCategoryId === 'ALL'}
            className={`px-2 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
              selectedCategoryId === 'ALL'
                ? 'bg-white text-black border-white'
                : 'bg-surface-container text-zinc-300 border-white/15 hover:text-white'
            }`}
          >
            Todos en{' '}
            {CLUB_CATEGORY_FAMILIES.find((f) => f.code === selectedFamily)?.shortLabel || selectedFamily}
          </button>

          {familyTeamSubChips.map(({ category, shortLabel, count, hasLive }) => {
            const isSelected = selectedCategoryId === category.id;
            const theme = getTeamColorTheme(category.name);
            const activeCls = theme.colorKey
              ? `${theme.activeBgClass} border-2 ${theme.borderClass} ${theme.activeTextClass} shadow-[2px_2px_0px_0px_#0e0e0e]`
              : 'bg-primary-container text-white border border-primary shadow-[2px_2px_0px_0px_#0e0e0e]';
            const idleCls = theme.colorKey
              ? `bg-surface-container-low ${theme.textClass} border border-white/15 hover:border-white/40 hover:bg-surface-container-high`
              : 'bg-surface-container-low text-tertiary border border-white/10 hover:text-white hover:border-primary/40';

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategoryId(category.id)}
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-1.5 px-2 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  isSelected ? activeCls : idleCls
                }`}
              >
                {theme.colorKey && (
                  <span className={`w-2 h-2 rounded-full shrink-0 ${theme.dotClass}`} aria-hidden="true" />
                )}
                {hasLive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" aria-hidden="true" />
                )}
                <span>{shortLabel}</span>
                <span className="font-mono text-[10px] opacity-80">({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Carrusel horizontal de tarjetas con botones flotantes y soporte drag en Desktop */}
      {currentList.length === 0 ? (
        <div className="bg-surface-container-low/80 border border-white/10 p-4 text-center flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-tertiary">
            {selectedFamily !== 'ALL'
              ? `No hay partidos ${
                  activeTab === 'today'
                    ? `para hoy (${formatMadridDate(`${effectiveTodayStr}T12:00:00Z`)})`
                    : activeTab === 'finished'
                    ? 'finalizados'
                    : 'programados'
                } en ${
                  CLUB_CATEGORY_FAMILIES.find((f) => f.code === selectedFamily)?.shortLabel || selectedFamily
                }.`
              : `No hay partidos registrados para hoy (${formatMadridDate(`${effectiveTodayStr}T12:00:00Z`)}).`}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {activeTab === 'today' && (
              <button
                type="button"
                onClick={() => {
                  userChangedTabRef.current = true;
                  setActiveTab('upcoming');
                }}
                className="px-3.5 py-2 bg-primary-container hover:bg-cta-hover text-white text-[11px] uppercase font-bold tracking-wider shadow-[2px_2px_0px_0px_#0e0e0e] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer"
              >
                Ver Próximos{selectedFamily !== 'ALL' ? ` de ${CLUB_CATEGORY_FAMILIES.find((f) => f.code === selectedFamily)?.shortLabel}` : ' Partidos'}
              </button>
            )}
            {selectedFamily !== 'ALL' && (
              <button
                type="button"
                onClick={() => {
                  setSelectedFamily('ALL');
                  setSelectedCategoryId('ALL');
                }}
                className="px-3.5 py-2 bg-surface-container-high hover:bg-surface-bright border border-white/15 text-white text-[11px] uppercase font-bold tracking-wider cursor-pointer"
              >
                Mostrar todas las categorías
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="relative group/carousel">
          {/* Botón flotante Izquierda en Desktop */}
          {canScrollLeft && currentList.length > 1 && (
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              aria-label="Desplazar partidos a la izquierda"
              title="Anterior"
              className="hidden sm:flex absolute -left-2 top-1/2 -translate-y-1/2 z-40 w-9 h-14 bg-black/85 hover:bg-primary-container text-white items-center justify-center border border-white/20 hover:border-primary-container/80 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.6)] transition-all rounded-r cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
          )}

          {/* Botón flotante Derecha en Desktop */}
          {canScrollRight && currentList.length > 1 && (
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              aria-label="Desplazar partidos a la derecha"
              title="Siguiente"
              className="hidden sm:flex absolute -right-2 top-1/2 -translate-y-1/2 z-40 w-9 h-14 bg-black/85 hover:bg-primary-container text-white items-center justify-center border border-white/20 hover:border-primary-container/80 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.6)] transition-all rounded-l cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          )}

          <div
            ref={carouselRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className={`flex gap-2.5 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth snap-x snap-mandatory ${
              isDragging ? 'cursor-grabbing select-none' : 'sm:cursor-grab'
            }`}
          >
          {currentList.map((match) => {
            const isLive = match.status === 'LIVE';
            const isFinished = match.status === 'FINISHED';
            const hasScoreboard = isLive || isFinished;
            const totalSets = getTotalSetsDisplay(match);
            const setColumns = hasScoreboard ? getTennisSetColumns(match) : [];
            const isRefreshing = refreshingIds.has(match.id);
            const compactCols = setColumns.length >= 4;
            const isSingleCard = currentList.length === 1;
            const isDoubleCard = currentList.length === 2;
            const matchTimeLabel =
              !match.dateUnconfirmed && match.matchDate && !match.timeUnconfirmed
                ? formatMadridTime(match.matchDate)
                : '';
            const formattedMatchDateLong =
              !match.dateUnconfirmed && match.matchDate
                ? match.dateStr === effectiveTodayStr
                  ? 'Hoy'
                  : formatMadridDate(match.matchDate, {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                : '';
            const isStreamingThisMatch = Boolean(
              mounted && streamingStatus.active && streamingStatus.matchId === match.id
            );
            const candidateUrl = isStreamingThisMatch
              ? streamingStatus.url
              : ((mounted ? recordings[match.id] : null) || match.videoUrl);
            const videoTargetUrl = isValidYouTubeUrl(candidateUrl) ? candidateUrl : null;
            const isLiveVideo = isStreamingThisMatch;

            return (
              <div
                key={`${activeTab}-${match.id}`}
                id={`hero-card-${activeTab}-${match.id}`}
                className={`group relative shrink-0 overflow-hidden ${
                  isSingleCard
                    ? 'w-full sm:w-[460px] lg:w-[520px] snap-start'
                    : isDoubleCard
                    ? 'w-[calc(100%-2.5rem)] sm:w-[calc(50%-0.5rem)] sm:min-w-[360px] lg:max-w-[580px] snap-start'
                    : 'w-[calc(100%-2.5rem)] sm:w-[360px] lg:w-[390px] snap-center first:snap-start last:snap-end'
                } bg-surface-container-low/95 hover:bg-surface-container-high border p-3 sm:p-3.5 flex flex-col justify-between transition-all duration-200 shadow-md hover:-translate-y-0.5 ${
                  isLive
                    ? 'border-red-500/70 shadow-[0_0_15px_rgba(239,68,68,0.22)]'
                    : match.status === 'POSTPONED'
                    ? 'border-amber-500/40 hover:border-amber-500/70'
                    : match.status === 'CANCELLED'
                    ? 'border-red-500/40 hover:border-red-500/70'
                    : 'border-white/10 hover:border-primary-container'
                }`}
                title={`${match.categoryName}: ${match.homeTeamName} vs ${match.awayTeamName}`}
              >
                <Link
                  href={`/partidos?cat=${match.categoryId}&match=${match.id}`}
                  onClick={(e) => {
                    if (hasDraggedRef.current) {
                      e.preventDefault();
                    }
                  }}
                  aria-label={`Ver detalles del partido ${match.homeTeamName} contra ${match.awayTeamName}`}
                  className="absolute inset-0 z-0 rounded-sm"
                />

                {/* 1. Cabecera: Jornada, Categoría y a la derecha [Botón Actualizar Icono] + [Icono Casa/Fuera] */}
                <div className="relative z-30 flex items-center justify-between gap-1.5 pb-1.5 border-b border-white/10">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="px-1.5 py-0.5 bg-primary-container text-white font-mono text-[10px] font-bold shrink-0">
                      J{match.round}
                    </span>
                    <span
                      className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-wide truncate ${
                        getTeamColorTheme(match.categoryName).colorKey
                          ? getTeamColorTheme(match.categoryName).textClass
                          : 'text-white'
                      }`}
                    >
                      {match.categoryName}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {!isFinished && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          refreshSingleMatch(match.id, false);
                        }}
                        disabled={isRefreshing}
                        className={`w-9 h-9 flex items-center justify-center shrink-0 overflow-hidden border transition-colors cursor-pointer ${
                          isLive
                            ? 'bg-red-950/90 hover:bg-red-800 text-red-200 border-red-500/50'
                            : 'bg-surface-container-highest hover:bg-primary-container text-tertiary hover:text-white border-white/15'
                        }`}
                        title={`Actualizar marcador desde ${match.id.startsWith('afade-') ? 'ligaafade.es' : 'favoley.net'}`}
                        aria-label="Actualizar marcador"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-white' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    )}

                    {/* Icono de En Casa o Fuera */}
                    <span
                      className={`w-9 h-9 flex items-center justify-center shrink-0 border ${
                        match.isClubHome
                          ? 'text-primary bg-primary-container/15 border-primary-container/30'
                          : 'text-tertiary bg-white/5 border-white/10'
                      }`}
                      title={match.isClubHome ? 'En casa (Pabellón Sergio Scariolo)' : 'Fuera / A domicilio'}
                    >
                      {match.isClubHome ? (
                        <Home className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Plane className="w-4 h-4" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </div>

                {/* 2. Franja dedicada de Estado + Fecha + Hora (y botón Vídeo) sin competir con las columnas de sets */}
                <div className="relative z-10 pointer-events-none flex items-center justify-between gap-2 pt-2 pb-1">
                  <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                    {isLive ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-red-400">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        <span>
                          En Juego
                          {!match.dateUnconfirmed && match.matchDate
                            ? ` · ${
                                match.dateStr === effectiveTodayStr
                                  ? 'Hoy'
                                  : formatMadridDate(match.matchDate, { day: 'numeric', month: 'short' })
                              }${matchTimeLabel ? ` · ${matchTimeLabel}h` : ''}`
                            : ''}
                        </span>
                      </span>
                    ) : match.status === 'POSTPONED' ? (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        Aplazado
                      </span>
                    ) : match.status === 'CANCELLED' ? (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-red-400">
                        Cancelado
                      </span>
                    ) : isFinished ? (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                        Final
                        {!match.dateUnconfirmed && match.matchDate
                          ? ` · ${formattedMatchDateLong}${matchTimeLabel ? ` · ${matchTimeLabel}h` : ''}`
                          : ' · Sin fecha'}
                      </span>
                    ) : match.dateUnconfirmed || !match.matchDate ? (
                      <span className="text-[11px] font-semibold text-amber-300/90">
                        Fecha por confirmar
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-tertiary capitalize">
                        {match.dateStr === effectiveTodayStr
                          ? 'Hoy'
                          : formatMadridDate(match.matchDate, {
                              weekday: 'short',
                              day: 'numeric',
                              month: 'short',
                            })}
                        {matchTimeLabel ? ` · ${matchTimeLabel}h` : ''}
                      </span>
                    )}
                  </div>

                  {/* Botón Icono YouTube + 'Vídeo' o 'Ver partido' */}
                  {videoTargetUrl && isValidYouTubeUrl(videoTargetUrl) && (
                    <a
                      href={videoTargetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className={`pointer-events-auto relative z-30 inline-flex items-center gap-1 font-bold uppercase tracking-wider rounded-none transition-all shadow-sm shrink-0 ${
                        hasScoreboard ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-0.5 text-[10px]'
                      } ${
                        isLiveVideo
                          ? 'bg-red-600 hover:bg-red-500 text-white animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                          : 'bg-red-600/90 hover:bg-red-600 text-white hover:scale-105'
                      }`}
                      title={isLiveVideo ? 'Ver retransmisión en directo en YouTube' : 'Ver partido en diferido en YouTube'}
                      aria-label={isLiveVideo ? 'Ver partido en directo en YouTube' : 'Ver partido en diferido en YouTube'}
                    >
                      <svg className="w-3 h-3 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                      <span>{hasScoreboard ? 'Vídeo' : 'Ver partido'}</span>
                    </a>
                  )}
                </div>

                {/* Encabezados de Sets (S1, S2... | SETS) alineados a la derecha en su propia línea */}
                {hasScoreboard && !(match.status === 'POSTPONED' || match.status === 'CANCELLED') && (
                  <div className="relative z-10 pointer-events-none flex items-center justify-end gap-1 pb-1">
                    {setColumns.map((col, idx) => (
                      <span
                        key={`hdr-${idx}`}
                        className={`${
                          compactCols ? 'w-6 sm:w-[28px]' : 'w-7 sm:w-[32px]'
                        } text-center font-mono text-[10px] font-extrabold uppercase ${
                          col.isCurrent ? 'text-red-400' : 'text-tertiary'
                        }`}
                      >
                        {col.label}
                      </span>
                    ))}
                    <span className="w-7 sm:w-9 ml-0.5 pl-1 border-l border-white/15 text-center font-mono text-[10px] font-extrabold uppercase text-primary">
                      SETS
                    </span>
                  </div>
                )}

                {/* 3. Filas de Equipos + Sets o Sello APLAZADO/CANCELADO en flujo flex sin solapes */}
                <div className={`relative z-10 pointer-events-none flex items-center justify-between pt-0.5 ${isSingleCard || isDoubleCard ? 'gap-3' : 'gap-2'}`}>
                  <div className={`flex-1 min-w-0 ${isSingleCard || isDoubleCard ? 'space-y-2.5' : 'space-y-2'}`}>
                    {/* Fila Equipo Local */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0 flex-1" title={match.homeTeamName}>
                        <Image
                          src={getTeamLogo(match.homeTeamName)}
                          alt={match.homeTeamName}
                          width={32}
                          height={32}
                          className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
                        />
                        <span
                          className={`font-display-xl text-base sm:text-lg tracking-wider uppercase leading-none shrink-0 w-9 sm:w-10 ${
                            match.isClubHome
                              ? getTeamColorTheme(match.categoryName).colorKey
                                ? getTeamColorTheme(match.categoryName).textClass
                                : 'text-primary'
                              : 'text-white'
                          }`}
                        >
                          {getTeamInitials(match.homeTeamName)}
                        </span>
                        <div className="min-w-0 flex-1 overflow-hidden mask-fade-edges">
                          <div className="animate-team-marquee items-center whitespace-nowrap text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-tertiary/90">
                            <span className="pr-6">{match.homeTeamName}</span>
                            <span className="pr-6" aria-hidden="true">
                              {match.homeTeamName}
                            </span>
                          </div>
                        </div>
                      </div>

                      {hasScoreboard && !(match.status === 'POSTPONED' || match.status === 'CANCELLED') && (
                        <div className="flex items-center gap-1 shrink-0">
                          {setColumns.map((col, idx) => (
                            <span
                              key={`home-set-${idx}`}
                              className={`${
                                compactCols ? 'w-6 sm:w-[28px] text-xs sm:text-sm' : 'w-7 sm:w-[32px] text-sm sm:text-base'
                              } h-7 flex items-center justify-center font-mono font-extrabold leading-none rounded-[2px] ${
                                col.isCurrent
                                  ? 'bg-red-950/60 border border-red-500/40'
                                  : 'bg-white/[0.04]'
                              } ${getPointColorClass(col.home, col.away)}`}
                            >
                              {col.home}
                            </span>
                          ))}
                          <span
                            className={`w-7 sm:w-9 ml-0.5 pl-1 border-l border-white/15 h-7 flex items-center justify-center font-display-xl text-base sm:text-lg font-bold leading-none bg-white/[0.08] ${getPointColorClass(
                              totalSets.home,
                              totalSets.away
                            )}`}
                          >
                            {totalSets.home}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Fila Equipo Visitante */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0 flex-1" title={match.awayTeamName}>
                        <Image
                          src={getTeamLogo(match.awayTeamName)}
                          alt={match.awayTeamName}
                          width={32}
                          height={32}
                          className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
                        />
                        <span
                          className={`font-display-xl text-base sm:text-lg tracking-wider uppercase leading-none shrink-0 w-9 sm:w-10 ${
                            !match.isClubHome
                              ? getTeamColorTheme(match.categoryName).colorKey
                                ? getTeamColorTheme(match.categoryName).textClass
                                : 'text-primary'
                              : 'text-white'
                          }`}
                        >
                          {getTeamInitials(match.awayTeamName)}
                        </span>
                        <div className="min-w-0 flex-1 overflow-hidden mask-fade-edges">
                          <div className="animate-team-marquee items-center whitespace-nowrap text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-tertiary/90">
                            <span className="pr-6">{match.awayTeamName}</span>
                            <span className="pr-6" aria-hidden="true">
                              {match.awayTeamName}
                            </span>
                          </div>
                        </div>
                      </div>

                      {hasScoreboard && !(match.status === 'POSTPONED' || match.status === 'CANCELLED') && (
                        <div className="flex items-center gap-1 shrink-0">
                          {setColumns.map((col, idx) => (
                            <span
                              key={`away-set-${idx}`}
                              className={`${
                                compactCols ? 'w-6 sm:w-[28px] text-xs sm:text-sm' : 'w-7 sm:w-[32px] text-sm sm:text-base'
                              } h-7 flex items-center justify-center font-mono font-extrabold leading-none rounded-[2px] ${
                                col.isCurrent
                                  ? 'bg-red-950/60 border border-red-500/40'
                                  : 'bg-white/[0.04]'
                              } ${getPointColorClass(col.away, col.home)}`}
                            >
                              {col.away}
                            </span>
                          ))}
                          <span
                            className={`w-7 sm:w-9 ml-0.5 pl-1 border-l border-white/15 h-7 flex items-center justify-center font-display-xl text-base sm:text-lg font-bold leading-none bg-white/[0.08] ${getPointColorClass(
                              totalSets.away,
                              totalSets.home
                            )}`}
                          >
                            {totalSets.away}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sello de APLAZADO / CANCELADO a la derecha sin posicionamiento absoluto */}
                  {(match.status === 'POSTPONED' || match.status === 'CANCELLED') && (
                    <div className="pointer-events-none shrink-0 flex items-center justify-end">
                      <div
                        className={`-rotate-3 sm:-rotate-6 transform px-2 sm:px-2.5 py-1 border-2 font-display-xl text-[11px] sm:text-xs tracking-[0.14em] uppercase font-black shadow-[0_4px_16px_rgba(0,0,0,0.75)] select-none rounded-[2px] ${
                          match.status === 'CANCELLED'
                            ? 'bg-red-950/95 text-red-200 border-red-500'
                            : 'bg-amber-500/95 text-black border-amber-200'
                        }`}
                      >
                        {match.statusText?.toUpperCase() || (match.status === 'CANCELLED' ? 'CANCELADO' : 'APLAZADO')}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
          </div>
        </div>
      )}
    </div>
  );
}
