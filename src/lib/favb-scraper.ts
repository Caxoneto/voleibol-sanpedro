/**
 * Extractor y Sincronizador Oficial con favoley.net (Federación Andaluza de Voleibol)
 * Sincroniza automáticamente y bajo demanda:
 * - Resultados en vivo y parciales set a set
 * - Cambios federativos de fecha, hora, pabellón y nombres de equipos
 * - Plantillas oficiales de jugadores/as y cuerpo técnico desde las actas de partido
 * - Tablas de clasificación de las competiciones oficiales
 */

import {
  FAVB_CATEGORIES,
  FAVB_TEAMS,
  FAVB_MATCHES,
  FAVB_STANDINGS,
  FAVB_PLAYERS,
  FAVB_STAFF,
} from './favb-data';
import { AFADE_CATEGORIES, AFADE_STANDINGS } from './afade-data';
import { getConsolidatedAfadeMatches, getFastAfadeSnapshot, syncAfadeData } from './afade-scraper';
import { Standings, Player, Staff, Position, StaffRole, MatchReferee, MatchRosterPerson } from './types';
import { formatMadridDateString, formatMadridTime, madridLocalToUtcIso } from './date-utils';
import { queryNeon } from './streaming-store';
import { sanitizeHttpsUrl } from './validators';

export interface FavbCompetitionMeta {
  code: string;
  categoryId: string;
  teamId: string;
  clubTeamName: string;
  favbId: number;
  grupo: number;
  fase: number;
  name: string;
  category: string;
  gender: 'MASCULINO' | 'FEMENINO' | 'MIXTO';
  season: string;
}

export const FAVB_COMPETITIONS: FavbCompetitionMeta[] = [
  // 1ª División Andaluza Senior Femenina
  {
    code: 'AN1AF26-1',
    categoryId: 'cat-senior-fem',
    teamId: 'team-sf',
    clubTeamName: 'VOLEIBOL SAN PEDRO',
    favbId: 1,
    grupo: 13,
    fase: 14,
    name: '1ª DIVISIÓN ANDALUZA SENIOR FEMENINA',
    category: 'Senior Femenino (1ª Andaluza)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // 2ª División Andaluza Senior Masculina
  {
    code: 'AN2AM26-1365',
    categoryId: 'cat-senior-masc',
    teamId: 'team-sm',
    clubTeamName: 'VOLEIBOL SAN PEDRO',
    favbId: 1365,
    grupo: 127,
    fase: 179,
    name: '2ª DIVISIÓN ANDALUZA MASCULINA - G4B',
    category: 'Senior Masculino (2ª Andaluza · G4B)',
    gender: 'MASCULINO',
    season: '2026/2027',
  },
  // Juvenil Masculino
  {
    code: 'MAJM26-1321',
    categoryId: 'cat-juvenil-masc',
    teamId: 'team-jm',
    clubTeamName: 'VOLEIBOL SAN PEDRO',
    favbId: 1321,
    grupo: 35,
    fase: 36,
    name: 'JUVENIL MASCULINO MÁLAGA - G2',
    category: 'Juvenil Masculino (G2)',
    gender: 'MASCULINO',
    season: '2026/2027',
  },
  // Juvenil Femenino Rojo
  {
    code: 'MAJF26-1330-ORO',
    categoryId: 'cat-juvenil-fem-rojo',
    teamId: 'team-jf-rojo',
    clubTeamName: 'VOLEIBOL SAN PEDRO ROJO',
    favbId: 1330,
    grupo: 43,
    fase: 44,
    name: 'JUVENIL FEMENINO MÁLAGA - LIGA ORO · G1',
    category: 'Juvenil Femenino Rojo (Oro · G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Juvenil Femenino Negro
  {
    code: 'MAJF26-1330-PLATA',
    categoryId: 'cat-juvenil-fem-negro',
    teamId: 'team-jf-negro',
    clubTeamName: 'VOLEIBOL SAN PEDRO NEGRO',
    favbId: 1330,
    grupo: 99,
    fase: 128,
    name: 'JUVENIL FEMENINO MÁLAGA - LIGA PLATA · G1',
    category: 'Juvenil Femenino Negro (Plata · G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Cadete Masculino
  {
    code: 'MACM26-1313',
    categoryId: 'cat-cadete-masc',
    teamId: 'team-cm',
    clubTeamName: 'VOLEIBOL SAN PEDRO',
    favbId: 1313,
    grupo: 72,
    fase: 94,
    name: 'CADETE MASCULINO MÁLAGA - G2',
    category: 'Cadete Masculino (G2)',
    gender: 'MASCULINO',
    season: '2026/2027',
  },
  // Cadete Femenino Rojo
  {
    code: 'MACF26-1304-ORO',
    categoryId: 'cat-cadete-fem-rojo',
    teamId: 'team-cf-rojo',
    clubTeamName: 'VOLEIBOL SAN PEDRO ROJO',
    favbId: 1304,
    grupo: 76,
    fase: 100,
    name: 'CADETE FEMENINO MÁLAGA - LIGA ORO · G2',
    category: 'Cadete Femenino Rojo (Oro · G2)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Cadete Femenino Negro
  {
    code: 'MACF26-1304-PLATA',
    categoryId: 'cat-cadete-fem-negro',
    teamId: 'team-cf-negro',
    clubTeamName: 'VOLEIBOL SAN PEDRO NEGRO',
    favbId: 1304,
    grupo: 100,
    fase: 132,
    name: 'CADETE FEMENINO MÁLAGA - LIGA PLATA · G3',
    category: 'Cadete Femenino Negro (Plata · G3)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Infantil Masculino
  {
    code: 'MAIM26-1288',
    categoryId: 'cat-infantil-masc',
    teamId: 'team-im',
    clubTeamName: 'VOLEIBOL SAN PEDRO',
    favbId: 1288,
    grupo: 71,
    fase: 92,
    name: 'INFANTIL MASCULINO MÁLAGA - G1',
    category: 'Infantil Masculino (G1)',
    gender: 'MASCULINO',
    season: '2026/2027',
  },
  // Infantil Femenino Rojo
  {
    code: 'MAIF26-1299-ORO',
    categoryId: 'cat-infantil-fem-rojo',
    teamId: 'team-if-rojo',
    clubTeamName: 'VOLEIBOL SAN PEDRO ROJO',
    favbId: 1299,
    grupo: 75,
    fase: 97,
    name: 'INFANTIL FEMENINO MÁLAGA - LIGA ORO · G1',
    category: 'Infantil Femenino Rojo (Oro · G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Infantil Femenino Negro
  {
    code: 'MAIF26-1299-ORO-2',
    categoryId: 'cat-infantil-fem-negro',
    teamId: 'team-if-negro',
    clubTeamName: 'VOLEIBOL SAN PEDRO NEGRO',
    favbId: 1299,
    grupo: 75,
    fase: 98,
    name: 'INFANTIL FEMENINO MÁLAGA - LIGA ORO · G2',
    category: 'Infantil Femenino Negro (Oro · G2)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Infantil Femenino Blanco
  {
    code: 'MAIF26-1299-PLATA-BLANCO',
    categoryId: 'cat-infantil-fem-blanco',
    teamId: 'team-if-blanco',
    clubTeamName: 'VOLEIBOL SAN PEDRO BLANCO',
    favbId: 1299,
    grupo: 101,
    fase: 134,
    name: 'INFANTIL FEMENINO MÁLAGA - LIGA PLATA · G2',
    category: 'Infantil Femenino Blanco (Plata · G2)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Infantil Femenino Gris
  {
    code: 'MAIF26-1299-PLATA-GRIS',
    categoryId: 'cat-infantil-fem-gris',
    teamId: 'team-if-gris',
    clubTeamName: 'VOLEIBOL SAN PEDRO GRIS',
    favbId: 1299,
    grupo: 101,
    fase: 133,
    name: 'INFANTIL FEMENINO MÁLAGA - LIGA PLATA · G1',
    category: 'Infantil Femenino Gris (Plata · G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Alevín Masculino Rojo
  {
    code: 'MAAM26-1249-ROJO',
    categoryId: 'cat-alevin-masc-rojo',
    teamId: 'team-am-rojo',
    clubTeamName: 'VOLEIBOL SAN PEDRO ROJO',
    favbId: 1249,
    grupo: 167,
    fase: 244,
    name: 'ALEVÍN MASCULINO MÁLAGA - G1',
    category: 'Alevín Masculino Rojo (G1)',
    gender: 'MASCULINO',
    season: '2026/2027',
  },
  // Alevín Masculino Negro
  {
    code: 'MAAM26-1249-NEGRO',
    categoryId: 'cat-alevin-masc-negro',
    teamId: 'team-am-negro',
    clubTeamName: 'VOLEIBOL SAN PEDRO NEGRO',
    favbId: 1249,
    grupo: 167,
    fase: 244,
    name: 'ALEVÍN MASCULINO MÁLAGA - G1',
    category: 'Alevín Masculino Negro (G1)',
    gender: 'MASCULINO',
    season: '2026/2027',
  },
  // Alevín Femenino Rojo (Oro)
  {
    code: 'MAAF26-1259-ORO-ROJO',
    categoryId: 'cat-alevin-fem-rojo',
    teamId: 'team-af-rojo',
    clubTeamName: 'VOLEIBOL SAN PEDRO ROJO',
    favbId: 1259,
    grupo: 168,
    fase: 245,
    name: 'ALEVÍN FEMENINO MÁLAGA - LIGA ORO',
    category: 'Alevín Femenino Rojo (Oro)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Alevín Femenino Negro (Oro)
  {
    code: 'MAAF26-1259-ORO-NEGRO',
    categoryId: 'cat-alevin-fem-negro',
    teamId: 'team-af-negro',
    clubTeamName: 'VOLEIBOL SAN PEDRO NEGRO',
    favbId: 1259,
    grupo: 168,
    fase: 245,
    name: 'ALEVÍN FEMENINO MÁLAGA - LIGA ORO',
    category: 'Alevín Femenino Negro (Oro)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Alevín Femenino Azul (Plata G1)
  {
    code: 'MAAF26-1259-PLATA1-AZUL',
    categoryId: 'cat-alevin-fem-azul',
    teamId: 'team-af-azul',
    clubTeamName: 'VOLEIBOL SAN PEDRO AZUL',
    favbId: 1259,
    grupo: 169,
    fase: 246,
    name: 'ALEVÍN FEMENINO MÁLAGA - LIGA PLATA · G1',
    category: 'Alevín Femenino Azul (Plata · G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Alevín Femenino Rosa (Plata G1)
  {
    code: 'MAAF26-1259-PLATA1-ROSA',
    categoryId: 'cat-alevin-fem-rosa',
    teamId: 'team-af-rosa',
    clubTeamName: 'VOLEIBOL SAN PEDRO ROSA',
    favbId: 1259,
    grupo: 169,
    fase: 246,
    name: 'ALEVÍN FEMENINO MÁLAGA - LIGA PLATA · G1',
    category: 'Alevín Femenino Rosa (Plata · G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Alevín Femenino Verde (Plata G1)
  {
    code: 'MAAF26-1259-PLATA1-VERDE',
    categoryId: 'cat-alevin-fem-verde',
    teamId: 'team-af-verde',
    clubTeamName: 'VOLEIBOL SAN PEDRO VERDE',
    favbId: 1259,
    grupo: 169,
    fase: 246,
    name: 'ALEVÍN FEMENINO MÁLAGA - LIGA PLATA · G1',
    category: 'Alevín Femenino Verde (Plata · G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Alevín Femenino Blanco (Plata G2)
  {
    code: 'MAAF26-1259-PLATA2-BLANCO',
    categoryId: 'cat-alevin-fem-blanco',
    teamId: 'team-af-blanco',
    clubTeamName: 'VOLEIBOL SAN PEDRO BLANCO',
    favbId: 1259,
    grupo: 169,
    fase: 247,
    name: 'ALEVÍN FEMENINO MÁLAGA - LIGA PLATA · G2',
    category: 'Alevín Femenino Blanco (Plata · G2)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Alevín Femenino Gris (Plata G2)
  {
    code: 'MAAF26-1259-PLATA2-GRIS',
    categoryId: 'cat-alevin-fem-gris',
    teamId: 'team-af-gris',
    clubTeamName: 'VOLEIBOL SAN PEDRO GRIS',
    favbId: 1259,
    grupo: 169,
    fase: 247,
    name: 'ALEVÍN FEMENINO MÁLAGA - LIGA PLATA · G2',
    category: 'Alevín Femenino Gris (Plata · G2)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Benjamín Masculino
  {
    code: 'MABM26-1265',
    categoryId: 'cat-benjamin-masc',
    teamId: 'team-bm',
    clubTeamName: 'VOLEIBOL SAN PEDRO',
    favbId: 1265,
    grupo: 165,
    fase: 242,
    name: 'BENJAMÍN MASCULINO MÁLAGA - G1',
    category: 'Benjamín Masculino (G1)',
    gender: 'MASCULINO',
    season: '2026/2027',
  },
  // Benjamín Femenino Rojo
  {
    code: 'MABF26-1272-ROJO',
    categoryId: 'cat-benjamin-fem-rojo',
    teamId: 'team-bf-rojo',
    clubTeamName: 'VOLEIBOL SAN PEDRO ROJO',
    favbId: 1272,
    grupo: 166,
    fase: 243,
    name: 'BENJAMÍN FEMENINO MÁLAGA - G1',
    category: 'Benjamín Femenino Rojo (G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
  // Benjamín Femenino Negro
  {
    code: 'MABF26-1272-NEGRO',
    categoryId: 'cat-benjamin-fem-negro',
    teamId: 'team-bf-negro',
    clubTeamName: 'VOLEIBOL SAN PEDRO NEGRO',
    favbId: 1272,
    grupo: 166,
    fase: 243,
    name: 'BENJAMÍN FEMENINO MÁLAGA - G1',
    category: 'Benjamín Femenino Negro (G1)',
    gender: 'FEMENINO',
    season: '2026/2027',
  },
];

export interface FavbMatch {
  id: string;
  favbId?: string;
  teamId?: string;
  competitionCode: string;
  competitionName: string;
  categoryId?: string;
  categoryName: string;
  round: number;
  homeTeam: string;
  awayTeam: string;
  matchDate: string;
  dateStr: string;
  timeStr: string;
  dateUnconfirmed?: boolean;
  timeUnconfirmed?: boolean;
  venue: string;
  court?: string;
  locality?: string;
  googleMapsUrl?: string;
  status: 'SCHEDULED' | 'FINISHED' | 'LIVE' | 'POSTPONED' | 'CANCELLED';
  homeScore?: number;
  awayScore?: number;
  setScores?: { home: number; away: number }[];
  currentSetScore?: { set: string; home: number; away: number };
  isClubHome: boolean;
  favbUrl: string;
  statusText?: string;
  lastChecked?: string;
  afadeId?: string | number;
  association?: 'FAVB' | 'AFADE';
  videoUrl?: string;
  referees?: MatchReferee[];
  homeRoster?: MatchRosterPerson[];
  awayRoster?: MatchRosterPerson[];
  homeRosterCount?: number;
  awayRosterCount?: number;
}

export interface FavbStanding {
  pos: number;
  team: string;
  pts: number;
  pj: number;
  pg: number;
  pp: number;
  pg3?: number;
  pg2?: number;
  pp1?: number;
  pp0?: number;
  sf: number;
  sc: number;
  cs?: number;
  pf?: number;
  pc?: number;
  cp?: number;
  isCurrentClub: boolean;
}

export interface ScrapedMatchScore {
  favbId: string;
  status: 'SCHEDULED' | 'FINISHED' | 'LIVE' | 'POSTPONED' | 'CANCELLED';
  statusText: string;
  homeScore?: number;
  awayScore?: number;
  setScores: { home: number; away: number }[];
  currentSetScore?: { set: string; home: number; away: number };
  lastChecked: string;
  error?: string;
}

export interface FavbRawPersona {
  nombre: string;
  tipo: string;
  dorsal: string;
  capitan: number;
  libero: number;
}

interface FavbJsonMatchDetails {
  favbId: string;
  status: 'SCHEDULED' | 'FINISHED' | 'LIVE' | 'POSTPONED' | 'CANCELLED';
  statusText: string;
  homeTeam?: string;
  awayTeam?: string;
  isClubHome?: boolean;
  matchDateIso?: string;
  dateUnconfirmed?: boolean;
  timeUnconfirmed?: boolean;
  venue?: string;
  court?: string;
  locality?: string;
  googleMapsUrl?: string;
  homeScore?: number;
  awayScore?: number;
  setScores: { home: number; away: number }[];
  referees?: MatchReferee[];
  homeRoster?: MatchRosterPerson[];
  awayRoster?: MatchRosterPerson[];
  clubPersonas: FavbRawPersona[];
  clubPersonasByTeamName: Record<string, FavbRawPersona[]>;
}

interface CacheState {
  lastSync: number;
  matches: FavbMatch[];
  standings: Record<string, FavbStanding[]>;
}

const CACHE_TTL_MS = 20 * 1000; // 20 segundos de caché para reflejar cambios en vivo rápidamente
const ROSTER_CACHE_TTL_MS = 60 * 1000; // 60 segundos para plantillas salvo force=true
const FAVB_FETCH_CONCURRENCY = 8;
const FAVB_FORCE_FETCH_CONCURRENCY = 10;

const SPORTS_CACHE_KEYS = {
  matches: 'favb_matches_v2',
  rosters: 'favb_rosters_v2',
  standings: 'favb_standings_v2',
} as const;

export interface SyncRefreshOptions {
  cooldownMs?: number;
}

let lastForceSyncTime = 0;
let lastForceStandingsTime = 0;
let lastForceRostersTime = 0;
const MIN_FORCE_COOLDOWN_MS = 3 * 1000;
export const PUBLIC_FORCE_COOLDOWN_MS = 15 * 1000;

let cache: CacheState = {
  lastSync: 0,
  matches: [],
  standings: {},
};

let inFlightMatchesSync: Promise<{
  success: boolean;
  matches: FavbMatch[];
  lastSync: Date;
  fromCache: boolean;
}> | null = null;

let inFlightRostersSync: Promise<{
  success: boolean;
  players: Player[];
  staff: Staff[];
  lastSync: Date;
  fromCache: boolean;
}> | null = null;

let inFlightStandingsSync: Promise<{
  success: boolean;
  standings: Standings[];
  lastSync: Date;
  fromCache: boolean;
}> | null = null;

// Memoria acumulativa en servidor de convocatorias extraídas por equipo y partidos finalizados ya procesados
const scrapedPersonasByTeam = new Map<string, Map<string, FavbRawPersona>>();
const processedFinishedRosterMatchIds = new Set<string>();

/**
 * Ejecuta tareas asíncronas con concurrencia máxima acotada para evitar fan-out excesivo en Netlify Lambdas.
 */
async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<R>
): Promise<PromiseSettledResult<R>[]> {
  if (items.length === 0) return [];
  const limit = Math.max(1, Math.min(concurrency, items.length));
  const results = new Array<PromiseSettledResult<R>>(items.length);
  let nextIndex = 0;

  async function runWorker(): Promise<void> {
    while (nextIndex < items.length) {
      const currentIdx = nextIndex++;
      try {
        const value = await worker(items[currentIdx]);
        results[currentIdx] = { status: 'fulfilled', value };
      } catch (reason) {
        results[currentIdx] = { status: 'rejected', reason };
      }
    }
  }

  await Promise.all(Array.from({ length: limit }, () => runWorker()));
  return results;
}

async function readFavbSportsCache<T>(cacheKey: string): Promise<{ data: T; lastSync: number } | null> {
  try {
    const rows = await queryNeon<{ payload_json: unknown; updated_at: string }>(
      'SELECT payload_json, updated_at FROM sports_cache WHERE cache_key = $1 LIMIT 1;',
      [cacheKey]
    );
    if (!rows || rows.length === 0 || !rows[0].payload_json) {
      return null;
    }
    const raw = rows[0].payload_json;
    const parsed = (typeof raw === 'string' ? JSON.parse(raw) : raw) as T & { lastSync?: number };
    if (!parsed || typeof parsed !== 'object') {
      return null;
    }
    const updatedMs = rows[0].updated_at ? new Date(rows[0].updated_at).getTime() : 0;
    const lastSync =
      typeof parsed.lastSync === 'number' && parsed.lastSync > 0 ? parsed.lastSync : updatedMs;
    return { data: parsed, lastSync };
  } catch {
    return null;
  }
}

async function writeFavbSportsCache(cacheKey: string, payload: unknown): Promise<void> {
  try {
    await queryNeon(
      `INSERT INTO sports_cache (cache_key, payload_json, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (cache_key) DO UPDATE
       SET payload_json = EXCLUDED.payload_json, updated_at = NOW();`,
      [cacheKey, JSON.stringify(payload)]
    );
  } catch {
    // Lecturas deportivas públicas: en fallo de Neon no interrumpimos la respuesta
  }
}

/**
 * Convierte una fecha (YYYY-MM-DD) y hora (HH:MM) en zona horaria Europe/Madrid a ISO UTC
 * respetando el horario de verano/invierno y hourCycle h23 bajo TZ=UTC.
 */
export function madridDateTimeToUtcIso(fechaStr: string, horaStr = '12:00'): string {
  return madridLocalToUtcIso(fechaStr, horaStr);
}

const STAFF_TECHNICAL_SUFFIXES = new Set(['C', 'AC1', 'AC2', 'E1', 'E2', 'T', 'M', 'D']);
const STAFF_SPANISH_ACCENTS: Record<string, string> = {
  vazquez: 'Vázquez',
  alcantara: 'Alcántara',
  martinez: 'Martínez',
  gomez: 'Gómez',
  rodriguez: 'Rodríguez',
  galan: 'Galán',
  garcia: 'García',
  saenz: 'Sáenz',
  munoz: 'Muñoz',
  gonzalez: 'González',
  hernandez: 'Hernández',
  jimenez: 'Jiménez',
  diaz: 'Díaz',
  perez: 'Pérez',
  lopez: 'López',
  sanchez: 'Sánchez',
  fernandez: 'Fernández',
  martin: 'Martín',
};

function formatCoachFullName(rawInput: string): string {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) return '';

  let base = trimmed;
  const commaIdx = trimmed.indexOf(',');
  if (commaIdx !== -1) {
    const left = trimmed.slice(0, commaIdx).trim();
    const right = trimmed.slice(commaIdx + 1).trim();
    if (right && STAFF_TECHNICAL_SUFFIXES.has(right.toUpperCase())) {
      base = left;
    } else if (left && right) {
      base = `${right} ${left}`.trim();
    } else {
      base = left || right;
    }
  }

  const cased = titleCase(base);
  const words = cased.split(/\s+/).filter(Boolean).map((w) => {
    const plain = w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return STAFF_SPANISH_ACCENTS[plain] || w;
  });
  const finalName = words.join(' ').trim();
  const normalized = finalName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
  if (normalized === 'ALCANTARA') {
    return 'Carlos Alberto Alcántara González';
  }
  return finalName;
}

/**
 * Consulta el endpoint JSON ligero de favoley.net (`competicion_partido_datos.php?id=XXXX`)
 * que devuelve estado, programación (fecha, hora, instalación), parciales y plantillas oficiales.
 */
export async function fetchMatchDetailsJson(favbId: string): Promise<FavbJsonMatchDetails | null> {
  const cleanNumId = favbId.replace(/^favb-/, '');
  const url = `https://favoley.net/publico/competicion_partido_datos.php?id=${encodeURIComponent(cleanNumId)}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
        Accept: 'application/json,text/plain,*/*',
        'X-Requested-With': 'XMLHttpRequest',
      },
      cache: 'no-store',
      signal: AbortSignal.timeout ? AbortSignal.timeout(6500) : undefined,
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json?.ok || !json?.datos?.partido) return null;

    const p = json.datos.partido;
    const estadoRaw = String(p.estado || '').toLowerCase();
    let status: 'SCHEDULED' | 'FINISHED' | 'LIVE' | 'POSTPONED' | 'CANCELLED' = 'SCHEDULED';
    let statusText = 'Próximo';

    if (estadoRaw.includes('aplaz')) {
      status = 'POSTPONED';
      statusText = 'Aplazado';
    } else if (estadoRaw.includes('cancel') || estadoRaw.includes('anulad')) {
      status = 'CANCELLED';
      statusText = 'Cancelado';
    } else if (estadoRaw.includes('suspend')) {
      status = 'CANCELLED';
      statusText = 'Suspendido';
    } else if (estadoRaw === 'finalizado') {
      status = 'FINISHED';
      statusText = 'Finalizado';
    } else if (estadoRaw === 'en_juego') {
      status = 'LIVE';
      statusText = 'En juego';
    }

    const homeTeam = p.local?.nombre ? String(p.local.nombre).trim() : undefined;
    const awayTeam = p.visitante?.nombre ? String(p.visitante.nombre).trim() : undefined;
    const isClubHome = homeTeam ? homeTeam.toUpperCase().includes('SAN PEDRO') : undefined;

    const hasValidDate = Boolean(
      p.fecha && /^\d{4}-\d{2}-\d{2}$/.test(String(p.fecha)) && String(p.fecha) !== '0000-00-00'
    );
    const hasValidTime = Boolean(
      p.hora && /^\d{2}:\d{2}/.test(String(p.hora)) && String(p.hora) !== '00:00'
    );

    const dateUnconfirmed = !hasValidDate;
    const timeUnconfirmed = !hasValidDate || !hasValidTime;

    let matchDateIso: string | undefined;
    if (hasValidDate) {
      const hora = hasValidTime ? String(p.hora).slice(0, 5) : '12:00';
      matchDateIso = madridDateTimeToUtcIso(String(p.fecha), hora);
    } else {
      matchDateIso = '';
    }

    const parcialesRaw = Array.isArray(json.datos.parciales) ? json.datos.parciales : [];
    const setScores = parcialesRaw.map(
      (s: { puntos_local?: number | string; puntos_visitante?: number | string }) => ({
        home: Number(s.puntos_local) || 0,
        away: Number(s.puntos_visitante) || 0,
      })
    );

    let rawHomeScore: number | undefined;
    let rawAwayScore: number | undefined;
    if (p.sets_local !== null && p.sets_local !== undefined) {
      rawHomeScore = Number(p.sets_local);
    } else if (setScores.length > 0) {
      rawHomeScore = setScores.filter((s: { home: number; away: number }) => s.home > s.away).length;
    }
    if (p.sets_visitante !== null && p.sets_visitante !== undefined) {
      rawAwayScore = Number(p.sets_visitante);
    } else if (setScores.length > 0) {
      rawAwayScore = setScores.filter((s: { home: number; away: number }) => s.away > s.home).length;
    }

    // Guarda temporal: si favoley.net devuelve estado 'proximo' con parciales cargados:
    // - Si han pasado >= 6h desde el inicio y hay ganador claro (>= 2 sets), cerrarlo como FINISHED.
    // - Si han pasado >= 6h sin ganador claro, marcarlo como POSTPONED ('Pendiente de cierre').
    // - Si aún es reciente (< 6h), considerarlo LIVE ('En juego').
    if (status === 'SCHEDULED' && setScores.length > 0) {
      const scheduledMs = hasValidDate && matchDateIso ? new Date(matchDateIso).getTime() : 0;
      const elapsedMoreThan6h = scheduledMs > 0 && Date.now() - scheduledMs >= 6 * 60 * 60 * 1000;
      if (elapsedMoreThan6h) {
        if (
          rawHomeScore !== undefined &&
          rawAwayScore !== undefined &&
          rawHomeScore !== rawAwayScore &&
          Math.max(rawHomeScore, rawAwayScore) >= 2
        ) {
          status = 'FINISHED';
          statusText = 'Finalizado';
        } else {
          status = 'POSTPONED';
          statusText = 'Pendiente de cierre';
        }
      } else {
        status = 'LIVE';
        statusText = 'En juego';
      }
    }

    let homeScore: number | undefined;
    let awayScore: number | undefined;
    if (status !== 'SCHEDULED' && status !== 'POSTPONED' && status !== 'CANCELLED') {
      homeScore = rawHomeScore;
      awayScore = rawAwayScore;
    }

    if (!hasValidDate && status === 'SCHEDULED') {
      statusText = 'Sin fecha';
    }

    // Regla de 12 horas: solo si hay fecha confirmada en favoley, pasaron >=12h sin cambio de estado y no hay parciales
    if (hasValidDate && status === 'SCHEDULED' && setScores.length === 0 && matchDateIso) {
      const scheduledTime = new Date(matchDateIso).getTime();
      if (scheduledTime > 0 && Date.now() - scheduledTime >= 12 * 60 * 60 * 1000) {
        status = 'POSTPONED';
        statusText = 'Aplazado';
      }
    }

    let venue: string | undefined;
    let court: string | undefined;
    let locality: string | undefined;
    let googleMapsUrl: string | undefined;

    const rawEsp = p.espacio ? String(p.espacio).trim() : '';
    const rawLoc = p.localidad ? String(p.localidad).trim() : '';
    if (rawEsp) {
      court = rawEsp.toLowerCase().startsWith('pista') ? rawEsp : `Pista ${rawEsp}`;
    }
    if (rawLoc) {
      locality = rawLoc;
    }

    if (p.instalacion && String(p.instalacion).trim() !== '') {
      const inst = String(p.instalacion).trim();
      venue = `${inst}${rawEsp ? ` – ${rawEsp}` : ''}${rawLoc ? ` (${rawLoc})` : ''}`;
      const rawMapUrl = p.google_maps_url ? String(p.google_maps_url).trim() : '';
      const safeMapUrl = sanitizeHttpsUrl(rawMapUrl, '');
      if (safeMapUrl) {
        googleMapsUrl = safeMapUrl;
      } else if (!inst.toLowerCase().includes('descansa')) {
        googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${inst} ${rawLoc}`.trim())}`;
      }
    }

    const referees: MatchReferee[] = [];
    if (Array.isArray(json.datos.designaciones)) {
      for (const ref of json.datos.designaciones) {
        const arb = String(ref.arbitro || '').trim();
        if (!arb) continue;
        const t = String(ref.tipo || '').toUpperCase().trim();
        let role = titleCase(t);
        if (t.includes('1º ACOMPAÑADO') || t.includes('1º ARBITRO') || t === '1º') role = '1º Árbitro';
        else if (t.includes('1º SOLO')) role = 'Árbitro Principal';
        else if (t.includes('2º')) role = '2º Árbitro';
        else if (t.includes('ANOTADOR')) role = 'Anotador/a';
        referees.push({
          role,
          name: titleCase(arb),
          ...(Number(ref.practicas) === 1 ? { isTrainee: true } : {}),
        });
      }
    }

    const parseSideRoster = (rawList: unknown): MatchRosterPerson[] | undefined => {
      if (!Array.isArray(rawList) || rawList.length === 0) return undefined;
      const staffCodes = new Set(['C', 'AC1', 'AC2', 'T', 'M', 'D']);
      const list: MatchRosterPerson[] = [];
      for (const item of rawList) {
        const rawNombre = String(item?.nombre || '').trim();
        if (!rawNombre) continue;
        const rawTipo = String(item?.tipo || '').trim();
        const tUpper = rawTipo.toUpperCase();
        const dorsal = String(item?.dorsal ?? '').trim();
        const isStaff = !dorsal && (staffCodes.has(tUpper) || tUpper.includes('ENTRENADOR'));
        if (isStaff) {
          let staffRole = 'Cuerpo Técnico';
          if (tUpper === 'C' || (tUpper.includes('ENTRENADOR') && !tUpper.includes('2'))) staffRole = '1º Entrenador/a';
          else if (tUpper === 'AC1' || tUpper === 'E2' || tUpper.includes('2')) staffRole = '2º Entrenador/a';
          else if (tUpper === 'AC2') staffRole = 'Asistente Técnico';
          else if (tUpper === 'M') staffRole = 'Médico / Fisio';
          else if (tUpper === 'D') staffRole = 'Delegado/a';
          list.push({ name: formatCoachFullName(rawNombre), isStaff: true, staffRole });
        } else {
          const rawName = rawNombre.replace(/,[a-zA-Z]+$/, '').trim();
          const isCaptain = Number(item?.capitan) === 1 || tUpper.includes('CAPIT');
          const isLibero = Number(item?.libero) === 1 || tUpper.includes('LÍBERO') || tUpper.includes('LIBERO');
          const cleanOrigin = tUpper
            .replace(/·\s*CAPIT[AÁ]N/g, '')
            .replace(/·\s*L[IÍ]BERO/g, '')
            .replace(/CAPIT[AÁ]N/g, '')
            .replace(/L[IÍ]BERO/g, '')
            .replace(/·/g, '')
            .trim();
          const originCategory = cleanOrigin && !staffCodes.has(cleanOrigin) ? titleCase(cleanOrigin) : undefined;
          list.push({
            name: titleCase(rawName),
            dorsal: dorsal || undefined,
            isCaptain: isCaptain || undefined,
            isLibero: isLibero || undefined,
            originCategory,
          });
        }
      }
      list.sort((a, b) => {
        if (a.isStaff && !b.isStaff) return 1;
        if (!a.isStaff && b.isStaff) return -1;
        if (a.isStaff && b.isStaff) return 0;
        return (parseInt(a.dorsal || '999', 10) || 999) - (parseInt(b.dorsal || '999', 10) || 999);
      });
      return list.length > 0 ? list : undefined;
    };

    const homeRoster = parseSideRoster(json.datos.plantilla_local);
    const awayRoster = parseSideRoster(json.datos.plantilla_visitante);

    // Extraer convocatoria de nuestro club si está publicada (separando cada lado por equipo en derbis internos)
    const clubPersonas: FavbRawPersona[] = [];
    const clubPersonasByTeamName: Record<string, FavbRawPersona[]> = {};
    const sides = [
      { name: homeTeam || '', list: Array.isArray(json.datos.plantilla_local) ? json.datos.plantilla_local : [] },
      { name: awayTeam || '', list: Array.isArray(json.datos.plantilla_visitante) ? json.datos.plantilla_visitante : [] },
    ];
    for (const side of sides) {
      if (!side.name.toUpperCase().includes('SAN PEDRO')) continue;
      const sideKey = normalizeNameKey(side.name);
      if (sideKey && !clubPersonasByTeamName[sideKey]) {
        clubPersonasByTeamName[sideKey] = [];
      }
      for (const rawP of side.list) {
        const nombre = String(rawP.nombre || '').trim();
        if (!nombre) continue;
        const parsedPersona: FavbRawPersona = {
          nombre,
          tipo: String(rawP.tipo || '').trim(),
          dorsal: String(rawP.dorsal ?? '').trim(),
          capitan: Number(rawP.capitan) === 1 ? 1 : 0,
          libero: Number(rawP.libero) === 1 ? 1 : 0,
        };
        clubPersonas.push(parsedPersona);
        if (sideKey) {
          clubPersonasByTeamName[sideKey].push(parsedPersona);
        }
      }
    }

    return {
      favbId: cleanNumId,
      status,
      statusText,
      homeTeam,
      awayTeam,
      isClubHome,
      matchDateIso,
      dateUnconfirmed,
      timeUnconfirmed,
      venue,
      court,
      locality,
      googleMapsUrl,
      homeScore,
      awayScore,
      setScores,
      referees: referees.length > 0 ? referees : undefined,
      homeRoster,
      awayRoster,
      clubPersonas,
      clubPersonasByTeamName,
    };
  } catch {
    return null;
  }
}

/**
 * Registra personas extraídas de un acta oficial en la memoria acumulativa del equipo
 */
function recordTeamPersonas(teamId: string | undefined, personas: FavbRawPersona[]) {
  if (!teamId || personas.length === 0) return;
  if (!scrapedPersonasByTeam.has(teamId)) {
    scrapedPersonasByTeam.set(teamId, new Map());
  }
  const teamMap = scrapedPersonasByTeam.get(teamId)!;
  for (const p of personas) {
    const key = normalizeNameKey(p.nombre);
    if (!key) continue;
    const existing = teamMap.get(key);
    if (!existing) {
      teamMap.set(key, { ...p });
    } else {
      if (p.capitan === 1) existing.capitan = 1;
      if (p.libero === 1) existing.libero = 1;
      if (p.dorsal && !existing.dorsal) existing.dorsal = p.dorsal;
      if (p.tipo && !existing.tipo) existing.tipo = p.tipo;
    }
  }
}

/**
 * Asigna las plantillas del acta al equipo exacto de San Pedro correspondiente dentro de su fase,
 * evitando cruzar convocatorias cuando varios equipos del club comparten competición o disputan derbis.
 */
function recordPersonasFromMatchDetails(
  primaryTeamId: string | undefined,
  details: FavbJsonMatchDetails
) {
  const entries = Object.entries(details.clubPersonasByTeamName || {});
  if (entries.length === 0) {
    if (details.clubPersonas.length > 0) {
      recordTeamPersonas(primaryTeamId, details.clubPersonas);
    }
    return;
  }

  const primaryComp = primaryTeamId
    ? FAVB_COMPETITIONS.find((c) => c.teamId === primaryTeamId)
    : undefined;
  const phaseComps = primaryComp
    ? FAVB_COMPETITIONS.filter(
        (c) =>
          c.favbId === primaryComp.favbId &&
          c.grupo === primaryComp.grupo &&
          c.fase === primaryComp.fase
      )
    : [];

  for (const [sideKey, personas] of entries) {
    if (personas.length === 0) continue;
    const matchedComp =
      phaseComps.find((c) => normalizeNameKey(c.clubTeamName) === sideKey) || primaryComp;
    recordTeamPersonas(matchedComp?.teamId || primaryTeamId, personas);
  }
}

/**
 * Consulta y extrae el marcador en vivo oficial de un partido desde favoley.net (`seccion=marcador`)
 * Incluye el tanteo punto a punto del set actual en juego (`currentSetScore`).
 */
export async function fetchLiveMatchScore(
  favbId: string
): Promise<(ScrapedMatchScore | { error: string }) | null> {
  const cleanFavbId = String(favbId).replace(/\D/g, '');
  if (!/^\d{1,10}$/.test(cleanFavbId)) {
    return { error: 'ID de partido inválido' };
  }
  const url = `https://favoley.net/publico/seccion.php?seccion=marcador&id=${encodeURIComponent(cleanFavbId)}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'es-ES,es;q=0.9',
      },
      cache: 'no-store',
      signal: AbortSignal.timeout ? AbortSignal.timeout(7000) : undefined,
    });

    if (!res.ok) {
      console.warn(`[FAVB Scraper] Error HTTP ${res.status} al consultar ${url}`);
      return null;
    }

    const html = await res.text();

    // 1. Extraer estado (permitiendo etiquetas internas como <i aria-hidden="true"></i>)
    const statusMatch = html.match(/class=\"portal-marcador-estado[^\"]*\">([\s\S]*?)<\/span>/i);
    const rawStatus = statusMatch ? statusMatch[1].replace(/<[^>]+>/g, '').trim() : '';

    let status: 'SCHEDULED' | 'FINISHED' | 'LIVE' | 'POSTPONED' | 'CANCELLED' = 'SCHEDULED';
    const statusLower = rawStatus.toLowerCase();

    if (statusLower.includes('aplaz')) {
      status = 'POSTPONED';
    } else if (statusLower.includes('cancel') || statusLower.includes('anulad')) {
      status = 'CANCELLED';
    } else if (statusLower.includes('suspend')) {
      status = 'CANCELLED';
    } else if (statusLower.includes('finaliz') || html.includes('estado-finalizado')) {
      status = 'FINISHED';
    } else if (
      statusLower.includes('juego') ||
      statusLower.includes('directo') ||
      statusLower.includes('vivo') ||
      statusLower.includes('curso') ||
      html.includes('estado-en_juego') ||
      html.includes('estado-en-juego')
    ) {
      status = 'LIVE';
    }

    // 2. Extraer tanteo del set actual en juego si existe
    let currentSetScore: { set: string; home: number; away: number } | undefined;
    const currentSetMatch = html.match(
      /portal-marcador-set-actual[\s\S]*?<header>[\s\S]*?<span>([\s\S]*?)<\/span>[\s\S]*?portal-marcador-set-actual-score[\s\S]*?<strong>(\d+)<\/strong>[\s\S]*?<strong>(\d+)<\/strong>/i
    );
    if (currentSetMatch) {
      currentSetScore = {
        set: currentSetMatch[1].replace(/<[^>]+>/g, '').trim(),
        home: parseInt(currentSetMatch[2], 10),
        away: parseInt(currentSetMatch[3], 10),
      };
      if (status !== 'FINISHED') {
        status = 'LIVE';
      }
    }

    // 3. Extraer parciales set a set
    const setScores: { home: number; away: number }[] = [];
    const setRegex = /<b>Set\s*(\d+)<\/b>[\s\S]*?<strong[^>]*>(\d+)<\/strong>[\s\S]*?<strong[^>]*>(\d+)<\/strong>/gi;
    let sm;
    while ((sm = setRegex.exec(html)) !== null) {
      setScores.push({
        home: parseInt(sm[2], 10),
        away: parseInt(sm[3], 10),
      });
    }

    // Si hay parciales anotados o tanteo en curso y aún no está marcado como Finalizado, el partido está En Vivo
    if (status === 'SCHEDULED' && (setScores.length > 0 || currentSetScore)) {
      status = 'LIVE';
    }

    // 4. Extraer sets globales SOLO si el partido ha comenzado o finalizado
    let homeScore: number | undefined;
    let awayScore: number | undefined;
    if (status !== 'SCHEDULED') {
      const setsMatch = html.match(
        /portal-marcador-resultado-sets[\s\S]*?<strong>(\d+)<\/strong>[\s\S]*?<strong>(\d+)<\/strong>/i
      );
      if (setsMatch) {
        homeScore = parseInt(setsMatch[1], 10);
        awayScore = parseInt(setsMatch[2], 10);
      }
    }

    return {
      favbId: cleanFavbId,
      status,
      statusText:
        rawStatus ||
        (status === 'FINISHED'
          ? 'Finalizado'
          : status === 'LIVE'
          ? 'En juego'
          : status === 'POSTPONED'
          ? 'Aplazado'
          : status === 'CANCELLED'
          ? 'Cancelado'
          : 'Próximo'),
      homeScore,
      awayScore,
      currentSetScore,
      setScores,
      lastChecked: new Date().toISOString(),
    };
  } catch (error) {
    console.error(`[FAVB Scraper] Fallo al raspar marcador en vivo de ${url}:`, error);
    return null;
  }
}

function applyFavbDetailsToMatch(m: FavbMatch, details: FavbJsonMatchDetails): void {
  if (details.homeTeam) m.homeTeam = details.homeTeam;
  if (details.awayTeam) m.awayTeam = details.awayTeam;
  if (details.isClubHome !== undefined) m.isClubHome = details.isClubHome;

  if (details.dateUnconfirmed) {
    // Nunca borrar la fecha de un partido ya finalizado si por anomalía viniera vacía
    if (!(m.status === 'FINISHED' && m.matchDate)) {
      m.dateUnconfirmed = true;
      m.timeUnconfirmed = true;
      m.matchDate = '';
      m.dateStr = '';
      m.timeStr = '';
      if (!details.venue) {
        m.venue = 'Por confirmar';
        m.court = undefined;
        m.locality = undefined;
        m.googleMapsUrl = undefined;
      }
    }
  } else if (details.matchDateIso) {
    m.dateUnconfirmed = false;
    m.timeUnconfirmed = Boolean(details.timeUnconfirmed);
    m.matchDate = details.matchDateIso;
    m.dateStr = formatMadridDateString(details.matchDateIso);
    m.timeStr = details.timeUnconfirmed ? '' : formatMadridTime(details.matchDateIso);
  }

  if (details.venue) {
    m.venue = details.venue;
    m.court = details.court;
    m.locality = details.locality;
    m.googleMapsUrl = details.googleMapsUrl;
  } else if (details.court !== undefined) {
    m.court = details.court;
  }
  if (details.locality) m.locality = details.locality;
  if (details.googleMapsUrl) m.googleMapsUrl = details.googleMapsUrl;

  if (details.referees) m.referees = details.referees;
  if (details.homeRoster) m.homeRoster = details.homeRoster;
  if (details.awayRoster) m.awayRoster = details.awayRoster;

  m.status = details.status;
  m.statusText = details.statusText;
  if (details.homeScore !== undefined) m.homeScore = details.homeScore;
  else if (details.status === 'SCHEDULED' || details.status === 'POSTPONED' || details.status === 'CANCELLED') {
    m.homeScore = undefined;
  }
  if (details.awayScore !== undefined) m.awayScore = details.awayScore;
  else if (details.status === 'SCHEDULED' || details.status === 'POSTPONED' || details.status === 'CANCELLED') {
    m.awayScore = undefined;
  }
  if (details.setScores.length > 0) {
    m.setScores = details.setScores;
  } else if (details.status === 'SCHEDULED' || details.status === 'POSTPONED' || details.status === 'CANCELLED') {
    m.setScores = [];
  }

  m.lastChecked = new Date().toISOString();

  if (!m.dateUnconfirmed && m.matchDate && m.status === 'SCHEDULED' && (!m.setScores || m.setScores.length === 0)) {
    const scheduledTime = new Date(m.matchDate).getTime();
    if (scheduledTime > 0 && Date.now() - scheduledTime >= 12 * 60 * 60 * 1000) {
      m.status = 'POSTPONED';
      m.statusText = 'Aplazado';
    }
  }

  if (details.clubPersonas.length > 0) {
    recordPersonasFromMatchDetails(m.teamId, details);
    if (details.status === 'FINISHED') {
      processedFinishedRosterMatchIds.add(m.id);
    }
  }
}

/**
 * Actualiza el estado, programación y marcador de un partido en la memoria consolidada
 */
export async function updateMatchLiveScore(
  matchId: string,
  simulateLive = false
): Promise<{ success: boolean; match?: FavbMatch; error?: string; rawScraped?: ScrapedMatchScore }> {
  if (cache.matches.length === 0) {
    const neonCached = await readFavbSportsCache<{ matches: FavbMatch[]; lastSync: number }>(
      SPORTS_CACHE_KEYS.matches
    );
    if (neonCached && Array.isArray(neonCached.data.matches) && neonCached.data.matches.length > 0) {
      cache.matches = neonCached.data.matches;
      cache.lastSync = neonCached.lastSync || Date.now();
    } else {
      cache.matches = getConsolidatedOfficialMatches();
      cache.lastSync = Date.now();
    }
  }

  const cleanId = matchId.startsWith('favb-') ? matchId : `favb-${matchId}`;
  const numId = matchId.replace(/^favb-/, '');

  const match = cache.matches.find((m) => m.id === cleanId || m.id === matchId || m.favbId === numId);
  if (!match) {
    return { success: false, error: `Partido ${matchId} no encontrado en el calendario oficial.` };
  }

  if (simulateLive) {
    match.status = 'LIVE';
    match.statusText = 'En juego';
    match.homeScore = 1;
    match.awayScore = 1;
    match.currentSetScore = { set: 'Set 3', home: 16, away: 14 };
    match.setScores = [
      { home: 25, away: 21 },
      { home: 22, away: 25 },
    ];
    match.lastChecked = new Date().toISOString();
    return { success: true, match };
  }

  const favbId = match.favbId || numId;
  // Consultar en paralelo el marcador en vivo (para tanteo del set actual) y el JSON de detalles (para fecha, hora, sede y acta)
  const [scraped, jsonDetails] = await Promise.all([
    fetchLiveMatchScore(favbId),
    fetchMatchDetailsJson(favbId),
  ]);

  if (jsonDetails) {
    applyFavbDetailsToMatch(match, jsonDetails);
  }

  if (scraped && !('error' in scraped)) {
    match.status = scraped.status;
    match.statusText =
      match.dateUnconfirmed && scraped.status === 'SCHEDULED' ? 'Sin fecha' : scraped.statusText;
    match.homeScore = scraped.homeScore;
    match.awayScore = scraped.awayScore;
    match.currentSetScore = scraped.currentSetScore;
    if (scraped.setScores.length > 0) {
      match.setScores = scraped.setScores;
    }
    if (
      jsonDetails?.status === 'FINISHED' &&
      jsonDetails.homeScore !== undefined &&
      jsonDetails.awayScore !== undefined
    ) {
      match.status = 'FINISHED';
      match.statusText = 'Finalizado';
      match.homeScore = jsonDetails.homeScore;
      match.awayScore = jsonDetails.awayScore;
      match.currentSetScore = undefined;
      if (jsonDetails.setScores.length > 0 && jsonDetails.setScores.length >= scraped.setScores.length) {
        match.setScores = jsonDetails.setScores;
      }
    }
    match.lastChecked = scraped.lastChecked;

    // Regla de 12 horas solo si hay fecha confirmada
    if (!match.dateUnconfirmed && match.matchDate && match.status === 'SCHEDULED' && (!match.setScores || match.setScores.length === 0)) {
      const scheduledTime = new Date(match.matchDate).getTime();
      if (scheduledTime > 0 && Date.now() - scheduledTime >= 12 * 60 * 60 * 1000) {
        match.status = 'POSTPONED';
        match.statusText = 'Aplazado';
      }
    }

    cache.lastSync = Date.now();
    await writeFavbSportsCache(SPORTS_CACHE_KEYS.matches, {
      lastSync: cache.lastSync,
      matches: cache.matches,
    });

    return { success: true, match, rawScraped: scraped };
  }

  if (jsonDetails) {
    cache.lastSync = Date.now();
    await writeFavbSportsCache(SPORTS_CACHE_KEYS.matches, {
      lastSync: cache.lastSync,
      matches: cache.matches,
    });
    return { success: true, match };
  }

  // Si no hay respuesta remota, aplicar regla de 12h sobre la versión existente solo si tiene fecha confirmada
  if (!match.dateUnconfirmed && match.matchDate && match.status === 'SCHEDULED' && (!match.setScores || match.setScores.length === 0)) {
    const scheduledTime = new Date(match.matchDate).getTime();
    if (scheduledTime > 0 && Date.now() - scheduledTime >= 12 * 60 * 60 * 1000) {
      match.status = 'POSTPONED';
      match.statusText = 'Aplazado';
    }
  }

  return {
    success: true,
    match,
    error: 'No se pudo conectar en tiempo real con favoley.net; mostrando última versión en caché.',
  };
}

/**
 * Lee el snapshot más rápido de partidos (memoria -> Neon sports_cache -> baseline consolidado)
 * sin disparar peticiones HTTP externas bloqueantes. Ideal para SSR de HomePage.
 */
export async function getFastFavbMatchesSnapshot(): Promise<{
  matches: FavbMatch[];
  lastSync: Date;
  fromCache: boolean;
}> {
  if (cache.matches.length > 0) {
    return {
      matches: cache.matches,
      lastSync: new Date(cache.lastSync || Date.now()),
      fromCache: true,
    };
  }

  const [favbCached, afadeSnap] = await Promise.all([
    readFavbSportsCache<{ matches: FavbMatch[]; lastSync: number }>(SPORTS_CACHE_KEYS.matches),
    getFastAfadeSnapshot(),
  ]);

  if (favbCached && Array.isArray(favbCached.data.matches) && favbCached.data.matches.length > 0) {
    let matches = favbCached.data.matches;
    if (afadeSnap.matches.length > 0) {
      const afadeMap = new Map(afadeSnap.matches.map((m) => [m.id, m]));
      matches = matches.map((m) => afadeMap.get(m.id) || m);
    }
    cache.matches = matches;
    cache.lastSync = favbCached.lastSync || Date.now();
    return {
      matches,
      lastSync: new Date(cache.lastSync),
      fromCache: true,
    };
  }

  const consolidated = getConsolidatedOfficialMatches();
  if (afadeSnap.matches.length > 0) {
    const afadeMap = new Map(afadeSnap.matches.map((m) => [m.id, m]));
    return {
      matches: consolidated.map((m) => afadeMap.get(m.id) || m),
      lastSync: new Date(afadeSnap.lastSync || Date.now()),
      fromCache: true,
    };
  }

  return {
    matches: consolidated,
    lastSync: new Date(),
    fromCache: true,
  };
}

/**
 * Obtiene y sincroniza datos de partidos de la FAVB desde favoley.net con concurrencia acotada,
 * singleflight y caché compartida en Neon (`sports_cache`).
 */
export async function syncFavbData(
  forceRefresh = false,
  options?: SyncRefreshOptions
): Promise<{
  success: boolean;
  matches: FavbMatch[];
  lastSync: Date;
  fromCache: boolean;
}> {
  const now = Date.now();
  const cooldownMs = Math.max(1000, options?.cooldownMs ?? MIN_FORCE_COOLDOWN_MS);
  if (forceRefresh && now - lastForceSyncTime < cooldownMs && cache.matches.length > 0) {
    return {
      success: true,
      matches: cache.matches,
      lastSync: new Date(cache.lastSync),
      fromCache: true,
    };
  }
  if (!forceRefresh && cache.lastSync > 0 && now - cache.lastSync < CACHE_TTL_MS && cache.matches.length > 0) {
    return {
      success: true,
      matches: cache.matches,
      lastSync: new Date(cache.lastSync),
      fromCache: true,
    };
  }

  // Comprobar snapshot compartido en Neon antes de consultar favoley.net
  const neonCached = await readFavbSportsCache<{ matches: FavbMatch[]; lastSync: number }>(
    SPORTS_CACHE_KEYS.matches
  );
  if (neonCached && Array.isArray(neonCached.data.matches) && neonCached.data.matches.length > 0) {
    const ageMs = now - neonCached.lastSync;
    if ((forceRefresh && ageMs < cooldownMs) || (!forceRefresh && ageMs < CACHE_TTL_MS)) {
      cache.matches = neonCached.data.matches;
      cache.lastSync = neonCached.lastSync;
      return {
        success: true,
        matches: cache.matches,
        lastSync: new Date(cache.lastSync),
        fromCache: true,
      };
    }
  }

  if (inFlightMatchesSync) {
    return inFlightMatchesSync;
  }

  if (forceRefresh) {
    lastForceSyncTime = now;
  }

  inFlightMatchesSync = (async () => {
    try {
      const consolidatedBaseline = getConsolidatedOfficialMatches();
      if (cache.matches.length === 0) {
        if (neonCached && Array.isArray(neonCached.data.matches) && neonCached.data.matches.length > 0) {
          const neonMap = new Map(neonCached.data.matches.map((nm) => [nm.id, nm]));
          cache.matches = consolidatedBaseline.map((bm) => neonMap.get(bm.id) || bm);
          const seenIds = new Set(cache.matches.map((m) => m.id));
          for (const nm of neonCached.data.matches) {
            if (!seenIds.has(nm.id)) cache.matches.push(nm);
          }
        } else {
          cache.matches = consolidatedBaseline;
        }
      } else {
        const currentIds = new Set(cache.matches.map((m) => m.id));
        for (const bm of consolidatedBaseline) {
          if (!currentIds.has(bm.id)) cache.matches.push(bm);
        }
      }

      const todayStr = formatMadridDateString(new Date());
      const recent4DaysStr = formatMadridDateString(new Date(Date.now() - 4 * 24 * 60 * 60 * 1000));
      const horizon35Str = formatMadridDateString(new Date(Date.now() + 35 * 24 * 60 * 60 * 1000));

      // Con force=true inspeccionamos TODOS los partidos no finalizados + recientes sin cerrar/sin parciales
      // Con force=false inspeccionamos pasados sin cerrar, sin fecha confirmada y próximos 35 días
      const targetMatches = cache.matches.filter((m) => {
        if (m.id.startsWith('afade-')) return false;
        if (forceRefresh) {
          return (
            m.status !== 'FINISHED' ||
            (Boolean(m.dateStr) && m.dateStr >= recent4DaysStr) ||
            !m.setScores ||
            m.setScores.length === 0
          );
        }
        if (m.dateUnconfirmed || !m.dateStr) return true;
        return (
          (m.dateStr <= todayStr && (m.status !== 'FINISHED' || !m.setScores || m.setScores.length === 0)) ||
          (m.dateStr >= todayStr && m.dateStr <= horizon35Str)
        );
      });

      if (targetMatches.length > 0) {
        const concurrency = forceRefresh ? FAVB_FORCE_FETCH_CONCURRENCY : FAVB_FETCH_CONCURRENCY;
        await mapWithConcurrency(targetMatches, concurrency, async (m) => {
          const favbId = m.favbId || m.id.replace(/^favb-/, '');
          const details = await fetchMatchDetailsJson(favbId);
          if (details) {
            applyFavbDetailsToMatch(m, details);
          }

          if (m.status === 'LIVE' || (m.dateStr === todayStr && m.status !== 'FINISHED' && !m.dateUnconfirmed)) {
            const live = await fetchLiveMatchScore(favbId);
            if (live && !('error' in live)) {
              m.status = live.status;
              m.statusText =
                m.dateUnconfirmed && live.status === 'SCHEDULED' ? 'Sin fecha' : live.statusText;
              if (live.homeScore !== undefined) m.homeScore = live.homeScore;
              if (live.awayScore !== undefined) m.awayScore = live.awayScore;
              m.currentSetScore = live.currentSetScore;
              if (live.setScores.length > 0) m.setScores = live.setScores;
              m.lastChecked = live.lastChecked;
            }
          }
        });
      }

      // 2. Sincronizar simultáneamente las categorías de Liga AFADE con upsert completo
      try {
        const afadeRes = await syncAfadeData(forceRefresh, { cooldownMs });
        if (afadeRes.success && afadeRes.matches.length > 0) {
          const afadeMap = new Map(afadeRes.matches.map((m) => [m.id, m]));
          const seenAfadeIds = new Set<string>();
          cache.matches = cache.matches.map((m) => {
            const updated = afadeMap.get(m.id);
            if (updated) {
              seenAfadeIds.add(m.id);
              return updated;
            }
            return m;
          });
          for (const am of afadeRes.matches) {
            if (!seenAfadeIds.has(am.id)) {
              cache.matches.push(am);
            }
          }
        }
      } catch (err) {
        console.error('Error sincronizando Liga AFADE:', err);
      }

      cache.lastSync = Date.now();
      if (forceRefresh) {
        lastForceSyncTime = cache.lastSync;
      }

      await writeFavbSportsCache(SPORTS_CACHE_KEYS.matches, {
        lastSync: cache.lastSync,
        matches: cache.matches,
      });

      return {
        success: true,
        matches: cache.matches,
        lastSync: new Date(cache.lastSync),
        fromCache: false,
      };
    } finally {
      inFlightMatchesSync = null;
    }
  })();

  return inFlightMatchesSync;
}

export const syncFavbMatches = syncFavbData;

/**
 * Retorna todos los partidos oficiales federados de la FAVB de la temporada 2026/2027
 */
export function getConsolidatedOfficialMatches(): FavbMatch[] {
  const teamMap = new Map(FAVB_TEAMS.map((t) => [t.id, t]));
  const catMap = new Map(FAVB_CATEGORIES.map((c) => [c.id, c]));

  const favbMatches: FavbMatch[] = FAVB_MATCHES.map((m) => {
    const team = teamMap.get(m.teamId);
    const category = team ? catMap.get(team.categoryId) : undefined;
    const isDateUnconfirmed = Boolean(m.dateUnconfirmed || !m.matchDate);
    const isTimeUnconfirmed = Boolean(isDateUnconfirmed || m.timeUnconfirmed);

    let homeScore: number | undefined = m.homeScore;
    let awayScore: number | undefined = m.awayScore;
    if (m.setScores && m.setScores.length > 0) {
      homeScore = m.setScores.filter((s) => s.home > s.away).length;
      awayScore = m.setScores.filter((s) => s.away > s.home).length;
    }

    let status = m.status;
    let statusText = m.statusText || (isDateUnconfirmed && status === 'SCHEDULED' ? 'Sin fecha' : undefined);

    // Regla de 12 horas: solo aplica cuando el partido tiene fecha confirmada
    if (!isDateUnconfirmed && m.matchDate && status === 'SCHEDULED' && (!m.setScores || m.setScores.length === 0)) {
      const scheduledTime = new Date(m.matchDate).getTime();
      if (scheduledTime > 0 && Date.now() - scheduledTime >= 12 * 60 * 60 * 1000) {
        status = 'POSTPONED';
        statusText = 'Aplazado';
      }
    }

    return {
      id: m.id,
      favbId: m.id.startsWith('favb-') ? m.id.replace('favb-', '') : m.id,
      teamId: m.teamId,
      competitionCode: team?.division || 'FAVB',
      competitionName: team?.division || 'Federación Andaluza de Voleibol',
      categoryId: category?.id,
      categoryName: category?.name || 'Categoría FAVB',
      round: m.round,
      homeTeam: m.homeTeamName,
      awayTeam: m.awayTeamName,
      matchDate: isDateUnconfirmed ? '' : m.matchDate,
      dateStr: isDateUnconfirmed ? '' : formatMadridDateString(m.matchDate),
      timeStr: isDateUnconfirmed || isTimeUnconfirmed ? '' : formatMadridTime(m.matchDate),
      dateUnconfirmed: isDateUnconfirmed || undefined,
      timeUnconfirmed: isTimeUnconfirmed || undefined,
      venue: m.venueName,
      court: m.court,
      locality: m.locality,
      googleMapsUrl: m.googleMapsUrl ? sanitizeHttpsUrl(m.googleMapsUrl, '') || undefined : undefined,
      status,
      statusText,
      homeScore,
      awayScore,
      setScores: m.setScores,
      isClubHome: m.isClubHome,
      favbUrl: sanitizeHttpsUrl(m.favbMatchUrl, 'https://favoley.net/publico/index.php'),
      association: 'FAVB' as const,
      referees: m.referees,
      homeRoster: m.homeRoster,
      awayRoster: m.awayRoster,
    };
  });

  const afadeMatches = getConsolidatedAfadeMatches();
  return [...favbMatches, ...afadeMatches];
}

// ============================================================================
// SINCRONIZACIÓN DE PLANTILLAS Y CUERPO TÉCNICO (FAVB_PLAYERS & FAVB_STAFF)
// ============================================================================

let rosterCache: {
  lastSync: number;
  players: Player[];
  staff: Staff[];
} = {
  lastSync: 0,
  players: [],
  staff: [],
};

function titleCase(str: string): string {
  return str
    .replace(/\s*\/\s*$/, '')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function normalizeNameKey(str: string): string {
  return str
    .replace(/\s*\/\s*$/, '')
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function splitFullName(raw: string): { firstName: string; lastName: string } {
  const clean = titleCase(raw);
  const parts = clean.split(' ');
  if (parts.length === 1) return { firstName: parts[0], lastName: '' };
  if (parts.length === 2) return { firstName: parts[0], lastName: parts[1] };
  if (parts.length >= 4) {
    return {
      firstName: parts.slice(0, parts.length - 2).join(' '),
      lastName: parts.slice(parts.length - 2).join(' '),
    };
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

const POS_CYCLE: Position[] = [
  'SETTER',
  'OUTSIDE_HITTER',
  'OPPOSITE',
  'MIDDLE_BLOCKER',
  'OUTSIDE_HITTER',
  'MIDDLE_BLOCKER',
  'SETTER',
  'OPPOSITE',
];

function isStaffPersona(p: FavbRawPersona): boolean {
  const t = p.tipo.toUpperCase().trim();
  const d = p.dorsal.trim();
  return (
    !d ||
    t === 'C' ||
    t === 'AC1' ||
    t === 'AC2' ||
    t.includes('ENTRENADOR') ||
    t.includes('ASISTENTE') ||
    t.includes('DELEGAD')
  );
}

function slugifyPersonaName(name: string): string {
  const norm = normalizeNameKey(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return norm.slice(0, 40) || 'persona';
}

function buildDeterministicPlayerId(teamId: string, fullName: string): string {
  return `p-${teamId}-${slugifyPersonaName(fullName)}`;
}

function buildDeterministicStaffId(teamId: string, fullName: string): string {
  return `stf-${teamId}-${slugifyPersonaName(fullName)}`;
}

function isRealCatalogPlayer(p: Player): boolean {
  return (
    !p.id.startsWith('demo-') &&
    p.id !== 'p-test-prueba' &&
    p.firstName !== 'Jugador' &&
    p.firstName !== 'Jugadora'
  );
}

/**
 * Sincroniza en tiempo real las plantillas de jugadores/as y cuerpo técnico de los equipos FAVB
 * consultando las actas publicadas en favoley.net (`competicion_partido_datos.php`) con
 * concurrencia acotada, IDs deterministas sin datos biométricos sintéticos y caché en Neon.
 */
export async function syncFavbRosters(
  forceRefresh = false,
  targetTeamId?: string,
  options?: SyncRefreshOptions
): Promise<{
  success: boolean;
  players: Player[];
  staff: Staff[];
  lastSync: Date;
  fromCache: boolean;
}> {
  const now = Date.now();
  const cooldownMs = Math.max(1000, options?.cooldownMs ?? MIN_FORCE_COOLDOWN_MS);
  if (
    forceRefresh &&
    !targetTeamId &&
    now - lastForceRostersTime < cooldownMs &&
    rosterCache.players.length > 0
  ) {
    return {
      success: true,
      players: rosterCache.players,
      staff: rosterCache.staff,
      lastSync: new Date(rosterCache.lastSync),
      fromCache: true,
    };
  }
  if (
    !forceRefresh &&
    rosterCache.lastSync > 0 &&
    now - rosterCache.lastSync < ROSTER_CACHE_TTL_MS &&
    rosterCache.players.length > 0
  ) {
    return {
      success: true,
      players: rosterCache.players,
      staff: rosterCache.staff,
      lastSync: new Date(rosterCache.lastSync),
      fromCache: true,
    };
  }

  // Comprobar snapshot en Neon si no se pide refresco dirigido a un equipo concreto
  if (!targetTeamId) {
    const neonCached = await readFavbSportsCache<{
      players: Player[];
      staff: Staff[];
      lastSync: number;
    }>(SPORTS_CACHE_KEYS.rosters);
    if (neonCached && Array.isArray(neonCached.data.players) && neonCached.data.players.length > 0) {
      const ageMs = now - neonCached.lastSync;
      if ((forceRefresh && ageMs < cooldownMs) || (!forceRefresh && ageMs < ROSTER_CACHE_TTL_MS)) {
        rosterCache = {
          lastSync: neonCached.lastSync,
          players: neonCached.data.players,
          staff: Array.isArray(neonCached.data.staff) ? neonCached.data.staff : FAVB_STAFF,
        };
        return {
          success: true,
          players: rosterCache.players,
          staff: rosterCache.staff,
          lastSync: new Date(rosterCache.lastSync),
          fromCache: true,
        };
      }
    }
  }

  if (inFlightRostersSync && !forceRefresh) {
    return inFlightRostersSync;
  }

  const runSync = async (): Promise<{
    success: boolean;
    players: Player[];
    staff: Staff[];
    lastSync: Date;
    fromCache: boolean;
  }> => {
    try {
      if (forceRefresh) {
        processedFinishedRosterMatchIds.clear();
        lastForceRostersTime = Date.now();
      }
      const tomorrowStr = formatMadridDateString(new Date(Date.now() + 36 * 60 * 60 * 1000));
      const lookbackDays = forceRefresh ? 28 : 14;
      const recentDaysStr = formatMadridDateString(new Date(Date.now() - lookbackDays * 24 * 60 * 60 * 1000));

      // Usar fechas actualizadas del snapshot de partidos cuando esté cargado
      const cachedMatchById = new Map<string, FavbMatch>(
        cache.matches.filter((cm) => !cm.id.startsWith('afade-')).map((cm) => [cm.id, cm])
      );
      type RosterSourceMatch = {
        id: string;
        teamId: string;
        homeTeamName: string;
        awayTeamName: string;
        matchDate: string;
        dateStr: string;
        dateUnconfirmed: boolean;
        status: FavbMatch['status'];
        hasActa: boolean;
      };
      const matchesSource: RosterSourceMatch[] = FAVB_MATCHES.map((m) => {
        const live = cachedMatchById.get(m.id);
        const matchDate = live ? live.matchDate : m.matchDate;
        const dateUnconfirmed = Boolean(live ? live.dateUnconfirmed || !live.matchDate : m.dateUnconfirmed || !m.matchDate);
        const dateStr = dateUnconfirmed || !matchDate ? '' : formatMadridDateString(matchDate);
        return {
          id: m.id,
          teamId: m.teamId,
          homeTeamName: live?.homeTeam || m.homeTeamName,
          awayTeamName: live?.awayTeam || m.awayTeamName,
          matchDate,
          dateStr,
          dateUnconfirmed,
          status: live?.status || m.status,
          hasActa: Boolean(
            (live?.homeRoster && live.homeRoster.length > 0) ||
              (live?.awayRoster && live.awayRoster.length > 0) ||
              (m.homeRoster && m.homeRoster.length > 0) ||
              (m.awayRoster && m.awayRoster.length > 0)
          ),
        };
      });

      const matchesByTeam = new Map<string, RosterSourceMatch[]>();

      for (const m of matchesSource) {
        const list = matchesByTeam.get(m.teamId) || [];
        list.push(m);
        matchesByTeam.set(m.teamId, list);

        // Si es derbi interno de San Pedro, vincular también al equipo visitante de la misma fase
        const homeU = normalizeNameKey(m.homeTeamName);
        const awayU = normalizeNameKey(m.awayTeamName);
        if (homeU.includes('SAN PEDRO') && awayU.includes('SAN PEDRO')) {
          const primaryComp = FAVB_COMPETITIONS.find((c) => c.teamId === m.teamId);
          if (primaryComp) {
            for (const sib of FAVB_COMPETITIONS) {
              if (
                sib.teamId !== m.teamId &&
                sib.favbId === primaryComp.favbId &&
                sib.grupo === primaryComp.grupo &&
                sib.fase === primaryComp.fase &&
                (normalizeNameKey(sib.clubTeamName) === homeU ||
                  normalizeNameKey(sib.clubTeamName) === awayU)
              ) {
                const sibList = matchesByTeam.get(sib.teamId) || [];
                sibList.push(m);
                matchesByTeam.set(sib.teamId, sibList);
              }
            }
          }
        }
      }

      const matchesToInspectMap = new Map<string, RosterSourceMatch>();
      for (const [tId, teamMatches] of Array.from(matchesByTeam.entries())) {
        const sorted = [...teamMatches].sort((a, b) => {
          const ta = a.dateUnconfirmed || !a.matchDate ? Number.POSITIVE_INFINITY : new Date(a.matchDate).getTime();
          const tb = b.dateUnconfirmed || !b.matchDate ? Number.POSITIVE_INFINITY : new Date(b.matchDate).getTime();
          return ta - tb;
        });
        const isTargetTeam = Boolean(targetTeamId && tId === targetTeamId);
        const baseRealPlayersCount = FAVB_PLAYERS.filter((p) => {
          const ext = p as Player & { secondaryTeamIds?: string[] };
          return (
            isRealCatalogPlayer(p) &&
            (p.teamId === tId || Boolean(ext.secondaryTeamIds?.includes(tId)))
          );
        }).length;

        sorted.forEach((m, idx) => {
          const dStr = m.dateStr;
          const hasConfirmedDate = !m.dateUnconfirmed && Boolean(dStr);
          const isRecentOrPending =
            hasConfirmedDate &&
            ((dStr >= recentDaysStr && dStr <= tomorrowStr) ||
              (dStr <= tomorrowStr && m.status !== 'FINISHED'));
          const isFinishedMissingActa = forceRefresh && m.status === 'FINISHED' && !m.hasActa;
          if (
            (isTargetTeam && ((hasConfirmedDate && dStr <= tomorrowStr) || idx < 2)) ||
            (baseRealPlayersCount < 6 && ((hasConfirmedDate && dStr <= tomorrowStr) || idx < 2)) ||
            isRecentOrPending ||
            isFinishedMissingActa
          ) {
            if (!processedFinishedRosterMatchIds.has(m.id)) {
              matchesToInspectMap.set(m.id, m);
            }
          }
        });
      }

      const matchesToInspect = Array.from(matchesToInspectMap.values());
      if (matchesToInspect.length > 0) {
        const rosterConcurrency = forceRefresh ? FAVB_FORCE_FETCH_CONCURRENCY : FAVB_FETCH_CONCURRENCY;
        await mapWithConcurrency(matchesToInspect, rosterConcurrency, async (m) => {
          const numId = m.id.replace(/^favb-/, '');
          const details = await fetchMatchDetailsJson(numId);
          if (details && details.clubPersonas.length > 0) {
            recordPersonasFromMatchDetails(m.teamId, details);
            if (details.status === 'FINISHED') {
              processedFinishedRosterMatchIds.add(m.id);
            }
          }
        });
      }

      // Propagar licencias cruzadas de cantera (ej. jugadores CADETE convocados en Juvenil Masculino -> Cadete Masculino)
      const jmPersonas = scrapedPersonasByTeam.get('team-jm');
      if (jmPersonas) {
        const cadeteList: FavbRawPersona[] = [];
        for (const p of Array.from(jmPersonas.values())) {
          if (!isStaffPersona(p) && p.tipo.toUpperCase().includes('CADETE')) {
            cadeteList.push(p);
          }
        }
        if (cadeteList.length > 0) {
          recordTeamPersonas('team-cm', cadeteList);
        }
      }

      // Índice global de identidades canónicas reales para evitar crear IDs paralelos en doblajes
      const canonicalByName = new Map<string, Player>();
      for (const p of FAVB_PLAYERS) {
        if (!isRealCatalogPlayer(p)) continue;
        const nKey = normalizeNameKey(`${p.firstName} ${p.lastName}`);
        if (nKey && !canonicalByName.has(nKey)) {
          canonicalByName.set(nKey, p);
        }
      }

      const updatedPlayers: Player[] = [];
      const updatedStaff: Staff[] = [];
      const teamIds = FAVB_TEAMS.map((t) => t.id);

      for (const teamId of teamIds) {
        const fallbackPlayers = FAVB_PLAYERS.filter((p) => {
          const ext = p as Player & { secondaryTeamIds?: string[] };
          return (
            isRealCatalogPlayer(p) &&
            (p.teamId === teamId || Boolean(ext.secondaryTeamIds?.includes(teamId)))
          );
        });

        // Mapa de jugadores reales por clave de nombre normalizado (conservando SIEMPRE id canónico)
        const realByKey = new Map<string, Player>();
        for (const rp of fallbackPlayers) {
          const key = normalizeNameKey(`${rp.firstName} ${rp.lastName}`);
          realByKey.set(key, { ...rp, teamId });
        }
        for (const cp of rosterCache.players.filter((p) => p.teamId === teamId)) {
          if (isRealCatalogPlayer(cp)) {
            const key = normalizeNameKey(`${cp.firstName} ${cp.lastName}`);
            if (!realByKey.has(key)) {
              realByKey.set(key, { ...cp });
            }
          }
        }

        const scrapedMap = scrapedPersonasByTeam.get(teamId);
        if (scrapedMap) {
          let addIdx = realByKey.size;
          for (const sp of Array.from(scrapedMap.values())) {
            if (isStaffPersona(sp)) continue;
            const key = normalizeNameKey(sp.nombre);
            if (!key) continue;

            const dorsalNum = parseInt(sp.dorsal, 10);
            const isLibero =
              sp.libero === 1 ||
              sp.tipo.toLowerCase().includes('líbero') ||
              sp.tipo.toLowerCase().includes('libero');
            const isCaptain = sp.capitan === 1 || sp.tipo.toLowerCase().includes('capit');

            const existing = realByKey.get(key);
            if (existing) {
              if (!Number.isNaN(dorsalNum) && dorsalNum > 0) existing.number = dorsalNum;
              if (isCaptain) existing.isCaptain = true;
              if (isLibero) existing.position = 'LIBERO';
              if (!existing.matchesCalledUp) existing.matchesCalledUp = 1;
              if (!existing.totalClubCallUps) existing.totalClubCallUps = existing.matchesCalledUp;
            } else {
              const { firstName, lastName } = splitFullName(sp.nombre);
              const canonicalMatch = canonicalByName.get(key);
              realByKey.set(key, {
                id: canonicalMatch ? canonicalMatch.id : buildDeterministicPlayerId(teamId, sp.nombre),
                teamId,
                number: !Number.isNaN(dorsalNum) && dorsalNum > 0 ? dorsalNum : addIdx + 1,
                firstName,
                lastName,
                position: isLibero ? 'LIBERO' : POS_CYCLE[addIdx % POS_CYCLE.length],
                birthYear: canonicalMatch ? canonicalMatch.birthYear : 0,
                heightCm: canonicalMatch ? canonicalMatch.heightCm : 0,
                photoUrl: '/images/player-placeholder.svg',
                isCaptain,
                isHomegrown: true,
                matchesCalledUp: 1,
                totalClubCallUps: 1,
              });
              addIdx++;
            }
          }
        }

        const mergedReal = Array.from(realByKey.values()).sort((a, b) => a.number - b.number);
        updatedPlayers.push(...mergedReal);

        // Fusionar Cuerpo Técnico (Staff) del equipo deduplicando apellidos sueltos cubiertos por nombre completo
        const fallbackStaff = FAVB_STAFF.filter((s) => s.teamId === teamId);
        const scrapedStaffList = scrapedMap
          ? Array.from(scrapedMap.values()).filter((sp) => isStaffPersona(sp))
          : [];
        const hasRealScrapedStaff = scrapedStaffList.length > 0;

        const staffByKey = new Map<string, Staff>();
        const upsertTeamStaff = (candidate: Staff) => {
          const cKey = normalizeNameKey(candidate.name);
          if (!cKey) return;
          if (staffByKey.has(cKey)) return;

          const cTokens = cKey.split(' ').filter(Boolean);
          if (cTokens.length === 1) {
            const covered = Array.from(staffByKey.keys()).some((k) =>
              k.split(' ').includes(cTokens[0])
            );
            if (covered) return;
          } else {
            for (const existingKey of Array.from(staffByKey.keys())) {
              const exTokens = existingKey.split(' ').filter(Boolean);
              if (exTokens.length === 1 && cTokens.includes(exTokens[0])) {
                const old = staffByKey.get(existingKey)!;
                staffByKey.delete(existingKey);
                staffByKey.set(cKey, { ...old, name: candidate.name });
                return;
              }
            }
          }
          staffByKey.set(cKey, { ...candidate });
        };

        for (const st of fallbackStaff) {
          if (hasRealScrapedStaff && st.name.toLowerCase().includes('entrenador/a oficial')) {
            continue;
          }
          upsertTeamStaff(st);
        }
        for (const cs of rosterCache.staff.filter((s) => s.teamId === teamId)) {
          if (!cs.name.toLowerCase().includes('entrenador/a oficial')) {
            upsertTeamStaff(cs);
          }
        }

        if (hasRealScrapedStaff) {
          for (const sp of scrapedStaffList) {
            const cleanName = formatCoachFullName(sp.nombre);
            const tUpper = sp.tipo.toUpperCase().trim();
            const role: StaffRole =
              tUpper === 'C' || (tUpper.includes('ENTRENADOR') && !tUpper.includes('2'))
                ? 'HEAD_COACH'
                : 'ASSISTANT';

            upsertTeamStaff({
              id: buildDeterministicStaffId(teamId, cleanName),
              teamId,
              name: cleanName,
              role,
              photoUrl: '/images/staff-placeholder.svg',
            });
          }
        }

        updatedStaff.push(...Array.from(staffByKey.values()));
      }

      rosterCache = {
        lastSync: Date.now(),
        players: updatedPlayers,
        staff: updatedStaff,
      };

      if (forceRefresh) {
        lastForceRostersTime = rosterCache.lastSync;
      }

      await writeFavbSportsCache(SPORTS_CACHE_KEYS.rosters, {
        lastSync: rosterCache.lastSync,
        players: updatedPlayers,
        staff: updatedStaff,
      });

      return {
        success: true,
        players: updatedPlayers,
        staff: updatedStaff,
        lastSync: new Date(rosterCache.lastSync),
        fromCache: false,
      };
    } catch (error) {
      console.error('[FAVB Scraper] Error al sincronizar plantillas:', error);
      const safeFallbackPlayers = (
        rosterCache.players.length > 0 ? rosterCache.players : FAVB_PLAYERS
      ).filter(isRealCatalogPlayer);
      return {
        success: true,
        players: safeFallbackPlayers,
        staff: rosterCache.staff.length > 0 ? rosterCache.staff : FAVB_STAFF,
        lastSync: new Date(rosterCache.lastSync || Date.now()),
        fromCache: true,
      };
    } finally {
      inFlightRostersSync = null;
    }
  };

  inFlightRostersSync = runSync();
  return inFlightRostersSync;

  return runSync();
}

// ============================================================================
// SINCRONIZACIÓN DE CLASIFICACIONES (FAVB_STANDINGS)
// ============================================================================

let standingsCache: {
  lastSync: number;
  standings: Standings[];
} = {
  lastSync: 0,
  standings: [],
};

function cleanHtmlText(str: string): string {
  return str
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&ndash;/g, '–')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseSpanishDecimal(val?: string): number {
  if (!val) return 0;
  const num = parseFloat(val.replace(',', '.'));
  return Number.isFinite(num) ? num : 0;
}

function parseFavbStandingsHtml(html: string, catId: string): Standings[] {
  const tbodyMatch = html.match(
    /<table class="portal-clasificacion-tabla">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/i
  );
  if (!tbodyMatch) return [];
  const tbody = tbodyMatch[1];
  const rows: Standings[] = [];
  const trRegex = /<tr>([\s\S]*?)<\/tr>/gi;
  let trMatch;
  let idx = 1;
  while ((trMatch = trRegex.exec(tbody)) !== null) {
    const tdRegex = /<td[^>]*>([\s\S]*?)<\/td>/gi;
    const cells: string[] = [];
    let tdMatch;
    while ((tdMatch = tdRegex.exec(trMatch[1])) !== null) {
      cells.push(cleanHtmlText(tdMatch[1]));
    }
    if (cells.length >= 12) {
      const teamName = cells[1];
      const isCurrentClub = teamName.toUpperCase().includes('SAN PEDRO');
      const setsFor = parseInt(cells[10], 10) || 0;
      const setsAgainst = parseInt(cells[11], 10) || 0;
      const pointsFor = parseInt(cells[13], 10) || 0;
      const pointsAgainst = parseInt(cells[14], 10) || 0;
      rows.push({
        id: `st-${catId}-${idx}`,
        categoryId: catId,
        teamName,
        points: parseInt(cells[2], 10) || 0,
        played: parseInt(cells[3], 10) || 0,
        won: parseInt(cells[4], 10) || 0,
        lost: parseInt(cells[5], 10) || 0,
        pg3: parseInt(cells[6], 10) || 0,
        pg2: parseInt(cells[7], 10) || 0,
        pp1: parseInt(cells[8], 10) || 0,
        pp0: parseInt(cells[9], 10) || 0,
        setsFor,
        setsAgainst,
        setCoef: cells[12] !== undefined ? parseSpanishDecimal(cells[12]) : (setsAgainst > 0 ? Number((setsFor / setsAgainst).toFixed(3)) : setsFor),
        pointsFor,
        pointsAgainst,
        pointCoef: cells[15] !== undefined ? parseSpanishDecimal(cells[15]) : (pointsAgainst > 0 ? Number((pointsFor / pointsAgainst).toFixed(3)) : pointsFor),
        isCurrentClub,
      });
      idx++;
    }
  }
  return rows;
}

/**
 * Sincroniza en tiempo real las tablas de clasificación desde favoley.net y ligaafade.es
 * con concurrencia acotada, singleflight y snapshot compartido en Neon (`sports_cache`).
 */
export async function syncFavbStandings(
  forceRefresh = false,
  options?: SyncRefreshOptions
): Promise<{
  success: boolean;
  standings: Standings[];
  lastSync: Date;
  fromCache: boolean;
}> {
  const now = Date.now();
  const cooldownMs = Math.max(1000, options?.cooldownMs ?? MIN_FORCE_COOLDOWN_MS);
  if (forceRefresh && now - lastForceStandingsTime < cooldownMs && standingsCache.standings.length > 0) {
    return {
      success: true,
      standings: standingsCache.standings,
      lastSync: new Date(standingsCache.lastSync),
      fromCache: true,
    };
  }
  if (
    !forceRefresh &&
    standingsCache.lastSync > 0 &&
    now - standingsCache.lastSync < CACHE_TTL_MS &&
    standingsCache.standings.length > 0
  ) {
    return {
      success: true,
      standings: standingsCache.standings,
      lastSync: new Date(standingsCache.lastSync),
      fromCache: true,
    };
  }

  const neonCached = await readFavbSportsCache<{ standings: Standings[]; lastSync: number }>(
    SPORTS_CACHE_KEYS.standings
  );
  if (neonCached && Array.isArray(neonCached.data.standings) && neonCached.data.standings.length > 0) {
    const ageMs = now - neonCached.lastSync;
    if ((forceRefresh && ageMs < cooldownMs) || (!forceRefresh && ageMs < CACHE_TTL_MS)) {
      standingsCache = {
        lastSync: neonCached.lastSync,
        standings: neonCached.data.standings,
      };
      return {
        success: true,
        standings: standingsCache.standings,
        lastSync: new Date(standingsCache.lastSync),
        fromCache: true,
      };
    }
  }

  if (inFlightStandingsSync) {
    return inFlightStandingsSync;
  }

  if (forceRefresh) {
    lastForceStandingsTime = now;
  }

  inFlightStandingsSync = (async () => {
    try {
      const byCategory = new Map<string, Standings[]>();
      for (const comp of FAVB_COMPETITIONS) {
        const previous =
          standingsCache.standings.length > 0
            ? standingsCache.standings.filter((s) => s.categoryId === comp.categoryId)
            : FAVB_STANDINGS.filter((s) => s.categoryId === comp.categoryId);
        byCategory.set(comp.categoryId, previous);
      }

      for (const cat of AFADE_CATEGORIES) {
        const previous =
          standingsCache.standings.length > 0
            ? standingsCache.standings.filter((s) => s.categoryId === cat.id)
            : AFADE_STANDINGS.filter((s) => s.categoryId === cat.id);
        byCategory.set(cat.id, previous);
      }

      const phaseGroups = new Map<string, FavbCompetitionMeta[]>();
      for (const comp of FAVB_COMPETITIONS) {
        const key = `${comp.favbId}-${comp.grupo}-${comp.fase}`;
        const list = phaseGroups.get(key) || [];
        list.push(comp);
        phaseGroups.set(key, list);
      }

      await Promise.all([
        mapWithConcurrency(Array.from(phaseGroups.values()), FAVB_FETCH_CONCURRENCY, async (comps) => {
          const primary = comps[0];
          const url = `https://favoley.net/publico/seccion.php?seccion=competicion&id=${primary.favbId}&vista=clasificacion&grupo=${primary.grupo}&fase=${primary.fase}`;
          const res = await fetch(url, {
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
              Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
              'Accept-Language': 'es-ES,es;q=0.9',
            },
            cache: 'no-store',
            signal: AbortSignal.timeout ? AbortSignal.timeout(6500) : undefined,
          });
          if (!res.ok) return;
          const html = await res.text();
          for (const comp of comps) {
            const parsed = parseFavbStandingsHtml(html, comp.categoryId);
            if (parsed.length > 0) {
              byCategory.set(comp.categoryId, parsed);
            }
          }
        }),
        (async () => {
          try {
            const afadeRes = await syncAfadeData(forceRefresh);
            if (afadeRes.success && afadeRes.standings) {
              for (const [catId, rows] of Object.entries(afadeRes.standings)) {
                const standingsRows: Standings[] = rows.map((r, idx) => ({
                  id: `st-${catId}-${idx + 1}`,
                  categoryId: catId,
                  teamName: r.team,
                  isCurrentClub: r.isCurrentClub,
                  played: r.pj,
                  won: r.pg,
                  lost: r.pp,
                  pg3: r.pg3 ?? 0,
                  pg2: r.pg2 ?? 0,
                  pp1: r.pp1 ?? 0,
                  pp0: r.pp0 ?? 0,
                  setsFor: r.sf,
                  setsAgainst: r.sc,
                  setCoef: r.cs ?? (r.sc > 0 ? Number((r.sf / r.sc).toFixed(3)) : r.sf),
                  pointsFor: r.pf ?? 0,
                  pointsAgainst: r.pc ?? 0,
                  pointCoef: r.cp ?? ((r.pc ?? 0) > 0 ? Number(((r.pf ?? 0) / (r.pc ?? 1)).toFixed(3)) : (r.pf ?? 0)),
                  points: r.pts,
                }));
                byCategory.set(catId, standingsRows);
              }
            }
          } catch (err) {
            console.error('Error al sincronizar clasificaciones de AFADE:', err);
          }
        })(),
      ]);

      const consolidated = Array.from(byCategory.values()).flat();
      const baselineAll = [...FAVB_STANDINGS, ...AFADE_STANDINGS];
      standingsCache = {
        lastSync: Date.now(),
        standings: consolidated.length > 0 ? consolidated : baselineAll,
      };

      if (forceRefresh) {
        lastForceStandingsTime = standingsCache.lastSync;
      }

      await writeFavbSportsCache(SPORTS_CACHE_KEYS.standings, {
        lastSync: standingsCache.lastSync,
        standings: standingsCache.standings,
      });

      return {
        success: true,
        standings: standingsCache.standings,
        lastSync: new Date(standingsCache.lastSync),
        fromCache: false,
      };
    } finally {
      inFlightStandingsSync = null;
    }
  })();

  return inFlightStandingsSync;
}
