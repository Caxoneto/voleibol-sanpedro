import { Category, Team, Player, Staff, Match, Standings } from './types';

export const FAVB_CATEGORIES: Category[] = [
  {
    "id": "cat-senior-fem",
    "name": "Senior Femenino (1ª Andaluza)",
    "slug": "senior-femenino",
    "order": 1,
    "description": "1ª División Andaluza Femenina (FAVB)"
  },
  {
    "id": "cat-senior-masc",
    "name": "Senior Masculino (2ª Andaluza · G4B)",
    "slug": "senior-masculino",
    "order": 2,
    "description": "2ª División Andaluza Masculina · G4B (FAVB)"
  },
  {
    "id": "cat-juvenil-masc",
    "name": "Juvenil Masculino (G2)",
    "slug": "juvenil-masculino",
    "order": 3,
    "description": "Liga Provincial Málaga · G2 (FAVB)"
  },
  {
    "id": "cat-juvenil-fem-rojo",
    "name": "Juvenil Femenino Rojo (Oro · G1)",
    "slug": "juvenil-femenino-rojo",
    "order": 4,
    "description": "Liga Provincial Málaga · Liga Oro - G1 (FAVB)"
  },
  {
    "id": "cat-juvenil-fem-negro",
    "name": "Juvenil Femenino Negro (Plata · G1)",
    "slug": "juvenil-femenino-negro",
    "order": 5,
    "description": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)"
  },
  {
    "id": "cat-cadete-masc",
    "name": "Cadete Masculino (G2)",
    "slug": "cadete-masculino",
    "order": 6,
    "description": "Liga Provincial Málaga · G2 (FAVB)"
  },
  {
    "id": "cat-cadete-fem-rojo",
    "name": "Cadete Femenino Rojo (Oro · G2)",
    "slug": "cadete-femenino-rojo",
    "order": 7,
    "description": "Liga Provincial Málaga · Liga Oro - G2 (FAVB)"
  },
  {
    "id": "cat-cadete-fem-negro",
    "name": "Cadete Femenino Negro (Plata · G3)",
    "slug": "cadete-femenino-negro",
    "order": 8,
    "description": "Liga Provincial Málaga · Liga Plata - G3 (FAVB)"
  },
  {
    "id": "cat-infantil-masc",
    "name": "Infantil Masculino (G1)",
    "slug": "infantil-masculino",
    "order": 9,
    "description": "Liga Provincial Málaga · G1 (FAVB)"
  },
  {
    "id": "cat-infantil-fem-rojo",
    "name": "Infantil Femenino Rojo (Oro · G1)",
    "slug": "infantil-femenino-rojo",
    "order": 10,
    "description": "Liga Provincial Málaga · Liga Oro - G1 (FAVB)"
  },
  {
    "id": "cat-infantil-fem-negro",
    "name": "Infantil Femenino Negro (Oro · G2)",
    "slug": "infantil-femenino-negro",
    "order": 11,
    "description": "Liga Provincial Málaga · Liga Oro - G2 (FAVB)"
  },
  {
    "id": "cat-infantil-fem-blanco",
    "name": "Infantil Femenino Blanco (Plata · G2)",
    "slug": "infantil-femenino-blanco",
    "order": 12,
    "description": "Liga Provincial Málaga · Liga Plata - G2 (FAVB)"
  },
  {
    "id": "cat-infantil-fem-gris",
    "name": "Infantil Femenino Gris (Plata · G1)",
    "slug": "infantil-femenino-gris",
    "order": 13,
    "description": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)"
  },
  {
    "id": "cat-alevin-masc-rojo",
    "name": "Alevín Masculino Rojo (G1)",
    "slug": "alevin-masculino-rojo",
    "order": 14,
    "description": "Liga Provincial Málaga · G1 (FAVB)"
  },
  {
    "id": "cat-alevin-masc-negro",
    "name": "Alevín Masculino Negro (G1)",
    "slug": "alevin-masculino-negro",
    "order": 15,
    "description": "Liga Provincial Málaga · G1 (FAVB)"
  },
  {
    "id": "cat-alevin-fem-rojo",
    "name": "Alevín Femenino Rojo (Oro)",
    "slug": "alevin-femenino-rojo",
    "order": 16,
    "description": "Liga Provincial Málaga · Liga Oro (FAVB)"
  },
  {
    "id": "cat-alevin-fem-negro",
    "name": "Alevín Femenino Negro (Oro)",
    "slug": "alevin-femenino-negro",
    "order": 17,
    "description": "Liga Provincial Málaga · Liga Oro (FAVB)"
  },
  {
    "id": "cat-alevin-fem-azul",
    "name": "Alevín Femenino Azul (Plata · G1)",
    "slug": "alevin-femenino-azul",
    "order": 18,
    "description": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)"
  },
  {
    "id": "cat-alevin-fem-rosa",
    "name": "Alevín Femenino Rosa (Plata · G1)",
    "slug": "alevin-femenino-rosa",
    "order": 19,
    "description": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)"
  },
  {
    "id": "cat-alevin-fem-verde",
    "name": "Alevín Femenino Verde (Plata · G1)",
    "slug": "alevin-femenino-verde",
    "order": 20,
    "description": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)"
  },
  {
    "id": "cat-alevin-fem-blanco",
    "name": "Alevín Femenino Blanco (Plata · G2)",
    "slug": "alevin-femenino-blanco",
    "order": 21,
    "description": "Liga Provincial Málaga · Liga Plata - G2 (FAVB)"
  },
  {
    "id": "cat-alevin-fem-gris",
    "name": "Alevín Femenino Gris (Plata · G2)",
    "slug": "alevin-femenino-gris",
    "order": 22,
    "description": "Liga Provincial Málaga · Liga Plata - G2 (FAVB)"
  },
  {
    "id": "cat-benjamin-masc",
    "name": "Benjamín Masculino (G1)",
    "slug": "benjamin-masculino",
    "order": 23,
    "description": "Liga Provincial Málaga · G1 (FAVB)"
  },
  {
    "id": "cat-benjamin-fem-rojo",
    "name": "Benjamín Femenino Rojo (G1)",
    "slug": "benjamin-femenino-rojo",
    "order": 24,
    "description": "Liga Provincial Málaga · G1 (FAVB)"
  },
  {
    "id": "cat-benjamin-fem-negro",
    "name": "Benjamín Femenino Negro (G1)",
    "slug": "benjamin-femenino-negro",
    "order": 25,
    "description": "Liga Provincial Málaga · G1 (FAVB)"
  }
];

export const FAVB_TEAMS: Team[] = [
  {
    "id": "team-sf",
    "categoryId": "cat-senior-fem",
    "name": "Senior Femenino",
    "division": "1ª División Andaluza Femenina (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-sm",
    "categoryId": "cat-senior-masc",
    "name": "Senior Masculino",
    "division": "2ª División Andaluza Masculina · G4B (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-jm",
    "categoryId": "cat-juvenil-masc",
    "name": "Juvenil Masculino",
    "division": "Liga Provincial Málaga · G2 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-jf-rojo",
    "categoryId": "cat-juvenil-fem-rojo",
    "name": "Juvenil Femenino Rojo",
    "division": "Liga Provincial Málaga · Liga Oro - G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-jf-negro",
    "categoryId": "cat-juvenil-fem-negro",
    "name": "Juvenil Femenino Negro",
    "division": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-cm",
    "categoryId": "cat-cadete-masc",
    "name": "Cadete Masculino",
    "division": "Liga Provincial Málaga · G2 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-cf-rojo",
    "categoryId": "cat-cadete-fem-rojo",
    "name": "Cadete Femenino Rojo",
    "division": "Liga Provincial Málaga · Liga Oro - G2 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-cf-negro",
    "categoryId": "cat-cadete-fem-negro",
    "name": "Cadete Femenino Negro",
    "division": "Liga Provincial Málaga · Liga Plata - G3 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-im",
    "categoryId": "cat-infantil-masc",
    "name": "Infantil Masculino",
    "division": "Liga Provincial Málaga · G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-if-rojo",
    "categoryId": "cat-infantil-fem-rojo",
    "name": "Infantil Femenino Rojo",
    "division": "Liga Provincial Málaga · Liga Oro - G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-if-negro",
    "categoryId": "cat-infantil-fem-negro",
    "name": "Infantil Femenino Negro",
    "division": "Liga Provincial Málaga · Liga Oro - G2 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-if-blanco",
    "categoryId": "cat-infantil-fem-blanco",
    "name": "Infantil Femenino Blanco",
    "division": "Liga Provincial Málaga · Liga Plata - G2 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-if-gris",
    "categoryId": "cat-infantil-fem-gris",
    "name": "Infantil Femenino Gris",
    "division": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-am-rojo",
    "categoryId": "cat-alevin-masc-rojo",
    "name": "Alevín Masculino Rojo",
    "division": "Liga Provincial Málaga · G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-am-negro",
    "categoryId": "cat-alevin-masc-negro",
    "name": "Alevín Masculino Negro",
    "division": "Liga Provincial Málaga · G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-af-rojo",
    "categoryId": "cat-alevin-fem-rojo",
    "name": "Alevín Femenino Rojo",
    "division": "Liga Provincial Málaga · Liga Oro (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-af-negro",
    "categoryId": "cat-alevin-fem-negro",
    "name": "Alevín Femenino Negro",
    "division": "Liga Provincial Málaga · Liga Oro (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-af-azul",
    "categoryId": "cat-alevin-fem-azul",
    "name": "Alevín Femenino Azul",
    "division": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-af-rosa",
    "categoryId": "cat-alevin-fem-rosa",
    "name": "Alevín Femenino Rosa",
    "division": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-af-verde",
    "categoryId": "cat-alevin-fem-verde",
    "name": "Alevín Femenino Verde",
    "division": "Liga Provincial Málaga · Liga Plata - G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-af-blanco",
    "categoryId": "cat-alevin-fem-blanco",
    "name": "Alevín Femenino Blanco",
    "division": "Liga Provincial Málaga · Liga Plata - G2 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-af-gris",
    "categoryId": "cat-alevin-fem-gris",
    "name": "Alevín Femenino Gris",
    "division": "Liga Provincial Málaga · Liga Plata - G2 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-bm",
    "categoryId": "cat-benjamin-masc",
    "name": "Benjamín Masculino",
    "division": "Liga Provincial Málaga · G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-bf-rojo",
    "categoryId": "cat-benjamin-fem-rojo",
    "name": "Benjamín Femenino Rojo",
    "division": "Liga Provincial Málaga · G1 (FAVB)",
    "season": "2026/2027"
  },
  {
    "id": "team-bf-negro",
    "categoryId": "cat-benjamin-fem-negro",
    "name": "Benjamín Femenino Negro",
    "division": "Liga Provincial Málaga · G1 (FAVB)",
    "season": "2026/2027"
  }
];

export interface CanonicalFavbPlayer extends Player {
  /** Equipos secundarios donde el/la deportista dobla convocatoria sin duplicar ficha. */
  secondaryTeamIds?: string[];
}

/**
 * Mapa de compatibilidad para resolver los 19 IDs duplicados eliminados hacia su playerId
 * canónico en categoría formativa (evita ruptura con registros previos en player_census/player_consents).
 */
export const LEGACY_DUPLICATE_PLAYER_ID_MAP: Readonly<Record<string, string>> = {
  "p-team-sf-1": "p-team-jf-rojo-1",
  "p-team-sf-2": "p-team-jf-rojo-2",
  "p-team-sf-4": "p-team-jf-rojo-3",
  "p-team-sf-8": "p-team-jf-rojo-7",
  "p-team-sf-12": "p-team-jf-rojo-11",
  "p-team-sf-17": "p-team-jf-rojo-9",
  "p-team-sm-8": "p-team-jm-2",
  "p-team-sm-13": "p-team-jm-13",
  "p-team-jm-1": "p-team-cm-1",
  "p-team-jm-5": "p-team-cm-4",
  "p-team-jm-6": "p-team-cm-9",
  "p-team-jm-8": "p-team-cm-11",
  "p-team-jf-rojo-4": "p-team-cf-rojo-3",
  "p-team-cf-rojo-4": "p-team-if-rojo-4",
  "p-team-cf-rojo-7": "p-team-if-rojo-7",
  "p-team-cf-rojo-11": "p-team-if-rojo-9",
  "p-team-cf-rojo-12": "p-team-if-rojo-6",
  "p-team-cf-negro-7": "p-team-if-negro-3",
  "p-team-cf-negro-8": "p-team-if-negro-10",
};

export function resolveCanonicalPlayerId(playerId: string): string {
  return LEGACY_DUPLICATE_PLAYER_ID_MAP[playerId] ?? playerId;
}

/**
 * Censo estático base FAVB saneado (219 deportistas canónicos únicos):
 * - Purgados 11 registros de prueba/demo (p-test-prueba, demo-cm-1..5, demo-sf-1..5).
 * - Unificados 19 deportistas con doble convocatoria bajo su ficha formativa canónica,
 *   enlazando el segundo equipo en secondaryTeamIds y resolviendo 16 birthYear contradictorios.
 */
export const FAVB_PLAYERS: CanonicalFavbPlayer[] = [
  {
    "id": "p-team-sf-3",
    "teamId": "team-sf",
    "number": 3,
    "firstName": "Mine",
    "lastName": "Morgan",
    "position": "LIBERO",
    "birthYear": 2004,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-sf-14",
    "teamId": "team-sf",
    "number": 4,
    "firstName": "Nerea",
    "lastName": "Sanchez Olvera",
    "position": "LIBERO",
    "birthYear": 2004,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-sf-6",
    "teamId": "team-sf",
    "number": 5,
    "firstName": "Yumara",
    "lastName": "Vallejo Vallejo",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2004,
    "heightCm": 179,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 10,
    "totalClubCallUps": 10
  },
  {
    "id": "p-team-sf-11",
    "teamId": "team-sf",
    "number": 7,
    "firstName": "Sandra",
    "lastName": "García Rupérez",
    "position": "LIBERO",
    "birthYear": 2004,
    "heightCm": 173,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-sf-7",
    "teamId": "team-sf",
    "number": 8,
    "firstName": "Maria",
    "lastName": "Lopez Quevedo",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2003,
    "heightCm": 174,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 10,
    "totalClubCallUps": 10
  },
  {
    "id": "p-team-sf-5",
    "teamId": "team-sf",
    "number": 10,
    "firstName": "Nathalie",
    "lastName": "Pozzi Banegas",
    "position": "OPPOSITE",
    "birthYear": 2003,
    "heightCm": 177,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 10,
    "totalClubCallUps": 10
  },
  {
    "id": "p-team-sf-9",
    "teamId": "team-sf",
    "number": 12,
    "firstName": "Cristina",
    "lastName": "Millanes Garcia",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2003,
    "heightCm": 175,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-sf-10",
    "teamId": "team-sf",
    "number": 13,
    "firstName": "Elsa",
    "lastName": "Yague Ostio",
    "position": "SETTER",
    "birthYear": 2003,
    "heightCm": 178,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 10,
    "totalClubCallUps": 10
  },
  {
    "id": "p-team-sf-15",
    "teamId": "team-sf",
    "number": 18,
    "firstName": "Elena",
    "lastName": "Santaella Aranda",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2004,
    "heightCm": 177,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-sf-16",
    "teamId": "team-sf",
    "number": 19,
    "firstName": "Elena",
    "lastName": "Salvi",
    "position": "OPPOSITE",
    "birthYear": 2004,
    "heightCm": 173,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-sf-13",
    "teamId": "team-sf",
    "number": 21,
    "firstName": "Alma",
    "lastName": "Marquez Rodriguez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2004,
    "heightCm": 177,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-sf-18",
    "teamId": "team-sf",
    "number": 28,
    "firstName": "Maria Francisca",
    "lastName": "Jimenez Mateos",
    "position": "LIBERO",
    "birthYear": 2003,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-sm-11",
    "teamId": "team-sm",
    "number": 1,
    "firstName": "Sacha",
    "lastName": "Schapovaloff González",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2002,
    "heightCm": 183,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-sm-2",
    "teamId": "team-sm",
    "number": 3,
    "firstName": "Przemyslaw",
    "lastName": "Krenczyk",
    "position": "SETTER",
    "birthYear": 2001,
    "heightCm": 187,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-sm-marcos-mejias-munoz",
    "teamId": "team-sm",
    "number": 6,
    "firstName": "Marcos",
    "lastName": "Mejias Muñoz",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-sm-4",
    "teamId": "team-sm",
    "number": 7,
    "firstName": "Salvador",
    "lastName": "Martínez Martínez",
    "position": "OPPOSITE",
    "birthYear": 2001,
    "heightCm": 185,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-sm-9",
    "teamId": "team-sm",
    "number": 7,
    "firstName": "Javier",
    "lastName": "Rodríguez Gadea",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2002,
    "heightCm": 183,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-sm-luis-alejandro-bossa-bossio",
    "teamId": "team-sm",
    "number": 9,
    "firstName": "Luis Alejandro",
    "lastName": "Bossa Bossio",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-sm-5",
    "teamId": "team-sm",
    "number": 10,
    "firstName": "Juan Eufrasio",
    "lastName": "Martinez Martinez",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2002,
    "heightCm": 187,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-sm-6",
    "teamId": "team-sm",
    "number": 14,
    "firstName": "José",
    "lastName": "Benítez Hidalgo",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2001,
    "heightCm": 185,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-sm-7",
    "teamId": "team-sm",
    "number": 18,
    "firstName": "Alejandro",
    "lastName": "Hurtado Gonzalez",
    "position": "SETTER",
    "birthYear": 2001,
    "heightCm": 183,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-sm-10",
    "teamId": "team-sm",
    "number": 47,
    "firstName": "Christopher",
    "lastName": "Martin Martin",
    "position": "LIBERO",
    "birthYear": 2002,
    "heightCm": 181,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-sm-3",
    "teamId": "team-sm",
    "number": 71,
    "firstName": "Fernando",
    "lastName": "Vazquez Calvente",
    "position": "LIBERO",
    "birthYear": 2001,
    "heightCm": 181,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-sm-1",
    "teamId": "team-sm",
    "number": 97,
    "firstName": "Pablo",
    "lastName": "Vazquez Calatayud",
    "position": "OPPOSITE",
    "birthYear": 2002,
    "heightCm": 185,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-sm-12",
    "teamId": "team-sm",
    "number": 98,
    "firstName": "Luis Miguel Marrugo",
    "lastName": "De Arco",
    "position": "SETTER",
    "birthYear": 2001,
    "heightCm": 183,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-jm-2",
    "teamId": "team-jm",
    "secondaryTeamIds": [
      "team-sm"
    ],
    "number": 3,
    "firstName": "Mateo",
    "lastName": "Perez Ruiz",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2008,
    "heightCm": 181,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 9,
    "licenseCategory": "Juvenil",
    "otherTeamCallUps": [
      {
        "teamId": "team-sm",
        "teamName": "Senior Masculino",
        "count": 3
      }
    ]
  },
  {
    "id": "p-team-jm-3",
    "teamId": "team-jm",
    "number": 4,
    "firstName": "Solane",
    "lastName": "Mordant",
    "position": "OPPOSITE",
    "birthYear": 2008,
    "heightCm": 183,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-jm-12",
    "teamId": "team-jm",
    "number": 9,
    "firstName": "Ignacio",
    "lastName": "Mendez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2008,
    "heightCm": 181,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 12,
    "licenseCategory": "Juvenil",
    "secondaryTeamIds": [
      "team-sm"
    ],
    "otherTeamCallUps": [
      {
        "teamId": "team-sm",
        "teamName": "Senior Masculino",
        "count": 4
      }
    ]
  },
  {
    "id": "p-team-jm-4",
    "teamId": "team-jm",
    "number": 9,
    "firstName": "Timur",
    "lastName": "Shylko",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2008,
    "heightCm": 185,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-jm-7",
    "teamId": "team-jm",
    "number": 11,
    "firstName": "Ángel",
    "lastName": "Hurtado González",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2008,
    "heightCm": 184,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-jm-9",
    "teamId": "team-jm",
    "number": 21,
    "firstName": "Alejandro",
    "lastName": "Moncayo Pino",
    "position": "SETTER",
    "birthYear": 2008,
    "heightCm": 180,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 8
  },
  {
    "id": "p-team-jm-10",
    "teamId": "team-jm",
    "number": 31,
    "firstName": "David",
    "lastName": "Casillas Llamas",
    "position": "LIBERO",
    "birthYear": 2008,
    "heightCm": 177,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-jm-11",
    "teamId": "team-jm",
    "number": 69,
    "firstName": "Dominik",
    "lastName": "Tapia Manzano",
    "position": "OPPOSITE",
    "birthYear": 2008,
    "heightCm": 182,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-jm-13",
    "teamId": "team-jm",
    "secondaryTeamIds": [
      "team-sm"
    ],
    "number": 99,
    "firstName": "Gonzalo",
    "lastName": "Galán Toro",
    "position": "LIBERO",
    "birthYear": 2008,
    "heightCm": 176,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 14,
    "licenseCategory": "Juvenil",
    "otherTeamCallUps": [
      {
        "teamId": "team-sm",
        "teamName": "Senior Masculino",
        "count": 6
      }
    ]
  },
  {
    "id": "p-team-jf-rojo-1",
    "teamId": "team-jf-rojo",
    "secondaryTeamIds": [
      "team-sf"
    ],
    "number": 1,
    "firstName": "Marta",
    "lastName": "Sanchez Rosado",
    "position": "SETTER",
    "birthYear": 2008,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 10,
    "totalClubCallUps": 20,
    "licenseCategory": "Juvenil",
    "otherTeamCallUps": [
      {
        "teamId": "team-sf",
        "teamName": "Senior Femenino",
        "count": 10
      }
    ]
  },
  {
    "id": "p-team-jf-rojo-2",
    "teamId": "team-jf-rojo",
    "secondaryTeamIds": [
      "team-sf"
    ],
    "number": 2,
    "firstName": "Lola",
    "lastName": "Ríos Osuna",
    "position": "SETTER",
    "birthYear": 2008,
    "heightCm": 175,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 15,
    "licenseCategory": "Juvenil",
    "otherTeamCallUps": [
      {
        "teamId": "team-sf",
        "teamName": "Senior Femenino",
        "count": 6
      }
    ]
  },
  {
    "id": "p-team-jf-rojo-3",
    "teamId": "team-jf-rojo",
    "secondaryTeamIds": [
      "team-sf"
    ],
    "number": 4,
    "firstName": "Lucía",
    "lastName": "Jiménez Cuadrado",
    "position": "OPPOSITE",
    "birthYear": 2008,
    "heightCm": 174,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 10,
    "totalClubCallUps": 17,
    "licenseCategory": "Juvenil",
    "otherTeamCallUps": [
      {
        "teamId": "team-sf",
        "teamName": "Senior Femenino",
        "count": 7
      }
    ]
  },
  {
    "id": "p-team-jf-rojo-6",
    "teamId": "team-jf-rojo",
    "number": 7,
    "firstName": "Roma",
    "lastName": "Garcia Soler",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2008,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-jf-rojo-zahara-leonor-pozzi-banegas",
    "teamId": "team-jf-rojo",
    "number": 9,
    "firstName": "Zahara Leonor",
    "lastName": "Pozzi Banegas",
    "position": "LIBERO",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-jf-rojo-7",
    "teamId": "team-jf-rojo",
    "secondaryTeamIds": [
      "team-sf"
    ],
    "number": 11,
    "firstName": "Luna",
    "lastName": "Guerrero Dueñas",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2009,
    "heightCm": 173,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 10,
    "totalClubCallUps": 20,
    "licenseCategory": "Juvenil",
    "otherTeamCallUps": [
      {
        "teamId": "team-sf",
        "teamName": "Senior Femenino",
        "count": 10
      }
    ]
  },
  {
    "id": "p-team-jf-rojo-irene-dominguez-marin",
    "teamId": "team-jf-rojo",
    "number": 13,
    "firstName": "Irene",
    "lastName": "Dominguez Marin",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-jf-rojo-10",
    "teamId": "team-jf-rojo",
    "number": 16,
    "firstName": "Nahiara",
    "lastName": "Gutiérrez Durkin",
    "position": "SETTER",
    "birthYear": 2008,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-jf-rojo-11",
    "teamId": "team-jf-rojo",
    "secondaryTeamIds": [
      "team-sf"
    ],
    "number": 17,
    "firstName": "Rocio",
    "lastName": "Valencia Artola",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2009,
    "heightCm": 174,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 10,
    "licenseCategory": "Juvenil",
    "otherTeamCallUps": [
      {
        "teamId": "team-sf",
        "teamName": "Senior Femenino",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-jf-rojo-9",
    "teamId": "team-jf-rojo",
    "secondaryTeamIds": [
      "team-sf"
    ],
    "number": 20,
    "firstName": "Adriana",
    "lastName": "Megens Marin",
    "position": "OPPOSITE",
    "birthYear": 2009,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 10,
    "licenseCategory": "Juvenil",
    "otherTeamCallUps": [
      {
        "teamId": "team-sf",
        "teamName": "Senior Femenino",
        "count": 3
      }
    ]
  },
  {
    "id": "p-team-jf-rojo-12",
    "teamId": "team-jf-rojo",
    "number": 21,
    "firstName": "Carla",
    "lastName": "Moncayo Pérez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2009,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-jf-rojo-8",
    "teamId": "team-jf-rojo",
    "number": 22,
    "firstName": "Laura",
    "lastName": "Cordero Cortes",
    "position": "LIBERO",
    "birthYear": 2008,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 10,
    "totalClubCallUps": 10
  },
  {
    "id": "p-team-jf-rojo-13",
    "teamId": "team-jf-rojo",
    "number": 23,
    "firstName": "Amira",
    "lastName": "Pardo Skoug",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2009,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-jf-rojo-14",
    "teamId": "team-jf-rojo",
    "number": 31,
    "firstName": "Sofía",
    "lastName": "Benítez Cañizares",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2009,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-jf-rojo-5",
    "teamId": "team-jf-rojo",
    "number": 99,
    "firstName": "Sheena Elaine",
    "lastName": "Garay Fernandez",
    "position": "LIBERO",
    "birthYear": 2009,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-jf-negro-1",
    "teamId": "team-jf-negro",
    "number": 1,
    "firstName": "Paula",
    "lastName": "Téllez Ros",
    "position": "SETTER",
    "birthYear": 2008,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-jf-negro-4",
    "teamId": "team-jf-negro",
    "number": 2,
    "firstName": "Jimena Aguilar",
    "lastName": "Del Río",
    "position": "LIBERO",
    "birthYear": 2009,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-jf-negro-8",
    "teamId": "team-jf-negro",
    "number": 2,
    "firstName": "Johana",
    "lastName": "Quintero Scott",
    "position": "SETTER",
    "birthYear": 2008,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-jf-negro-15",
    "teamId": "team-jf-negro",
    "number": 3,
    "firstName": "Iris",
    "lastName": "Gil Hurtado",
    "position": "LIBERO",
    "birthYear": 2009,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-jf-negro-14",
    "teamId": "team-jf-negro",
    "number": 4,
    "firstName": "Elisa Mila",
    "lastName": "El Aouch",
    "position": "OPPOSITE",
    "birthYear": 2008,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-jf-negro-3",
    "teamId": "team-jf-negro",
    "number": 4,
    "firstName": "Marta",
    "lastName": "Calvente Palomo",
    "position": "OPPOSITE",
    "birthYear": 2008,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-jf-negro-5",
    "teamId": "team-jf-negro",
    "number": 6,
    "firstName": "Paola",
    "lastName": "López Sánchez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2008,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-jf-negro-6",
    "teamId": "team-jf-negro",
    "number": 7,
    "firstName": "Aitana",
    "lastName": "Peña Romero",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2008,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-jf-negro-7",
    "teamId": "team-jf-negro",
    "number": 8,
    "firstName": "Adriana",
    "lastName": "Barroso Aguilar",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2009,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-jf-negro-9",
    "teamId": "team-jf-negro",
    "number": 10,
    "firstName": "Paula Adama",
    "lastName": "Benhamou Rivero",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2009,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-jf-negro-10",
    "teamId": "team-jf-negro",
    "number": 11,
    "firstName": "Maria",
    "lastName": "Martin Valle",
    "position": "SETTER",
    "birthYear": 2008,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-jf-negro-11",
    "teamId": "team-jf-negro",
    "number": 13,
    "firstName": "Eva",
    "lastName": "Puissant Salvat",
    "position": "OPPOSITE",
    "birthYear": 2009,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-jf-negro-12",
    "teamId": "team-jf-negro",
    "number": 14,
    "firstName": "Ainara",
    "lastName": "Ortega Gomez",
    "position": "SETTER",
    "birthYear": 2008,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-jf-negro-13",
    "teamId": "team-jf-negro",
    "number": 19,
    "firstName": "Noemí",
    "lastName": "Puissant Salvat",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2009,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-jf-negro-2",
    "teamId": "team-jf-negro",
    "number": 31,
    "firstName": "Isabel",
    "lastName": "González Rosa",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2009,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-cm-1",
    "teamId": "team-cm",
    "secondaryTeamIds": [
      "team-jm"
    ],
    "number": 1,
    "firstName": "Nicolás",
    "lastName": "Serrato Rojo",
    "position": "SETTER",
    "birthYear": 2011,
    "heightCm": 176,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 13,
    "licenseCategory": "Cadete",
    "otherTeamCallUps": [
      {
        "teamId": "team-jm",
        "teamName": "Juvenil Masculino",
        "count": 8
      }
    ]
  },
  {
    "id": "p-team-cm-3",
    "teamId": "team-cm",
    "number": 3,
    "firstName": "Jordan",
    "lastName": "Romero Rios",
    "position": "SETTER",
    "birthYear": 2010,
    "heightCm": 178,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-cm-8",
    "teamId": "team-cm",
    "number": 3,
    "firstName": "Marc",
    "lastName": "Castro Martín",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2011,
    "heightCm": 174,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-cm-4",
    "teamId": "team-cm",
    "secondaryTeamIds": [
      "team-jm"
    ],
    "number": 4,
    "firstName": "Pedro",
    "lastName": "Núñez Romero",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2011,
    "heightCm": 178,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 13,
    "licenseCategory": "Cadete",
    "otherTeamCallUps": [
      {
        "teamId": "team-jm",
        "teamName": "Juvenil Masculino",
        "count": 8
      }
    ]
  },
  {
    "id": "p-team-cm-5",
    "teamId": "team-cm",
    "number": 6,
    "firstName": "Ivan",
    "lastName": "Valadez Alvarez",
    "position": "OPPOSITE",
    "birthYear": 2011,
    "heightCm": 176,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-cm-2",
    "teamId": "team-cm",
    "number": 7,
    "firstName": "Diego",
    "lastName": "Pedrazo Segarra",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2010,
    "heightCm": 176,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-cm-6",
    "teamId": "team-cm",
    "number": 8,
    "firstName": "Iker",
    "lastName": "Trujillo Ruiz",
    "position": "SETTER",
    "birthYear": 2010,
    "heightCm": 174,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 8,
    "licenseCategory": "Cadete",
    "secondaryTeamIds": [
      "team-jm"
    ],
    "otherTeamCallUps": [
      {
        "teamId": "team-jm",
        "teamName": "Juvenil Masculino",
        "count": 3
      }
    ]
  },
  {
    "id": "p-team-cm-7",
    "teamId": "team-cm",
    "number": 10,
    "firstName": "George",
    "lastName": "Filip",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2011,
    "heightCm": 178,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-cm-10",
    "teamId": "team-cm",
    "number": 15,
    "firstName": "Adonay",
    "lastName": "Heredia Santiago",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2011,
    "heightCm": 178,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-cm-9",
    "teamId": "team-cm",
    "secondaryTeamIds": [
      "team-jm"
    ],
    "number": 15,
    "firstName": "Álvaro",
    "lastName": "González Auñón",
    "position": "LIBERO",
    "birthYear": 2011,
    "heightCm": 179,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 6,
    "licenseCategory": "Cadete",
    "otherTeamCallUps": [
      {
        "teamId": "team-jm",
        "teamName": "Juvenil Masculino",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-cm-11",
    "teamId": "team-cm",
    "secondaryTeamIds": [
      "team-jm"
    ],
    "number": 19,
    "firstName": "Lebron Michael",
    "lastName": "Barrozo Pérez",
    "position": "LIBERO",
    "birthYear": 2011,
    "heightCm": 174,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 8,
    "licenseCategory": "Cadete",
    "otherTeamCallUps": [
      {
        "teamId": "team-jm",
        "teamName": "Juvenil Masculino",
        "count": 3
      }
    ]
  },
  {
    "id": "p-team-cm-12",
    "teamId": "team-cm",
    "number": 23,
    "firstName": "Maxim",
    "lastName": "Jalba",
    "position": "LIBERO",
    "birthYear": 2010,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-cf-rojo-1",
    "teamId": "team-cf-rojo",
    "number": 2,
    "firstName": "Leia",
    "lastName": "Renouard",
    "position": "SETTER",
    "birthYear": 2010,
    "heightCm": 167,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-cf-rojo-2",
    "teamId": "team-cf-rojo",
    "number": 4,
    "firstName": "Valeria",
    "lastName": "Veliente Verdugo",
    "position": "LIBERO",
    "birthYear": 2011,
    "heightCm": 165,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-cf-rojo-14",
    "teamId": "team-cf-rojo",
    "number": 5,
    "firstName": "Alejandra",
    "lastName": "Redondo Lendinez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2010,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-cf-rojo-6",
    "teamId": "team-cf-rojo",
    "number": 10,
    "firstName": "Paula",
    "lastName": "Román Ramirez",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2011,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-cf-rojo-8",
    "teamId": "team-cf-rojo",
    "number": 13,
    "firstName": "Paula",
    "lastName": "Valadez Fernandez",
    "position": "OPPOSITE",
    "birthYear": 2011,
    "heightCm": 167,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-cf-rojo-9",
    "teamId": "team-cf-rojo",
    "number": 14,
    "firstName": "Marina",
    "lastName": "Vegas Sanchez",
    "position": "SETTER",
    "birthYear": 2010,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-cf-rojo-10",
    "teamId": "team-cf-rojo",
    "number": 15,
    "firstName": "Jaqueline",
    "lastName": "Montero Alves",
    "position": "SETTER",
    "birthYear": 2010,
    "heightCm": 169,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-cf-rojo-daniela-rodriguez-perez",
    "teamId": "team-cf-rojo",
    "number": 21,
    "firstName": "Daniela",
    "lastName": "Rodriguez Perez",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-cf-rojo-13",
    "teamId": "team-cf-rojo",
    "number": 24,
    "firstName": "Lola",
    "lastName": "Vazquez Bautista",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2011,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 8,
    "licenseCategory": "Cadete",
    "secondaryTeamIds": [
      "team-jf-rojo"
    ],
    "otherTeamCallUps": [
      {
        "teamId": "team-jf-rojo",
        "teamName": "Juvenil Femenino Rojo",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-cf-rojo-15",
    "teamId": "team-cf-rojo",
    "number": 33,
    "firstName": "Angela",
    "lastName": "Gomez Moreno",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2011,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-cf-rojo-3",
    "teamId": "team-cf-rojo",
    "secondaryTeamIds": [
      "team-jf-rojo"
    ],
    "number": 75,
    "firstName": "Marina",
    "lastName": "Perez Cañete",
    "position": "OPPOSITE",
    "birthYear": 2010,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 8,
    "licenseCategory": "Cadete",
    "otherTeamCallUps": [
      {
        "teamId": "team-jf-rojo",
        "teamName": "Juvenil Femenino Rojo",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-cf-rojo-5",
    "teamId": "team-cf-rojo",
    "number": 75,
    "firstName": "Leoní",
    "lastName": "Anaya Peeters",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2010,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-cf-negro-1",
    "teamId": "team-cf-negro",
    "number": 1,
    "firstName": "Olivia Del",
    "lastName": "Barrio Benková",
    "position": "SETTER",
    "birthYear": 2010,
    "heightCm": 165,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-cf-negro-2",
    "teamId": "team-cf-negro",
    "number": 2,
    "firstName": "Rocio",
    "lastName": "Gonzalez Alvarez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2011,
    "heightCm": 167,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-cf-negro-3",
    "teamId": "team-cf-negro",
    "number": 3,
    "firstName": "Nicoleta",
    "lastName": "Filip",
    "position": "OPPOSITE",
    "birthYear": 2010,
    "heightCm": 169,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-cf-negro-peri-gunduz",
    "teamId": "team-cf-negro",
    "number": 4,
    "firstName": "Peri",
    "lastName": "Gunduz",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-cf-negro-5",
    "teamId": "team-cf-negro",
    "number": 7,
    "firstName": "Michelle",
    "lastName": "Villanueva Koblyakova",
    "position": "LIBERO",
    "birthYear": 2010,
    "heightCm": 167,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-cf-negro-6",
    "teamId": "team-cf-negro",
    "number": 10,
    "firstName": "Ashley",
    "lastName": "Mancheno Villavicencio",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2011,
    "heightCm": 169,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-cf-negro-12",
    "teamId": "team-cf-negro",
    "number": 11,
    "firstName": "Martina",
    "lastName": "Nasisi Adán",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2011,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-cf-negro-9",
    "teamId": "team-cf-negro",
    "number": 16,
    "firstName": "Naliah Loreen",
    "lastName": "Tenorio Kaluzova",
    "position": "SETTER",
    "birthYear": 2010,
    "heightCm": 165,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-cf-negro-triana-barbero-farcy",
    "teamId": "team-cf-negro",
    "number": 17,
    "firstName": "Triana",
    "lastName": "Barbero Farcy",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-cf-negro-4",
    "teamId": "team-cf-negro",
    "number": 22,
    "firstName": "Aroa",
    "lastName": "Blanco Ossa",
    "position": "LIBERO",
    "birthYear": 2011,
    "heightCm": 163,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-cf-negro-11",
    "teamId": "team-cf-negro",
    "number": 24,
    "firstName": "Disa",
    "lastName": "Shala Shala",
    "position": "SETTER",
    "birthYear": 2010,
    "heightCm": 169,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-cf-negro-13",
    "teamId": "team-cf-negro",
    "number": 26,
    "firstName": "Itziar",
    "lastName": "Ayala Chicón",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2011,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-cf-negro-10",
    "teamId": "team-cf-negro",
    "number": 77,
    "firstName": "Milana",
    "lastName": "Sanchez Dyda",
    "position": "LIBERO",
    "birthYear": 2011,
    "heightCm": 163,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-im-1",
    "teamId": "team-im",
    "number": 1,
    "firstName": "Rubén",
    "lastName": "Bernal Pacheco",
    "position": "SETTER",
    "birthYear": 2013,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-im-2",
    "teamId": "team-im",
    "secondaryTeamIds": [
      "team-am-rojo"
    ],
    "number": 2,
    "firstName": "Antonio",
    "lastName": "Garcia Gonzalez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2014,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 10,
    "licenseCategory": "Alevín",
    "otherTeamCallUps": [
      {
        "teamId": "team-am-rojo",
        "teamName": "Alevín Masculino Rojo",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-im-3",
    "teamId": "team-im",
    "number": 8,
    "firstName": "Pablo",
    "lastName": "Martin Garcia",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-im-4",
    "teamId": "team-im",
    "number": 10,
    "firstName": "Agustín",
    "lastName": "Benítez Cañizares",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 173,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-im-5",
    "teamId": "team-im",
    "number": 11,
    "firstName": "Thiago",
    "lastName": "Perez Martinez",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-im-6",
    "teamId": "team-im",
    "number": 12,
    "firstName": "Martin",
    "lastName": "Moncayo Pérez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-im-11",
    "teamId": "team-im",
    "secondaryTeamIds": [
      "team-am-rojo"
    ],
    "number": 13,
    "firstName": "Daniel",
    "lastName": "Moreno Ruiz",
    "position": "SETTER",
    "birthYear": 2014,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "licenseCategory": "Alevín",
    "matchesCalledUp": 3,
    "totalClubCallUps": 4,
    "otherTeamCallUps": [
      {
        "teamId": "team-am-rojo",
        "teamName": "Alevín Masculino Rojo",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-im-7",
    "teamId": "team-im",
    "number": 21,
    "firstName": "Victor",
    "lastName": "Fabian Jimenez",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 174,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-im-8",
    "teamId": "team-im",
    "number": 23,
    "firstName": "Gabriel",
    "lastName": "Vidal Enriquez",
    "position": "LIBERO",
    "birthYear": 2013,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-im-9",
    "teamId": "team-im",
    "number": 77,
    "firstName": "Alexander",
    "lastName": "Bauzone",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 172,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 9,
    "totalClubCallUps": 9
  },
  {
    "id": "p-team-im-10",
    "teamId": "team-im",
    "secondaryTeamIds": [
      "team-am-rojo"
    ],
    "number": 99,
    "firstName": "Adrián",
    "lastName": "Galán Toro",
    "position": "SETTER",
    "birthYear": 2014,
    "heightCm": 165,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 4,
    "licenseCategory": "Alevín",
    "otherTeamCallUps": [
      {
        "teamId": "team-am-rojo",
        "teamName": "Alevín Masculino Rojo",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-if-rojo-1",
    "teamId": "team-if-rojo",
    "number": 1,
    "firstName": "Valentina",
    "lastName": "Piovano Rubio",
    "position": "SETTER",
    "birthYear": 2013,
    "heightCm": 165,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-if-rojo-2",
    "teamId": "team-if-rojo",
    "number": 4,
    "firstName": "Charlotte Hannah",
    "lastName": "Cerda Ynoa",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 167,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 8
  },
  {
    "id": "p-team-if-rojo-3",
    "teamId": "team-if-rojo",
    "number": 5,
    "firstName": "Ángela",
    "lastName": "Cerván Bernal",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 169,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 8
  },
  {
    "id": "p-team-if-rojo-4",
    "teamId": "team-if-rojo",
    "secondaryTeamIds": [
      "team-cf-rojo"
    ],
    "number": 6,
    "firstName": "Zayra",
    "lastName": "Ortega Gomez",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 10,
    "licenseCategory": "Infantil",
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-rojo",
        "teamName": "Cadete Femenino Rojo",
        "count": 2
      }
    ]
  },
  {
    "id": "p-team-if-rojo-5",
    "teamId": "team-if-rojo",
    "number": 8,
    "firstName": "Carla",
    "lastName": "Ruano Ruiz",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-if-rojo-6",
    "teamId": "team-if-rojo",
    "secondaryTeamIds": [
      "team-cf-rojo"
    ],
    "number": 10,
    "firstName": "Daniela",
    "lastName": "Romero Oña",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 169,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 9,
    "licenseCategory": "Infantil",
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-rojo",
        "teamName": "Cadete Femenino Rojo",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-if-rojo-carmen-menacho-rosas",
    "teamId": "team-if-rojo",
    "number": 11,
    "firstName": "Carmen",
    "lastName": "Menacho Rosas",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-if-rojo-7",
    "teamId": "team-if-rojo",
    "secondaryTeamIds": [
      "team-cf-rojo"
    ],
    "number": 12,
    "firstName": "Nira",
    "lastName": "González Pérez",
    "position": "SETTER",
    "birthYear": 2013,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 10,
    "licenseCategory": "Infantil",
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-rojo",
        "teamName": "Cadete Femenino Rojo",
        "count": 2
      }
    ]
  },
  {
    "id": "p-team-if-rojo-8",
    "teamId": "team-if-rojo",
    "number": 15,
    "firstName": "Harly",
    "lastName": "Miller Soomre",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 171,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-if-rojo-9",
    "teamId": "team-if-rojo",
    "secondaryTeamIds": [
      "team-cf-rojo"
    ],
    "number": 16,
    "firstName": "Chloe Hannah",
    "lastName": "Cerda Ynoa",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 9,
    "licenseCategory": "Infantil",
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-rojo",
        "teamName": "Cadete Femenino Rojo",
        "count": 2
      }
    ]
  },
  {
    "id": "p-team-if-rojo-10",
    "teamId": "team-if-rojo",
    "number": 17,
    "firstName": "Sara",
    "lastName": "Andrades Pérez",
    "position": "LIBERO",
    "birthYear": 2013,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 8,
    "totalClubCallUps": 8
  },
  {
    "id": "p-team-if-rojo-valentina-sabbatucci-cortes",
    "teamId": "team-if-rojo",
    "number": 18,
    "firstName": "Valentina",
    "lastName": "Sabbatucci Cortes",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-if-negro-1",
    "teamId": "team-if-negro",
    "number": 2,
    "firstName": "Atenas",
    "lastName": "Garcia Soler",
    "position": "SETTER",
    "birthYear": 2013,
    "heightCm": 165,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 7,
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-negro",
        "teamName": "Cadete Femenino Negro",
        "count": 1
      }
    ],
    "licenseCategory": "Infantil",
    "secondaryTeamIds": [
      "team-cf-negro"
    ]
  },
  {
    "id": "p-team-if-negro-2",
    "teamId": "team-if-negro",
    "number": 3,
    "firstName": "Celia",
    "lastName": "Mena Dominguez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 167,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-if-negro-3",
    "teamId": "team-if-negro",
    "secondaryTeamIds": [
      "team-cf-negro"
    ],
    "number": 4,
    "firstName": "Nora",
    "lastName": "Pareja Beriguete",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 169,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 8,
    "licenseCategory": "Infantil",
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-negro",
        "teamName": "Cadete Femenino Negro",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-if-negro-4",
    "teamId": "team-if-negro",
    "number": 6,
    "firstName": "Daryna",
    "lastName": "Maslova Maslov",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2014,
    "heightCm": 167,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-if-negro-5",
    "teamId": "team-if-negro",
    "number": 7,
    "firstName": "Valeria",
    "lastName": "Montero Cantudo",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 8,
    "licenseCategory": "Infantil",
    "secondaryTeamIds": [
      "team-cf-negro"
    ],
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-negro",
        "teamName": "Cadete Femenino Negro",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-if-negro-6",
    "teamId": "team-if-negro",
    "number": 8,
    "firstName": "Jimena",
    "lastName": "Román Ramirez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 167,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 8,
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-negro",
        "teamName": "Cadete Femenino Negro",
        "count": 1
      }
    ],
    "licenseCategory": "Infantil",
    "secondaryTeamIds": [
      "team-cf-negro"
    ]
  },
  {
    "id": "p-team-if-negro-7",
    "teamId": "team-if-negro",
    "number": 9,
    "firstName": "Camila Noemi",
    "lastName": "Sanabria Cañete",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 170,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-if-negro-8",
    "teamId": "team-if-negro",
    "number": 10,
    "firstName": "Julia",
    "lastName": "Trujillo Ruiz",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 168,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-if-negro-9",
    "teamId": "team-if-negro",
    "number": 12,
    "firstName": "Candela",
    "lastName": "Díaz Calvente",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 165,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 7,
    "licenseCategory": "Infantil",
    "secondaryTeamIds": [
      "team-cf-negro"
    ],
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-negro",
        "teamName": "Cadete Femenino Negro",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-if-negro-10",
    "teamId": "team-if-negro",
    "secondaryTeamIds": [
      "team-cf-negro"
    ],
    "number": 15,
    "firstName": "Valeria",
    "lastName": "Nuñez Iglesias",
    "position": "LIBERO",
    "birthYear": 2013,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 8,
    "licenseCategory": "Infantil",
    "otherTeamCallUps": [
      {
        "teamId": "team-cf-negro",
        "teamName": "Cadete Femenino Negro",
        "count": 1
      }
    ]
  },
  {
    "id": "p-team-if-negro-11",
    "teamId": "team-if-negro",
    "number": 18,
    "firstName": "Alba",
    "lastName": "Casado Redondo",
    "position": "SETTER",
    "birthYear": 2013,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-if-negro-12",
    "teamId": "team-if-negro",
    "number": 21,
    "firstName": "Paula",
    "lastName": "Hernandez Alvarez",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 169,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-if-blanco-1",
    "teamId": "team-if-blanco",
    "number": 2,
    "firstName": "Karla Guerrerro",
    "lastName": "San Emeterio",
    "position": "SETTER",
    "birthYear": 2012,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-blanco-2",
    "teamId": "team-if-blanco",
    "number": 3,
    "firstName": "Julieta Vidal",
    "lastName": "De Leon",
    "position": "OPPOSITE",
    "birthYear": 2012,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-if-blanco-3",
    "teamId": "team-if-blanco",
    "number": 4,
    "firstName": "Daniela",
    "lastName": "Gonzalez Ortega",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-blanco-lola-barker-lorenzo",
    "teamId": "team-if-blanco",
    "number": 4,
    "firstName": "Lola",
    "lastName": "Barker Lorenzo",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-if-blanco-4",
    "teamId": "team-if-blanco",
    "number": 5,
    "firstName": "Sara Muñoz",
    "lastName": "El Haj",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-if-blanco-5",
    "teamId": "team-if-blanco",
    "number": 7,
    "firstName": "Selena",
    "lastName": "Naranjo Ventura",
    "position": "SETTER",
    "birthYear": 2012,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-if-blanco-elia-diaz-calvente",
    "teamId": "team-if-blanco",
    "number": 8,
    "firstName": "Elia",
    "lastName": "Díaz Calvente",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-blanco-6",
    "teamId": "team-if-blanco",
    "number": 9,
    "firstName": "Martina De La",
    "lastName": "Medica Sánchez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2012,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-if-blanco-arwa-tonon-kaddouri",
    "teamId": "team-if-blanco",
    "number": 11,
    "firstName": "Arwa",
    "lastName": "Tonon Kaddouri",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-if-blanco-8",
    "teamId": "team-if-blanco",
    "number": 13,
    "firstName": "Daniela",
    "lastName": "Naranjo Navarro",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-if-blanco-mara-haro-gonzalez",
    "teamId": "team-if-blanco",
    "number": 16,
    "firstName": "Mara",
    "lastName": "Haro Gonzalez",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-blanco-andrea-lopez-esteban",
    "teamId": "team-if-blanco",
    "number": 19,
    "firstName": "Andrea",
    "lastName": "López Esteban",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-if-blanco-9",
    "teamId": "team-if-blanco",
    "number": 20,
    "firstName": "Ana",
    "lastName": "Martin Sanchez",
    "position": "SETTER",
    "birthYear": 2012,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-if-blanco-naiara-gil-martos",
    "teamId": "team-if-blanco",
    "number": 21,
    "firstName": "Naiara",
    "lastName": "Gil Martos",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-blanco-vera-moliner-delgado",
    "teamId": "team-if-blanco",
    "number": 22,
    "firstName": "Vera",
    "lastName": "Moliner Delgado",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3
  },
  {
    "id": "p-team-if-blanco-7",
    "teamId": "team-if-blanco",
    "number": 71,
    "firstName": "Marta",
    "lastName": "Robles Ciobotaru",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-if-blanco-10",
    "teamId": "team-if-blanco",
    "number": 75,
    "firstName": "Vega",
    "lastName": "Vazquez Bautista",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-gris-1",
    "teamId": "team-if-gris",
    "number": 1,
    "firstName": "Noah",
    "lastName": "Alcantara Agenjo",
    "position": "OPPOSITE",
    "birthYear": 2013,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-gris-2",
    "teamId": "team-if-gris",
    "number": 3,
    "firstName": "Samira Ailen",
    "lastName": "Sanabria Cañete",
    "position": "SETTER",
    "birthYear": 2012,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-gris-ainara-gutierrez-naranjo",
    "teamId": "team-if-gris",
    "number": 5,
    "firstName": "Ainara",
    "lastName": "Gutierrez Naranjo",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 6,
    "totalClubCallUps": 6
  },
  {
    "id": "p-team-if-gris-3",
    "teamId": "team-if-gris",
    "number": 6,
    "firstName": "Helena De",
    "lastName": "Lope Moraga",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-gris-6",
    "teamId": "team-if-gris",
    "number": 7,
    "firstName": "Cayetana",
    "lastName": "Jurado Guzman",
    "position": "OPPOSITE",
    "birthYear": 2012,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-if-gris-india-boccherini-sanchez",
    "teamId": "team-if-gris",
    "number": 8,
    "firstName": "India",
    "lastName": "Boccherini Sanchez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-if-gris-4",
    "teamId": "team-if-gris",
    "number": 11,
    "firstName": "Sofia",
    "lastName": "Muñoz Fernandez",
    "position": "SETTER",
    "birthYear": 2012,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 5,
    "totalClubCallUps": 5
  },
  {
    "id": "p-team-if-gris-ana-valle-maese",
    "teamId": "team-if-gris",
    "number": 14,
    "firstName": "Ana",
    "lastName": "Valle Maese",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-gris-5",
    "teamId": "team-if-gris",
    "number": 15,
    "firstName": "Alba Lucía",
    "lastName": "Escalona Vivaldi",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2013,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-if-gris-adriana-moreno-rivas",
    "teamId": "team-if-gris",
    "number": 15,
    "firstName": "Adriana",
    "lastName": "Moreno Rivas",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-gris-7",
    "teamId": "team-if-gris",
    "number": 24,
    "firstName": "Anna",
    "lastName": "Buetto Domanova",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 7,
    "totalClubCallUps": 7
  },
  {
    "id": "p-team-if-gris-8",
    "teamId": "team-if-gris",
    "number": 25,
    "firstName": "Martina",
    "lastName": "Morrison Vergara",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2012,
    "heightCm": 164,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-if-gris-lola-valle-maese",
    "teamId": "team-if-gris",
    "number": 25,
    "firstName": "Lola",
    "lastName": "Valle Maese",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 3,
    "totalClubCallUps": 3,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-gris-9",
    "teamId": "team-if-gris",
    "number": 27,
    "firstName": "Pilar",
    "lastName": "Megens Marin",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2013,
    "heightCm": 166,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-if-gris-sofia-luque-moreno",
    "teamId": "team-if-gris",
    "number": 28,
    "firstName": "Sofia",
    "lastName": "Luque Moreno",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4,
    "licenseCategory": "Alevín"
  },
  {
    "id": "p-team-if-gris-10",
    "teamId": "team-if-gris",
    "number": 71,
    "firstName": "Adriana",
    "lastName": "Herrera Pérez",
    "position": "SETTER",
    "birthYear": 2012,
    "heightCm": 162,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-am-rojo-1",
    "teamId": "team-am-rojo",
    "number": 10,
    "firstName": "Lucas",
    "lastName": "Naranjo Ventura",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2015,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 3,
    "licenseCategory": "Alevín",
    "secondaryTeamIds": [
      "team-im"
    ],
    "otherTeamCallUps": [
      {
        "teamId": "team-im",
        "teamName": "Infantil Masculino",
        "count": 2
      }
    ]
  },
  {
    "id": "p-team-am-rojo-2",
    "teamId": "team-am-rojo",
    "number": 13,
    "firstName": "Franny",
    "lastName": "Garcia Drago",
    "position": "OPPOSITE",
    "birthYear": 2015,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-am-rojo-3",
    "teamId": "team-am-rojo",
    "number": 15,
    "firstName": "Mario",
    "lastName": "Torres Vazquez",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2015,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-am-negro-1",
    "teamId": "team-am-negro",
    "number": 1,
    "firstName": "Jim Chandler",
    "lastName": "Labiano Razo",
    "position": "SETTER",
    "birthYear": 2015,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-am-negro-2",
    "teamId": "team-am-negro",
    "number": 5,
    "firstName": "Ignacio Lamas",
    "lastName": "Fernandez Villamor",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2015,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-am-negro-3",
    "teamId": "team-am-negro",
    "number": 7,
    "firstName": "Lucas",
    "lastName": "McMinn",
    "position": "OPPOSITE",
    "birthYear": 2015,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-am-negro-4",
    "teamId": "team-am-negro",
    "number": 9,
    "firstName": "Cayetano",
    "lastName": "Campuzano Gomez",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2015,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-am-negro-5",
    "teamId": "team-am-negro",
    "number": 10,
    "firstName": "León",
    "lastName": "Gamboa Pérez-Pla",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2015,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-azul-nadira-garcia-arenas",
    "teamId": "team-af-azul",
    "number": 1,
    "firstName": "Nadira",
    "lastName": "Garcia Arenas",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-azul-alexia-alfayate-bazan",
    "teamId": "team-af-azul",
    "number": 2,
    "firstName": "Alexia",
    "lastName": "Alfayate Bazan",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-azul-martina-manzanares-portilla",
    "teamId": "team-af-azul",
    "number": 3,
    "firstName": "Martina",
    "lastName": "Manzanares Portilla",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-azul-alba-martin-ruiz",
    "teamId": "team-af-azul",
    "number": 4,
    "firstName": "Alba",
    "lastName": "Martin Ruiz",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-azul-valeria-rodriguez-nieto",
    "teamId": "team-af-azul",
    "number": 5,
    "firstName": "Valeria",
    "lastName": "Rodriguez Nieto",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-azul-valentina-manzanares-portilla",
    "teamId": "team-af-azul",
    "number": 6,
    "firstName": "Valentina",
    "lastName": "Manzanares Portilla",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-rosa-estrella-macias-chaves",
    "teamId": "team-af-rosa",
    "number": 1,
    "firstName": "Estrella",
    "lastName": "Macías Chaves",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-rosa-julia-del-carmen-marin-radu",
    "teamId": "team-af-rosa",
    "number": 2,
    "firstName": "Julia Del Carmen",
    "lastName": "Marín Radu",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-rosa-valeria-alfayate-castellanos",
    "teamId": "team-af-rosa",
    "number": 3,
    "firstName": "Valeria",
    "lastName": "Alfayate Castellanos",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-rosa-leah-walker",
    "teamId": "team-af-rosa",
    "number": 4,
    "firstName": "Leah",
    "lastName": "Walker",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-blanco-elena-dominguez-blazquez",
    "teamId": "team-af-blanco",
    "number": 1,
    "firstName": "Elena",
    "lastName": "Domínguez Blázquez",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-af-blanco-elena-ortiz-perez",
    "teamId": "team-af-blanco",
    "number": 3,
    "firstName": "Elena",
    "lastName": "Ortiz Perez",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-blanco-lucila-cestino-gabernet",
    "teamId": "team-af-blanco",
    "number": 5,
    "firstName": "Lucila",
    "lastName": "Cestino Gabernet",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-blanco-paula-fornieles-rodriguez",
    "teamId": "team-af-blanco",
    "number": 7,
    "firstName": "Paula",
    "lastName": "Fornieles Rodriguez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-af-blanco-pilar-parra-aguado",
    "teamId": "team-af-blanco",
    "number": 14,
    "firstName": "Pilar",
    "lastName": "Parra Aguado",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-af-blanco-mar-gomez-lomena",
    "teamId": "team-af-blanco",
    "number": 17,
    "firstName": "Mar",
    "lastName": "Gomez Lomeña",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-af-blanco-paula-tineo-lopez-lago",
    "teamId": "team-af-blanco",
    "number": 19,
    "firstName": "Paula",
    "lastName": "Tineo Lopez-lago",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-af-blanco-blanca-rojas-pinedo",
    "teamId": "team-af-blanco",
    "number": 20,
    "firstName": "Blanca",
    "lastName": "Rojas Pinedo",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-af-blanco-paula-acevedo-de-luca",
    "teamId": "team-af-blanco",
    "number": 22,
    "firstName": "Paula Acevedo",
    "lastName": "De Luca",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-af-blanco-lucia-buscemi-restrepo",
    "teamId": "team-af-blanco",
    "number": 30,
    "firstName": "Lucia",
    "lastName": "Buscemi Restrepo",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 2,
    "totalClubCallUps": 2
  },
  {
    "id": "p-team-af-blanco-maya-el-hammoud-aoulad-touimi",
    "teamId": "team-af-blanco",
    "number": 44,
    "firstName": "Maya El Hammoud",
    "lastName": "Aoulad Touimi",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-gris-nora-calvente-dona",
    "teamId": "team-af-gris",
    "number": 2,
    "firstName": "Nora",
    "lastName": "Calvente Doña",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-af-gris-sofia-cherkasov-veretelnik",
    "teamId": "team-af-gris",
    "number": 5,
    "firstName": "Sofia",
    "lastName": "Cherkasov Veretelnik",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-af-gris-adriana-camacho-calvo",
    "teamId": "team-af-gris",
    "number": 8,
    "firstName": "Adriana",
    "lastName": "Camacho Calvo",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-af-gris-catalina-seret-bruno",
    "teamId": "team-af-gris",
    "number": 9,
    "firstName": "Catalina",
    "lastName": "Seret Bruno",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-af-gris-valentina-carolina-paniagua-rojas",
    "teamId": "team-af-gris",
    "number": 15,
    "firstName": "Valentina Carolina",
    "lastName": "Paniagua Rojas",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-af-gris-sofia-el-ouahabi-almanzor",
    "teamId": "team-af-gris",
    "number": 17,
    "firstName": "Sofia El",
    "lastName": "Ouahabi Almanzor",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-af-gris-angelina-cherkasov-veretelnik",
    "teamId": "team-af-gris",
    "number": 18,
    "firstName": "Angelina",
    "lastName": "Cherkasov Veretelnik",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 4,
    "totalClubCallUps": 4
  },
  {
    "id": "p-team-af-gris-ylenia-quinonez-chaparro",
    "teamId": "team-af-gris",
    "number": 19,
    "firstName": "Ylenia",
    "lastName": "Quiñonez Chaparro",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bm-1",
    "teamId": "team-bm",
    "number": 24,
    "firstName": "Carlos",
    "lastName": "Garcia Gonzalez",
    "position": "SETTER",
    "birthYear": 2017,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bm-2",
    "teamId": "team-bm",
    "number": 28,
    "firstName": "Jorge",
    "lastName": "Fabian Jimenez",
    "position": "OUTSIDE_HITTER",
    "birthYear": 2017,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bm-3",
    "teamId": "team-bm",
    "number": 30,
    "firstName": "Joshua Caleb",
    "lastName": "Drago Diaz",
    "position": "OPPOSITE",
    "birthYear": 2017,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bm-4",
    "teamId": "team-bm",
    "number": 31,
    "firstName": "Mikołaj",
    "lastName": "Woźniak",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 2017,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-mia-jimenez-fernandez",
    "teamId": "team-bf-rojo",
    "number": 1,
    "firstName": "Mia",
    "lastName": "Jiménez Fernández",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": true,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-nara-molino-lopez",
    "teamId": "team-bf-rojo",
    "number": 2,
    "firstName": "Nara",
    "lastName": "Molino López",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-zoe-gonzalez-perez",
    "teamId": "team-bf-rojo",
    "number": 3,
    "firstName": "Zoe",
    "lastName": "González Pérez",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-elsa-cubero-maderal",
    "teamId": "team-bf-rojo",
    "number": 4,
    "firstName": "Elsa",
    "lastName": "Cubero Maderal",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-emma-camacho-calvo",
    "teamId": "team-bf-rojo",
    "number": 5,
    "firstName": "Emma",
    "lastName": "Camacho Calvo",
    "position": "SETTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-jimena-martin-ordonez",
    "teamId": "team-bf-rojo",
    "number": 6,
    "firstName": "Jimena",
    "lastName": "Martin Ordoñez",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-dounia-infantino",
    "teamId": "team-bf-rojo",
    "number": 7,
    "firstName": "Dounia",
    "lastName": "Infantino",
    "position": "OUTSIDE_HITTER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-candela-martinez-millan",
    "teamId": "team-bf-rojo",
    "number": 8,
    "firstName": "Candela",
    "lastName": "Martínez Millán",
    "position": "MIDDLE_BLOCKER",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  },
  {
    "id": "p-team-bf-rojo-adriana-guerra-saez",
    "teamId": "team-bf-rojo",
    "number": 9,
    "firstName": "Adriana",
    "lastName": "Guerra Saez",
    "position": "OPPOSITE",
    "birthYear": 0,
    "heightCm": 0,
    "photoUrl": "/images/player-placeholder.svg",
    "isCaptain": false,
    "isHomegrown": true,
    "matchesCalledUp": 1,
    "totalClubCallUps": 1
  }
];

export const FAVB_STAFF: Staff[] = [
  {
    "id": "st-sf-1",
    "teamId": "team-sf",
    "name": "Carlos Alberto Alcántara González",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-sf-2",
    "teamId": "team-sf",
    "name": "Nadeau",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-sf-3",
    "teamId": "team-sf",
    "name": "Martínez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-sm-1",
    "teamId": "team-sm",
    "name": "Nadeau",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-sm-martinez",
    "teamId": "team-sm",
    "name": "Martínez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-sm-vazquez",
    "teamId": "team-sm",
    "name": "Vázquez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-jm-1",
    "teamId": "team-jm",
    "name": "Nadeau",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-jf-rojo-1",
    "teamId": "team-jf-rojo",
    "name": "Nadeau",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-jf-rojo-2",
    "teamId": "team-jf-rojo",
    "name": "Rodríguez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-jf-rojo-martinez",
    "teamId": "team-jf-rojo",
    "name": "Martínez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-jf-negro-1",
    "teamId": "team-jf-negro",
    "name": "García",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-cm-1",
    "teamId": "team-cm",
    "name": "Nadeau",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-cm-3",
    "teamId": "team-cm",
    "name": "Rodríguez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-cm-2",
    "teamId": "team-cm",
    "name": "Galán",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-cf-rojo-3",
    "teamId": "team-cf-rojo",
    "name": "Rodríguez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-cf-rojo-1",
    "teamId": "team-cf-rojo",
    "name": "Vázquez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-cf-rojo-2",
    "teamId": "team-cf-rojo",
    "name": "Gómez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-cf-rojo-nadeau",
    "teamId": "team-cf-rojo",
    "name": "Nadeau",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-cf-negro-1",
    "teamId": "team-cf-negro",
    "name": "Renouard",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-im-1",
    "teamId": "team-im",
    "name": "Rodríguez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-im-2",
    "teamId": "team-im",
    "name": "Galán",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-im-nadeau",
    "teamId": "team-im",
    "name": "Nadeau",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-if-rojo-1",
    "teamId": "team-if-rojo",
    "name": "Vázquez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-if-rojo-3",
    "teamId": "team-if-rojo",
    "name": "Martínez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-if-rojo-2",
    "teamId": "team-if-rojo",
    "name": "Nadeau",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-if-rojo-rodriguez",
    "teamId": "team-if-rojo",
    "name": "Rodríguez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-if-negro-1",
    "teamId": "team-if-negro",
    "name": "Nadeau",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-if-negro-renouard",
    "teamId": "team-if-negro",
    "name": "Renouard",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-if-negro-2",
    "teamId": "team-if-negro",
    "name": "Martínez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-if-blanco-1",
    "teamId": "team-if-blanco",
    "name": "Martínez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-if-blanco-2",
    "teamId": "team-if-blanco",
    "name": "Vázquez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-if-gris-1",
    "teamId": "team-if-gris",
    "name": "Martínez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "st-team-if-gris-2",
    "teamId": "team-if-gris",
    "name": "Carlos Alberto Alcántara González",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-am-rojo-rodriguez",
    "teamId": "team-am-rojo",
    "name": "Rodríguez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-am-negro-rodriguez",
    "teamId": "team-am-negro",
    "name": "Rodríguez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-af-azul-martinez",
    "teamId": "team-af-azul",
    "name": "Martínez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-af-rosa-nadeau",
    "teamId": "team-af-rosa",
    "name": "Nadeau",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-af-blanco-garcia",
    "teamId": "team-af-blanco",
    "name": "García",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-af-gris-galan",
    "teamId": "team-af-gris",
    "name": "Galán",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-af-gris-garcia",
    "teamId": "team-af-gris",
    "name": "García",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-af-gris-renouard",
    "teamId": "team-af-gris",
    "name": "Renouard",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-af-gris-rodriguez",
    "teamId": "team-af-gris",
    "name": "Rodríguez",
    "role": "ASSISTANT",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-bm-galan",
    "teamId": "team-bm",
    "name": "Galán",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  },
  {
    "id": "stf-team-bf-rojo-vazquez",
    "teamId": "team-bf-rojo",
    "name": "Vázquez",
    "role": "HEAD_COACH",
    "photoUrl": "/images/staff-placeholder.svg"
  }
];

export const FAVB_MATCHES: Match[] = [
  {
    "id": "favb-1055",
    "teamId": "team-sf",
    "round": 1,
    "homeTeamName": "ACADEMIA VC ISONDA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "INSTALACIONES DEPORTIVAS EL NARANJO (Córdoba)",
    "matchDate": "2026-10-04T08:30:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 25,
        "away": 14
      },
      {
        "home": 25,
        "away": 19
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1055",
    "isFeatured": false,
    "locality": "Córdoba",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=INSTALACIONES%20DEPORTIVAS%20EL%20NARANJO%20C%C3%B3rdoba",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Eva Maria Sanchez Sanchez"
      },
      {
        "role": "2º Árbitro",
        "name": "Joaquín Guzmán Raya"
      },
      {
        "role": "Anotador/a",
        "name": "Elena Caler Calderón"
      }
    ],
    "homeRoster": [
      {
        "name": "Alba Porta Cosano",
        "dorsal": "2",
        "isLibero": true
      },
      {
        "name": "Gema Garcia Morales",
        "dorsal": "4",
        "originCategory": "Júnior"
      },
      {
        "name": "Marina Expósito Serrano",
        "dorsal": "5",
        "originCategory": "Júnior"
      },
      {
        "name": "Marta De Dios Cano",
        "dorsal": "8",
        "originCategory": "Juvenil"
      },
      {
        "name": "Inés Pozuelo Salcines",
        "dorsal": "9",
        "originCategory": "Juvenil"
      },
      {
        "name": "Laia Aguilera Gallego",
        "dorsal": "10",
        "originCategory": "Júnior"
      },
      {
        "name": "Sandra Valverde Segura",
        "dorsal": "13"
      },
      {
        "name": "Maria Figueras Jurado",
        "dorsal": "14",
        "originCategory": "Juvenil"
      },
      {
        "name": "Lydia Gómez Vaca",
        "dorsal": "15",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Lucía Ramos Sánchez",
        "dorsal": "16"
      },
      {
        "name": "María Pérez Lucena",
        "dorsal": "17",
        "originCategory": "Juvenil"
      },
      {
        "name": "Elsa Páez Nogales",
        "dorsal": "18",
        "isCaptain": true,
        "originCategory": "Júnior"
      },
      {
        "name": "Julia Garcia Sanchez",
        "dorsal": "19",
        "originCategory": "Juvenil"
      },
      {
        "name": "Laura Luque Delgado",
        "dorsal": "23",
        "originCategory": "Juvenil"
      },
      {
        "name": "Sáenz",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "originCategory": "Juvenil"
      },
      {
        "name": "Mine Morgan",
        "dorsal": "3",
        "isLibero": true
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "4"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "15"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "17",
        "originCategory": "Juvenil"
      },
      {
        "name": "Nerea Sanchez Olvera",
        "dorsal": "18",
        "isLibero": true
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "20",
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1061",
    "teamId": "team-sf",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CDU ATARFE 1AF",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-10T16:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 2,
    "awayScore": 3,
    "setScores": [
      {
        "home": 25,
        "away": 22
      },
      {
        "home": 26,
        "away": 24
      },
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 15,
        "away": 25
      },
      {
        "home": 11,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1061",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sara Perea Espinosa"
      },
      {
        "role": "2º Árbitro",
        "name": "Maria Andrea Perea Espinosa"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2",
        "originCategory": "Juvenil"
      },
      {
        "name": "Mine Morgan",
        "dorsal": "3",
        "isLibero": true
      },
      {
        "name": "Nerea Sanchez Olvera",
        "dorsal": "4"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "6"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Cristina Millanes Garcia",
        "dorsal": "12"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "15"
      },
      {
        "name": "Elena Santaella Aranda",
        "dorsal": "18"
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "20",
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sofia Billing Perez",
        "dorsal": "3",
        "originCategory": "Júnior"
      },
      {
        "name": "Rocío Prieto Lamolda",
        "dorsal": "5",
        "originCategory": "Júnior"
      },
      {
        "name": "Noemí Jiménez Cuenca",
        "dorsal": "6",
        "originCategory": "Juvenil"
      },
      {
        "name": "Fatima Comino Calleja",
        "dorsal": "8",
        "originCategory": "Júnior"
      },
      {
        "name": "Daniela Soto García",
        "dorsal": "9",
        "originCategory": "Cadete"
      },
      {
        "name": "Maria López Fernández",
        "dorsal": "11",
        "originCategory": "Júnior"
      },
      {
        "name": "M.angeles Soria Jiménez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Belén Charneco García",
        "dorsal": "19",
        "originCategory": "Cadete"
      },
      {
        "name": "Ines Lizancos Saldaña",
        "dorsal": "23",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Anabel Megan Mcvicar Reyes",
        "dorsal": "24"
      },
      {
        "name": "Paloma Castellano Hernández",
        "dorsal": "34"
      },
      {
        "name": "Muñoz",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Herrera",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1067",
    "teamId": "team-sf",
    "round": 3,
    "homeTeamName": "CV CIUDAD DE MÁLAGA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "COMPLEJO DEPORTIVO UNIVERSITARIO MALAGA (Málaga)",
    "matchDate": "2026-10-17T09:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 17
      },
      {
        "home": 25,
        "away": 17
      },
      {
        "home": 25,
        "away": 16
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1067",
    "isFeatured": false,
    "locality": "Málaga",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=COMPLEJO%20DEPORTIVO%20UNIVERSITARIO%20MALAGA%20M%C3%A1laga",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Daniel Sanchez Dominguez"
      },
      {
        "role": "2º Árbitro",
        "name": "Greta Varesi"
      },
      {
        "role": "Anotador/a",
        "name": "Iris Justicia Casado"
      }
    ],
    "homeRoster": [
      {
        "name": "Nicole Benítez González",
        "dorsal": "1"
      },
      {
        "name": "Meric Gurcan",
        "dorsal": "2",
        "isLibero": true
      },
      {
        "name": "Paloma Rodrigues De Aguiar",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Talita Erika De Barros Correia",
        "dorsal": "4"
      },
      {
        "name": "Paola Cuadra Martin",
        "dorsal": "5"
      },
      {
        "name": "Patricia Pedrosa Jiménez",
        "dorsal": "7"
      },
      {
        "name": "Lucy Williams",
        "dorsal": "8"
      },
      {
        "name": "Ana Sofia Gamboa Rodriguez",
        "dorsal": "9"
      },
      {
        "name": "Dalia Isabella Monzon Cernadas",
        "dorsal": "10",
        "originCategory": "Juvenil"
      },
      {
        "name": "Polina Smolianinova",
        "dorsal": "11"
      },
      {
        "name": "Ana Paula Arteaga Camizao",
        "dorsal": "21"
      },
      {
        "name": "Erika Ablasinskaite",
        "dorsal": "32"
      },
      {
        "name": "Dayana Rosa Armenteros Moya",
        "dorsal": "40"
      },
      {
        "name": "Lucía Moreno López",
        "dorsal": "41",
        "isLibero": true
      },
      {
        "name": "Ruiz",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Cuadra",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2",
        "originCategory": "Juvenil"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4",
        "originCategory": "Juvenil"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "6"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "15"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1073",
    "teamId": "team-sf",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "SIERRA ELVIRA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-25T11:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 12
      },
      {
        "home": 25,
        "away": 9
      },
      {
        "home": 25,
        "away": 21
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1073",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Greta Varesi"
      },
      {
        "role": "2º Árbitro",
        "name": "José Manuel Cherino Navarro"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "originCategory": "Juvenil"
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2",
        "originCategory": "Juvenil"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "6"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Cristina Millanes Garcia",
        "dorsal": "12"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "15"
      },
      {
        "name": "Elena Santaella Aranda",
        "dorsal": "18"
      },
      {
        "name": "Elena Salvi",
        "dorsal": "19"
      },
      {
        "name": "Maria Francisca Jimenez Mateos",
        "dorsal": "28",
        "isLibero": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "J Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "S Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Civico Gago",
        "dorsal": "1",
        "isCaptain": true,
        "originCategory": "Sénior Tercera"
      },
      {
        "name": "Marta Sanchez Garcia",
        "dorsal": "2",
        "originCategory": "Júnior"
      },
      {
        "name": "Natalia López Castro",
        "dorsal": "6",
        "isLibero": true,
        "originCategory": "Sénior Tercera"
      },
      {
        "name": "Rut Medina Arcos",
        "dorsal": "7",
        "originCategory": "Júnior"
      },
      {
        "name": "Marta Guerrero Nozal",
        "dorsal": "8",
        "originCategory": "Juvenil"
      },
      {
        "name": "Alba Romero Ramírez",
        "dorsal": "9",
        "isLibero": true,
        "originCategory": "Sénior Tercera"
      },
      {
        "name": "Irene Lupión Coca",
        "dorsal": "12",
        "originCategory": "Júnior"
      },
      {
        "name": "Lucía Martín Ros",
        "dorsal": "13",
        "originCategory": "Juvenil"
      },
      {
        "name": "Alanis Villanueva Pérez",
        "dorsal": "19",
        "originCategory": "Juvenil"
      },
      {
        "name": "Bat-seba Medina Arcos",
        "dorsal": "22",
        "originCategory": "Júnior"
      },
      {
        "name": "Julia Bravo Rodriguez",
        "dorsal": "23",
        "originCategory": "Júnior"
      },
      {
        "name": "Aisha Dumont Tamboura",
        "dorsal": "32",
        "originCategory": "Júnior"
      },
      {
        "name": "Irene Cabrera López",
        "dorsal": "36",
        "originCategory": "Júnior"
      },
      {
        "name": "Guirao",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1078",
    "teamId": "team-sf",
    "round": 5,
    "homeTeamName": "FUNDACIÓN CAJASOL ANDALUCÍA 1AF",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "PABELLÓN ENTRETORRES – Central (Dos Hermanas)",
    "matchDate": "2026-11-01T11:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 17
      },
      {
        "home": 25,
        "away": 8
      },
      {
        "home": 25,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1078",
    "isFeatured": false,
    "court": "Pista Central",
    "locality": "Dos Hermanas",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PABELL%C3%93N%20ENTRETORRES%20Dos%20Hermanas",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Lucía Gutiérrez González"
      },
      {
        "role": "2º Árbitro",
        "name": "María José Salado Gutiérrez"
      },
      {
        "role": "Anotador/a",
        "name": "María Cuesta García"
      }
    ],
    "homeRoster": [
      {
        "name": "Andrea Hernandez Cuenca",
        "dorsal": "2"
      },
      {
        "name": "Andrea González Carmona",
        "dorsal": "3"
      },
      {
        "name": "Lidia Lopez Perez",
        "dorsal": "5"
      },
      {
        "name": "Irene Troyano Carabias",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Sara Juarez Pasquel",
        "dorsal": "7",
        "isLibero": true
      },
      {
        "name": "Marina Martinez Montiel",
        "dorsal": "9"
      },
      {
        "name": "Blanca Fúnez Santos",
        "dorsal": "14",
        "originCategory": "Júnior"
      },
      {
        "name": "Laura Mendoza Gallego",
        "dorsal": "16"
      },
      {
        "name": "Sara Pérez Muñoz",
        "dorsal": "17",
        "originCategory": "Júnior"
      },
      {
        "name": "Laura Silva Aranda",
        "dorsal": "18",
        "originCategory": "Juvenil"
      },
      {
        "name": "Carlota Saiz Alleman",
        "dorsal": "19",
        "originCategory": "Júnior"
      },
      {
        "name": "Collin",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Aguilar",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "originCategory": "Juvenil"
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2",
        "originCategory": "Juvenil"
      },
      {
        "name": "Mine Morgan",
        "dorsal": "3",
        "isLibero": true
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "6"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Elena Salvi",
        "dorsal": "19"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1082",
    "teamId": "team-sf",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "LAS FLORES SEVILLA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-07T17:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 1,
    "awayScore": 3,
    "setScores": [
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 25,
        "away": 22
      },
      {
        "home": 17,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1082",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sara Perea Espinosa"
      },
      {
        "role": "2º Árbitro",
        "name": "Alba Badillo Calle"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "6"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Cristina Millanes Garcia",
        "dorsal": "12"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "15"
      },
      {
        "name": "Alma Marquez Rodriguez",
        "dorsal": "17"
      },
      {
        "name": "Elena Santaella Aranda",
        "dorsal": "18"
      },
      {
        "name": "Elena Salvi",
        "dorsal": "19"
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "20",
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Paula Tesseyre Rodriguez",
        "dorsal": "1"
      },
      {
        "name": "Marta Pasión Galván",
        "dorsal": "2"
      },
      {
        "name": "Carmen Vivancos Porras",
        "dorsal": "7",
        "isCaptain": true,
        "isLibero": true
      },
      {
        "name": "Carmen Cabrera Álvarez",
        "dorsal": "10"
      },
      {
        "name": "Emma Carrasco Finbom",
        "dorsal": "12"
      },
      {
        "name": "María Puebla Morillo-velarde",
        "dorsal": "14"
      },
      {
        "name": "Nuria Juviñá Fernández",
        "dorsal": "16"
      },
      {
        "name": "Emma Soto García",
        "dorsal": "22",
        "originCategory": "Juvenil"
      },
      {
        "name": "Sara Portillo Almagro",
        "dorsal": "40"
      },
      {
        "name": "Martina Pía Jaén Alconero",
        "dorsal": "41",
        "originCategory": "Cadete"
      },
      {
        "name": "Ángela Roldán Morales",
        "dorsal": "79"
      },
      {
        "name": "Sara Carrasco Finbom",
        "dorsal": "95"
      },
      {
        "name": "Cruzado",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Ortiz",
        "isStaff": true,
        "staffRole": "Cuerpo Técnico"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1086",
    "teamId": "team-sf",
    "round": 7,
    "homeTeamName": "AL-BAYYANA ROQUETAS",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "C.D.U. JUAN GONZALEZ FERNANDEZ (El Parador)",
    "matchDate": "2026-11-14T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 31,
        "away": 29
      },
      {
        "home": 25,
        "away": 20
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1086",
    "isFeatured": false,
    "locality": "El Parador",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=C.D.U.%20JUAN%20GONZALEZ%20FERNANDEZ%20El%20Parador",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Erika Ortega Granados"
      },
      {
        "role": "2º Árbitro",
        "name": "Antonio Javier Ruiz Martín"
      },
      {
        "role": "Anotador/a",
        "name": "Anna Simonelli Gonzalez"
      }
    ],
    "homeRoster": [
      {
        "name": "Sofia Funcia Bartkowiak",
        "dorsal": "1",
        "originCategory": "Juvenil"
      },
      {
        "name": "Ana Gonzalez Pulido",
        "dorsal": "2",
        "originCategory": "Juvenil"
      },
      {
        "name": "Marta Roman Garriga",
        "dorsal": "3",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Paula Roman Garriga",
        "dorsal": "5",
        "originCategory": "Juvenil"
      },
      {
        "name": "Paula Hidalgo Perez",
        "dorsal": "7",
        "originCategory": "Juvenil"
      },
      {
        "name": "Carla Martínez Maldonado",
        "dorsal": "10",
        "originCategory": "Juvenil"
      },
      {
        "name": "Amor Egea Plata",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Candela Rivera Reyes",
        "dorsal": "13",
        "originCategory": "Juvenil"
      },
      {
        "name": "Paula Latorre Fernández",
        "dorsal": "15",
        "originCategory": "Juvenil"
      },
      {
        "name": "Lucía Manrique Castillo",
        "dorsal": "16"
      },
      {
        "name": "Rocío Fernandez Ojeda",
        "dorsal": "17",
        "originCategory": "Júnior"
      },
      {
        "name": "Mª Inmaculada Garcia Diaz",
        "dorsal": "25",
        "originCategory": "Cadete"
      },
      {
        "name": "Maria Del Carmen Matilla Sanchez",
        "dorsal": "27",
        "originCategory": "Júnior"
      },
      {
        "name": "Claudia García Calatrava",
        "dorsal": "77",
        "isLibero": true,
        "originCategory": "Júnior"
      },
      {
        "name": "Manrique",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "González",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2",
        "originCategory": "Juvenil"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "6"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "15"
      },
      {
        "name": "Elena Santaella Aranda",
        "dorsal": "18"
      },
      {
        "name": "Elena Salvi",
        "dorsal": "19"
      },
      {
        "name": "Alma Marquez Rodriguez",
        "dorsal": "21"
      },
      {
        "name": "Cristina Millanes Garcia",
        "dorsal": "28"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1090",
    "teamId": "team-sf",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "AKUMAL SPORT NUTRITION CVSA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-21T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 24,
        "away": 26
      },
      {
        "home": 25,
        "away": 14
      },
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 23,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1090",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "homeScore": 1,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Francia Catalina Ithurbdide Ithurbide"
      },
      {
        "role": "2º Árbitro",
        "name": "Marta Vegas Lopez"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2",
        "originCategory": "Juvenil"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "6"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Cristina Millanes Garcia",
        "dorsal": "12"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "15"
      },
      {
        "name": "Elena Santaella Aranda",
        "dorsal": "18"
      },
      {
        "name": "Alma Marquez Rodriguez",
        "dorsal": "21"
      },
      {
        "name": "Maria Francisca Jimenez Mateos",
        "dorsal": "28",
        "isLibero": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Azahara Santiago Gómez",
        "dorsal": "4",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Carlota Jiménez Herrera",
        "dorsal": "5",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Laura Gomez Sanchez",
        "dorsal": "6",
        "originCategory": "Juvenil"
      },
      {
        "name": "Eva Gavilan Gomez",
        "dorsal": "7",
        "originCategory": "Juvenil"
      },
      {
        "name": "Carmen Vázquez Tenorio",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "María Raquel Tur Gutiérrez",
        "dorsal": "11"
      },
      {
        "name": "Candela Yesares Nieto",
        "dorsal": "12",
        "originCategory": "Juvenil"
      },
      {
        "name": "Carla Kessler Maccio",
        "dorsal": "15",
        "originCategory": "Juvenil"
      },
      {
        "name": "Candela Torres Gurrea",
        "dorsal": "17"
      },
      {
        "name": "Marina Del Ojo Bonifacio",
        "dorsal": "18"
      },
      {
        "name": "María José Mariscal Fernández",
        "dorsal": "19"
      },
      {
        "name": "Carmen Fábregas Moreno",
        "dorsal": "22"
      },
      {
        "name": "Nerea Lastra Lendinez",
        "dorsal": "23"
      },
      {
        "name": "Martín",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1094",
    "teamId": "team-sf",
    "round": 9,
    "homeTeamName": "GRANAVOLEY ESPAGRUAS",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "CENTRO DEPORTIVO JIRO (Ogíjares)",
    "matchDate": "2026-11-29T12:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 25,
        "away": 27
      },
      {
        "home": 25,
        "away": 12
      },
      {
        "home": 12,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1094",
    "isFeatured": false,
    "locality": "Ogíjares",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=CENTRO%20DEPORTIVO%20JIRO%20Og%C3%ADjares",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Victor Manuel Ruiz Almendros"
      },
      {
        "role": "2º Árbitro",
        "name": "Maria Aguayo Torres"
      },
      {
        "role": "Anotador/a",
        "name": "Antonio Jesús Morales Rendón",
        "isTrainee": true
      }
    ],
    "homeScore": 1,
    "awayScore": 3,
    "homeRoster": [
      {
        "name": "Natalia Pimentel Enriquez",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Esther Márquez Barbero",
        "dorsal": "4"
      },
      {
        "name": "Ana Romero Espigares",
        "dorsal": "6"
      },
      {
        "name": "Marta Cobo Gutierrez",
        "dorsal": "7"
      },
      {
        "name": "Aitana Barandiarán Rodrigo",
        "dorsal": "8",
        "originCategory": "Júnior"
      },
      {
        "name": "Carmen Rodriguez Martinez",
        "dorsal": "11",
        "isLibero": true
      },
      {
        "name": "Cristina Pérez Moreno",
        "dorsal": "17",
        "isLibero": true
      },
      {
        "name": "Raquel Antequera Santamarina",
        "dorsal": "20"
      },
      {
        "name": "Alba Romacho García",
        "dorsal": "23",
        "originCategory": "Júnior"
      },
      {
        "name": "Emma Gracia López",
        "dorsal": "33",
        "originCategory": "Sénior Tercera"
      },
      {
        "name": "Alicia Lara García",
        "dorsal": "81",
        "originCategory": "Sénior Segunda"
      },
      {
        "name": "Rocío Sánchez Mata",
        "dorsal": "93",
        "originCategory": "Sénior Segunda"
      },
      {
        "name": "Jiménez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4",
        "originCategory": "Juvenil"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "6"
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "14"
      },
      {
        "name": "Alma Marquez Rodriguez",
        "dorsal": "21"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "41",
        "isLibero": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1104",
    "teamId": "team-sf",
    "round": 11,
    "homeTeamName": "3STEVOLEY AIRZONE",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "PABELLÓN DEPORTIVO RUBÉN RUZAFA (Torre de Benagalbón)",
    "matchDate": "2026-12-19T16:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 20,
        "away": 25
      },
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 25,
        "away": 21
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 15,
        "away": 11
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1104",
    "isFeatured": false,
    "locality": "Torre de Benagalbón",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PABELL%C3%93N%20DEPORTIVO%20RUB%C3%89N%20RUZAFA%20Torre%20de%20Benagalb%C3%B3n",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 2,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Verónica Carmona Arjona"
      },
      {
        "role": "2º Árbitro",
        "name": "Daniel Sanchez Dominguez"
      },
      {
        "role": "Anotador/a",
        "name": "Francisco Jose De La Blanca Expósito"
      }
    ],
    "homeRoster": [
      {
        "name": "Myriam Muñoz Marfil",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Raquel Martínez Jiménez",
        "dorsal": "6"
      },
      {
        "name": "Ana Peinado Nuño",
        "dorsal": "7"
      },
      {
        "name": "Lucía Raquel Mata Béjar",
        "dorsal": "8"
      },
      {
        "name": "Carolina Bocanegra Quesada",
        "dorsal": "9"
      },
      {
        "name": "Mar Cabello Plan",
        "dorsal": "11"
      },
      {
        "name": "Claudia Nneamaka Offoelo Rando",
        "dorsal": "12",
        "originCategory": "Juvenil"
      },
      {
        "name": "Cristina Peláez Schneider",
        "dorsal": "14"
      },
      {
        "name": "Marta Martínez Adánez",
        "dorsal": "15"
      },
      {
        "name": "Gracia Villarejo Elena",
        "dorsal": "17",
        "isLibero": true
      },
      {
        "name": "Maria Del Rosario Maggio",
        "dorsal": "22",
        "isCaptain": true
      },
      {
        "name": "Andrea Jiménez Sanz",
        "dorsal": "28",
        "originCategory": "Júnior"
      },
      {
        "name": "Lola Perez Couto",
        "dorsal": "41",
        "originCategory": "Juvenil"
      },
      {
        "name": "Ferrer",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4",
        "originCategory": "Juvenil"
      },
      {
        "name": "Yumara Vallejo Vallejo",
        "dorsal": "5"
      },
      {
        "name": "Sandra García Rupérez",
        "dorsal": "7",
        "isLibero": true
      },
      {
        "name": "Maria Lopez Quevedo",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Nathalie Pozzi Banegas",
        "dorsal": "10"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Cristina Millanes Garcia",
        "dorsal": "12"
      },
      {
        "name": "Elsa Yague Ostio",
        "dorsal": "13"
      },
      {
        "name": "Elena Santaella Aranda",
        "dorsal": "18"
      },
      {
        "name": "Elena Salvi",
        "dorsal": "19"
      },
      {
        "name": "Alma Marquez Rodriguez",
        "dorsal": "21"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1110",
    "teamId": "team-sf",
    "round": 12,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "ACADEMIA VC ISONDA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2027-01-16T17:30:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1110",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1116",
    "teamId": "team-sf",
    "round": 13,
    "homeTeamName": "CDU ATARFE 1AF",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "PABELLÓN POLIDEPORTIVO MUNICIPAL 1º DE MAYO ATARFE (Atarfe)",
    "matchDate": "2027-01-24T09:00:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1116",
    "isFeatured": false,
    "locality": "Atarfe",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PABELL%C3%93N%20POLIDEPORTIVO%20MUNICIPAL%201%C2%BA%20DE%20MAYO%20ATARFE%20Atarfe",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1122",
    "teamId": "team-sf",
    "round": 14,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CV CIUDAD DE MÁLAGA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2027-01-30T17:00:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1122",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1128",
    "teamId": "team-sf",
    "round": 15,
    "homeTeamName": "SIERRA ELVIRA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "PABELLÓN MUNICIPAL DE LAS GABIAS (Las Gabias)",
    "matchDate": "2027-02-07T11:45:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1128",
    "isFeatured": false,
    "locality": "Las Gabias",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PABELL%C3%93N%20MUNICIPAL%20DE%20LAS%20GABIAS%20Las%20Gabias",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1133",
    "teamId": "team-sf",
    "round": 16,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "FUNDACIÓN CAJASOL ANDALUCÍA 1AF",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2027-02-13T17:30:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1133",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1137",
    "teamId": "team-sf",
    "round": 17,
    "homeTeamName": "LAS FLORES SEVILLA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "CENTRO DEPORTIVO MENDIGORRIA (Sevilla)",
    "matchDate": "2027-02-21T11:00:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1137",
    "isFeatured": false,
    "locality": "Sevilla",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=CENTRO%20DEPORTIVO%20MENDIGORRIA%20Sevilla",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1141",
    "teamId": "team-sf",
    "round": 18,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "AL-BAYYANA ROQUETAS",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2027-02-27T17:30:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1141",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1145",
    "teamId": "team-sf",
    "round": 19,
    "homeTeamName": "AKUMAL SPORT NUTRITION CVSA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Complejo deportivo Rafael Machado Villar (Armilla)",
    "matchDate": "2027-03-06T19:00:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1145",
    "isFeatured": false,
    "locality": "Armilla",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Complejo%20deportivo%20Rafael%20Machado%20Villar%20Armilla",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1149",
    "teamId": "team-sf",
    "round": 20,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "GRANAVOLEY ESPAGRUAS",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2027-03-13T17:30:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1149",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Próximo"
  },
  {
    "id": "favb-1159",
    "teamId": "team-sf",
    "round": 22,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "3STEVOLEY AIRZONE",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2027-04-24T16:30:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1159",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Próximo"
  },
  {
    "id": "favb-8402",
    "teamId": "team-sm",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CD VOLEYPLAYA LINENSE 2X2",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-07T19:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 2,
    "setScores": [
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 25,
        "away": 20
      },
      {
        "home": 15,
        "away": 8
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8402",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Alba Badillo Calle"
      },
      {
        "role": "2º Árbitro",
        "name": "Sara Perea Espinosa"
      }
    ],
    "homeRoster": [
      {
        "name": "Pablo Vazquez Calatayud",
        "dorsal": "1"
      },
      {
        "name": "Przemyslaw Krenczyk",
        "dorsal": "3"
      },
      {
        "name": "Fernando Vazquez Calvente",
        "dorsal": "5",
        "isLibero": true
      },
      {
        "name": "Salvador Martínez Martínez",
        "dorsal": "7"
      },
      {
        "name": "Juan Eufrasio Martinez Martinez",
        "dorsal": "10"
      },
      {
        "name": "José Benítez Hidalgo",
        "dorsal": "14"
      },
      {
        "name": "Alejandro Hurtado Gonzalez",
        "dorsal": "18"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "19",
        "originCategory": "Juvenil"
      },
      {
        "name": "Javier Rodríguez Gadea",
        "dorsal": "22",
        "isCaptain": true
      },
      {
        "name": "Christopher Martin Martin",
        "dorsal": "47",
        "isLibero": true
      },
      {
        "name": "Sacha Schapovaloff González",
        "dorsal": "81"
      },
      {
        "name": "Luis Miguel Marrugo De Arco",
        "dorsal": "98"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Evan Hamilton",
        "dorsal": "2"
      },
      {
        "name": "Filip Baranowski",
        "dorsal": "5"
      },
      {
        "name": "Ángel Gómez Martín",
        "dorsal": "8",
        "isCaptain": true
      },
      {
        "name": "Luis Gonzalo Cazorla Cabezas",
        "dorsal": "10"
      },
      {
        "name": "Pablo Gastón Lagos Córdoba",
        "dorsal": "11"
      },
      {
        "name": "Jose Muñoz Serrano",
        "dorsal": "13"
      },
      {
        "name": "Gonzalo Nunes Carvalho",
        "dorsal": "15",
        "isLibero": true
      },
      {
        "name": "Julian Byrne",
        "dorsal": "16"
      },
      {
        "name": "Álvaro Román Núñez",
        "dorsal": "17"
      },
      {
        "name": "Francisco De Jesus Iglesias Martin",
        "dorsal": "21",
        "isLibero": true
      },
      {
        "name": "Milson Dieter Lizarazu Cruz",
        "dorsal": "69"
      },
      {
        "name": "Ramon Molina Meléndez",
        "dorsal": "98"
      },
      {
        "name": "Cazorla",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Díaz",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Lagos",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-8406",
    "teamId": "team-sm",
    "round": 2,
    "homeTeamName": "INTER PLAYAS",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "IES JOAQUÍN LOBATO (Torre del Mar)",
    "matchDate": "2026-11-14T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 25
      },
      {
        "home": 26,
        "away": 24
      },
      {
        "home": 19,
        "away": 25
      },
      {
        "home": 22,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8406",
    "isFeatured": false,
    "locality": "Torre del Mar",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20JOAQU%C3%8DN%20LOBATO%20Torre%20del%20Mar",
    "statusText": "Finalizado",
    "homeScore": 1,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Francia Catalina Ithurbdide Ithurbide"
      },
      {
        "role": "Anotador/a",
        "name": "Benjamin Antonio Sandoval Ithurbide"
      }
    ],
    "homeRoster": [
      {
        "name": "Olmo López González",
        "dorsal": "2"
      },
      {
        "name": "Antonio Salvador Schuda Valdes",
        "dorsal": "3"
      },
      {
        "name": "Jose Angel Serrano Alcaide",
        "dorsal": "4"
      },
      {
        "name": "Javier Maldonado Fernandez",
        "dorsal": "7"
      },
      {
        "name": "Pablo Javier Furnari",
        "dorsal": "10"
      },
      {
        "name": "Raúl García Uribe",
        "dorsal": "14"
      },
      {
        "name": "Ignacio Jesús Ruiz Rodríguez",
        "dorsal": "18",
        "isCaptain": true
      },
      {
        "name": "Cesar Augusto Chumpitaz Correa",
        "dorsal": "19"
      },
      {
        "name": "Ricardo Bravo Villegas",
        "dorsal": "22",
        "isLibero": true
      },
      {
        "name": "Enrique Gázquez Acosta",
        "dorsal": "30"
      },
      {
        "name": "José Manuel Luque Ruiz De Mier",
        "dorsal": "69"
      },
      {
        "name": "Samuel Romero Cuadra",
        "dorsal": "78"
      },
      {
        "name": "Agapito",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Przemyslaw Krenczyk",
        "dorsal": "3"
      },
      {
        "name": "Marcos Mejias Muñoz",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Salvador Martínez Martínez",
        "dorsal": "7"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "9",
        "originCategory": "Juvenil"
      },
      {
        "name": "Juan Eufrasio Martinez Martinez",
        "dorsal": "10"
      },
      {
        "name": "Javier Rodríguez Gadea",
        "dorsal": "12"
      },
      {
        "name": "José Benítez Hidalgo",
        "dorsal": "14"
      },
      {
        "name": "Alejandro Hurtado Gonzalez",
        "dorsal": "17"
      },
      {
        "name": "Luis Miguel Marrugo De Arco",
        "dorsal": "98"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-8410",
    "teamId": "team-sm",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "LA CORACHA B",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-22T15:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 20
      },
      {
        "home": 20,
        "away": 25
      },
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 25,
        "away": 20
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8410",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 1,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Santiago Román Sánchez"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Pablo Vazquez Calatayud",
        "dorsal": "1"
      },
      {
        "name": "Przemyslaw Krenczyk",
        "dorsal": "3"
      },
      {
        "name": "Marcos Mejias Muñoz",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Salvador Martínez Martínez",
        "dorsal": "7"
      },
      {
        "name": "Luis Alejandro Bossa Bossio",
        "dorsal": "9"
      },
      {
        "name": "Juan Eufrasio Martinez Martinez",
        "dorsal": "10"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Alejandro Hurtado Gonzalez",
        "dorsal": "18"
      },
      {
        "name": "Javier Rodríguez Gadea",
        "dorsal": "22"
      },
      {
        "name": "Christopher Martin Martin",
        "dorsal": "47",
        "isLibero": true
      },
      {
        "name": "Sacha Schapovaloff González",
        "dorsal": "70"
      },
      {
        "name": "Fernando Vazquez Calvente",
        "dorsal": "71"
      },
      {
        "name": "Luis Miguel Marrugo De Arco",
        "dorsal": "98"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Oscar Iznata Arcos",
        "dorsal": "6",
        "isLibero": true
      },
      {
        "name": "Guillermo Sánchez Granados",
        "dorsal": "7",
        "originCategory": "Júnior"
      },
      {
        "name": "Viktor Nikolaev Nedyalkov",
        "dorsal": "10"
      },
      {
        "name": "Jesús García Martínez",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Javier Velasco Berska",
        "dorsal": "13"
      },
      {
        "name": "Yeredey Izquierdo Mendez",
        "dorsal": "17",
        "originCategory": "Júnior"
      },
      {
        "name": "Oscar Porras Jiménez",
        "dorsal": "24"
      },
      {
        "name": "Frank Rodríguez Jiménez",
        "dorsal": "25"
      },
      {
        "name": "Luca Robles Morales",
        "dorsal": "34"
      },
      {
        "name": "Joaquín González-calero Márquez",
        "dorsal": "36"
      },
      {
        "name": "Cayetano González Sánchez",
        "dorsal": "69",
        "originCategory": "Júnior"
      },
      {
        "name": "Manuel González Pérez",
        "dorsal": "71"
      },
      {
        "name": "Jorge García De Souza",
        "dorsal": "74",
        "isLibero": true
      },
      {
        "name": "Roca",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-8413",
    "teamId": "team-sm",
    "round": 4,
    "homeTeamName": "CARTAMA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-28T18:45:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 28,
        "away": 26
      },
      {
        "home": 25,
        "away": 21
      },
      {
        "home": 25,
        "away": 21
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8413",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "locality": "Cártama",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Jose Antonio Cuadra Perez"
      },
      {
        "role": "2º Árbitro",
        "name": "Daniel Sanchez Dominguez"
      }
    ],
    "homeRoster": [
      {
        "name": "Alejandro Ayllón Pimentel",
        "dorsal": "1",
        "isCaptain": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Angel Andujar Ramirez",
        "dorsal": "2",
        "originCategory": "Juvenil"
      },
      {
        "name": "Jorge García Gómez",
        "dorsal": "4",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Daniel León García",
        "dorsal": "6",
        "originCategory": "Juvenil"
      },
      {
        "name": "Martin Postigo Olmo",
        "dorsal": "7",
        "originCategory": "Juvenil"
      },
      {
        "name": "Jose Alejandro Quintero Martinez",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Rene Romero Cortes",
        "dorsal": "12",
        "originCategory": "Juvenil"
      },
      {
        "name": "Ciro Alejandro González Luque",
        "dorsal": "13",
        "originCategory": "Juvenil"
      },
      {
        "name": "Sebastian Fernandez Cardozo",
        "dorsal": "14",
        "originCategory": "Juvenil"
      },
      {
        "name": "Samuel García Romero",
        "dorsal": "17",
        "originCategory": "Juvenil"
      },
      {
        "name": "Kendry Jordary Reynoza Orozco",
        "dorsal": "21",
        "originCategory": "Juvenil"
      },
      {
        "name": "Nacho Chaves Cerezo",
        "dorsal": "31",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Ethan Chicano Dean",
        "dorsal": "96"
      },
      {
        "name": "Palomo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sacha Schapovaloff González",
        "dorsal": "1"
      },
      {
        "name": "Przemyslaw Krenczyk",
        "dorsal": "3"
      },
      {
        "name": "Marcos Mejias Muñoz",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Salvador Martínez Martínez",
        "dorsal": "7"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "9",
        "originCategory": "Juvenil"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "11",
        "originCategory": "Juvenil"
      },
      {
        "name": "Javier Rodríguez Gadea",
        "dorsal": "12"
      },
      {
        "name": "Alejandro Hurtado Gonzalez",
        "dorsal": "18"
      },
      {
        "name": "Christopher Martin Martin",
        "dorsal": "47",
        "isLibero": true
      },
      {
        "name": "Luis Miguel Marrugo De Arco",
        "dorsal": "98"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "homeScore": 3,
    "awayScore": 0
  },
  {
    "id": "favb-8415",
    "teamId": "team-sm",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "FUENGIROLA CV",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-12-04T19:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 25,
        "away": 20
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 20,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8415",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 1,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Daniel Sanchez Dominguez"
      },
      {
        "role": "2º Árbitro",
        "name": "Dayana Rosa Armenteros Moya"
      }
    ],
    "homeRoster": [
      {
        "name": "Przemyslaw Krenczyk",
        "dorsal": "3"
      },
      {
        "name": "Marcos Mejias Muñoz",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Salvador Martínez Martínez",
        "dorsal": "7"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "9",
        "originCategory": "Juvenil"
      },
      {
        "name": "Juan Eufrasio Martinez Martinez",
        "dorsal": "10"
      },
      {
        "name": "Pablo Vazquez Calatayud",
        "dorsal": "13"
      },
      {
        "name": "Alejandro Hurtado Gonzalez",
        "dorsal": "18"
      },
      {
        "name": "Javier Rodríguez Gadea",
        "dorsal": "22"
      },
      {
        "name": "Christopher Martin Martin",
        "dorsal": "47",
        "isLibero": true
      },
      {
        "name": "Sacha Schapovaloff González",
        "dorsal": "70"
      },
      {
        "name": "Luis Miguel Marrugo De Arco",
        "dorsal": "98"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Christian Alexander Meden Ruiz",
        "dorsal": "1",
        "isLibero": true
      },
      {
        "name": "Javier Fernández Montilla",
        "dorsal": "2"
      },
      {
        "name": "Ignacio Ophir Kadosh Peña",
        "dorsal": "3",
        "isLibero": true
      },
      {
        "name": "Nicolas Lorsignol",
        "dorsal": "5"
      },
      {
        "name": "Steven Campo Gonzalez",
        "dorsal": "6"
      },
      {
        "name": "Damian Alamberi Muñoz",
        "dorsal": "7"
      },
      {
        "name": "Juan Luis Moreno Vergel",
        "dorsal": "9"
      },
      {
        "name": "Mario Delgado Jiménez",
        "dorsal": "10"
      },
      {
        "name": "David Francisco Veizaga Muñoz",
        "dorsal": "11"
      },
      {
        "name": "Sergio Galan Mico",
        "dorsal": "12"
      },
      {
        "name": "Pablo Lara Villar",
        "dorsal": "13"
      },
      {
        "name": "Alberto Ibáñez Martín-peñasco",
        "dorsal": "14",
        "isCaptain": true
      },
      {
        "name": "Pablo Bueno Zambrana",
        "dorsal": "16"
      },
      {
        "name": "Meden",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-8417",
    "teamId": "team-sm",
    "round": 6,
    "homeTeamName": "JUST VOLEY CV A",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "COLEGIO SAN JOSÉ (Málaga)",
    "matchDate": "2026-12-13T15:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 26,
        "away": 24
      },
      {
        "home": 25,
        "away": 20
      },
      {
        "home": 20,
        "away": 25
      },
      {
        "home": 25,
        "away": 16
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8417",
    "isFeatured": false,
    "locality": "Málaga",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=COLEGIO%20SAN%20JOS%C3%89%20M%C3%A1laga",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 1,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Lucía Raquel Mata Béjar"
      },
      {
        "role": "Anotador/a",
        "name": "Cristina Marquez Quijada"
      }
    ],
    "homeRoster": [
      {
        "name": "Emmanuel Igboeli George",
        "dorsal": "2"
      },
      {
        "name": "Pedro Luis Niño Rubio",
        "dorsal": "5"
      },
      {
        "name": "Alejandro Martín Gallego",
        "dorsal": "6"
      },
      {
        "name": "Erik Kuhrs",
        "dorsal": "10"
      },
      {
        "name": "Gabriel Yuste Muñoz",
        "dorsal": "11"
      },
      {
        "name": "Tomás Pantoja Martínez",
        "dorsal": "12"
      },
      {
        "name": "Francisco Javier Martín Cortés",
        "dorsal": "15"
      },
      {
        "name": "Pablo Baez Linero",
        "dorsal": "18",
        "isCaptain": true
      },
      {
        "name": "Pedro Vigara Haro",
        "dorsal": "21",
        "isLibero": true
      },
      {
        "name": "Carlos Antonio Catalán López",
        "dorsal": "31"
      },
      {
        "name": "Mario Rodriguez Gonzalez",
        "dorsal": "54"
      },
      {
        "name": "Guillermo Rubio Martín",
        "dorsal": "72"
      },
      {
        "name": "Daniel Aguilar Reguero",
        "dorsal": "99",
        "isLibero": true
      },
      {
        "name": "Vegas",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "De La Torre",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sacha Schapovaloff González",
        "dorsal": "1"
      },
      {
        "name": "Przemyslaw Krenczyk",
        "dorsal": "3"
      },
      {
        "name": "Marcos Mejias Muñoz",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Javier Rodríguez Gadea",
        "dorsal": "7"
      },
      {
        "name": "Luis Alejandro Bossa Bossio",
        "dorsal": "9"
      },
      {
        "name": "Juan Eufrasio Martinez Martinez",
        "dorsal": "10"
      },
      {
        "name": "Alejandro Hurtado Gonzalez",
        "dorsal": "18"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "19",
        "originCategory": "Juvenil"
      },
      {
        "name": "Christopher Martin Martin",
        "dorsal": "47",
        "isLibero": true
      },
      {
        "name": "Pablo Vazquez Calatayud",
        "dorsal": "97"
      },
      {
        "name": "Luis Miguel Marrugo De Arco",
        "dorsal": "98"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isLibero": true,
        "originCategory": "Juvenil"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-8423",
    "teamId": "team-sm",
    "round": 8,
    "homeTeamName": "CD VOLEYPLAYA LINENSE 2X2",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8423",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-8427",
    "teamId": "team-sm",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "INTER PLAYAS",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2027-01-24T17:30:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8427",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Próximo",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara"
  },
  {
    "id": "favb-8431",
    "teamId": "team-sm",
    "round": 10,
    "homeTeamName": "LA CORACHA B",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8431",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-8434",
    "teamId": "team-sm",
    "round": 11,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CARTAMA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8434",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-8436",
    "teamId": "team-sm",
    "round": 12,
    "homeTeamName": "FUENGIROLA CV",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8436",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-8438",
    "teamId": "team-sm",
    "round": 13,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "JUST VOLEY CV A",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=8438",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-1476",
    "teamId": "team-jm",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "FUENGIROLA CV A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-03T15:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 1,
    "awayScore": 3,
    "setScores": [
      {
        "home": 12,
        "away": 25
      },
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 22,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1476",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Israel Drago Figueras"
      },
      {
        "role": "2º Árbitro",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "originCategory": "Cadete"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "3"
      },
      {
        "name": "Solane Mordant",
        "dorsal": "4"
      },
      {
        "name": "Timur Shylko",
        "dorsal": "9"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "11",
        "originCategory": "Cadete"
      },
      {
        "name": "Ángel Hurtado González",
        "dorsal": "18"
      },
      {
        "name": "Alejandro Moncayo Pino",
        "dorsal": "21"
      },
      {
        "name": "Dominik Tapia Manzano",
        "dorsal": "69"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "98"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isCaptain": true,
        "isLibero": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Alexan Lorsignol Suso",
        "dorsal": "1"
      },
      {
        "name": "Juan Jose Moreno Melendez",
        "dorsal": "2"
      },
      {
        "name": "Sergio Moreno Jiménez",
        "dorsal": "3"
      },
      {
        "name": "Alexander Ivaylov Guenadiev Vinev",
        "dorsal": "4"
      },
      {
        "name": "Armando López Caballero",
        "dorsal": "5",
        "isCaptain": true
      },
      {
        "name": "Facundo Gonzalez Estrella",
        "dorsal": "6"
      },
      {
        "name": "Ramiro Moreira",
        "dorsal": "7"
      },
      {
        "name": "Ángel Reina Santana",
        "dorsal": "9"
      },
      {
        "name": "Daniel Giraldo Velastegui",
        "dorsal": "14",
        "isLibero": true
      },
      {
        "name": "Caprarola",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1479",
    "teamId": "team-jm",
    "round": 2,
    "homeTeamName": "UDA BENALMADENA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE ARROYO DE LA MIEL (Benalmádena)",
    "matchDate": "2026-10-11T10:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 12
      },
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 19
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1479",
    "isFeatured": false,
    "locality": "Benalmádena",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20ARROYO%20DE%20LA%20MIEL%20Benalm%C3%A1dena",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Jose Antonio Cuadra Perez"
      },
      {
        "role": "2º Árbitro",
        "name": "Alba Peña Mateos"
      }
    ],
    "homeRoster": [
      {
        "name": "Joaquin Etienne Vilte",
        "dorsal": "2"
      },
      {
        "name": "Sergio Sancho Curiel",
        "dorsal": "5",
        "originCategory": "Cadete"
      },
      {
        "name": "Pablo Alba Cano",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Bruno Ortega Surano",
        "dorsal": "11"
      },
      {
        "name": "Aitor Logrosán Hernández",
        "dorsal": "12"
      },
      {
        "name": "Aleksander Tsvetanov Dotsin",
        "dorsal": "15"
      },
      {
        "name": "Lucas Pérez Ruiz",
        "dorsal": "19",
        "isLibero": true
      },
      {
        "name": "Alejandro Matos Heredia",
        "dorsal": "20",
        "isLibero": true,
        "originCategory": "Cadete"
      },
      {
        "name": "Marcos Cusac Segura",
        "dorsal": "21"
      },
      {
        "name": "Nico Blanco Castillo",
        "dorsal": "22"
      },
      {
        "name": "Marcos Gonzalez Vegas",
        "dorsal": "24"
      },
      {
        "name": "Martin Skirmantas Khitev",
        "dorsal": "27"
      },
      {
        "name": "Santiago Díaz Pascual",
        "dorsal": "31"
      },
      {
        "name": "Torres",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Perea",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "originCategory": "Cadete"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4",
        "originCategory": "Cadete"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "11"
      },
      {
        "name": "Alvaro Gonzalez Auñon",
        "dorsal": "15",
        "originCategory": "Cadete"
      },
      {
        "name": "Ángel Hurtado González",
        "dorsal": "18"
      },
      {
        "name": "Lebron Michael Barrozo Perez",
        "dorsal": "19",
        "isLibero": true,
        "originCategory": "Cadete"
      },
      {
        "name": "Alejandro Moncayo Pino",
        "dorsal": "21"
      },
      {
        "name": "Dominik Tapia Manzano",
        "dorsal": "69"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isCaptain": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1481",
    "teamId": "team-jm",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CARTAMA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-18T17:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 11,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      },
      {
        "home": 15,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1481",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Israel Drago Figueras"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "originCategory": "Cadete"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4",
        "originCategory": "Cadete"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "11"
      },
      {
        "name": "Ángel Hurtado González",
        "dorsal": "18"
      },
      {
        "name": "Alejandro Moncayo Pino",
        "dorsal": "21"
      },
      {
        "name": "David Casillas Llamas",
        "dorsal": "31",
        "isLibero": true
      },
      {
        "name": "Dominik Tapia Manzano",
        "dorsal": "69"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isCaptain": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Alejandro Ayllón Pimentel",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Nacho Chaves Cerezo",
        "dorsal": "2",
        "isLibero": true
      },
      {
        "name": "Daniel León García",
        "dorsal": "6"
      },
      {
        "name": "Martin Postigo Olmo",
        "dorsal": "7"
      },
      {
        "name": "Samuel García Romero",
        "dorsal": "8"
      },
      {
        "name": "Pablo Aranda Moreno",
        "dorsal": "10"
      },
      {
        "name": "Jose Alejandro Quintero Martinez",
        "dorsal": "11"
      },
      {
        "name": "Rene Romero Cortes",
        "dorsal": "12"
      },
      {
        "name": "Angel Andujar Ramirez",
        "dorsal": "13"
      },
      {
        "name": "Kendry Jordary Reynoza Orozco",
        "dorsal": "21"
      },
      {
        "name": "Sebastian Fernandez Cardozo",
        "dorsal": "23"
      },
      {
        "name": "Jorge García Gómez",
        "dorsal": "31",
        "isLibero": true
      },
      {
        "name": "Ciro Alejandro González Luque",
        "dorsal": "67"
      },
      {
        "name": "Palomo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1482",
    "teamId": "team-jm",
    "round": 4,
    "homeTeamName": "INTER PLAYAS",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "IES JOAQUÍN LOBATO (Torre del Mar)",
    "matchDate": "2026-10-24T14:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 25,
        "away": 14
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1482",
    "isFeatured": false,
    "locality": "Torre del Mar",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20JOAQU%C3%8DN%20LOBATO%20Torre%20del%20Mar",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Julia Aguilera Pardo"
      },
      {
        "role": "Anotador/a",
        "name": "Clara Elisa Bautista Rueda"
      }
    ],
    "homeRoster": [
      {
        "name": "Pablo Sánchez Jiménez",
        "dorsal": "1"
      },
      {
        "name": "Matias Gerez Iglesia",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Yanis Gabriel Simion",
        "dorsal": "4"
      },
      {
        "name": "Pedro Silva Roig",
        "dorsal": "8",
        "isLibero": true
      },
      {
        "name": "Daniel Alcantara Sanchez",
        "dorsal": "9"
      },
      {
        "name": "Andrés Martín Jiménez",
        "dorsal": "11"
      },
      {
        "name": "Guillermo Olaya Pezzi",
        "dorsal": "13",
        "isLibero": true
      },
      {
        "name": "Danilo Pasi",
        "dorsal": "15"
      },
      {
        "name": "Rodrigo Maturana Domínguez",
        "dorsal": "25"
      },
      {
        "name": "Diego Pacheco Maino",
        "dorsal": "31"
      },
      {
        "name": "Bravo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "isLibero": true,
        "originCategory": "Cadete"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4",
        "originCategory": "Cadete"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "9"
      },
      {
        "name": "Ángel Hurtado González",
        "dorsal": "18"
      },
      {
        "name": "Lebron Michael Barrozo Perez",
        "dorsal": "19",
        "originCategory": "Cadete"
      },
      {
        "name": "Alejandro Moncayo Pino",
        "dorsal": "21"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isCaptain": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1486",
    "teamId": "team-jm",
    "round": 6,
    "homeTeamName": "FUENGIROLA CV A",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "COMPLEJO POLIDEPORTIVO MUNICIPAL ELOLA (Fuengirola)",
    "matchDate": "2026-11-15T13:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 25,
        "away": 21
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1486",
    "isFeatured": false,
    "locality": "Fuengirola",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=COMPLEJO%20POLIDEPORTIVO%20MUNICIPAL%20ELOLA%20Fuengirola",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Cristina Marquez Quijada"
      },
      {
        "role": "Anotador/a",
        "name": "Mauricio Dorian Kevin Roca Martinez"
      }
    ],
    "homeRoster": [
      {
        "name": "Alexan Lorsignol Suso",
        "dorsal": "1"
      },
      {
        "name": "Juan Jose Moreno Melendez",
        "dorsal": "2"
      },
      {
        "name": "Sergio Moreno Jiménez",
        "dorsal": "3"
      },
      {
        "name": "Alexander Ivaylov Guenadiev Vinev",
        "dorsal": "4"
      },
      {
        "name": "Armando López Caballero",
        "dorsal": "5",
        "isCaptain": true
      },
      {
        "name": "Facundo Gonzalez Estrella",
        "dorsal": "6"
      },
      {
        "name": "Ramiro Moreira",
        "dorsal": "7"
      },
      {
        "name": "Ángel Reina Santana",
        "dorsal": "8"
      },
      {
        "name": "Douglas Miño Bastidas",
        "dorsal": "9"
      },
      {
        "name": "Harold Benjamín Espinola Jorgge",
        "dorsal": "10",
        "originCategory": "Cadete"
      },
      {
        "name": "Arex Columé Ruiz",
        "dorsal": "11",
        "isLibero": true
      },
      {
        "name": "Daniel Giraldo Velastegui",
        "dorsal": "14",
        "isLibero": true
      },
      {
        "name": "Caprarola",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "originCategory": "Cadete"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "3"
      },
      {
        "name": "Solane Mordant",
        "dorsal": "4"
      },
      {
        "name": "Iker Trujillo Ruiz",
        "dorsal": "8",
        "originCategory": "Cadete"
      },
      {
        "name": "David Casillas Llamas",
        "dorsal": "11",
        "isLibero": true
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "14",
        "originCategory": "Cadete"
      },
      {
        "name": "Alejandro Moncayo Pino",
        "dorsal": "21"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "71"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isCaptain": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1489",
    "teamId": "team-jm",
    "round": 7,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "UDA BENALMADENA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-22T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 13,
        "away": 25
      },
      {
        "home": 20,
        "away": 25
      },
      {
        "home": 20,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1489",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Israel Drago Figueras"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "originCategory": "Cadete"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4",
        "originCategory": "Cadete"
      },
      {
        "name": "David Casillas Llamas",
        "dorsal": "11",
        "isLibero": true
      },
      {
        "name": "Ángel Hurtado González",
        "dorsal": "18"
      },
      {
        "name": "Alejandro Moncayo Pino",
        "dorsal": "21"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "71"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isCaptain": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Joaquin Etienne Vilte",
        "dorsal": "2"
      },
      {
        "name": "Sergio Sancho Curiel",
        "dorsal": "5",
        "originCategory": "Cadete"
      },
      {
        "name": "Pablo Alba Cano",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Aitor Logrosán Hernández",
        "dorsal": "12"
      },
      {
        "name": "Lucas Pérez Ruiz",
        "dorsal": "14"
      },
      {
        "name": "Marcos Cusac Segura",
        "dorsal": "20"
      },
      {
        "name": "Nico Blanco Castillo",
        "dorsal": "22"
      },
      {
        "name": "Marcos Gonzalez Vegas",
        "dorsal": "24"
      },
      {
        "name": "Martin Skirmantas Khitev",
        "dorsal": "27"
      },
      {
        "name": "Alejandro Matos Heredia",
        "dorsal": "30",
        "isLibero": true,
        "originCategory": "Cadete"
      },
      {
        "name": "Santiago Díaz Pascual",
        "dorsal": "31"
      },
      {
        "name": "Torres",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1491",
    "teamId": "team-jm",
    "round": 8,
    "homeTeamName": "CARTAMA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-28T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 10
      },
      {
        "home": 25,
        "away": 18
      },
      {
        "home": 25,
        "away": 19
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1491",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "locality": "Cártama",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Daniel Sanchez Dominguez"
      },
      {
        "role": "2º Árbitro",
        "name": "Jose Antonio Cuadra Perez"
      }
    ],
    "homeRoster": [
      {
        "name": "Alejandro Ayllón Pimentel",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Angel Andujar Ramirez",
        "dorsal": "2"
      },
      {
        "name": "Jorge García Gómez",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Daniel León García",
        "dorsal": "6"
      },
      {
        "name": "Martin Postigo Olmo",
        "dorsal": "7"
      },
      {
        "name": "Jose Alejandro Quintero Martinez",
        "dorsal": "11"
      },
      {
        "name": "Rene Romero Cortes",
        "dorsal": "12"
      },
      {
        "name": "Ciro Alejandro González Luque",
        "dorsal": "13"
      },
      {
        "name": "Sebastian Fernandez Cardozo",
        "dorsal": "14"
      },
      {
        "name": "Samuel García Romero",
        "dorsal": "17"
      },
      {
        "name": "Kendry Jordary Reynoza Orozco",
        "dorsal": "21"
      },
      {
        "name": "Nacho Chaves Cerezo",
        "dorsal": "31",
        "isLibero": true
      },
      {
        "name": "Palomo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "originCategory": "Cadete"
      },
      {
        "name": "Solane Mordant",
        "dorsal": "4"
      },
      {
        "name": "Iker Trujillo Ruiz",
        "dorsal": "8",
        "originCategory": "Cadete"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "9"
      },
      {
        "name": "David Casillas Llamas",
        "dorsal": "11",
        "isLibero": true
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "14",
        "originCategory": "Cadete"
      },
      {
        "name": "Ángel Hurtado González",
        "dorsal": "17"
      },
      {
        "name": "Alejandro Moncayo Pino",
        "dorsal": "21"
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isCaptain": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1492",
    "teamId": "team-jm",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "INTER PLAYAS",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-12-13T11:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 17,
        "away": 25
      },
      {
        "home": 20,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1492",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Julia Aguilera Pardo"
      }
    ],
    "homeRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "originCategory": "Cadete"
      },
      {
        "name": "Mateo Perez Ruiz",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4",
        "originCategory": "Cadete"
      },
      {
        "name": "Iker Trujillo Ruiz",
        "dorsal": "8",
        "originCategory": "Cadete"
      },
      {
        "name": "Ignacio Mendez",
        "dorsal": "9"
      },
      {
        "name": "Ángel Hurtado González",
        "dorsal": "11"
      },
      {
        "name": "Lebron Michael Barrozo Perez",
        "dorsal": "19",
        "originCategory": "Cadete"
      },
      {
        "name": "Alejandro Moncayo Pino",
        "dorsal": "21"
      },
      {
        "name": "David Casillas Llamas",
        "dorsal": "31",
        "isLibero": true
      },
      {
        "name": "Gonzalo Galán Toro",
        "dorsal": "99",
        "isCaptain": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Pablo Sánchez Jiménez",
        "dorsal": "1"
      },
      {
        "name": "Juan Lopez Zamorano",
        "dorsal": "2"
      },
      {
        "name": "Matias Gerez Iglesia",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Yanis Gabriel Simion",
        "dorsal": "4"
      },
      {
        "name": "Pedro Silva Roig",
        "dorsal": "8",
        "isLibero": true
      },
      {
        "name": "Daniel Alcantara Sanchez",
        "dorsal": "9"
      },
      {
        "name": "Andrés Martín Jiménez",
        "dorsal": "11"
      },
      {
        "name": "Danilo Pasi",
        "dorsal": "15"
      },
      {
        "name": "Rodrigo Maturana Domínguez",
        "dorsal": "25"
      },
      {
        "name": "Diego Pacheco Maino",
        "dorsal": "31"
      },
      {
        "name": "Guillermo Olaya Pezzi",
        "dorsal": "75",
        "isLibero": true
      },
      {
        "name": "Bravo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1834",
    "teamId": "team-jf-rojo",
    "round": 1,
    "homeTeamName": "CARTAMA AZUL",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA – P2 (Cártama)",
    "matchDate": "2026-10-03T09:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 3
      },
      {
        "home": 25,
        "away": 10
      },
      {
        "home": 25,
        "away": 16
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1834",
    "isFeatured": false,
    "court": "Pista P2",
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sara Perea Espinosa"
      },
      {
        "role": "2º Árbitro",
        "name": "Maria Andrea Perea Espinosa"
      }
    ],
    "homeRoster": [
      {
        "name": "Guadalupe Amancay Diaz",
        "dorsal": "2",
        "isLibero": true,
        "originCategory": "Cadete"
      },
      {
        "name": "Paloma Duarte Ojeda",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Adriana Gutierrez Llauger",
        "dorsal": "8",
        "isLibero": true
      },
      {
        "name": "Aide Caceres Goyanes",
        "dorsal": "9",
        "originCategory": "Cadete"
      },
      {
        "name": "Carmen Martín Ramírez",
        "dorsal": "10",
        "originCategory": "Cadete"
      },
      {
        "name": "Elena Soto Maldonado",
        "dorsal": "11",
        "originCategory": "Cadete"
      },
      {
        "name": "Marina Lozano Molina",
        "dorsal": "14",
        "originCategory": "Cadete"
      },
      {
        "name": "Elsa Rueda Le Guillou",
        "dorsal": "17",
        "originCategory": "Cadete"
      },
      {
        "name": "Ines Cáceres Goyanes",
        "dorsal": "18",
        "originCategory": "Cadete"
      },
      {
        "name": "Stefaniya Salikhbaeva",
        "dorsal": "21",
        "originCategory": "Cadete"
      },
      {
        "name": "Marta Rodríguez Ortega",
        "dorsal": "81",
        "originCategory": "Cadete"
      },
      {
        "name": "Villa",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Sheena Elaine Garay Fernandez",
        "dorsal": "6",
        "isLibero": true
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "15"
      },
      {
        "name": "Nahiara Gutiérrez Durkin",
        "dorsal": "16"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "17"
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "19"
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1837",
    "teamId": "team-jf-rojo",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "COSTA DEL VOLEY ROSA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-10T10:30:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 20,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1837",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Alba Badillo Calle"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Sheena Elaine Garay Fernandez",
        "dorsal": "6",
        "isLibero": true
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "12"
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "15"
      },
      {
        "name": "Nahiara Gutiérrez Durkin",
        "dorsal": "16"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "17"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "19",
        "isLibero": true
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Cristina Gil Garcia",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Valentina Lorente Díaz",
        "dorsal": "3",
        "originCategory": "Cadete"
      },
      {
        "name": "Martina Iranzo Peinado",
        "dorsal": "4"
      },
      {
        "name": "María Victoria Vélez Ontiveros",
        "dorsal": "7",
        "isLibero": true
      },
      {
        "name": "Valentina Arias Ferreira",
        "dorsal": "9",
        "originCategory": "Cadete"
      },
      {
        "name": "Valeria Arenal Rueda",
        "dorsal": "12",
        "originCategory": "Cadete"
      },
      {
        "name": "Lucia Diaz Gomez",
        "dorsal": "15",
        "originCategory": "Cadete"
      },
      {
        "name": "Maria Vera Naranjo",
        "dorsal": "17",
        "isLibero": true
      },
      {
        "name": "Martina Paola Costa Diaz",
        "dorsal": "18"
      },
      {
        "name": "Paola Bernal Puerto",
        "dorsal": "19"
      },
      {
        "name": "Olivia Muñoz Pino",
        "dorsal": "26"
      },
      {
        "name": "Malak Baghdadi Attaouil",
        "dorsal": "27"
      },
      {
        "name": "Paula Flores Izquierdo",
        "dorsal": "92",
        "originCategory": "Infantil"
      },
      {
        "name": "Carla Arenal Rueda",
        "dorsal": "98",
        "originCategory": "Infantil"
      },
      {
        "name": "Palacios",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1840",
    "teamId": "team-jf-rojo",
    "round": 3,
    "homeTeamName": "INTER PLAYAS A",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "IES JOAQUÍN LOBATO (Torre del Mar)",
    "matchDate": "2026-10-17T14:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 14
      },
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 26,
        "away": 24
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1840",
    "isFeatured": false,
    "locality": "Torre del Mar",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20JOAQU%C3%8DN%20LOBATO%20Torre%20del%20Mar",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Víctor De Paz Fernández"
      },
      {
        "role": "2º Árbitro",
        "name": "Maria Andrea Perea Espinosa"
      }
    ],
    "homeRoster": [
      {
        "name": "Lucia Torres Molina",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Luna Durán Soler",
        "dorsal": "6"
      },
      {
        "name": "Blanca Carrasco Sánchez",
        "dorsal": "7"
      },
      {
        "name": "Polina Podkhalyuzina Shidlovskaya",
        "dorsal": "8"
      },
      {
        "name": "Mayra Muñoz Noguera",
        "dorsal": "9"
      },
      {
        "name": "Sofia Hajib Barranquero",
        "dorsal": "10"
      },
      {
        "name": "Noelia Mas López",
        "dorsal": "13"
      },
      {
        "name": "Ariadna Casilla García",
        "dorsal": "15"
      },
      {
        "name": "Africa Ibañez Gomez",
        "dorsal": "19"
      },
      {
        "name": "Marina Vega Guillen",
        "dorsal": "23",
        "isLibero": true
      },
      {
        "name": "Eva Maria Sighinas",
        "dorsal": "33",
        "isLibero": true
      },
      {
        "name": "Sandra Téllez Sánchez",
        "dorsal": "43"
      },
      {
        "name": "Teresa Pérez González",
        "dorsal": "53"
      },
      {
        "name": "Díaz",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Marina Perez Cañete",
        "dorsal": "5",
        "originCategory": "Cadete"
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Nahiara Gutiérrez Durkin",
        "dorsal": "16"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "19",
        "isLibero": true
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "21"
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1843",
    "teamId": "team-jf-rojo",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "LA VEGA VOLEY",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-24T10:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 1,
    "setScores": [
      {
        "home": 26,
        "away": 24
      },
      {
        "home": 25,
        "away": 9
      },
      {
        "home": 24,
        "away": 26
      },
      {
        "home": 25,
        "away": 12
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1843",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Israel Drago Figueras"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago",
        "isTrainee": true
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Sheena Elaine Garay Fernandez",
        "dorsal": "6",
        "isLibero": true
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "15"
      },
      {
        "name": "Nahiara Gutiérrez Durkin",
        "dorsal": "16"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "17"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "19",
        "isLibero": true
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "21"
      },
      {
        "name": "Amira Pardo Skoug",
        "dorsal": "23"
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Candelaria García Miranda",
        "dorsal": "5",
        "originCategory": "Cadete"
      },
      {
        "name": "Sharon Vanessa Vanegas Rodriguez",
        "dorsal": "6"
      },
      {
        "name": "Andrea Espejo Palomo",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "Esperanza Paradas Aguilar",
        "dorsal": "10",
        "originCategory": "Cadete"
      },
      {
        "name": "Lourdes Mesa Campos",
        "dorsal": "12"
      },
      {
        "name": "Ainhoa Talavera García",
        "dorsal": "18"
      },
      {
        "name": "Maite Siles Vegas",
        "dorsal": "19"
      },
      {
        "name": "Jimena Toro Sierras",
        "dorsal": "27",
        "isLibero": true
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Chamorro",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-1846",
    "teamId": "team-jf-rojo",
    "round": 5,
    "homeTeamName": "NUEVA OLA",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO FERNANDO RUIZ HIERRO (Vélez-Málaga)",
    "matchDate": "2026-11-08T10:30:00.000Z",
    "status": "FINISHED",
    "statusText": "Finalizado",
    "homeScore": 2,
    "awayScore": 3,
    "setScores": [
      {
        "home": 26,
        "away": 24
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 23,
        "away": 23
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1846",
    "isFeatured": false,
    "locality": "Vélez-Málaga",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20FERNANDO%20RUIZ%20HIERRO%20V%C3%A9lez-M%C3%A1laga",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Julia Aguilera Pardo"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Pérez Peláez",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Maria Paz Carrasco Jiménez",
        "dorsal": "7"
      },
      {
        "name": "Paula Pastor Franco",
        "dorsal": "8"
      },
      {
        "name": "Sara Manzano Yules",
        "dorsal": "9"
      },
      {
        "name": "Sara Stanchev Yuste",
        "dorsal": "11"
      },
      {
        "name": "Gala Lozano Herrera",
        "dorsal": "12"
      },
      {
        "name": "Luz Alelí Escobar Álvarez",
        "dorsal": "14",
        "isLibero": true
      },
      {
        "name": "Jendairy Francheska Arenas Lobo",
        "dorsal": "20"
      },
      {
        "name": "Irene Roldan Medina",
        "dorsal": "22"
      },
      {
        "name": "Sofía Cintado Revuelta",
        "dorsal": "30"
      },
      {
        "name": "Irene Arroyo Narváez",
        "dorsal": "33"
      },
      {
        "name": "Agata Ortega Jaramillo",
        "dorsal": "91"
      },
      {
        "name": "Paula Puertas Cotilla",
        "dorsal": "99",
        "isLibero": true
      },
      {
        "name": "Campillejo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "17"
      },
      {
        "name": "Amira Pardo Skoug",
        "dorsal": "23"
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "27"
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1849",
    "teamId": "team-jf-rojo",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "CARTAMA AZUL",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-13T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 12,
        "away": 25
      },
      {
        "home": 20,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1849",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sergio Migueles Badillo"
      },
      {
        "role": "2º Árbitro",
        "name": "Daniel Sanchez Dominguez"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1"
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Irene Dominguez Marin",
        "dorsal": "16"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "17"
      },
      {
        "name": "Zahara Leonor Pozzi Banegas",
        "dorsal": "19"
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "20"
      },
      {
        "name": "Sheena Elaine Garay Fernandez",
        "dorsal": "21",
        "isLibero": true
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "22"
      },
      {
        "name": "Amira Pardo Skoug",
        "dorsal": "23"
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Andrea Sánchez Bastin",
        "dorsal": "1",
        "originCategory": "Cadete"
      },
      {
        "name": "Carla Martín Jimenez",
        "dorsal": "4",
        "originCategory": "Cadete"
      },
      {
        "name": "Nikola Kaloudova",
        "dorsal": "5"
      },
      {
        "name": "Adriana Gutierrez Llauger",
        "dorsal": "8",
        "isCaptain": true,
        "isLibero": true
      },
      {
        "name": "Aide Caceres Goyanes",
        "dorsal": "9",
        "originCategory": "Cadete"
      },
      {
        "name": "Ines Cáceres Goyanes",
        "dorsal": "10",
        "originCategory": "Cadete"
      },
      {
        "name": "Maria Oliva Carmona Izquierdo",
        "dorsal": "12"
      },
      {
        "name": "Marina Lozano Molina",
        "dorsal": "14",
        "originCategory": "Cadete"
      },
      {
        "name": "Elsa Rueda Le Guillou",
        "dorsal": "17",
        "originCategory": "Cadete"
      },
      {
        "name": "Stefaniya Salikhbaeva",
        "dorsal": "21",
        "originCategory": "Cadete"
      },
      {
        "name": "Gracia López Naranjo",
        "dorsal": "22",
        "originCategory": "Cadete"
      },
      {
        "name": "Marta Rodríguez Ortega",
        "dorsal": "81",
        "originCategory": "Cadete"
      },
      {
        "name": "Villa",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1852",
    "teamId": "team-jf-rojo",
    "round": 7,
    "homeTeamName": "COSTA DEL VOLEY ROSA",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "PABELLÓN ANTONIO SERRANO LIMA – P1 (Marbella)",
    "matchDate": "2026-11-22T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 18
      },
      {
        "home": 25,
        "away": 20
      },
      {
        "home": 25,
        "away": 16
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1852",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PABELL%C3%93N%20ANTONIO%20SERRANO%20LIMA%20Marbella",
    "statusText": "Finalizado",
    "court": "Pista P1",
    "locality": "Marbella",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Santiago Román Sánchez"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Cristina Gil Garcia",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Valentina Lorente Díaz",
        "dorsal": "3",
        "originCategory": "Cadete"
      },
      {
        "name": "Martina Iranzo Peinado",
        "dorsal": "4"
      },
      {
        "name": "María Victoria Vélez Ontiveros",
        "dorsal": "7",
        "isLibero": true
      },
      {
        "name": "Valentina Arias Ferreira",
        "dorsal": "9",
        "originCategory": "Cadete"
      },
      {
        "name": "Valeria Garcia Sanchez",
        "dorsal": "10"
      },
      {
        "name": "Valeria Arenal Rueda",
        "dorsal": "12",
        "originCategory": "Cadete"
      },
      {
        "name": "Lucia Diaz Gomez",
        "dorsal": "15",
        "originCategory": "Cadete"
      },
      {
        "name": "Maria Vera Naranjo",
        "dorsal": "17",
        "isLibero": true
      },
      {
        "name": "Martina Paola Costa Diaz",
        "dorsal": "18"
      },
      {
        "name": "Paola Bernal Puerto",
        "dorsal": "19"
      },
      {
        "name": "Paula Martín Alarcón",
        "dorsal": "22",
        "originCategory": "Cadete"
      },
      {
        "name": "Olivia Muñoz Pino",
        "dorsal": "26"
      },
      {
        "name": "Malak Baghdadi Attaouil",
        "dorsal": "27"
      },
      {
        "name": "Palacios",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Zahara Leonor Pozzi Banegas",
        "dorsal": "9",
        "isLibero": true
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "12"
      },
      {
        "name": "Irene Dominguez Marin",
        "dorsal": "13"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "17"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "19",
        "isLibero": true
      },
      {
        "name": "Sheena Elaine Garay Fernandez",
        "dorsal": "21"
      },
      {
        "name": "Amira Pardo Skoug",
        "dorsal": "23"
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1855",
    "teamId": "team-jf-rojo",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "INTER PLAYAS A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-27T19:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 25
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 22,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1855",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Sheena Elaine Garay Fernandez",
        "dorsal": "6",
        "isLibero": true
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "12"
      },
      {
        "name": "Irene Dominguez Marin",
        "dorsal": "13"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "19"
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "20"
      },
      {
        "name": "Amira Pardo Skoug",
        "dorsal": "23"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "29",
        "isLibero": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Lucia Torres Molina",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Teresa Pérez González",
        "dorsal": "3"
      },
      {
        "name": "Emma Serrano Alonso",
        "dorsal": "4",
        "originCategory": "Cadete"
      },
      {
        "name": "Luna Durán Soler",
        "dorsal": "6"
      },
      {
        "name": "Blanca Carrasco Sánchez",
        "dorsal": "7"
      },
      {
        "name": "Mayra Muñoz Noguera",
        "dorsal": "9"
      },
      {
        "name": "Noelia Mas López",
        "dorsal": "13"
      },
      {
        "name": "Ariadna Casilla García",
        "dorsal": "15"
      },
      {
        "name": "Africa Ibañez Gomez",
        "dorsal": "19"
      },
      {
        "name": "Sandra Téllez Sánchez",
        "dorsal": "23"
      },
      {
        "name": "Eva Maria Sighinas",
        "dorsal": "33",
        "isLibero": true
      },
      {
        "name": "Marina Vega Guillen",
        "dorsal": "73",
        "isLibero": true
      },
      {
        "name": "Díaz",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1858",
    "teamId": "team-jf-rojo",
    "round": 9,
    "homeTeamName": "LA VEGA VOLEY",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "PAB. AGUSTÍN RODRIGUEZ El Maulí (Antequera)",
    "matchDate": "2026-12-12T15:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 14,
        "away": 25
      },
      {
        "home": 25,
        "away": 22
      },
      {
        "home": 8,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1858",
    "isFeatured": false,
    "statusText": "Finalizado",
    "locality": "Antequera",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PAB.%20AGUST%C3%8DN%20RODRIGUEZ%20El%20Maul%C3%AD%20Antequera",
    "homeScore": 1,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Jessica Reina Garcia"
      },
      {
        "role": "2º Árbitro",
        "name": "Francia Catalina Ithurbdide Ithurbide"
      }
    ],
    "homeRoster": [
      {
        "name": "Candelaria García Miranda",
        "dorsal": "5",
        "originCategory": "Cadete"
      },
      {
        "name": "Andrea Espejo Palomo",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "Teresa Carrión Delgado",
        "dorsal": "11",
        "originCategory": "Cadete"
      },
      {
        "name": "Marta Díaz García",
        "dorsal": "14",
        "isLibero": true,
        "originCategory": "Cadete"
      },
      {
        "name": "Ainhoa Talavera García",
        "dorsal": "18"
      },
      {
        "name": "Maite Siles Vegas",
        "dorsal": "19"
      },
      {
        "name": "Ana López Alcaide",
        "dorsal": "23",
        "originCategory": "Cadete"
      },
      {
        "name": "Maria Manzano Galán",
        "dorsal": "28",
        "originCategory": "Cadete"
      },
      {
        "name": "Adriana Gonzalez Galisteo",
        "dorsal": "29",
        "originCategory": "Cadete"
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Chamorro",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Irene Dominguez Marin",
        "dorsal": "13"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "19"
      },
      {
        "name": "Lola Vazquez Bautista",
        "dorsal": "24",
        "originCategory": "Cadete"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "29",
        "isLibero": true
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-1861",
    "teamId": "team-jf-rojo",
    "round": 10,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "NUEVA OLA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-12-18T19:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 25,
        "away": 18
      },
      {
        "home": 26,
        "away": 24
      },
      {
        "home": 25,
        "away": 13
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=1861",
    "isFeatured": false,
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 3,
    "awayScore": 1,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Sanchez Rosado",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Lola Ríos Osuna",
        "dorsal": "2"
      },
      {
        "name": "Lucía Jiménez Cuadrado",
        "dorsal": "4"
      },
      {
        "name": "Roma Garcia Soler",
        "dorsal": "7"
      },
      {
        "name": "Luna Guerrero Dueñas",
        "dorsal": "11"
      },
      {
        "name": "Irene Dominguez Marin",
        "dorsal": "13"
      },
      {
        "name": "Nahiara Gutiérrez Durkin",
        "dorsal": "16"
      },
      {
        "name": "Rocio Valencia Artola",
        "dorsal": "17"
      },
      {
        "name": "Adriana Megens Marin",
        "dorsal": "20"
      },
      {
        "name": "Carla Moncayo Pérez",
        "dorsal": "21"
      },
      {
        "name": "Laura Cordero Cortes",
        "dorsal": "22",
        "isLibero": true
      },
      {
        "name": "Sofía Benítez Cañizares",
        "dorsal": "31"
      },
      {
        "name": "Sheena Elaine Garay Fernandez",
        "dorsal": "99",
        "isLibero": true
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sonia Pérez Pardo",
        "dorsal": "2"
      },
      {
        "name": "Marta Pérez Peláez",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Maria Paz Carrasco Jiménez",
        "dorsal": "7"
      },
      {
        "name": "Paula Puertas Cotilla",
        "dorsal": "9",
        "isLibero": true
      },
      {
        "name": "Sara Stanchev Yuste",
        "dorsal": "11"
      },
      {
        "name": "Gala Lozano Herrera",
        "dorsal": "12"
      },
      {
        "name": "Sara Manzano Yules",
        "dorsal": "19"
      },
      {
        "name": "Jendairy Francheska Arenas Lobo",
        "dorsal": "20"
      },
      {
        "name": "Luz Alelí Escobar Álvarez",
        "dorsal": "33",
        "isLibero": true
      },
      {
        "name": "Campillejo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5523",
    "teamId": "team-jf-negro",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "ALHAURÍN DE LA TORRE",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-24T16:30:00.000Z",
    "status": "FINISHED",
    "homeScore": 1,
    "awayScore": 3,
    "setScores": [
      {
        "home": 26,
        "away": 24
      },
      {
        "home": 24,
        "away": 26
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 22,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5523",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Christian Samir Darias Drago"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Paula Téllez Ros",
        "dorsal": "1"
      },
      {
        "name": "Isabel González Rosa",
        "dorsal": "3"
      },
      {
        "name": "Marta Calvente Palomo",
        "dorsal": "4"
      },
      {
        "name": "Jimena Aguilar Del Río",
        "dorsal": "6",
        "isLibero": true
      },
      {
        "name": "Aitana Peña Romero",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Paula Adama Benhamou Rivero",
        "dorsal": "10"
      },
      {
        "name": "Maria Martin Valle",
        "dorsal": "11"
      },
      {
        "name": "Eva Puissant Salvat",
        "dorsal": "13"
      },
      {
        "name": "Ainara Ortega Gomez",
        "dorsal": "14"
      },
      {
        "name": "Noemí Puissant Salvat",
        "dorsal": "19"
      },
      {
        "name": "Elisa Mila El Aouch",
        "dorsal": "24"
      },
      {
        "name": "Iris Gil Hurtado",
        "dorsal": "32",
        "isLibero": true
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Miriam Martín Martin",
        "dorsal": "4",
        "isCaptain": true
      },
      {
        "name": "Lucía Ponce Fernández",
        "dorsal": "8"
      },
      {
        "name": "Sara Deonier Roldan",
        "dorsal": "10"
      },
      {
        "name": "Carmen Gonzalez Porcel",
        "dorsal": "16"
      },
      {
        "name": "Cristina Cintado Miranda",
        "dorsal": "19"
      },
      {
        "name": "Lucia Moreno Lopez",
        "dorsal": "21",
        "isLibero": true
      },
      {
        "name": "Elena Llamas Méndez",
        "dorsal": "24"
      },
      {
        "name": "Lola Guerrero Martin",
        "dorsal": "60"
      },
      {
        "name": "Ana Espinar Sánchez",
        "dorsal": "80"
      },
      {
        "name": "Olazabal",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-5527",
    "teamId": "team-jf-negro",
    "round": 2,
    "homeTeamName": "FUENGIROLA CV B",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "COMPLEJO POLIDEPORTIVO MUNICIPAL ELOLA (Fuengirola)",
    "matchDate": "2026-11-07T17:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 1,
    "awayScore": 3,
    "setScores": [
      {
        "home": 14,
        "away": 25
      },
      {
        "home": 25,
        "away": 11
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 15,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5527",
    "isFeatured": false,
    "locality": "Fuengirola",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=COMPLEJO%20POLIDEPORTIVO%20MUNICIPAL%20ELOLA%20Fuengirola",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Naiara Bocanegra Anton"
      },
      {
        "role": "Anotador/a",
        "name": "Marta Vegas Lopez"
      }
    ],
    "homeRoster": [
      {
        "name": "Isabella Alejandra Caparroz Pinel",
        "dorsal": "1"
      },
      {
        "name": "Mya Chalan Hall",
        "dorsal": "2"
      },
      {
        "name": "Christa Van Harten Gerhartl",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Nuoyi Chen",
        "dorsal": "5"
      },
      {
        "name": "Ainhoa Wang",
        "dorsal": "7"
      },
      {
        "name": "Sofia Baeza Elliot",
        "dorsal": "8"
      },
      {
        "name": "Marina Muñiz Ordoñez",
        "dorsal": "9"
      },
      {
        "name": "Emilija Kairyte",
        "dorsal": "10"
      },
      {
        "name": "Ines Laila Nada El Mouaffak",
        "dorsal": "13"
      },
      {
        "name": "Alba Villalon Baez",
        "dorsal": "17"
      },
      {
        "name": "Angela Grandoso Ettaqy",
        "dorsal": "19"
      },
      {
        "name": "Valentina Ema Lago Cristante",
        "dorsal": "31",
        "originCategory": "Cadete"
      },
      {
        "name": "Margarita Bano",
        "dorsal": "70",
        "isLibero": true
      },
      {
        "name": "Paloma Delia",
        "dorsal": "73",
        "isLibero": true
      },
      {
        "name": "Postigo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Moreno",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Paula Téllez Ros",
        "dorsal": "1"
      },
      {
        "name": "Jimena Aguilar Del Río",
        "dorsal": "2",
        "isLibero": true
      },
      {
        "name": "Isabel González Rosa",
        "dorsal": "3"
      },
      {
        "name": "Paola López Sánchez",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Aitana Peña Romero",
        "dorsal": "7"
      },
      {
        "name": "Adriana Barroso Aguilar",
        "dorsal": "8"
      },
      {
        "name": "Johana Quintero Scott",
        "dorsal": "9"
      },
      {
        "name": "Paula Adama Benhamou Rivero",
        "dorsal": "10"
      },
      {
        "name": "Maria Martin Valle",
        "dorsal": "11"
      },
      {
        "name": "Eva Puissant Salvat",
        "dorsal": "13"
      },
      {
        "name": "Ainara Ortega Gomez",
        "dorsal": "14"
      },
      {
        "name": "Noemí Puissant Salvat",
        "dorsal": "19"
      },
      {
        "name": "Elisa Mila El Aouch",
        "dorsal": "24"
      },
      {
        "name": "Iris Gil Hurtado",
        "dorsal": "32",
        "isLibero": true
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-5531",
    "teamId": "team-jf-negro",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "LA CORACHA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-15T12:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 22
      },
      {
        "home": 25,
        "away": 21
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      },
      {
        "home": 15,
        "away": 5
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5531",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 2,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Santiago Román Sánchez"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Paula Téllez Ros",
        "dorsal": "1"
      },
      {
        "name": "Jimena Aguilar Del Río",
        "dorsal": "2",
        "isLibero": true
      },
      {
        "name": "Isabel González Rosa",
        "dorsal": "3"
      },
      {
        "name": "Marta Calvente Palomo",
        "dorsal": "4"
      },
      {
        "name": "Paola López Sánchez",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Aitana Peña Romero",
        "dorsal": "7"
      },
      {
        "name": "Adriana Barroso Aguilar",
        "dorsal": "8"
      },
      {
        "name": "Johana Quintero Scott",
        "dorsal": "9"
      },
      {
        "name": "Paula Adama Benhamou Rivero",
        "dorsal": "10"
      },
      {
        "name": "Eva Puissant Salvat",
        "dorsal": "13"
      },
      {
        "name": "Ainara Ortega Gomez",
        "dorsal": "14"
      },
      {
        "name": "Noemí Puissant Salvat",
        "dorsal": "19"
      },
      {
        "name": "Elisa Mila El Aouch",
        "dorsal": "24"
      },
      {
        "name": "Iris Gil Hurtado",
        "dorsal": "32",
        "isLibero": true
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Alba Nieto Montilla",
        "dorsal": "5",
        "isCaptain": true
      },
      {
        "name": "Celia Arenas Ferrer",
        "dorsal": "9"
      },
      {
        "name": "Alba Montiel Perez",
        "dorsal": "11"
      },
      {
        "name": "Sandra Maldonado Astorga",
        "dorsal": "15"
      },
      {
        "name": "Martina Pozuelo Gonzalez",
        "dorsal": "17"
      },
      {
        "name": "Lucia Carolina Ayala Garcia",
        "dorsal": "18"
      },
      {
        "name": "Lucía Muñoz Sanchez",
        "dorsal": "20"
      },
      {
        "name": "Valeria Lopes Becerra",
        "dorsal": "22",
        "isLibero": true
      },
      {
        "name": "Yaroslava Vaskovets",
        "dorsal": "33"
      },
      {
        "name": "Infantes",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5534",
    "teamId": "team-jf-negro",
    "round": 4,
    "homeTeamName": "3STEVOLEY B",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "IES BEN AL JATIB (La Cala del Moral)",
    "matchDate": "2026-11-21T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 12
      },
      {
        "home": 25,
        "away": 11
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5534",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20BEN%20AL%20JATIB%20La%20Cala%20del%20Moral",
    "statusText": "Finalizado",
    "locality": "La Cala del Moral",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Cristina Marquez Quijada"
      },
      {
        "role": "Anotador/a",
        "name": "Joaquin Etienne Vilte"
      }
    ],
    "homeRoster": [
      {
        "name": "Ada Rio Lara",
        "dorsal": "1"
      },
      {
        "name": "Carmen Martínez Adánez",
        "dorsal": "2"
      },
      {
        "name": "Blanca Bernal Toboso",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "María Pineda Tylkowska",
        "dorsal": "11"
      },
      {
        "name": "Khrystyna Kokhaniuk",
        "dorsal": "13"
      },
      {
        "name": "Lucia Alba Sanchez",
        "dorsal": "16"
      },
      {
        "name": "Carla Paniagua Lopez",
        "dorsal": "18"
      },
      {
        "name": "Martina Shotte Cabello",
        "dorsal": "19"
      },
      {
        "name": "Candela Martin Fajardo",
        "dorsal": "20"
      },
      {
        "name": "Alba López Misas",
        "dorsal": "28"
      },
      {
        "name": "Alejandra Gonzalez Soto",
        "dorsal": "59",
        "isLibero": true
      },
      {
        "name": "Carolina Cárdenas Negri",
        "dorsal": "64"
      },
      {
        "name": "Haro",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Paula Téllez Ros",
        "dorsal": "1"
      },
      {
        "name": "Jimena Aguilar Del Río",
        "dorsal": "2",
        "isLibero": true
      },
      {
        "name": "Isabel González Rosa",
        "dorsal": "3"
      },
      {
        "name": "Paola López Sánchez",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Aitana Peña Romero",
        "dorsal": "7"
      },
      {
        "name": "Adriana Barroso Aguilar",
        "dorsal": "8"
      },
      {
        "name": "Paula Adama Benhamou Rivero",
        "dorsal": "10"
      },
      {
        "name": "Maria Martin Valle",
        "dorsal": "11"
      },
      {
        "name": "Eva Puissant Salvat",
        "dorsal": "13"
      },
      {
        "name": "Ainara Ortega Gomez",
        "dorsal": "14"
      },
      {
        "name": "Noemí Puissant Salvat",
        "dorsal": "19"
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5536",
    "teamId": "team-jf-negro",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "CEV JUVENIL",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-12-13T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 20
      },
      {
        "home": 14,
        "away": 25
      },
      {
        "home": 25,
        "away": 27
      },
      {
        "home": 21,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5536",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 1,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Jorge Torres Sánchez"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ],
    "homeRoster": [
      {
        "name": "Paula Téllez Ros",
        "dorsal": "1"
      },
      {
        "name": "Johana Quintero Scott",
        "dorsal": "2"
      },
      {
        "name": "Iris Gil Hurtado",
        "dorsal": "3"
      },
      {
        "name": "Elisa Mila El Aouch",
        "dorsal": "4"
      },
      {
        "name": "Paola López Sánchez",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Aitana Peña Romero",
        "dorsal": "7"
      },
      {
        "name": "Adriana Barroso Aguilar",
        "dorsal": "8"
      },
      {
        "name": "Paula Adama Benhamou Rivero",
        "dorsal": "10"
      },
      {
        "name": "Jimena Aguilar Del Río",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Eva Puissant Salvat",
        "dorsal": "13"
      },
      {
        "name": "Noemí Puissant Salvat",
        "dorsal": "19"
      },
      {
        "name": "Isabel González Rosa",
        "dorsal": "31"
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Gabrielle Norgren Souza",
        "dorsal": "2",
        "originCategory": "Cadete"
      },
      {
        "name": "Carolina Izquierdo Gavilan",
        "dorsal": "7"
      },
      {
        "name": "Laura Crecente Fernández",
        "dorsal": "9",
        "originCategory": "Cadete"
      },
      {
        "name": "Carla Sánchez Izquierdo",
        "dorsal": "13",
        "isLibero": true
      },
      {
        "name": "Ana Martinez Alfonso",
        "dorsal": "18"
      },
      {
        "name": "Lourdes Alicia Garabito Olivera",
        "dorsal": "21",
        "isCaptain": true
      },
      {
        "name": "Nerea Pantoja Alvarez",
        "dorsal": "22"
      },
      {
        "name": "Danna Paloma Palacios Valdez",
        "dorsal": "23",
        "isLibero": true
      },
      {
        "name": "Sarah Aipldauerová",
        "dorsal": "27"
      },
      {
        "name": "Maria Azahara Casasola Mora",
        "dorsal": "32"
      },
      {
        "name": "Garabito",
        "isStaff": true,
        "staffRole": "Médico / Fisio"
      },
      {
        "name": "Casillas",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5538",
    "teamId": "team-jf-negro",
    "round": 6,
    "homeTeamName": "INTER PLAYAS C",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "IES JOAQUÍN LOBATO (Torre del Mar)",
    "matchDate": "2026-12-19T15:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 30,
        "away": 32
      },
      {
        "home": 18,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5538",
    "isFeatured": false,
    "statusText": "Finalizado",
    "locality": "Torre del Mar",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20JOAQU%C3%8DN%20LOBATO%20Torre%20del%20Mar",
    "homeScore": 1,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Julia Aguilera Pardo"
      }
    ],
    "homeRoster": [
      {
        "name": "Eva Ruiz Romera",
        "dorsal": "1"
      },
      {
        "name": "Miriam Sanchez Quintero",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Daniela García Alcántara",
        "dorsal": "6"
      },
      {
        "name": "Elena Ballesta Ramirez",
        "dorsal": "7"
      },
      {
        "name": "Estefania Ruiz Gutiérrez",
        "dorsal": "10"
      },
      {
        "name": "Carolina Garcia Palomas",
        "dorsal": "11"
      },
      {
        "name": "Miriam Segovia Abolafio",
        "dorsal": "13"
      },
      {
        "name": "Ainhoa Muñoz Hierrezuelo",
        "dorsal": "15",
        "isLibero": true
      },
      {
        "name": "Paula Hierrezuelo López",
        "dorsal": "17",
        "originCategory": "Cadete"
      },
      {
        "name": "Sara Quintero Espejo",
        "dorsal": "20"
      },
      {
        "name": "Sofía Mañas Rando",
        "dorsal": "22"
      },
      {
        "name": "Agapito",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Paula Téllez Ros",
        "dorsal": "1"
      },
      {
        "name": "Jimena Aguilar Del Río",
        "dorsal": "2",
        "isLibero": true
      },
      {
        "name": "Iris Gil Hurtado",
        "dorsal": "3"
      },
      {
        "name": "Marta Calvente Palomo",
        "dorsal": "4"
      },
      {
        "name": "Paola López Sánchez",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Aitana Peña Romero",
        "dorsal": "7"
      },
      {
        "name": "Adriana Barroso Aguilar",
        "dorsal": "8"
      },
      {
        "name": "Paula Adama Benhamou Rivero",
        "dorsal": "10"
      },
      {
        "name": "Maria Martin Valle",
        "dorsal": "11"
      },
      {
        "name": "Eva Puissant Salvat",
        "dorsal": "13"
      },
      {
        "name": "Noemí Puissant Salvat",
        "dorsal": "19"
      },
      {
        "name": "Isabel González Rosa",
        "dorsal": "31"
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5544",
    "teamId": "team-jf-negro",
    "round": 8,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5544",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5548",
    "teamId": "team-jf-negro",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "FUENGIROLA CV B",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5548",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5552",
    "teamId": "team-jf-negro",
    "round": 10,
    "homeTeamName": "LA CORACHA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5552",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5555",
    "teamId": "team-jf-negro",
    "round": 11,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "3STEVOLEY B",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5555",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5557",
    "teamId": "team-jf-negro",
    "round": 12,
    "homeTeamName": "CEV JUVENIL",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5557",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5559",
    "teamId": "team-jf-negro",
    "round": 13,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "INTER PLAYAS C",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5559",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3828",
    "teamId": "team-cm",
    "round": 1,
    "homeTeamName": "3STEVOLEY",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "C.E.I.P TIERNO GALVÁN (Rincón de la Victoria)",
    "matchDate": "2026-11-07T11:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 21
      },
      {
        "home": 25,
        "away": 14
      },
      {
        "home": 25,
        "away": 22
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3828",
    "isFeatured": false,
    "locality": "Rincón de la Victoria",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=C.E.I.P%20TIERNO%20GALV%C3%81N%20Rinc%C3%B3n%20de%20la%20Victoria",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Julia Aguilera Pardo"
      },
      {
        "role": "1º Árbitro",
        "name": "Sara Perea Espinosa"
      },
      {
        "role": "Anotador/a",
        "name": "Clara Elisa Bautista Rueda"
      },
      {
        "role": "Anotador/a",
        "name": "Sofía Del Moral Laborde"
      }
    ],
    "homeRoster": [
      {
        "name": "Israel Garcia Garrido",
        "dorsal": "4"
      },
      {
        "name": "Alejandro González Berros",
        "dorsal": "5"
      },
      {
        "name": "Maximilian Contreras Graulich",
        "dorsal": "11"
      },
      {
        "name": "Fco Javier Serrano Villalobos",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Raul Garcia Reyes",
        "dorsal": "15",
        "isLibero": true
      },
      {
        "name": "Benjamin Antonio Sandoval Ithurbide",
        "dorsal": "17"
      },
      {
        "name": "Gonzalo López Delgado",
        "dorsal": "18",
        "isCaptain": true
      },
      {
        "name": "Juan Antonio Trujillo Vargas",
        "dorsal": "26"
      },
      {
        "name": "Pablo Lara Sepúlveda",
        "dorsal": "33"
      },
      {
        "name": "Llorente",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Diego Pedrazo Segarra",
        "dorsal": "2"
      },
      {
        "name": "Jordan Romero Rios",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4"
      },
      {
        "name": "Ivan Valadez Alvarez",
        "dorsal": "6"
      },
      {
        "name": "Iker Trujillo Ruiz",
        "dorsal": "8"
      },
      {
        "name": "George Filip",
        "dorsal": "10"
      },
      {
        "name": "Marc Castro Martín",
        "dorsal": "13"
      },
      {
        "name": "Alvaro Gonzalez Auñon",
        "dorsal": "15",
        "isLibero": true
      },
      {
        "name": "Lebron Michael Barrozo Perez",
        "dorsal": "19"
      },
      {
        "name": "Maxim Jalba",
        "dorsal": "23",
        "isLibero": true
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-3831",
    "teamId": "team-cm",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "ALHAURÍN DE LA TORRE A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-25T09:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 17,
        "away": 25
      },
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 18,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3831",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Drago Ravelo"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Diego Pedrazo Segarra",
        "dorsal": "2"
      },
      {
        "name": "Marc Castro Martín",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4"
      },
      {
        "name": "Ivan Valadez Alvarez",
        "dorsal": "6"
      },
      {
        "name": "Iker Trujillo Ruiz",
        "dorsal": "8"
      },
      {
        "name": "George Filip",
        "dorsal": "10"
      },
      {
        "name": "Adonay Heredia Santiago",
        "dorsal": "15"
      },
      {
        "name": "Lebron Michael Barrozo Perez",
        "dorsal": "19"
      },
      {
        "name": "Alvaro Gonzalez Auñon",
        "dorsal": "75",
        "isLibero": true
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Juan Jose Buzon Barquero",
        "dorsal": "4",
        "isLibero": true,
        "originCategory": "Infantil"
      },
      {
        "name": "Jose Luis Raimundo Andres",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Lucas Linares Vicario",
        "dorsal": "7"
      },
      {
        "name": "David Rojas Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Emilio Ric Etzl",
        "dorsal": "9"
      },
      {
        "name": "Daniel Bernal Hidalgo",
        "dorsal": "10",
        "originCategory": "Infantil"
      },
      {
        "name": "Francisco Manuel Arrabal Gutierrez",
        "dorsal": "15"
      },
      {
        "name": "Adrian Bono Segovia",
        "dorsal": "16"
      },
      {
        "name": "Naser Bouaich Taoussi",
        "dorsal": "21"
      },
      {
        "name": "Alejandro Alcalde Bustillo",
        "dorsal": "27",
        "isLibero": true
      },
      {
        "name": "Hugo Palomo Gomez",
        "dorsal": "77",
        "originCategory": "Infantil"
      },
      {
        "name": "Quevedo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-3834",
    "teamId": "team-cm",
    "round": 3,
    "homeTeamName": "CV PIZARRA LA FUENSANTA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-13T19:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 22
      },
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 19
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3834",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "locality": "Pizarra",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Israel Drago Figueras"
      },
      {
        "role": "Anotador/a",
        "name": "Martina Eleonora Paez Cortinez"
      }
    ],
    "homeRoster": [
      {
        "name": "Pedro Aranda Rodríguez",
        "dorsal": "2",
        "originCategory": "Infantil"
      },
      {
        "name": "Manuel Gaspar Pablos",
        "dorsal": "6"
      },
      {
        "name": "Sebastian Luis Gianni",
        "dorsal": "10"
      },
      {
        "name": "Nicolas Garzon Martinez",
        "dorsal": "12"
      },
      {
        "name": "Oliver Garcia Carrasco",
        "dorsal": "13"
      },
      {
        "name": "Mario Buzon Sanchez",
        "dorsal": "14"
      },
      {
        "name": "Marcos Buzon Sanchez",
        "dorsal": "22",
        "originCategory": "Infantil"
      },
      {
        "name": "Pablo Urbaneja Alvarez De Los Corrales",
        "dorsal": "40",
        "isCaptain": true
      },
      {
        "name": "Tomas Alejandro Muinelo Alvarez",
        "dorsal": "74"
      },
      {
        "name": "Antonio Nestal Sánchez",
        "dorsal": "77"
      },
      {
        "name": "Álvaro Cabanillas Vera",
        "dorsal": "79"
      },
      {
        "name": "Urbaneja",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Dominguez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Diego Pedrazo Segarra",
        "dorsal": "2"
      },
      {
        "name": "Marc Castro Martín",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4"
      },
      {
        "name": "Ivan Valadez Alvarez",
        "dorsal": "6"
      },
      {
        "name": "Iker Trujillo Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Alvaro Gonzalez Auñon",
        "dorsal": "15",
        "isLibero": true
      },
      {
        "name": "Lebron Michael Barrozo Perez",
        "dorsal": "19"
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3837",
    "teamId": "team-cm",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "UDA BENALMADENA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-27T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 12
      },
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 25,
        "away": 22
      },
      {
        "home": 26,
        "away": 24
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3837",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 3,
    "awayScore": 1,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Diego Pedrazo Segarra",
        "dorsal": "2"
      },
      {
        "name": "Marc Castro Martín",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4"
      },
      {
        "name": "Ivan Valadez Alvarez",
        "dorsal": "6"
      },
      {
        "name": "Iker Trujillo Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Alvaro Gonzalez Auñon",
        "dorsal": "15"
      },
      {
        "name": "Lebron Michael Barrozo Perez",
        "dorsal": "19"
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Angel Hernández Jiménez",
        "dorsal": "2"
      },
      {
        "name": "Yago Coronado Esposito",
        "dorsal": "3",
        "originCategory": "Infantil"
      },
      {
        "name": "Sergio Sancho Curiel",
        "dorsal": "5",
        "isCaptain": true
      },
      {
        "name": "Oliver Ortega Surano",
        "dorsal": "7",
        "originCategory": "Infantil"
      },
      {
        "name": "Ángel Amores Torres",
        "dorsal": "9"
      },
      {
        "name": "Miguel Ángel Domínguez Camacho",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Miguel Ángel Dimitrov Arévalo",
        "dorsal": "13"
      },
      {
        "name": "Ulysse Settembrini",
        "dorsal": "14",
        "originCategory": "Infantil"
      },
      {
        "name": "Alejandro Matos Heredia",
        "dorsal": "20"
      },
      {
        "name": "Mateo Lopez De Marco",
        "dorsal": "25"
      },
      {
        "name": "Miguel Angel Santiago Ramírez",
        "dorsal": "29"
      },
      {
        "name": "Aasser Mohamed Saleh Hassan Ashour",
        "dorsal": "85"
      },
      {
        "name": "Perea",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3840",
    "teamId": "team-cm",
    "round": 5,
    "homeTeamName": "UNION MALAGUEÑA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Ciudad Deportiva Carranque Javier Imbroda PISTA 1 (PABELLON A) (Málaga)",
    "matchDate": "2026-12-19T15:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3840",
    "isFeatured": false,
    "statusText": "Finalizado",
    "locality": "Málaga",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Ciudad%20Deportiva%20Carranque%20Javier%20Imbroda%20PISTA%201%20(PABELLON%20A)%20M%C3%A1laga",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Marina Vega Guillen"
      }
    ],
    "homeRoster": [
      {
        "name": "Erik Morales González",
        "dorsal": "4"
      },
      {
        "name": "Carlos Gómez Sánchez",
        "dorsal": "8"
      },
      {
        "name": "Mariano Sarmiento Jaramillo",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "Luis García Guadalupe",
        "dorsal": "10"
      },
      {
        "name": "Carlos Pantoja Alcalá",
        "dorsal": "11"
      },
      {
        "name": "Fermín Serrano Baeza",
        "dorsal": "12"
      },
      {
        "name": "Alejandro Barba Nadales",
        "dorsal": "14"
      },
      {
        "name": "Ismael Luque Torres",
        "dorsal": "15"
      },
      {
        "name": "David Alexandru Imbuzan",
        "dorsal": "16"
      },
      {
        "name": "Martín Recio Álvarez",
        "dorsal": "17"
      },
      {
        "name": "Angel Falcón Moreno",
        "dorsal": "25",
        "isLibero": true
      },
      {
        "name": "Ruiz",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Nicolás Serrato Rojo",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Marc Castro Martín",
        "dorsal": "3"
      },
      {
        "name": "Pedro Núñez Romero",
        "dorsal": "4"
      },
      {
        "name": "Ivan Valadez Alvarez",
        "dorsal": "6"
      },
      {
        "name": "Diego Pedrazo Segarra",
        "dorsal": "7"
      },
      {
        "name": "Iker Trujillo Ruiz",
        "dorsal": "8"
      },
      {
        "name": "George Filip",
        "dorsal": "10"
      },
      {
        "name": "Alvaro Gonzalez Auñon",
        "dorsal": "15"
      },
      {
        "name": "Lebron Michael Barrozo Perez",
        "dorsal": "19"
      },
      {
        "name": "Maxim Jalba",
        "dorsal": "23"
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3843",
    "teamId": "team-cm",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "3STEVOLEY",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3843",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3846",
    "teamId": "team-cm",
    "round": 7,
    "homeTeamName": "ALHAURÍN DE LA TORRE A",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3846",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3849",
    "teamId": "team-cm",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3849",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3852",
    "teamId": "team-cm",
    "round": 9,
    "homeTeamName": "UDA BENALMADENA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3852",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3855",
    "teamId": "team-cm",
    "round": 10,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "UNION MALAGUEÑA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3855",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-4162",
    "teamId": "team-cf-rojo",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-10T08:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 20,
        "away": 25
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 21,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4162",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Drago Ravelo"
      },
      {
        "role": "2º Árbitro",
        "name": "Alba Badillo Calle"
      }
    ],
    "homeRoster": [
      {
        "name": "Leia Renouard",
        "dorsal": "2"
      },
      {
        "name": "Valeria Veliente Verdugo",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Marina Perez Cañete",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6",
        "originCategory": "Infantil"
      },
      {
        "name": "Leoní Anaya Peeters",
        "dorsal": "7"
      },
      {
        "name": "Paula Román Ramirez",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12",
        "originCategory": "Infantil"
      },
      {
        "name": "Paula Valadez Fernandez",
        "dorsal": "13"
      },
      {
        "name": "Jaqueline Montero Alves",
        "dorsal": "15"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16",
        "originCategory": "Infantil"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "20",
        "originCategory": "Infantil"
      },
      {
        "name": "Lola Vazquez Bautista",
        "dorsal": "24"
      },
      {
        "name": "Alejandra Redondo Lendinez",
        "dorsal": "25"
      },
      {
        "name": "Angela Gomez Moreno",
        "dorsal": "33"
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Ainhoa Lozano Gamez",
        "dorsal": "1"
      },
      {
        "name": "Marta Alcántara Villalobos",
        "dorsal": "3"
      },
      {
        "name": "Iraide Navarro Postigo",
        "dorsal": "4"
      },
      {
        "name": "Clara Rios Estrada",
        "dorsal": "5"
      },
      {
        "name": "Elena Rosas Lobato",
        "dorsal": "7"
      },
      {
        "name": "Valeria Infantes Gámez",
        "dorsal": "8"
      },
      {
        "name": "Leire Ortega Santiago",
        "dorsal": "9"
      },
      {
        "name": "Amanda Guerrero Vergara",
        "dorsal": "10"
      },
      {
        "name": "Africa Mancera Acedo",
        "dorsal": "11"
      },
      {
        "name": "Claudia Rojo Romero",
        "dorsal": "12"
      },
      {
        "name": "Mara Brenes Villar",
        "dorsal": "18"
      },
      {
        "name": "África Cuenca Camacho",
        "dorsal": "19",
        "isCaptain": true
      },
      {
        "name": "Carmen García Perea",
        "dorsal": "21",
        "isLibero": true
      },
      {
        "name": "Cecilia Gonzalez Navarro",
        "dorsal": "22"
      },
      {
        "name": "Monterroso",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4166",
    "teamId": "team-cf-rojo",
    "round": 2,
    "homeTeamName": "NUEVA OLA A",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO FERNANDO RUIZ HIERRO – P1 (Vélez-Málaga)",
    "matchDate": "2026-10-17T10:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 10,
        "away": 25
      },
      {
        "home": 14,
        "away": 25
      },
      {
        "home": 14,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4166",
    "isFeatured": false,
    "court": "Pista P1",
    "locality": "Vélez-Málaga",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20FERNANDO%20RUIZ%20HIERRO%20V%C3%A9lez-M%C3%A1laga",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Verónica Carmona Arjona"
      },
      {
        "role": "Anotador/a",
        "name": "Clara Elisa Bautista Rueda"
      }
    ],
    "homeRoster": [
      {
        "name": "Carmen Del Rio Barrena",
        "dorsal": "1"
      },
      {
        "name": "Ana Maria Roldan Medina",
        "dorsal": "6"
      },
      {
        "name": "Paula Rodríguez Díaz",
        "dorsal": "9"
      },
      {
        "name": "Noa García Aponte",
        "dorsal": "11"
      },
      {
        "name": "Almudena Moreno Moreno",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Julieta Balastegui Crespillo",
        "dorsal": "14",
        "originCategory": "Infantil"
      },
      {
        "name": "Irene Ortiz Santiago",
        "dorsal": "21"
      },
      {
        "name": "Sugey Heredia Barrios",
        "dorsal": "22",
        "isCaptain": true
      },
      {
        "name": "Vega De Quinta Guzman",
        "dorsal": "28"
      },
      {
        "name": "Ainara Mora Gutierrez",
        "dorsal": "30"
      },
      {
        "name": "Shira Toledo Lopez",
        "dorsal": "48",
        "isLibero": true
      },
      {
        "name": "Sánchez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Leia Renouard",
        "dorsal": "2"
      },
      {
        "name": "Valeria Veliente Verdugo",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Marina Perez Cañete",
        "dorsal": "5"
      },
      {
        "name": "Paula Román Ramirez",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Paula Valadez Fernandez",
        "dorsal": "13"
      },
      {
        "name": "Jaqueline Montero Alves",
        "dorsal": "15"
      },
      {
        "name": "Lola Vazquez Bautista",
        "dorsal": "24"
      },
      {
        "name": "Angela Gomez Moreno",
        "dorsal": "33"
      },
      {
        "name": "Alejandra Redondo Lendinez",
        "dorsal": "75"
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4170",
    "teamId": "team-cf-rojo",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "UDA BENALMADENA A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-24T14:30:00.000Z",
    "status": "FINISHED",
    "homeScore": 1,
    "awayScore": 3,
    "setScores": [
      {
        "home": 15,
        "away": 25
      },
      {
        "home": 17,
        "away": 25
      },
      {
        "home": 28,
        "away": 26
      },
      {
        "home": 22,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4170",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Drago Ravelo"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Leia Renouard",
        "dorsal": "2"
      },
      {
        "name": "Valeria Veliente Verdugo",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Marina Perez Cañete",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6",
        "originCategory": "Infantil"
      },
      {
        "name": "Paula Román Ramirez",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12",
        "originCategory": "Infantil"
      },
      {
        "name": "Paula Valadez Fernandez",
        "dorsal": "13"
      },
      {
        "name": "Marina Vegas Sanchez",
        "dorsal": "14"
      },
      {
        "name": "Jaqueline Montero Alves",
        "dorsal": "15"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16",
        "originCategory": "Infantil"
      },
      {
        "name": "Lola Vazquez Bautista",
        "dorsal": "24"
      },
      {
        "name": "Angela Gomez Moreno",
        "dorsal": "33"
      },
      {
        "name": "Leoní Anaya Peeters",
        "dorsal": "75"
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Carmen Higueras Roman",
        "dorsal": "5"
      },
      {
        "name": "Emily Zock Marie Noelle",
        "dorsal": "9"
      },
      {
        "name": "Pilar Camaño Bianchi",
        "dorsal": "11",
        "isLibero": true
      },
      {
        "name": "Josefina Castano",
        "dorsal": "12"
      },
      {
        "name": "Cecilia Jiménez Ibáñez",
        "dorsal": "13",
        "isCaptain": true
      },
      {
        "name": "Sophie Zock",
        "dorsal": "14"
      },
      {
        "name": "Claudia García Liñán",
        "dorsal": "15"
      },
      {
        "name": "Luna Garcillan Gonzalez",
        "dorsal": "21"
      },
      {
        "name": "Yriola Gallardo Coque",
        "dorsal": "25"
      },
      {
        "name": "Valeria Torres Arias",
        "dorsal": "31"
      },
      {
        "name": "Carla Gonzalez Franco",
        "dorsal": "37",
        "isLibero": true
      },
      {
        "name": "Sofiia Puzankova",
        "dorsal": "53"
      },
      {
        "name": "Yanira Vaziri Muñoz",
        "dorsal": "54"
      },
      {
        "name": "Alves Javier",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4173",
    "teamId": "team-cf-rojo",
    "round": 4,
    "homeTeamName": "3STEVOLEY A",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "C.E.I.P TIERNO GALVÁN (Rincón de la Victoria)",
    "matchDate": "2026-11-15T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 27,
        "away": 25
      },
      {
        "home": 25,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4173",
    "isFeatured": false,
    "locality": "Rincón de la Victoria",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=C.E.I.P%20TIERNO%20GALV%C3%81N%20Rinc%C3%B3n%20de%20la%20Victoria",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Cristina Marquez Quijada"
      }
    ],
    "homeRoster": [
      {
        "name": "Alba Alcala Lavado",
        "dorsal": "1",
        "isLibero": true
      },
      {
        "name": "Celia Cloatre Rodríguez",
        "dorsal": "4"
      },
      {
        "name": "Paula Lopez Palma",
        "dorsal": "8"
      },
      {
        "name": "Lucía Ramírez García",
        "dorsal": "9"
      },
      {
        "name": "Alba Villallobos Verdún",
        "dorsal": "10"
      },
      {
        "name": "Valle Cancelada Sánchez",
        "dorsal": "11"
      },
      {
        "name": "Adriana Ruiz Del Portal Ruiz De La Herran",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Alicia Sánchez Vílchez",
        "dorsal": "13"
      },
      {
        "name": "Julia Ros Masci",
        "dorsal": "15",
        "isCaptain": true
      },
      {
        "name": "Laura Ponce Campos",
        "dorsal": "19"
      },
      {
        "name": "Emma Cabrera Fernandez",
        "dorsal": "20"
      },
      {
        "name": "Almudena Torres Pérez",
        "dorsal": "21"
      },
      {
        "name": "Ariadna Garcia Ortiz",
        "dorsal": "72"
      },
      {
        "name": "Paola Capurro Praena",
        "dorsal": "75"
      },
      {
        "name": "Villlalobos",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Capurro",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Leia Renouard",
        "dorsal": "2"
      },
      {
        "name": "Valeria Veliente Verdugo",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Alejandra Redondo Lendinez",
        "dorsal": "5"
      },
      {
        "name": "Paula Román Ramirez",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Paula Valadez Fernandez",
        "dorsal": "13"
      },
      {
        "name": "Marina Vegas Sanchez",
        "dorsal": "14"
      },
      {
        "name": "Jaqueline Montero Alves",
        "dorsal": "15"
      },
      {
        "name": "Daniela Rodriguez Perez",
        "dorsal": "21"
      },
      {
        "name": "Lola Vazquez Bautista",
        "dorsal": "24"
      },
      {
        "name": "Angela Gomez Moreno",
        "dorsal": "33"
      },
      {
        "name": "Marina Perez Cañete",
        "dorsal": "75"
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4175",
    "teamId": "team-cf-rojo",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "FUENGIROLA CV A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P2 (San Pedro de Alcántara)",
    "matchDate": "2026-11-22T19:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 25
      },
      {
        "home": 12,
        "away": 25
      },
      {
        "home": 13,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4175",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P2",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Israel Drago Figueras"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Leia Renouard",
        "dorsal": "2"
      },
      {
        "name": "Valeria Veliente Verdugo",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Marina Perez Cañete",
        "dorsal": "5"
      },
      {
        "name": "Paula Román Ramirez",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Paula Valadez Fernandez",
        "dorsal": "13"
      },
      {
        "name": "Marina Vegas Sanchez",
        "dorsal": "14"
      },
      {
        "name": "Jaqueline Montero Alves",
        "dorsal": "15"
      },
      {
        "name": "Daniela Rodriguez Perez",
        "dorsal": "21"
      },
      {
        "name": "Lola Vazquez Bautista",
        "dorsal": "24"
      },
      {
        "name": "Angela Gomez Moreno",
        "dorsal": "33"
      },
      {
        "name": "Alejandra Redondo Lendinez",
        "dorsal": "75"
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "Cuerpo Técnico"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Carlota Proia Cava",
        "dorsal": "1",
        "isLibero": true
      },
      {
        "name": "Noa Rey Ruiz",
        "dorsal": "2",
        "originCategory": "Infantil"
      },
      {
        "name": "Carmen Sofia Batallán Fernandez",
        "dorsal": "3"
      },
      {
        "name": "Marta López Tapia",
        "dorsal": "4"
      },
      {
        "name": "Daniela Hidalgo Dominguez",
        "dorsal": "5",
        "isCaptain": true
      },
      {
        "name": "Stella Martín Schönefeldt",
        "dorsal": "6"
      },
      {
        "name": "Isabella Tomasello",
        "dorsal": "7",
        "isLibero": true
      },
      {
        "name": "Jimena Burrueco Melendez",
        "dorsal": "9"
      },
      {
        "name": "Nina Piotrowicz",
        "dorsal": "11"
      },
      {
        "name": "Yasmine Boujara",
        "dorsal": "13",
        "originCategory": "Infantil"
      },
      {
        "name": "Camila Bécquer Casas",
        "dorsal": "14"
      },
      {
        "name": "Gil",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4177",
    "teamId": "team-cf-rojo",
    "round": 6,
    "homeTeamName": "CARTAMA BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-28T17:45:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 4
      },
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 23
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4177",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "locality": "Cártama",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Maria Angelica Valverde Guevara",
        "dorsal": "3"
      },
      {
        "name": "Marta Sánchez Pérez",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Martina Díaz Martín",
        "dorsal": "7"
      },
      {
        "name": "Noemí López Santiago",
        "dorsal": "9",
        "isCaptain": true,
        "isLibero": true
      },
      {
        "name": "Natalia Rosas Celis",
        "dorsal": "10"
      },
      {
        "name": "María Gutiérrez Camerlynck",
        "dorsal": "11",
        "originCategory": "Infantil"
      },
      {
        "name": "Claudia Mateos Alejo",
        "dorsal": "12"
      },
      {
        "name": "Candela Medina Garrido",
        "dorsal": "13",
        "originCategory": "Infantil"
      },
      {
        "name": "Valentina Rosas Celis",
        "dorsal": "14",
        "originCategory": "Infantil"
      },
      {
        "name": "Paula Vargas Arcos",
        "dorsal": "17"
      },
      {
        "name": "Susana Toro Algar",
        "dorsal": "19"
      },
      {
        "name": "Selena Louisa Noben",
        "dorsal": "20"
      },
      {
        "name": "Paula Maria Camblong Rodriguez",
        "dorsal": "22"
      },
      {
        "name": "Chloe Bujor Martinez",
        "dorsal": "28",
        "originCategory": "Infantil"
      },
      {
        "name": "Campos",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Leia Renouard",
        "dorsal": "2"
      },
      {
        "name": "Valeria Veliente Verdugo",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Marina Perez Cañete",
        "dorsal": "5"
      },
      {
        "name": "Paula Román Ramirez",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Paula Valadez Fernandez",
        "dorsal": "13"
      },
      {
        "name": "Jaqueline Montero Alves",
        "dorsal": "15"
      },
      {
        "name": "Daniela Rodriguez Perez",
        "dorsal": "21"
      },
      {
        "name": "Lola Vazquez Bautista",
        "dorsal": "24"
      },
      {
        "name": "Angela Gomez Moreno",
        "dorsal": "33"
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "homeScore": 3,
    "awayScore": 0
  },
  {
    "id": "favb-4183",
    "teamId": "team-cf-rojo",
    "round": 8,
    "homeTeamName": "CV PIZARRA LA FUENSANTA",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-12-19T12:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 15,
        "away": 5
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4183",
    "isFeatured": false,
    "statusText": "Finalizado",
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "homeScore": 3,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Hugo González Ramos"
      }
    ],
    "homeRoster": [
      {
        "name": "Ainhoa Lozano Gamez",
        "dorsal": "1"
      },
      {
        "name": "Iraide Navarro Postigo",
        "dorsal": "4"
      },
      {
        "name": "Clara Rios Estrada",
        "dorsal": "5"
      },
      {
        "name": "Valeria Infantes Gámez",
        "dorsal": "8"
      },
      {
        "name": "Celia Chevalier Aranda",
        "dorsal": "10",
        "originCategory": "Infantil"
      },
      {
        "name": "Africa Mancera Acedo",
        "dorsal": "11"
      },
      {
        "name": "Claudia Rojo Romero",
        "dorsal": "12"
      },
      {
        "name": "Analia Gil Florido",
        "dorsal": "13",
        "isLibero": true
      },
      {
        "name": "Mara Brenes Villar",
        "dorsal": "18"
      },
      {
        "name": "África Cuenca Camacho",
        "dorsal": "19",
        "isCaptain": true
      },
      {
        "name": "Carmen García Perea",
        "dorsal": "21",
        "isLibero": true
      },
      {
        "name": "Cecilia Gonzalez Navarro",
        "dorsal": "22"
      },
      {
        "name": "Ambar Galán Dolabella",
        "dorsal": "32",
        "originCategory": "Infantil"
      },
      {
        "name": "Marín",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Leia Renouard",
        "dorsal": "2"
      },
      {
        "name": "Valeria Veliente Verdugo",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Alejandra Redondo Lendinez",
        "dorsal": "5"
      },
      {
        "name": "Paula Román Ramirez",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Paula Valadez Fernandez",
        "dorsal": "13"
      },
      {
        "name": "Jaqueline Montero Alves",
        "dorsal": "15"
      },
      {
        "name": "Daniela Rodriguez Perez",
        "dorsal": "21"
      },
      {
        "name": "Lola Vazquez Bautista",
        "dorsal": "24"
      },
      {
        "name": "Angela Gomez Moreno",
        "dorsal": "33"
      },
      {
        "name": "Marina Perez Cañete",
        "dorsal": "75"
      },
      {
        "name": "Gómez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4187",
    "teamId": "team-cf-rojo",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "NUEVA OLA A",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4187",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-4191",
    "teamId": "team-cf-rojo",
    "round": 10,
    "homeTeamName": "UDA BENALMADENA A",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE ARROYO DE LA MIEL – P1 (Benalmádena)",
    "matchDate": "2027-01-24T10:00:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4191",
    "isFeatured": false,
    "statusText": "Próximo",
    "court": "Pista P1",
    "locality": "Benalmádena",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20ARROYO%20DE%20LA%20MIEL%20Benalm%C3%A1dena"
  },
  {
    "id": "favb-4194",
    "teamId": "team-cf-rojo",
    "round": 11,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "3STEVOLEY A",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4194",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-4196",
    "teamId": "team-cf-rojo",
    "round": 12,
    "homeTeamName": "FUENGIROLA CV A",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4196",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-4198",
    "teamId": "team-cf-rojo",
    "round": 13,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "CARTAMA BLANCO",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4198",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5719",
    "teamId": "team-cf-negro",
    "round": 1,
    "homeTeamName": "3STEVOLEY C",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "C.E.I.P TIERNO GALVÁN (Rincón de la Victoria)",
    "matchDate": "2026-10-25T09:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 16,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5719",
    "isFeatured": false,
    "locality": "Rincón de la Victoria",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=C.E.I.P%20TIERNO%20GALV%C3%81N%20Rinc%C3%B3n%20de%20la%20Victoria",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Karin Heredia Taboada"
      }
    ],
    "homeRoster": [
      {
        "name": "Olivia Guerrero Pedrosa",
        "dorsal": "1"
      },
      {
        "name": "Coral Biehler Andrade",
        "dorsal": "2"
      },
      {
        "name": "Nadia Cisneros Vera",
        "dorsal": "4"
      },
      {
        "name": "Elena Perea Salado",
        "dorsal": "5"
      },
      {
        "name": "Lucia Jimenez Fernandez",
        "dorsal": "6",
        "isLibero": true
      },
      {
        "name": "Lucia Parra Soto",
        "dorsal": "9",
        "isLibero": true
      },
      {
        "name": "Iara Chica Benitez",
        "dorsal": "10"
      },
      {
        "name": "Candela Sot Cáceres",
        "dorsal": "13"
      },
      {
        "name": "Gina Delmas Montesano",
        "dorsal": "14"
      },
      {
        "name": "Carmen Castro Sánchez",
        "dorsal": "19"
      },
      {
        "name": "Amber Xia",
        "dorsal": "20"
      },
      {
        "name": "Carmen Luque Lorenzo",
        "dorsal": "27"
      },
      {
        "name": "Marta Lara Sepúlveda",
        "dorsal": "29"
      },
      {
        "name": "Marina Navas Ruiz",
        "dorsal": "70",
        "isCaptain": true
      },
      {
        "name": "Sánchez.g",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Sánchez.p",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Olivia Del Barrio Benková",
        "dorsal": "1"
      },
      {
        "name": "Rocio Gonzalez Alvarez",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Nicoleta Filip",
        "dorsal": "3"
      },
      {
        "name": "Aroa Blanco Ossa",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Michelle Villanueva Koblyakova",
        "dorsal": "7"
      },
      {
        "name": "Ashley Mancheno Villavicencio",
        "dorsal": "10"
      },
      {
        "name": "Nora Pareja Beriguete",
        "dorsal": "14",
        "originCategory": "Infantil"
      },
      {
        "name": "Valeria Nuñez Iglesias",
        "dorsal": "15",
        "originCategory": "Infantil"
      },
      {
        "name": "Naliah Loreen Tenorio Kaluzova",
        "dorsal": "16"
      },
      {
        "name": "Milana Sanchez Dyda",
        "dorsal": "17",
        "isLibero": true
      },
      {
        "name": "Disa Shala Shala",
        "dorsal": "24"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-5723",
    "teamId": "team-cf-negro",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "C.V. CIUDAD DE MÁLAGA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-08T09:00:00.000Z",
    "status": "FINISHED",
    "statusText": "Finalizado",
    "homeScore": 2,
    "awayScore": 3,
    "setScores": [
      {
        "home": 19,
        "away": 25
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 25,
        "away": 16
      },
      {
        "home": 8,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5723",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Christian Samir Darias Drago"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Martina Nasisi Adán",
        "dorsal": "1"
      },
      {
        "name": "Rocio Gonzalez Alvarez",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Nicoleta Filip",
        "dorsal": "3"
      },
      {
        "name": "Aroa Blanco Ossa",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Michelle Villanueva Koblyakova",
        "dorsal": "7"
      },
      {
        "name": "Jimena Román Ramirez",
        "dorsal": "8",
        "originCategory": "Infantil"
      },
      {
        "name": "Ashley Mancheno Villavicencio",
        "dorsal": "10"
      },
      {
        "name": "Atenas Garcia Soler",
        "dorsal": "12",
        "originCategory": "Infantil"
      },
      {
        "name": "Naliah Loreen Tenorio Kaluzova",
        "dorsal": "16"
      },
      {
        "name": "Milana Sanchez Dyda",
        "dorsal": "17",
        "isLibero": true
      },
      {
        "name": "Disa Shala Shala",
        "dorsal": "24"
      },
      {
        "name": "Itziar Ayala Chicon",
        "dorsal": "26"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Pilar Mohedano Royo",
        "dorsal": "2"
      },
      {
        "name": "Lola Lopez Fuentes",
        "dorsal": "3"
      },
      {
        "name": "María Martín Ramírez",
        "dorsal": "4"
      },
      {
        "name": "Sofía Recio Rosillo",
        "dorsal": "7"
      },
      {
        "name": "María Jose Gamboa Rodriguez",
        "dorsal": "8"
      },
      {
        "name": "Maria Martinez Sorlozano",
        "dorsal": "10"
      },
      {
        "name": "Daniela Aguilera Padilla",
        "dorsal": "12"
      },
      {
        "name": "Sofía Pládena Cabrera",
        "dorsal": "13",
        "isLibero": true
      },
      {
        "name": "Paula Lorenzo Martin",
        "dorsal": "16",
        "isCaptain": true
      },
      {
        "name": "Alejandra Aguilera Padilla",
        "dorsal": "26"
      },
      {
        "name": "Lasprilla.m",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Lasprilla.g",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5727",
    "teamId": "team-cf-negro",
    "round": 3,
    "homeTeamName": "CEV CADETE BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Polideportivo Municipal El Carmen (Estepona)",
    "matchDate": "2026-11-14T13:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 6
      },
      {
        "home": 24,
        "away": 26
      },
      {
        "home": 27,
        "away": 25
      },
      {
        "home": 27,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5727",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Polideportivo%20Municipal%20El%20Carmen%20Estepona",
    "locality": "Estepona",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 1,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Santiago Román Sánchez"
      }
    ],
    "homeRoster": [
      {
        "name": "Gabrielle Norgren Souza",
        "dorsal": "2"
      },
      {
        "name": "Eva Garre Delgado",
        "dorsal": "3"
      },
      {
        "name": "Daniela Moreno Ortiz",
        "dorsal": "4"
      },
      {
        "name": "Alejandra Garrido Flores",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Victoria Villalobos Martín",
        "dorsal": "7",
        "originCategory": "Infantil"
      },
      {
        "name": "Laura Crecente Fernández",
        "dorsal": "9"
      },
      {
        "name": "Helena Revuelta Guerrero",
        "dorsal": "12",
        "isLibero": true
      },
      {
        "name": "Alejandra Cornejo Santos",
        "dorsal": "17",
        "isLibero": true
      },
      {
        "name": "Melanie Gavilan Ayala",
        "dorsal": "19"
      },
      {
        "name": "Yurou Zheng",
        "dorsal": "20"
      },
      {
        "name": "Miranda Mena Arenas",
        "dorsal": "21"
      },
      {
        "name": "Alexandra Spohr Pardo",
        "dorsal": "22",
        "originCategory": "Infantil"
      },
      {
        "name": "Alba Gómez Martin",
        "dorsal": "88"
      },
      {
        "name": "Casillas",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Barreto",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Olivia Del Barrio Benková",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Rocio Gonzalez Alvarez",
        "dorsal": "2"
      },
      {
        "name": "Nicoleta Filip",
        "dorsal": "3"
      },
      {
        "name": "Aroa Blanco Ossa",
        "dorsal": "4",
        "isLibero": true
      },
      {
        "name": "Michelle Villanueva Koblyakova",
        "dorsal": "7",
        "isLibero": true
      },
      {
        "name": "Ashley Mancheno Villavicencio",
        "dorsal": "10"
      },
      {
        "name": "Candela Díaz Calvente",
        "dorsal": "12",
        "originCategory": "Infantil"
      },
      {
        "name": "Naliah Loreen Tenorio Kaluzova",
        "dorsal": "16"
      },
      {
        "name": "Disa Shala Shala",
        "dorsal": "24"
      },
      {
        "name": "Itziar Ayala Chicon",
        "dorsal": "26"
      },
      {
        "name": "Valeria Montero Cantudo",
        "dorsal": "77",
        "originCategory": "Infantil"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5731",
    "teamId": "team-cf-negro",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "FUENGIROLA CV D",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-22T12:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 25,
        "away": 17
      },
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5731",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 1,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Olivia Del Barrio Benková",
        "dorsal": "1"
      },
      {
        "name": "Rocio Gonzalez Alvarez",
        "dorsal": "2"
      },
      {
        "name": "Nicoleta Filip",
        "dorsal": "3"
      },
      {
        "name": "Aroa Blanco Ossa",
        "dorsal": "4",
        "isCaptain": true,
        "isLibero": true
      },
      {
        "name": "Michelle Villanueva Koblyakova",
        "dorsal": "7"
      },
      {
        "name": "Ashley Mancheno Villavicencio",
        "dorsal": "10"
      },
      {
        "name": "Martina Nasisi Adán",
        "dorsal": "11"
      },
      {
        "name": "Triana Barbero Farcy",
        "dorsal": "17"
      },
      {
        "name": "Disa Shala Shala",
        "dorsal": "24"
      },
      {
        "name": "Milana Sanchez Dyda",
        "dorsal": "77"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Valeria Xiomara Vasquez Torres",
        "dorsal": "1"
      },
      {
        "name": "Silvia Sofia Guillen Lopez",
        "dorsal": "2"
      },
      {
        "name": "Valentina Ema Lago Cristante",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Aroa Pozo Valenzuela",
        "dorsal": "6"
      },
      {
        "name": "Amalia Asmus Fernández",
        "dorsal": "8"
      },
      {
        "name": "Carmen Fernández Parra",
        "dorsal": "9",
        "isLibero": true
      },
      {
        "name": "Valeria Perez Rosado",
        "dorsal": "10"
      },
      {
        "name": "Daniela Colodrero Gonzalez",
        "dorsal": "11",
        "isLibero": true
      },
      {
        "name": "Julia Chacon Santos",
        "dorsal": "13"
      },
      {
        "name": "Moreno",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5735",
    "teamId": "team-cf-negro",
    "round": 5,
    "homeTeamName": "INTER PLAYAS B",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "IES JOAQUÍN LOBATO (Torre del Mar)",
    "matchDate": "2026-12-13T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 13,
        "away": 25
      },
      {
        "home": 12,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5735",
    "isFeatured": false,
    "statusText": "Finalizado",
    "locality": "Torre del Mar",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20JOAQU%C3%8DN%20LOBATO%20Torre%20del%20Mar",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sonia Pérez Pardo",
        "isTrainee": true
      },
      {
        "role": "2º Árbitro",
        "name": "Jose Antonio Cuadra Perez"
      }
    ],
    "homeRoster": [
      {
        "name": "Raquel Rivas Jiménez",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Arantxa Burgos Márquez",
        "dorsal": "9"
      },
      {
        "name": "Sol Laverdet Godoy",
        "dorsal": "10"
      },
      {
        "name": "Nora Delgado Villalba",
        "dorsal": "11"
      },
      {
        "name": "Keyla Gomez Antezana",
        "dorsal": "12"
      },
      {
        "name": "Carlota Perez Motos",
        "dorsal": "21"
      },
      {
        "name": "González",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Rocio Gonzalez Alvarez",
        "dorsal": "2"
      },
      {
        "name": "Nicoleta Filip",
        "dorsal": "3"
      },
      {
        "name": "Peri Gunduz",
        "dorsal": "4"
      },
      {
        "name": "Michelle Villanueva Koblyakova",
        "dorsal": "7"
      },
      {
        "name": "Ashley Mancheno Villavicencio",
        "dorsal": "10"
      },
      {
        "name": "Aroa Blanco Ossa",
        "dorsal": "14",
        "isCaptain": true,
        "isLibero": true
      },
      {
        "name": "Naliah Loreen Tenorio Kaluzova",
        "dorsal": "16"
      },
      {
        "name": "Itziar Ayala Chicon",
        "dorsal": "26"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5739",
    "teamId": "team-cf-negro",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "LA CORACHA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-12-19T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 12
      },
      {
        "home": 17,
        "away": 25
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5739",
    "isFeatured": false,
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 1,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucía Martín Palomino"
      }
    ],
    "homeRoster": [
      {
        "name": "Olivia Del Barrio Benková",
        "dorsal": "1"
      },
      {
        "name": "Rocio Gonzalez Alvarez",
        "dorsal": "2"
      },
      {
        "name": "Nicoleta Filip",
        "dorsal": "3"
      },
      {
        "name": "Michelle Villanueva Koblyakova",
        "dorsal": "7"
      },
      {
        "name": "Ashley Mancheno Villavicencio",
        "dorsal": "10"
      },
      {
        "name": "Martina Nasisi Adán",
        "dorsal": "11"
      },
      {
        "name": "Triana Barbero Farcy",
        "dorsal": "17"
      },
      {
        "name": "Aroa Blanco Ossa",
        "dorsal": "22",
        "isCaptain": true,
        "isLibero": true
      },
      {
        "name": "Disa Shala Shala",
        "dorsal": "24"
      },
      {
        "name": "Itziar Ayala Chicon",
        "dorsal": "26"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Rocio Blasco Angeles",
        "dorsal": "1"
      },
      {
        "name": "Judith Guiles Molina",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Noa Gomez Garcia",
        "dorsal": "7"
      },
      {
        "name": "Mila Soria Marczuk",
        "dorsal": "9"
      },
      {
        "name": "Cayetana Jimenez Vidal",
        "dorsal": "11"
      },
      {
        "name": "Ariadna Ordóñez Navarro",
        "dorsal": "13",
        "isLibero": true
      },
      {
        "name": "Marta Pérez Pérez",
        "dorsal": "22"
      },
      {
        "name": "Valeria Aroca Luque",
        "dorsal": "23"
      },
      {
        "name": "Alba Steels Horrillo",
        "dorsal": "28"
      },
      {
        "name": "Rocio Jiménez González",
        "dorsal": "73"
      },
      {
        "name": "Lucía Madera Fernández",
        "dorsal": "81",
        "isLibero": true
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-5743",
    "teamId": "team-cf-negro",
    "round": 7,
    "homeTeamName": "SOHO MALAGA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "IES CHRISTINE PICASSO – P1 (Málaga)",
    "matchDate": "2027-01-16T16:30:00.000Z",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5743",
    "isFeatured": false,
    "court": "Pista P1",
    "locality": "Málaga",
    "googleMapsUrl": "https://maps.app.goo.gl/AWprbdFyeoK5c3ZCA",
    "statusText": "Próximo"
  },
  {
    "id": "favb-5747",
    "teamId": "team-cf-negro",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "3STEVOLEY C",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5747",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5751",
    "teamId": "team-cf-negro",
    "round": 9,
    "homeTeamName": "C.V. CIUDAD DE MÁLAGA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5751",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5755",
    "teamId": "team-cf-negro",
    "round": 10,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "CEV CADETE BLANCO",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5755",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5759",
    "teamId": "team-cf-negro",
    "round": 11,
    "homeTeamName": "FUENGIROLA CV D",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5759",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5763",
    "teamId": "team-cf-negro",
    "round": 12,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "INTER PLAYAS B",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5763",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5767",
    "teamId": "team-cf-negro",
    "round": 13,
    "homeTeamName": "LA CORACHA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5767",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-5771",
    "teamId": "team-cf-negro",
    "round": 14,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "SOHO MALAGA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=5771",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3696",
    "teamId": "team-im",
    "round": 1,
    "homeTeamName": "3STEVOLEY",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "C.E.I.P TIERNO GALVÁN (Rincón de la Victoria)",
    "matchDate": "2026-10-10T16:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 17,
        "away": 25
      },
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 21,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3696",
    "isFeatured": false,
    "locality": "Rincón de la Victoria",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=C.E.I.P%20TIERNO%20GALV%C3%81N%20Rinc%C3%B3n%20de%20la%20Victoria",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sergio Marín Estrada",
        "isTrainee": true
      },
      {
        "role": "2º Árbitro",
        "name": "Marta Vegas Lopez"
      }
    ],
    "homeRoster": [
      {
        "name": "Egoi Santos Férnandez",
        "dorsal": "1"
      },
      {
        "name": "Pablo Torres Palomo",
        "dorsal": "4"
      },
      {
        "name": "Dael Redondo Marin",
        "dorsal": "8"
      },
      {
        "name": "Lucas Armada Tores",
        "dorsal": "10"
      },
      {
        "name": "Guillermo Antonio De La Rosa Millan",
        "dorsal": "20"
      },
      {
        "name": "Marco Martín Mesa",
        "dorsal": "27",
        "isCaptain": true
      },
      {
        "name": "Miguel Ángel Perea Salado",
        "dorsal": "33"
      },
      {
        "name": "Gael Moya Bajo",
        "dorsal": "40"
      },
      {
        "name": "Alvaro Solis Lopez",
        "dorsal": "88"
      }
    ],
    "awayRoster": [
      {
        "name": "Rubén Bernal Pacheco",
        "dorsal": "1"
      },
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Agustín Benítez Cañizares",
        "dorsal": "10"
      },
      {
        "name": "Thiago Perez Martinez",
        "dorsal": "11"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "77"
      },
      {
        "name": "Adrián Galán Toro",
        "dorsal": "99",
        "originCategory": "Alevín"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-3701",
    "teamId": "team-im",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "ALHAURÍN DE LA TORRE",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-16T16:30:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 8,
        "away": 25
      },
      {
        "home": 12,
        "away": 25
      },
      {
        "home": 7,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3701",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Israel Drago Figueras"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Rubén Bernal Pacheco",
        "dorsal": "1"
      },
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Agustín Benítez Cañizares",
        "dorsal": "10"
      },
      {
        "name": "Thiago Perez Martinez",
        "dorsal": "11"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "77"
      },
      {
        "name": "Adrián Galán Toro",
        "dorsal": "99",
        "originCategory": "Alevín"
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Hugo Palomo Gomez",
        "dorsal": "4"
      },
      {
        "name": "Ruifeng Di",
        "dorsal": "5"
      },
      {
        "name": "Daniel Bernal Hidalgo",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Hugo Perez De Souza",
        "dorsal": "13"
      },
      {
        "name": "Álvaro Rojas Ruiz",
        "dorsal": "41",
        "originCategory": "Alevín"
      },
      {
        "name": "Pablo Montoro Ramos",
        "dorsal": "66"
      },
      {
        "name": "Juan Jose Buzon Barquero",
        "dorsal": "77"
      },
      {
        "name": "Gustavo Miranda De Figueiredo",
        "dorsal": "88"
      },
      {
        "name": "Adrián De La Vieja Yubero",
        "dorsal": "99"
      },
      {
        "name": "Quevedo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-3706",
    "teamId": "team-im",
    "round": 3,
    "homeTeamName": "CARTAMA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-10-24T09:15:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 14
      },
      {
        "home": 25,
        "away": 16
      },
      {
        "home": 25,
        "away": 13
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3706",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sofía Del Moral Laborde",
        "isTrainee": true
      },
      {
        "role": "2º Árbitro",
        "name": "Maria Andrea Perea Espinosa"
      }
    ],
    "homeRoster": [
      {
        "name": "Julio Sánchez Bastin",
        "dorsal": "1"
      },
      {
        "name": "Erik Woods Garcia",
        "dorsal": "4"
      },
      {
        "name": "Álvaro Benítez Plaza",
        "dorsal": "8"
      },
      {
        "name": "Antonio Garcia Carrion",
        "dorsal": "9"
      },
      {
        "name": "Adam Sufiyan Javeed-sait Pagador",
        "dorsal": "10"
      },
      {
        "name": "Ivan Sanchez Alcazar",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Ángel Vargas Villodres",
        "dorsal": "12"
      },
      {
        "name": "David Lema Arévalo",
        "dorsal": "13",
        "originCategory": "Alevín"
      },
      {
        "name": "Ramon Cano Frias",
        "dorsal": "14"
      },
      {
        "name": "Jaime Fernández Román",
        "dorsal": "55"
      },
      {
        "name": "Palomo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "3"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-3711",
    "teamId": "team-im",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "COSTA DEL VOLEY",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-08T11:00:00.000Z",
    "status": "FINISHED",
    "statusText": "Finalizado",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 14,
        "away": 25
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 23,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3711",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Rodolfo Drago Ravelo"
      },
      {
        "role": "Anotador/a",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Daniel Moreno Ruiz",
        "dorsal": "3",
        "originCategory": "Alevín"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Agustín Benítez Cañizares",
        "dorsal": "10"
      },
      {
        "name": "Thiago Perez Martinez",
        "dorsal": "11"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "77"
      },
      {
        "name": "Adrián Galán Toro",
        "dorsal": "99",
        "originCategory": "Alevín"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Nacho Naranjo Jurado",
        "dorsal": "4"
      },
      {
        "name": "Martín Núñez Corona",
        "dorsal": "6"
      },
      {
        "name": "Yago Nahuel González Luque",
        "dorsal": "9"
      },
      {
        "name": "Adrian De Pedro Lorenzo",
        "dorsal": "10"
      },
      {
        "name": "Gabriel Mesa Salazar",
        "dorsal": "17",
        "originCategory": "Alevín"
      },
      {
        "name": "Martin Lorente Díaz",
        "dorsal": "18",
        "originCategory": "Alevín"
      },
      {
        "name": "Leo Sanjorge Miejimolle",
        "dorsal": "19",
        "originCategory": "Alevín"
      },
      {
        "name": "Sergio García Medina",
        "dorsal": "20",
        "isCaptain": true
      },
      {
        "name": "Juan Manuel Izquierdo Aranda",
        "dorsal": "30",
        "originCategory": "Alevín"
      },
      {
        "name": "Sergio Salas Garcia",
        "dorsal": "99"
      },
      {
        "name": "Izquierdo",
        "isStaff": true,
        "staffRole": "Médico / Fisio"
      },
      {
        "name": "Sanjorge",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3716",
    "teamId": "team-im",
    "round": 5,
    "homeTeamName": "CV PIZARRA LA FUENSANTA AZUL",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-13T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 18
      },
      {
        "home": 25,
        "away": 16
      },
      {
        "home": 27,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3716",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Martina Eleonora Paez Cortinez",
        "isTrainee": true
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ],
    "homeRoster": [
      {
        "name": "Jesus Garces Ortuño",
        "dorsal": "1"
      },
      {
        "name": "Pedro Aranda Rodríguez",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Javier Diaz Ron",
        "dorsal": "7"
      },
      {
        "name": "Jose Jerez Perez",
        "dorsal": "8"
      },
      {
        "name": "Fernando Sturla Del Rio",
        "dorsal": "10"
      },
      {
        "name": "Marcos Buzon Sanchez",
        "dorsal": "12"
      },
      {
        "name": "Pablo Gonzalez Manzano",
        "dorsal": "18"
      },
      {
        "name": "Mikel Villalba Velásquez",
        "dorsal": "23"
      },
      {
        "name": "Daniel Olmo Ruiz",
        "dorsal": "29"
      },
      {
        "name": "Hugo Camacho Tejada",
        "dorsal": "99"
      },
      {
        "name": "Sturla",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Rubén Bernal Pacheco",
        "dorsal": "1"
      },
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Agustín Benítez Cañizares",
        "dorsal": "10"
      },
      {
        "name": "Thiago Perez Martinez",
        "dorsal": "11"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "77"
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3721",
    "teamId": "team-im",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-21T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 8
      },
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 25,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3721",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ],
    "homeRoster": [
      {
        "name": "Rubén Bernal Pacheco",
        "dorsal": "1"
      },
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Thiago Perez Martinez",
        "dorsal": "11"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "77"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Miguel Garcia Fuentes",
        "dorsal": "2"
      },
      {
        "name": "Angel Rubio Macias",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Marcos Rivas Sánchez",
        "dorsal": "7"
      },
      {
        "name": "Francisco Fernandez Cotta",
        "dorsal": "10"
      },
      {
        "name": "Mario Amate Moreno",
        "dorsal": "14",
        "originCategory": "Alevín"
      },
      {
        "name": "Miguel Angel Castro Cabello",
        "dorsal": "15"
      },
      {
        "name": "Eloy Moral Alcántara",
        "dorsal": "17",
        "originCategory": "Alevín"
      },
      {
        "name": "Sturla",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3726",
    "teamId": "team-im",
    "round": 7,
    "homeTeamName": "FUENGIROLA CV",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "COMPLEJO POLIDEPORTIVO MUNICIPAL ELOLA (Fuengirola)",
    "matchDate": "2026-11-29T14:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 10
      },
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 25,
        "away": 13
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3726",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=COMPLEJO%20POLIDEPORTIVO%20MUNICIPAL%20ELOLA%20Fuengirola",
    "statusText": "Finalizado",
    "locality": "Fuengirola",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Catalina Caputto Raggi"
      },
      {
        "role": "2º Árbitro",
        "name": "Jose Antonio Cuadra Perez"
      }
    ],
    "homeScore": 3,
    "awayScore": 0,
    "homeRoster": [
      {
        "name": "Aarón Vázquez Forsman",
        "dorsal": "4"
      },
      {
        "name": "Rafael Espejo Domínguez",
        "dorsal": "5"
      },
      {
        "name": "Alejandro Agudelo Ruiz",
        "dorsal": "7"
      },
      {
        "name": "Gonzalo Ruiz Isuribehere",
        "dorsal": "8"
      },
      {
        "name": "Omar Harras Al-lal",
        "dorsal": "9"
      },
      {
        "name": "Iván Blanco Bueno",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Tomás Piwarczuk",
        "dorsal": "11"
      },
      {
        "name": "Enzo Biesiadecki Cantera",
        "dorsal": "13"
      },
      {
        "name": "Pedro Del Olmo Cumbres",
        "dorsal": "14"
      },
      {
        "name": "Piwarczuk",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Meden",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Daniel Moreno Ruiz",
        "dorsal": "3",
        "originCategory": "Alevín"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Lucas Naranjo Ventura",
        "dorsal": "10",
        "originCategory": "Alevín"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "77"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3731",
    "teamId": "team-im",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "NUEVA OLA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-12-13T19:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 25
      },
      {
        "home": 20,
        "away": 25
      },
      {
        "home": 13,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3731",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Jorge Torres Sánchez"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ],
    "homeRoster": [
      {
        "name": "Rubén Bernal Pacheco",
        "dorsal": "1"
      },
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "3"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Agustín Benítez Cañizares",
        "dorsal": "10"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Daniel Moreno Ruiz",
        "dorsal": "13",
        "originCategory": "Alevín"
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Guillermo Martín Martínez",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "David Montaño Guanoquiza",
        "dorsal": "7"
      },
      {
        "name": "Samuel García Fernández",
        "dorsal": "8"
      },
      {
        "name": "Miguel Garcia Cortes",
        "dorsal": "9"
      },
      {
        "name": "Hector Ibañez De Aldecoa Romero",
        "dorsal": "10"
      },
      {
        "name": "Ignacio Peláez Varela",
        "dorsal": "14"
      },
      {
        "name": "Ángel Sánchez Aguilar",
        "dorsal": "95"
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3736",
    "teamId": "team-im",
    "round": 9,
    "homeTeamName": "UDA BENALMADENA A",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "IES POETAS ANDALUCES (Benalmádena)",
    "matchDate": "2026-12-18T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 12,
        "away": 25
      },
      {
        "home": 25,
        "away": 21
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3736",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20POETAS%20ANDALUCES%20Benalm%C3%A1dena",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "Benalmádena",
    "homeScore": 3,
    "awayScore": 1,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucia Cuervo Cardenas"
      }
    ],
    "homeRoster": [
      {
        "name": "Leonardo Baumeister Manceras",
        "dorsal": "1"
      },
      {
        "name": "Yago Coronado Esposito",
        "dorsal": "3"
      },
      {
        "name": "Maikel Montero Cabello",
        "dorsal": "4"
      },
      {
        "name": "Oliver Ortega Surano",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Lucas Roldán Villoslada",
        "dorsal": "10"
      },
      {
        "name": "Samuel Espejo Quintana",
        "dorsal": "11"
      },
      {
        "name": "Edgar Guerrero Rufí",
        "dorsal": "12"
      },
      {
        "name": "Martín Logrosán Hernández",
        "dorsal": "13"
      },
      {
        "name": "Ulysse Settembrini",
        "dorsal": "14"
      },
      {
        "name": "Ernesto Guerrero Rufí",
        "dorsal": "19"
      },
      {
        "name": "Davide Paolo Petracchi Rotolo",
        "dorsal": "22"
      },
      {
        "name": "Anton Skirmantas Khitev",
        "dorsal": "24"
      },
      {
        "name": "Perea",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Rubén Bernal Pacheco",
        "dorsal": "1"
      },
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Pablo Martin Garcia",
        "dorsal": "8"
      },
      {
        "name": "Agustín Benítez Cañizares",
        "dorsal": "10"
      },
      {
        "name": "Martin Moncayo Pérez",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Victor Fabian Jimenez",
        "dorsal": "21"
      },
      {
        "name": "Gabriel Vidal Enriquez",
        "dorsal": "23"
      },
      {
        "name": "Lucas Naranjo Ventura",
        "dorsal": "70",
        "originCategory": "Alevín"
      },
      {
        "name": "Alexander Bauzone",
        "dorsal": "77"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-3741",
    "teamId": "team-im",
    "round": 10,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "3STEVOLEY",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3741",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3746",
    "teamId": "team-im",
    "round": 11,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3746",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3751",
    "teamId": "team-im",
    "round": 12,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CARTAMA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3751",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3756",
    "teamId": "team-im",
    "round": 13,
    "homeTeamName": "COSTA DEL VOLEY",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3756",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3761",
    "teamId": "team-im",
    "round": 14,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3761",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3766",
    "teamId": "team-im",
    "round": 15,
    "homeTeamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3766",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3771",
    "teamId": "team-im",
    "round": 16,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "FUENGIROLA CV",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3771",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3776",
    "teamId": "team-im",
    "round": 17,
    "homeTeamName": "NUEVA OLA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3776",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-3781",
    "teamId": "team-im",
    "round": 18,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "UDA BENALMADENA A",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=3781",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-4072",
    "teamId": "team-if-rojo",
    "round": 1,
    "homeTeamName": "COSTA DEL VOLEY ROSA (ORO)",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "PABELLÓN ANTONIO SERRANO LIMA – P2 (Marbella)",
    "matchDate": "2026-10-11T14:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 25,
        "away": 16
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4072",
    "isFeatured": false,
    "court": "Pista P2",
    "locality": "Marbella",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PABELL%C3%93N%20ANTONIO%20SERRANO%20LIMA%20Marbella",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Lucía Martín Palomino"
      },
      {
        "role": "2º Árbitro",
        "name": "Santiago Román Sánchez"
      }
    ],
    "homeRoster": [
      {
        "name": "Analú Mendoza Londoño",
        "dorsal": "1"
      },
      {
        "name": "Paula Flores Izquierdo",
        "dorsal": "2"
      },
      {
        "name": "Salma Boussebti Diaz",
        "dorsal": "7"
      },
      {
        "name": "Sara Martínez Ramos",
        "dorsal": "8"
      },
      {
        "name": "Vera Perez Ostrofsky",
        "dorsal": "10"
      },
      {
        "name": "Alejandra Molero Guerrero",
        "dorsal": "11"
      },
      {
        "name": "Ainara Sofia Galeano Venialgo",
        "dorsal": "14",
        "isCaptain": true
      },
      {
        "name": "Nerea González Saucedo",
        "dorsal": "15"
      },
      {
        "name": "Maryangel Carrascal Oliva",
        "dorsal": "17"
      },
      {
        "name": "Carla Arenal Rueda",
        "dorsal": "18"
      },
      {
        "name": "Olivia Sandoval Cervan",
        "dorsal": "20"
      },
      {
        "name": "Patricia Marquez Rodriguez",
        "dorsal": "22"
      },
      {
        "name": "Marta Rodríguez Nogales",
        "dorsal": "23"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Valentina Piovano Rubio",
        "dorsal": "1"
      },
      {
        "name": "Charlotte Hannah Cerda Ynoa",
        "dorsal": "4"
      },
      {
        "name": "Ángela Cerván Bernal",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6"
      },
      {
        "name": "Carla Ruano Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12"
      },
      {
        "name": "Harly Miller Soomre",
        "dorsal": "15"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16"
      },
      {
        "name": "Sara Andrades Pérez",
        "dorsal": "17"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4075",
    "teamId": "team-if-rojo",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "FORVOLEY TORREMOLINOS",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-17T14:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 3
      },
      {
        "home": 25,
        "away": 8
      },
      {
        "home": 25,
        "away": 18
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4075",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Valentina Piovano Rubio",
        "dorsal": "1"
      },
      {
        "name": "Charlotte Hannah Cerda Ynoa",
        "dorsal": "4"
      },
      {
        "name": "Ángela Cerván Bernal",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6"
      },
      {
        "name": "Carla Ruano Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12"
      },
      {
        "name": "Harly Miller Soomre",
        "dorsal": "15"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16"
      },
      {
        "name": "Sara Andrades Pérez",
        "dorsal": "17"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Blanca Carmona Copado",
        "dorsal": "2"
      },
      {
        "name": "Maëlyne Beaudet Pisar",
        "dorsal": "4"
      },
      {
        "name": "Siria Nunziata",
        "dorsal": "6"
      },
      {
        "name": "Noemi Muñoz Gamez",
        "dorsal": "9"
      },
      {
        "name": "Martina Arias Jimenez",
        "dorsal": "15",
        "isCaptain": true
      },
      {
        "name": "Bianca Espeche",
        "dorsal": "18"
      },
      {
        "name": "Nefeli De Molina Chatziandreou",
        "dorsal": "21"
      },
      {
        "name": "María López García",
        "dorsal": "98"
      },
      {
        "name": "Ana Catalina Lopez Segovia",
        "dorsal": "99"
      },
      {
        "name": "Delgado",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4077",
    "teamId": "team-if-rojo",
    "round": 3,
    "homeTeamName": "3STEVOLEY A",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "C.E.I.P TIERNO GALVÁN (Rincón de la Victoria)",
    "matchDate": "2026-10-25T11:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 2,
    "setScores": [
      {
        "home": 13,
        "away": 25
      },
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 25,
        "away": 14
      },
      {
        "home": 25,
        "away": 21
      },
      {
        "home": 15,
        "away": 9
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4077",
    "isFeatured": false,
    "locality": "Rincón de la Victoria",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=C.E.I.P%20TIERNO%20GALV%C3%81N%20Rinc%C3%B3n%20de%20la%20Victoria",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Karin Heredia Taboada"
      }
    ],
    "homeRoster": [
      {
        "name": "Noa Peña Ramos",
        "dorsal": "1"
      },
      {
        "name": "Sara Mateo Paniagua",
        "dorsal": "3"
      },
      {
        "name": "Ellie Larruscain Gunter",
        "dorsal": "4"
      },
      {
        "name": "Rania Alvarez Castillo",
        "dorsal": "6"
      },
      {
        "name": "Ariadna Gutierrez Bueno",
        "dorsal": "9"
      },
      {
        "name": "Laura Castillo López",
        "dorsal": "12"
      },
      {
        "name": "Arya López Calvo",
        "dorsal": "13"
      },
      {
        "name": "Thalia Siena Paemen Van Haelst",
        "dorsal": "14"
      },
      {
        "name": "Elisabeth Kaindl",
        "dorsal": "19"
      },
      {
        "name": "Daniela Peláez Agudo",
        "dorsal": "21",
        "isCaptain": true
      },
      {
        "name": "Isabella Schneider Redondo",
        "dorsal": "23"
      },
      {
        "name": "Valentina Hidalgo Cordoba",
        "dorsal": "28"
      },
      {
        "name": "Ayshin Dumunt Simarro",
        "dorsal": "41"
      },
      {
        "name": "Martina Lopez Guerrero",
        "dorsal": "72"
      },
      {
        "name": "Montero",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Martín",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Valentina Piovano Rubio",
        "dorsal": "1"
      },
      {
        "name": "Charlotte Hannah Cerda Ynoa",
        "dorsal": "4"
      },
      {
        "name": "Ángela Cerván Bernal",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6"
      },
      {
        "name": "Carla Ruano Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16"
      },
      {
        "name": "Sara Andrades Pérez",
        "dorsal": "17"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4079",
    "teamId": "team-if-rojo",
    "round": 4,
    "homeTeamName": "UNION MALAGUEÑA",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Ciudad Deportiva Carranque Javier Imbroda (PABELLON B) (Málaga)",
    "matchDate": "2026-11-15T11:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 9,
        "away": 25
      },
      {
        "home": 17,
        "away": 25
      },
      {
        "home": 25,
        "away": 21
      },
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 11,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4079",
    "isFeatured": false,
    "locality": "Málaga",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Ciudad%20Deportiva%20Carranque%20Javier%20Imbroda%20(PABELLON%20B)%20M%C3%A1laga",
    "statusText": "Finalizado",
    "homeScore": 2,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sergio Migueles Badillo"
      },
      {
        "role": "2º Árbitro",
        "name": "Greta Varesi"
      }
    ],
    "homeRoster": [
      {
        "name": "María Mancera Montero",
        "dorsal": "2"
      },
      {
        "name": "Victoria Martínez Reyes",
        "dorsal": "5"
      },
      {
        "name": "Manuela Mancera Montero",
        "dorsal": "7"
      },
      {
        "name": "Michelle Martínez Reyes",
        "dorsal": "8"
      },
      {
        "name": "Alejandra Casares Amaya",
        "dorsal": "9"
      },
      {
        "name": "Aleshka Karpjak González",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Alba Ballesteros Fernandez",
        "dorsal": "13"
      },
      {
        "name": "Adriana Sanchez Sanchez",
        "dorsal": "17"
      },
      {
        "name": "Laura Aguilera Salas",
        "dorsal": "20"
      },
      {
        "name": "Lucía Reboul Márquez",
        "dorsal": "23"
      },
      {
        "name": "Santamaria",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Valentina Piovano Rubio",
        "dorsal": "1"
      },
      {
        "name": "Charlotte Hannah Cerda Ynoa",
        "dorsal": "4"
      },
      {
        "name": "Ángela Cerván Bernal",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6"
      },
      {
        "name": "Carla Ruano Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Carmen Menacho Rosas",
        "dorsal": "11"
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16"
      },
      {
        "name": "Sara Andrades Pérez",
        "dorsal": "17"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4083",
    "teamId": "team-if-rojo",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "CARTAMA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-22T10:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 11,
        "away": 25
      },
      {
        "home": 9,
        "away": 25
      },
      {
        "home": 14,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4083",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Valentina Piovano Rubio",
        "dorsal": "1"
      },
      {
        "name": "Charlotte Hannah Cerda Ynoa",
        "dorsal": "4"
      },
      {
        "name": "Ángela Cerván Bernal",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6"
      },
      {
        "name": "Carla Ruano Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12"
      },
      {
        "name": "Harly Miller Soomre",
        "dorsal": "15"
      },
      {
        "name": "Sara Andrades Pérez",
        "dorsal": "17"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Lara Garcia Morillo",
        "dorsal": "3"
      },
      {
        "name": "Alejandra Lopez Santiago",
        "dorsal": "9"
      },
      {
        "name": "Maria Maldonado Oliva",
        "dorsal": "10"
      },
      {
        "name": "María Gutiérrez Camerlynck",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Candela Medina Garrido",
        "dorsal": "13"
      },
      {
        "name": "Valentina Rosas Celis",
        "dorsal": "14"
      },
      {
        "name": "Blanca Martín Ramírez",
        "dorsal": "22"
      },
      {
        "name": "Chloe Bujor Martinez",
        "dorsal": "28"
      },
      {
        "name": "Jimena Cordero González",
        "dorsal": "31"
      },
      {
        "name": "Daniela Serrano Barbero",
        "dorsal": "99"
      },
      {
        "name": "Campos",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4087",
    "teamId": "team-if-rojo",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "COSTA DEL VOLEY ROSA (ORO)",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-29T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 23,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4087",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ],
    "homeScore": 0,
    "awayScore": 3,
    "homeRoster": [
      {
        "name": "Charlotte Hannah Cerda Ynoa",
        "dorsal": "4"
      },
      {
        "name": "Ángela Cerván Bernal",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6"
      },
      {
        "name": "Carla Ruano Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Carmen Menacho Rosas",
        "dorsal": "11"
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12"
      },
      {
        "name": "Harly Miller Soomre",
        "dorsal": "15"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16"
      },
      {
        "name": "Sara Andrades Pérez",
        "dorsal": "17"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Analú Mendoza Londoño",
        "dorsal": "1"
      },
      {
        "name": "Vera Perez Ostrofsky",
        "dorsal": "5"
      },
      {
        "name": "Salma Boussebti Diaz",
        "dorsal": "7"
      },
      {
        "name": "Maryangel Carrascal Oliva",
        "dorsal": "9"
      },
      {
        "name": "Sara Martínez Ramos",
        "dorsal": "10"
      },
      {
        "name": "Alejandra Molero Guerrero",
        "dorsal": "11"
      },
      {
        "name": "Ainara Sofia Galeano Venialgo",
        "dorsal": "14",
        "isCaptain": true
      },
      {
        "name": "Nerea González Saucedo",
        "dorsal": "15"
      },
      {
        "name": "Carla Arenal Rueda",
        "dorsal": "18"
      },
      {
        "name": "Olivia Sandoval Cervan",
        "dorsal": "20"
      },
      {
        "name": "Patricia Marquez Rodriguez",
        "dorsal": "22"
      },
      {
        "name": "Marta Rodríguez Nogales",
        "dorsal": "23"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4090",
    "teamId": "team-if-rojo",
    "round": 7,
    "homeTeamName": "FORVOLEY TORREMOLINOS",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "PABELLÓN JAVIER IMBRODA (Torremolinos)",
    "matchDate": "2026-12-13T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 12,
        "away": 25
      },
      {
        "home": 15,
        "away": 25
      },
      {
        "home": 14,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4090",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PABELL%C3%93N%20JAVIER%20IMBRODA%20Torremolinos",
    "statusText": "Finalizado",
    "locality": "Torremolinos",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Cristina Marquez Quijada"
      }
    ],
    "homeRoster": [
      {
        "name": "Blanca Carmona Copado",
        "dorsal": "2"
      },
      {
        "name": "Maëlyne Beaudet Pisar",
        "dorsal": "4"
      },
      {
        "name": "Siria Nunziata",
        "dorsal": "6"
      },
      {
        "name": "Noemi Muñoz Gamez",
        "dorsal": "9"
      },
      {
        "name": "Bianca Espeche",
        "dorsal": "10"
      },
      {
        "name": "Eva Galacho Oliva",
        "dorsal": "14"
      },
      {
        "name": "Martina Arias Jimenez",
        "dorsal": "15",
        "isCaptain": true
      },
      {
        "name": "Beatriz Martín González",
        "dorsal": "16"
      },
      {
        "name": "Érika Jiménez Jiménez",
        "dorsal": "19"
      },
      {
        "name": "Cayetana Jerez Martinez",
        "dorsal": "20"
      },
      {
        "name": "Bajer",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Delgado",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Charlotte Hannah Cerda Ynoa",
        "dorsal": "4"
      },
      {
        "name": "Ángela Cerván Bernal",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6"
      },
      {
        "name": "Valentina Sabbatucci Cortes",
        "dorsal": "8"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12"
      },
      {
        "name": "Harly Miller Soomre",
        "dorsal": "15"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16"
      },
      {
        "name": "Sara Andrades Pérez",
        "dorsal": "17"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4092",
    "teamId": "team-if-rojo",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "3STEVOLEY A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-12-19T13:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 18,
        "away": 25
      },
      {
        "home": 11,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4092",
    "isFeatured": false,
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Valentina Piovano Rubio",
        "dorsal": "1"
      },
      {
        "name": "Charlotte Hannah Cerda Ynoa",
        "dorsal": "4"
      },
      {
        "name": "Ángela Cerván Bernal",
        "dorsal": "5"
      },
      {
        "name": "Zayra Ortega Gomez",
        "dorsal": "6"
      },
      {
        "name": "Carla Ruano Ruiz",
        "dorsal": "8"
      },
      {
        "name": "Daniela Romero Oña",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Carmen Menacho Rosas",
        "dorsal": "11"
      },
      {
        "name": "Nira González Pérez",
        "dorsal": "12"
      },
      {
        "name": "Harly Miller Soomre",
        "dorsal": "15"
      },
      {
        "name": "Chloe Hannah Cerda Ynoa",
        "dorsal": "16"
      },
      {
        "name": "Sara Andrades Pérez",
        "dorsal": "17"
      },
      {
        "name": "Valentina Sabbatucci Cortes",
        "dorsal": "18"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sara Mateo Paniagua",
        "dorsal": "3"
      },
      {
        "name": "Ellie Larruscain Gunter",
        "dorsal": "4"
      },
      {
        "name": "Valentina Hidalgo Cordoba",
        "dorsal": "6"
      },
      {
        "name": "Martina Lopez Guerrero",
        "dorsal": "7"
      },
      {
        "name": "Ariadna Gutierrez Bueno",
        "dorsal": "8"
      },
      {
        "name": "Daniela Peláez Agudo",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "Arya López Calvo",
        "dorsal": "13"
      },
      {
        "name": "Rania Alvarez Castillo",
        "dorsal": "18"
      },
      {
        "name": "Thalia Siena Paemen Van Haelst",
        "dorsal": "19"
      },
      {
        "name": "Isabella Schneider Redondo",
        "dorsal": "20"
      },
      {
        "name": "Angoloti",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Montero",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Martín",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4094",
    "teamId": "team-if-rojo",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "UNION MALAGUEÑA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4094",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-4098",
    "teamId": "team-if-rojo",
    "round": 10,
    "homeTeamName": "CARTAMA",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4098",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-4100",
    "teamId": "team-if-negro",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "FUENGIROLA CV A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-10T14:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 3,
    "setScores": [
      {
        "home": 10,
        "away": 25
      },
      {
        "home": 14,
        "away": 25
      },
      {
        "home": 15,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4100",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ],
    "homeRoster": [
      {
        "name": "Atenas Garcia Soler",
        "dorsal": "2"
      },
      {
        "name": "Celia Mena Dominguez",
        "dorsal": "3"
      },
      {
        "name": "Nora Pareja Beriguete",
        "dorsal": "4"
      },
      {
        "name": "Valeria Montero Cantudo",
        "dorsal": "7"
      },
      {
        "name": "Jimena Román Ramirez",
        "dorsal": "8"
      },
      {
        "name": "Camila Noemi Sanabria Cañete",
        "dorsal": "9"
      },
      {
        "name": "Julia Trujillo Ruiz",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Valeria Nuñez Iglesias",
        "dorsal": "15"
      },
      {
        "name": "Alba Casado Redondo",
        "dorsal": "18"
      },
      {
        "name": "Paula Hernandez Alvarez",
        "dorsal": "25"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Matilda Lamberti Franzetti",
        "dorsal": "1"
      },
      {
        "name": "Cala Castilla Mateos",
        "dorsal": "3"
      },
      {
        "name": "Alba Jiménez Vega",
        "dorsal": "4"
      },
      {
        "name": "Arianna Baroni Wilson",
        "dorsal": "6"
      },
      {
        "name": "Yasmine Boujara",
        "dorsal": "8"
      },
      {
        "name": "Noa Rey Ruiz",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Valentina Mendez Celikel",
        "dorsal": "12"
      },
      {
        "name": "Nikoleta Valle Eykova",
        "dorsal": "13"
      },
      {
        "name": "Valeria Sanchez Drozdovska",
        "dorsal": "14"
      },
      {
        "name": "Valeria Muñoz Diaz",
        "dorsal": "17"
      },
      {
        "name": "Patricia Rodriguez Ortega",
        "dorsal": "18"
      },
      {
        "name": "Manuela Fernandez Zulueta",
        "dorsal": "71"
      },
      {
        "name": "Gil",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4103",
    "teamId": "team-if-negro",
    "round": 2,
    "homeTeamName": "UDA BENALMADENA A",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "IES POETAS ANDALUCES (Benalmádena)",
    "matchDate": "2026-10-17T14:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 2,
    "setScores": [
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 15,
        "away": 25
      },
      {
        "home": 25,
        "away": 20
      },
      {
        "home": 13,
        "away": 25
      },
      {
        "home": 15,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4103",
    "isFeatured": false,
    "locality": "Benalmádena",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20POETAS%20ANDALUCES%20Benalm%C3%A1dena",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Joaquin Etienne Vilte"
      },
      {
        "role": "Anotador/a",
        "name": "Julia Aguilera Pardo"
      }
    ],
    "homeRoster": [
      {
        "name": "Regina Ruano Guerra",
        "dorsal": "2"
      },
      {
        "name": "Alejandra Esteban Avisbal",
        "dorsal": "6"
      },
      {
        "name": "Elija Vaitkeviciute Vaitkeviciute",
        "dorsal": "11"
      },
      {
        "name": "Miryam Jimenez Sancho",
        "dorsal": "32"
      },
      {
        "name": "Jamaica Isabella Zabaleta Chavez",
        "dorsal": "33"
      },
      {
        "name": "Alba Carrasco Herrera",
        "dorsal": "34"
      },
      {
        "name": "Marta Piedrabuena Molina",
        "dorsal": "35"
      },
      {
        "name": "Noa Pérez Laureano",
        "dorsal": "36"
      },
      {
        "name": "Alfonsina Jaime Herrera",
        "dorsal": "45",
        "isCaptain": true
      },
      {
        "name": "Lucia Hernandez Naharro",
        "dorsal": "52"
      },
      {
        "name": "Mar Cabrera Fourniert",
        "dorsal": "77"
      },
      {
        "name": "Emma Rodriguez De Tembleque Romero",
        "dorsal": "98"
      },
      {
        "name": "De Marco",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Celia Mena Dominguez",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Nora Pareja Beriguete",
        "dorsal": "4"
      },
      {
        "name": "Daryna Maslova Maslov",
        "dorsal": "6"
      },
      {
        "name": "Valeria Montero Cantudo",
        "dorsal": "7"
      },
      {
        "name": "Jimena Román Ramirez",
        "dorsal": "8"
      },
      {
        "name": "Camila Noemi Sanabria Cañete",
        "dorsal": "9"
      },
      {
        "name": "Julia Trujillo Ruiz",
        "dorsal": "10"
      },
      {
        "name": "Candela Díaz Calvente",
        "dorsal": "12"
      },
      {
        "name": "Valeria Nuñez Iglesias",
        "dorsal": "15"
      },
      {
        "name": "Alba Casado Redondo",
        "dorsal": "18"
      },
      {
        "name": "Paula Hernandez Alvarez",
        "dorsal": "25"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4105",
    "teamId": "team-if-negro",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-10-24T08:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 1,
    "awayScore": 3,
    "setScores": [
      {
        "home": 22,
        "away": 25
      },
      {
        "home": 26,
        "away": 24
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 13,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4105",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Christian Samir Darias Drago",
        "isTrainee": true
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ],
    "homeRoster": [
      {
        "name": "Atenas Garcia Soler",
        "dorsal": "2"
      },
      {
        "name": "Celia Mena Dominguez",
        "dorsal": "3"
      },
      {
        "name": "Nora Pareja Beriguete",
        "dorsal": "4"
      },
      {
        "name": "Daryna Maslova Maslov",
        "dorsal": "6"
      },
      {
        "name": "Valeria Montero Cantudo",
        "dorsal": "7"
      },
      {
        "name": "Jimena Román Ramirez",
        "dorsal": "8"
      },
      {
        "name": "Camila Noemi Sanabria Cañete",
        "dorsal": "9"
      },
      {
        "name": "Julia Trujillo Ruiz",
        "dorsal": "10"
      },
      {
        "name": "Candela Díaz Calvente",
        "dorsal": "12",
        "isCaptain": true
      },
      {
        "name": "Valeria Nuñez Iglesias",
        "dorsal": "15"
      },
      {
        "name": "Alba Casado Redondo",
        "dorsal": "18"
      },
      {
        "name": "Paula Hernandez Alvarez",
        "dorsal": "25"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Maria Marin Muñoz",
        "dorsal": "5",
        "isCaptain": true
      },
      {
        "name": "Ana De Oliveira Garcia",
        "dorsal": "6"
      },
      {
        "name": "Daniela Benitez Olivero",
        "dorsal": "7"
      },
      {
        "name": "Celia Chevalier Aranda",
        "dorsal": "10"
      },
      {
        "name": "Martina Florido Sanchez",
        "dorsal": "15"
      },
      {
        "name": "Marina Padilla Franco",
        "dorsal": "17"
      },
      {
        "name": "Marietta García Benítez",
        "dorsal": "19"
      },
      {
        "name": "Ambar Galán Dolabella",
        "dorsal": "27"
      },
      {
        "name": "Ainhoa Sánchez Fuentes",
        "dorsal": "60"
      },
      {
        "name": "Dominguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Marín",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-4106",
    "teamId": "team-if-negro",
    "round": 4,
    "homeTeamName": "MIJAS VOLEY AZUL",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "PABELLÓN CUBIERTO DE LA CALA – P2 (La Cala de Mijas)",
    "matchDate": "2026-11-15T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 22
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4106",
    "isFeatured": false,
    "court": "Pista P2",
    "locality": "La Cala de Mijas",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=PABELL%C3%93N%20CUBIERTO%20DE%20LA%20CALA%20La%20Cala%20de%20Mijas",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Lucía Martín Palomino"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Adriana Martín Palomino",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Victoria De Groot Lozano",
        "dorsal": "4"
      },
      {
        "name": "Emma Martí Ramos",
        "dorsal": "6"
      },
      {
        "name": "Sofia Rojas Fiestas",
        "dorsal": "8"
      },
      {
        "name": "Darya Lisouskaya",
        "dorsal": "11"
      },
      {
        "name": "Diarra Diop Thiam",
        "dorsal": "13"
      },
      {
        "name": "Sara Kerzazi Martin",
        "dorsal": "14"
      },
      {
        "name": "Anna Alexandra Kjellsson",
        "dorsal": "15"
      },
      {
        "name": "Ana Batista Dominguez",
        "dorsal": "17"
      },
      {
        "name": "Naia Sanchez González",
        "dorsal": "21"
      },
      {
        "name": "Pérez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Atenas Garcia Soler",
        "dorsal": "2"
      },
      {
        "name": "Celia Mena Dominguez",
        "dorsal": "3"
      },
      {
        "name": "Nora Pareja Beriguete",
        "dorsal": "4"
      },
      {
        "name": "Daryna Maslova Maslov",
        "dorsal": "6"
      },
      {
        "name": "Valeria Montero Cantudo",
        "dorsal": "7"
      },
      {
        "name": "Jimena Román Ramirez",
        "dorsal": "8"
      },
      {
        "name": "Camila Noemi Sanabria Cañete",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "Julia Trujillo Ruiz",
        "dorsal": "10"
      },
      {
        "name": "Candela Díaz Calvente",
        "dorsal": "12"
      },
      {
        "name": "Valeria Nuñez Iglesias",
        "dorsal": "15"
      },
      {
        "name": "Alba Casado Redondo",
        "dorsal": "18"
      },
      {
        "name": "Paula Hernandez Alvarez",
        "dorsal": "25"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4110",
    "teamId": "team-if-negro",
    "round": 6,
    "homeTeamName": "FUENGIROLA CV A",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "COMPLEJO POLIDEPORTIVO MUNICIPAL ELOLA (Fuengirola)",
    "matchDate": "2026-11-28T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 16
      },
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 23,
        "away": 25
      },
      {
        "home": 25,
        "away": 19
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4110",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=COMPLEJO%20POLIDEPORTIVO%20MUNICIPAL%20ELOLA%20Fuengirola",
    "statusText": "Finalizado",
    "locality": "Fuengirola",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucia Cuervo Cardenas"
      }
    ],
    "homeRoster": [
      {
        "name": "Matilda Lamberti Franzetti",
        "dorsal": "1"
      },
      {
        "name": "Noa Rey Ruiz",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Cala Castilla Mateos",
        "dorsal": "3"
      },
      {
        "name": "Valentina Mendez Celikel",
        "dorsal": "4"
      },
      {
        "name": "Arianna Baroni Wilson",
        "dorsal": "5"
      },
      {
        "name": "Manuela Fernandez Zulueta",
        "dorsal": "6"
      },
      {
        "name": "Alba Jiménez Vega",
        "dorsal": "7"
      },
      {
        "name": "Patricia Rodriguez Ortega",
        "dorsal": "8"
      },
      {
        "name": "Valeria Sanchez Drozdovska",
        "dorsal": "9"
      },
      {
        "name": "Yasmine Boujara",
        "dorsal": "10"
      },
      {
        "name": "Valeria Muñoz Diaz",
        "dorsal": "11"
      },
      {
        "name": "Martina Ripamonti",
        "dorsal": "12"
      },
      {
        "name": "Nikoleta Valle Eykova",
        "dorsal": "13"
      },
      {
        "name": "Gil",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Atenas Garcia Soler",
        "dorsal": "2"
      },
      {
        "name": "Celia Mena Dominguez",
        "dorsal": "3"
      },
      {
        "name": "Nora Pareja Beriguete",
        "dorsal": "4"
      },
      {
        "name": "Valeria Montero Cantudo",
        "dorsal": "7"
      },
      {
        "name": "Jimena Román Ramirez",
        "dorsal": "8"
      },
      {
        "name": "Camila Noemi Sanabria Cañete",
        "dorsal": "9"
      },
      {
        "name": "Julia Trujillo Ruiz",
        "dorsal": "10"
      },
      {
        "name": "Candela Díaz Calvente",
        "dorsal": "12"
      },
      {
        "name": "Valeria Nuñez Iglesias",
        "dorsal": "15",
        "isCaptain": true
      },
      {
        "name": "Paula Hernandez Alvarez",
        "dorsal": "25"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "homeScore": 3,
    "awayScore": 1
  },
  {
    "id": "favb-4113",
    "teamId": "team-if-negro",
    "round": 7,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "UDA BENALMADENA A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-18T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 21,
        "away": 25
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 25,
        "away": 16
      },
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 15,
        "away": 9
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4113",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 3,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Atenas Garcia Soler",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Celia Mena Dominguez",
        "dorsal": "3"
      },
      {
        "name": "Nora Pareja Beriguete",
        "dorsal": "4"
      },
      {
        "name": "Daryna Maslova Maslov",
        "dorsal": "6"
      },
      {
        "name": "Valeria Montero Cantudo",
        "dorsal": "7"
      },
      {
        "name": "Jimena Román Ramirez",
        "dorsal": "8"
      },
      {
        "name": "Camila Noemi Sanabria Cañete",
        "dorsal": "9"
      },
      {
        "name": "Julia Trujillo Ruiz",
        "dorsal": "10"
      },
      {
        "name": "Candela Díaz Calvente",
        "dorsal": "12"
      },
      {
        "name": "Valeria Nuñez Iglesias",
        "dorsal": "15"
      },
      {
        "name": "Alba Casado Redondo",
        "dorsal": "18"
      },
      {
        "name": "Paula Hernandez Alvarez",
        "dorsal": "25"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sofia Kazántseva",
        "dorsal": "16"
      },
      {
        "name": "Noa Pérez Laureano",
        "dorsal": "26"
      },
      {
        "name": "Miryam Jimenez Sancho",
        "dorsal": "32"
      },
      {
        "name": "Alba Carrasco Herrera",
        "dorsal": "34"
      },
      {
        "name": "Alfonsina Jaime Herrera",
        "dorsal": "45",
        "isCaptain": true
      },
      {
        "name": "Lucia Hernandez Naharro",
        "dorsal": "52"
      },
      {
        "name": "Martina Luque Grandoso",
        "dorsal": "56"
      },
      {
        "name": "Emma Rodriguez De Tembleque Romero",
        "dorsal": "59"
      },
      {
        "name": "Mar Cabrera Fourniert",
        "dorsal": "77"
      },
      {
        "name": "Alejandra Esteban Avisbal",
        "dorsal": "91"
      },
      {
        "name": "Cañas",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4115",
    "teamId": "team-if-negro",
    "round": 8,
    "homeTeamName": "CV PIZARRA LA FUENSANTA AZUL",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-12-19T10:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 12
      },
      {
        "home": 25,
        "away": 21
      },
      {
        "home": 25,
        "away": 23
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4115",
    "isFeatured": false,
    "statusText": "Finalizado",
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Hugo González Ramos"
      }
    ],
    "homeRoster": [
      {
        "name": "Maria Marin Muñoz",
        "dorsal": "5",
        "isCaptain": true
      },
      {
        "name": "Ana De Oliveira Garcia",
        "dorsal": "6"
      },
      {
        "name": "Daniela Benitez Olivero",
        "dorsal": "7"
      },
      {
        "name": "Celia Chevalier Aranda",
        "dorsal": "10"
      },
      {
        "name": "Ambar Galán Dolabella",
        "dorsal": "12"
      },
      {
        "name": "Martina Florido Sanchez",
        "dorsal": "15"
      },
      {
        "name": "Marina Padilla Franco",
        "dorsal": "17"
      },
      {
        "name": "Marietta García Benítez",
        "dorsal": "19"
      },
      {
        "name": "Ainhoa Sánchez Fuentes",
        "dorsal": "60"
      },
      {
        "name": "Dominguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Marín",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Atenas Garcia Soler",
        "dorsal": "2"
      },
      {
        "name": "Celia Mena Dominguez",
        "dorsal": "3"
      },
      {
        "name": "Nora Pareja Beriguete",
        "dorsal": "4"
      },
      {
        "name": "Daryna Maslova Maslov",
        "dorsal": "6"
      },
      {
        "name": "Valeria Montero Cantudo",
        "dorsal": "7"
      },
      {
        "name": "Jimena Román Ramirez",
        "dorsal": "8"
      },
      {
        "name": "Camila Noemi Sanabria Cañete",
        "dorsal": "9"
      },
      {
        "name": "Julia Trujillo Ruiz",
        "dorsal": "10"
      },
      {
        "name": "Candela Díaz Calvente",
        "dorsal": "12"
      },
      {
        "name": "Valeria Nuñez Iglesias",
        "dorsal": "15",
        "isCaptain": true
      },
      {
        "name": "Alba Casado Redondo",
        "dorsal": "18"
      },
      {
        "name": "Paula Hernandez Alvarez",
        "dorsal": "21"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-4116",
    "teamId": "team-if-negro",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "MIJAS VOLEY AZUL",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=4116",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7424",
    "teamId": "team-if-blanco",
    "round": 1,
    "homeTeamName": "AD ASUNCIÓN",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "COLEGIO DE LA ASUNCIÓN – Central (Málaga)",
    "matchDate": "2026-10-24T11:30:00.000Z",
    "status": "FINISHED",
    "homeScore": 3,
    "awayScore": 0,
    "setScores": [
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 25,
        "away": 11
      },
      {
        "home": 25,
        "away": 12
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7424",
    "isFeatured": false,
    "court": "Pista Central",
    "locality": "Málaga",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=COLEGIO%20DE%20LA%20ASUNCI%C3%93N%20M%C3%A1laga",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Mauricio Dorian Kevin Roca Martinez"
      }
    ],
    "homeRoster": [
      {
        "name": "Milena Ruiz Garcia",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Olivia Garcia González",
        "dorsal": "4"
      },
      {
        "name": "Carla Garcia Arroyo",
        "dorsal": "9"
      },
      {
        "name": "Inara Casasola Acero",
        "dorsal": "11"
      },
      {
        "name": "Carla Casasola Acero",
        "dorsal": "14"
      },
      {
        "name": "Maria Murillo De La Puerta",
        "dorsal": "16"
      },
      {
        "name": "Adr Gira Gale",
        "dorsal": "17"
      },
      {
        "name": "Elena Núñez Escribano",
        "dorsal": "18"
      },
      {
        "name": "Noelia Vela Coca",
        "dorsal": "20"
      },
      {
        "name": "Cabra",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Karla Guerrerro San Emeterio",
        "dorsal": "2",
        "originCategory": "Alevín"
      },
      {
        "name": "Julieta Vidal De Leon",
        "dorsal": "3"
      },
      {
        "name": "Daniela Gonzalez Ortega",
        "dorsal": "4",
        "originCategory": "Alevín"
      },
      {
        "name": "Sara Muñoz El Haj",
        "dorsal": "5"
      },
      {
        "name": "Selena Naranjo Ventura",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Martina De La Medica Sánchez",
        "dorsal": "9"
      },
      {
        "name": "Marta Robles Ciobotaru",
        "dorsal": "11"
      },
      {
        "name": "Daniela Naranjo Navarro",
        "dorsal": "13"
      },
      {
        "name": "Ana Martin Sanchez",
        "dorsal": "20"
      },
      {
        "name": "Vega Vazquez Bautista",
        "dorsal": "75",
        "originCategory": "Alevín"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-7432",
    "teamId": "team-if-blanco",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "INTER PLAYAS",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-15T10:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 25,
        "away": 23
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7432",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 1,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Christian Samir Darias Drago"
      },
      {
        "role": "2º Árbitro",
        "name": "Santiago Román Sánchez"
      }
    ],
    "homeRoster": [
      {
        "name": "Julieta Vidal De Leon",
        "dorsal": "3"
      },
      {
        "name": "Lola Barker Lorenzo",
        "dorsal": "4"
      },
      {
        "name": "Sara Muñoz El Haj",
        "dorsal": "5"
      },
      {
        "name": "Selena Naranjo Ventura",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Elia Díaz Calvente",
        "dorsal": "8",
        "originCategory": "Alevín"
      },
      {
        "name": "Andrea López Esteban",
        "dorsal": "9"
      },
      {
        "name": "Marta Robles Ciobotaru",
        "dorsal": "11"
      },
      {
        "name": "Daniela Naranjo Navarro",
        "dorsal": "13"
      },
      {
        "name": "Mara Haro Gonzalez",
        "dorsal": "16",
        "originCategory": "Alevín"
      },
      {
        "name": "Martina De La Medica Sánchez",
        "dorsal": "19"
      },
      {
        "name": "Ana Martin Sanchez",
        "dorsal": "20"
      },
      {
        "name": "Naiara Gil Martos",
        "dorsal": "21",
        "originCategory": "Alevín"
      },
      {
        "name": "Vera Moliner Delgado",
        "dorsal": "22"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Martina Arroyo Pardo",
        "dorsal": "1"
      },
      {
        "name": "Valentina Assandri",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Emma Lara Bustamante",
        "dorsal": "3"
      },
      {
        "name": "Elena Martin Perez",
        "dorsal": "4"
      },
      {
        "name": "Lucia Hidalgo Mata",
        "dorsal": "5"
      },
      {
        "name": "Valentina Giménez Mangini",
        "dorsal": "6"
      },
      {
        "name": "Alisson Angelina Mora Rueda",
        "dorsal": "7"
      },
      {
        "name": "Martina Victoria Fernandez De Vicente",
        "dorsal": "10"
      },
      {
        "name": "Anja Alise Manzewitsch Budetta",
        "dorsal": "11"
      },
      {
        "name": "Xulia Iglesias Martín",
        "dorsal": "17"
      },
      {
        "name": "Sánchez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7437",
    "teamId": "team-if-blanco",
    "round": 4,
    "homeTeamName": "EMV ALH.GRANDE",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL ALHAURIN EL GRANDE (Alhaurín el Grande)",
    "matchDate": "2026-11-21T09:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 16,
        "away": 25
      },
      {
        "home": 20,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7437",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20ALHAURIN%20EL%20GRANDE%20Alhaur%C3%ADn%20el%20Grande",
    "statusText": "Finalizado",
    "locality": "Alhaurín el Grande",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lidia García Gómez"
      }
    ],
    "homeRoster": [
      {
        "name": "Diana Alexandra Saavedra López",
        "dorsal": "1"
      },
      {
        "name": "Alondra Massiel Vasquez Palomino",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Valentina Carrasco Cortes",
        "dorsal": "6",
        "originCategory": "Alevín"
      },
      {
        "name": "Lucía Sanchez Medina",
        "dorsal": "7",
        "originCategory": "Alevín"
      },
      {
        "name": "Rufina Navarro Jurado",
        "dorsal": "11"
      },
      {
        "name": "Samira Serrano Jiménez",
        "dorsal": "13"
      },
      {
        "name": "Valeria Fernandez Trabalon",
        "dorsal": "14"
      },
      {
        "name": "Mia Echeverry Ochoa",
        "dorsal": "18"
      },
      {
        "name": "Julia Villasana Romero",
        "dorsal": "24"
      },
      {
        "name": "Romina Yamilex Andrade Vaca",
        "dorsal": "27"
      },
      {
        "name": "Luna Bustos Suarez",
        "dorsal": "60"
      },
      {
        "name": "Adriana García García",
        "dorsal": "84",
        "originCategory": "Alevín"
      },
      {
        "name": "Manzanares",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Julieta Vidal De Leon",
        "dorsal": "3"
      },
      {
        "name": "Lola Barker Lorenzo",
        "dorsal": "4"
      },
      {
        "name": "Sara Muñoz El Haj",
        "dorsal": "5"
      },
      {
        "name": "Selena Naranjo Ventura",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Andrea López Esteban",
        "dorsal": "9"
      },
      {
        "name": "Marta Robles Ciobotaru",
        "dorsal": "11"
      },
      {
        "name": "Daniela Naranjo Navarro",
        "dorsal": "13"
      },
      {
        "name": "Arwa Tonon Kaddouri",
        "dorsal": "17"
      },
      {
        "name": "Martina De La Medica Sánchez",
        "dorsal": "19"
      },
      {
        "name": "Ana Martin Sanchez",
        "dorsal": "20"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7442",
    "teamId": "team-if-blanco",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "CLUB NERJA ATLETISMO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-28T09:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 26,
        "away": 28
      },
      {
        "home": 13,
        "away": 25
      },
      {
        "home": 16,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7442",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Christian Samir Darias Drago"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Julieta Vidal De Leon",
        "dorsal": "3"
      },
      {
        "name": "Lola Barker Lorenzo",
        "dorsal": "4"
      },
      {
        "name": "Sara Muñoz El Haj",
        "dorsal": "5"
      },
      {
        "name": "Selena Naranjo Ventura",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Andrea López Esteban",
        "dorsal": "9"
      },
      {
        "name": "Marta Robles Ciobotaru",
        "dorsal": "11"
      },
      {
        "name": "Daniela Naranjo Navarro",
        "dorsal": "13"
      },
      {
        "name": "Martina De La Medica Sánchez",
        "dorsal": "19"
      },
      {
        "name": "Ana Martin Sanchez",
        "dorsal": "20"
      },
      {
        "name": "Vera Moliner Delgado",
        "dorsal": "22"
      },
      {
        "name": "Arwa Tonon Kaddouri",
        "dorsal": "71"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Carolina Ibañez Trujillo",
        "dorsal": "1",
        "originCategory": "Alevín"
      },
      {
        "name": "Daniela Franco Escobar",
        "dorsal": "3"
      },
      {
        "name": "Mariangel Zambrano Usuga",
        "dorsal": "4"
      },
      {
        "name": "Inés Moutard Vigneron",
        "dorsal": "5"
      },
      {
        "name": "Ines López Gómez",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Sara Isabel Guerrero Tourick",
        "dorsal": "8"
      },
      {
        "name": "Gabriela Savickaite Cerezo",
        "dorsal": "10"
      },
      {
        "name": "Laura Moreno Pérez",
        "dorsal": "11"
      },
      {
        "name": "Iratí Carrasco Sanguino",
        "dorsal": "12"
      },
      {
        "name": "Leire Gámez Redondo",
        "dorsal": "13"
      },
      {
        "name": "Ines Acosta Arrabal",
        "dorsal": "14"
      },
      {
        "name": "Armijo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7447",
    "teamId": "team-if-blanco",
    "round": 6,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "IES HUERTA ALTA (Alhaurín de la Torre)",
    "matchDate": "2026-12-11T18:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 12
      },
      {
        "home": 25,
        "away": 13
      },
      {
        "home": 25,
        "away": 16
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7447",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=IES%20HUERTA%20ALTA%20Alhaur%C3%ADn%20de%20la%20Torre",
    "statusText": "Finalizado",
    "locality": "Alhaurín de la Torre",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Cristina Marquez Quijada"
      },
      {
        "role": "Anotador/a",
        "name": "Jorge Torres Sánchez"
      }
    ],
    "homeRoster": [
      {
        "name": "Ana Cantero Bono",
        "dorsal": "4"
      },
      {
        "name": "Martina Gonzalez Urbano",
        "dorsal": "5"
      },
      {
        "name": "Julia Gámez Cant",
        "dorsal": "6"
      },
      {
        "name": "Noa Sanchez Sanchez",
        "dorsal": "7"
      },
      {
        "name": "Zahira Abdelkader Nuñez",
        "dorsal": "13",
        "isCaptain": true
      },
      {
        "name": "Paula García Rosa",
        "dorsal": "14"
      },
      {
        "name": "Martina Navarro Gonzalez",
        "dorsal": "15"
      },
      {
        "name": "Veronika Marunchak",
        "dorsal": "19"
      },
      {
        "name": "Laura Oliver Frecha",
        "dorsal": "22"
      },
      {
        "name": "Clara Vega Tirado",
        "dorsal": "24"
      },
      {
        "name": "Rocio Jimenez Gracia",
        "dorsal": "34"
      },
      {
        "name": "Olazabal",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Julieta Vidal De Leon",
        "dorsal": "3"
      },
      {
        "name": "Lola Barker Lorenzo",
        "dorsal": "4",
        "isCaptain": true
      },
      {
        "name": "Martina De La Medica Sánchez",
        "dorsal": "9"
      },
      {
        "name": "Arwa Tonon Kaddouri",
        "dorsal": "11"
      },
      {
        "name": "Daniela Naranjo Navarro",
        "dorsal": "13"
      },
      {
        "name": "Andrea López Esteban",
        "dorsal": "19"
      },
      {
        "name": "Ana Martin Sanchez",
        "dorsal": "20"
      },
      {
        "name": "Vera Moliner Delgado",
        "dorsal": "22"
      },
      {
        "name": "Marta Robles Ciobotaru",
        "dorsal": "71"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7451",
    "teamId": "team-if-blanco",
    "round": 7,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "LA VEGA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7451",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7454",
    "teamId": "team-if-blanco",
    "round": 8,
    "homeTeamName": "CEV INFANTIL BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7454",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7457",
    "teamId": "team-if-blanco",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7457",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7460",
    "teamId": "team-if-blanco",
    "round": 10,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "AD ASUNCIÓN",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7460",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7468",
    "teamId": "team-if-blanco",
    "round": 12,
    "homeTeamName": "INTER PLAYAS",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7468",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7473",
    "teamId": "team-if-blanco",
    "round": 13,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "EMV ALH.GRANDE",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7473",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7478",
    "teamId": "team-if-blanco",
    "round": 14,
    "homeTeamName": "CLUB NERJA ATLETISMO",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7478",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7483",
    "teamId": "team-if-blanco",
    "round": 15,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "ALHAURÍN DE LA TORRE",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7483",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7487",
    "teamId": "team-if-blanco",
    "round": 16,
    "homeTeamName": "LA VEGA",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7487",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7490",
    "teamId": "team-if-blanco",
    "round": 17,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "CEV INFANTIL BLANCO",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7490",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7493",
    "teamId": "team-if-blanco",
    "round": 18,
    "homeTeamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7493",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7356",
    "teamId": "team-if-gris",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "3STEVOLEY B",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-11-07T09:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 1,
    "awayScore": 3,
    "setScores": [
      {
        "home": 17,
        "away": 25
      },
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 17,
        "away": 25
      },
      {
        "home": 24,
        "away": 26
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7356",
    "isFeatured": false,
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Christian Samir Darias Drago"
      },
      {
        "role": "Anotador/a",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Noah Alcantara Agenjo",
        "dorsal": "1",
        "originCategory": "Alevín"
      },
      {
        "name": "Samira Ailen Sanabria Cañete",
        "dorsal": "3",
        "originCategory": "Alevín"
      },
      {
        "name": "Helena De Lope Moraga",
        "dorsal": "6",
        "originCategory": "Alevín"
      },
      {
        "name": "Sofia Muñoz Fernandez",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Alba Lucía Escalona Vivaldi",
        "dorsal": "15"
      },
      {
        "name": "Cayetana Jurado Guzman",
        "dorsal": "22"
      },
      {
        "name": "Anna Buetto Domanova",
        "dorsal": "24"
      },
      {
        "name": "Martina Morrison Vergara",
        "dorsal": "25"
      },
      {
        "name": "Pilar Megens Marin",
        "dorsal": "27"
      },
      {
        "name": "Adriana Herrera Pérez",
        "dorsal": "71"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Carlos Alberto Alcántara González",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Paula Serrano Vertedor",
        "dorsal": "5"
      },
      {
        "name": "Solomiia Korol",
        "dorsal": "7"
      },
      {
        "name": "Marina Jiménez González",
        "dorsal": "10"
      },
      {
        "name": "Celia Martin Bernal",
        "dorsal": "11"
      },
      {
        "name": "Mia Cionti Molina",
        "dorsal": "13"
      },
      {
        "name": "Lola Lasheras Diaz",
        "dorsal": "14",
        "isCaptain": true
      },
      {
        "name": "Lucia Barrionuevo Rodriguez",
        "dorsal": "17"
      },
      {
        "name": "Elsa Watson Mata",
        "dorsal": "18"
      },
      {
        "name": "Marina Hernández Lara",
        "dorsal": "20"
      },
      {
        "name": "Carla Bermúdez Ocete",
        "dorsal": "24"
      },
      {
        "name": "Valentina Seijo Ruiz",
        "dorsal": "27"
      },
      {
        "name": "Lucia San Roman Moreno",
        "dorsal": "28"
      },
      {
        "name": "Noa Rio Lara",
        "dorsal": "77"
      },
      {
        "name": "Haro",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado"
  },
  {
    "id": "favb-7361",
    "teamId": "team-if-gris",
    "round": 3,
    "homeTeamName": "FUENGIROLA CV B",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "COMPLEJO POLIDEPORTIVO MUNICIPAL ELOLA (Fuengirola)",
    "matchDate": "2026-11-14T16:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 16
      },
      {
        "home": 25,
        "away": 16
      },
      {
        "home": 25,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7361",
    "isFeatured": false,
    "locality": "Fuengirola",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=COMPLEJO%20POLIDEPORTIVO%20MUNICIPAL%20ELOLA%20Fuengirola",
    "statusText": "Finalizado",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Joaquin Etienne Vilte"
      },
      {
        "role": "Anotador/a",
        "name": "Iris Justicia Casado"
      }
    ],
    "homeRoster": [
      {
        "name": "Angely Martinez Quiceno",
        "dorsal": "1"
      },
      {
        "name": "Alicia Beunza",
        "dorsal": "2"
      },
      {
        "name": "Martina Pérez Smith",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Daniela Sanchez Vilas",
        "dorsal": "4"
      },
      {
        "name": "Lola Muniz",
        "dorsal": "5"
      },
      {
        "name": "Mar Manzano Ildefonso",
        "dorsal": "6"
      },
      {
        "name": "Nouran Ouyachou Belhadi",
        "dorsal": "8"
      },
      {
        "name": "Luciana Molina Giraldo",
        "dorsal": "9"
      },
      {
        "name": "Emma Molina Pekkonen",
        "dorsal": "10"
      },
      {
        "name": "Mariola Curiel López",
        "dorsal": "11"
      },
      {
        "name": "Marina García Gutiérrez",
        "dorsal": "12"
      },
      {
        "name": "Marta Castellanos Alvarez",
        "dorsal": "13"
      },
      {
        "name": "Isabella Guzman Cadenas",
        "dorsal": "14"
      },
      {
        "name": "Ata",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Samira Ailen Sanabria Cañete",
        "dorsal": "3",
        "originCategory": "Alevín"
      },
      {
        "name": "Ainara Gutierrez Naranjo",
        "dorsal": "5"
      },
      {
        "name": "Helena De Lope Moraga",
        "dorsal": "6",
        "originCategory": "Alevín"
      },
      {
        "name": "Cayetana Jurado Guzman",
        "dorsal": "7"
      },
      {
        "name": "India Boccherini Sanchez",
        "dorsal": "8"
      },
      {
        "name": "Sofia Muñoz Fernandez",
        "dorsal": "11"
      },
      {
        "name": "Alba Lucía Escalona Vivaldi",
        "dorsal": "15",
        "isCaptain": true
      },
      {
        "name": "Anna Buetto Domanova",
        "dorsal": "24"
      },
      {
        "name": "Martina Morrison Vergara",
        "dorsal": "25"
      },
      {
        "name": "Pilar Megens Marin",
        "dorsal": "27"
      },
      {
        "name": "Sofia Luque Moreno",
        "dorsal": "28",
        "originCategory": "Alevín"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7366",
    "teamId": "team-if-gris",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "MIJAS VOLEY BLANCO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P2 (San Pedro de Alcántara)",
    "matchDate": "2026-11-22T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 12,
        "away": 25
      },
      {
        "home": 19,
        "away": 25
      },
      {
        "home": 15,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7366",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P2",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeRoster": [
      {
        "name": "Noah Alcantara Agenjo",
        "dorsal": "1",
        "originCategory": "Alevín"
      },
      {
        "name": "Ainara Gutierrez Naranjo",
        "dorsal": "5"
      },
      {
        "name": "Helena De Lope Moraga",
        "dorsal": "6",
        "originCategory": "Alevín"
      },
      {
        "name": "Cayetana Jurado Guzman",
        "dorsal": "7"
      },
      {
        "name": "India Boccherini Sanchez",
        "dorsal": "8"
      },
      {
        "name": "Adriana Herrera Pérez",
        "dorsal": "11"
      },
      {
        "name": "Alba Lucía Escalona Vivaldi",
        "dorsal": "15"
      },
      {
        "name": "Anna Buetto Domanova",
        "dorsal": "24"
      },
      {
        "name": "Martina Morrison Vergara",
        "dorsal": "25"
      },
      {
        "name": "Pilar Megens Marin",
        "dorsal": "27",
        "isCaptain": true
      },
      {
        "name": "Lola Valle Maese",
        "dorsal": "28",
        "originCategory": "Alevín"
      },
      {
        "name": "Sofia Muñoz Fernandez",
        "dorsal": "71"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Carlos Alberto Alcántara González",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Macarena Arroyo Delgado",
        "dorsal": "4"
      },
      {
        "name": "Delfina Guinter",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Emilia Ponce Figliozzi",
        "dorsal": "9"
      },
      {
        "name": "Natalia Navarro Navarro",
        "dorsal": "12"
      },
      {
        "name": "Martina Quelle Tejada",
        "dorsal": "14"
      },
      {
        "name": "Valeria Castillo Azuaga",
        "dorsal": "15"
      },
      {
        "name": "Martina Tello Jimenez",
        "dorsal": "16"
      },
      {
        "name": "Maria Luisa Dominguez Fernandez",
        "dorsal": "19"
      },
      {
        "name": "Martina Raimundo García",
        "dorsal": "20"
      },
      {
        "name": "Jessica Vilain Stepanikova",
        "dorsal": "23"
      },
      {
        "name": "Carla Sanguino Garcia",
        "dorsal": "26"
      },
      {
        "name": "Gutiérrez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7371",
    "teamId": "team-if-gris",
    "round": 5,
    "homeTeamName": "UDA BENALMADENA B",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE ARROYO DE LA MIEL (Benalmádena)",
    "matchDate": "2026-11-29T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 15
      },
      {
        "home": 25,
        "away": 23
      },
      {
        "home": 25,
        "away": 16
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7371",
    "isFeatured": false,
    "locality": "Benalmádena",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20ARROYO%20DE%20LA%20MIEL%20Benalm%C3%A1dena",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "1º Árbitro",
        "name": "Sofía Del Moral Laborde"
      },
      {
        "role": "Anotador/a",
        "name": "Hugo González Ramos"
      }
    ],
    "homeScore": 3,
    "awayScore": 0,
    "homeRoster": [
      {
        "name": "Alma Muñoz Trujillo",
        "dorsal": "3"
      },
      {
        "name": "Catalina López De Marco",
        "dorsal": "10"
      },
      {
        "name": "Ainara De Luque Guerrero",
        "dorsal": "16"
      },
      {
        "name": "Ema Pacheco Padron",
        "dorsal": "20",
        "isCaptain": true
      },
      {
        "name": "Valeria Rodríguez Pérez",
        "dorsal": "22"
      },
      {
        "name": "Bianca Abete Ferreyra",
        "dorsal": "23"
      },
      {
        "name": "Gala Ruiz Martinez",
        "dorsal": "27"
      },
      {
        "name": "Martina Rodriguez Ramirez",
        "dorsal": "35"
      },
      {
        "name": "Diana Aleksanyan",
        "dorsal": "40"
      },
      {
        "name": "Sofia Navoni",
        "dorsal": "43"
      },
      {
        "name": "Chloe Pérez Laureano",
        "dorsal": "44"
      },
      {
        "name": "Emma Camaño Bianchi",
        "dorsal": "56"
      },
      {
        "name": "Cañas",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "De Marco",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Noah Alcantara Agenjo",
        "dorsal": "1",
        "originCategory": "Alevín"
      },
      {
        "name": "Ainara Gutierrez Naranjo",
        "dorsal": "5",
        "isCaptain": true
      },
      {
        "name": "Cayetana Jurado Guzman",
        "dorsal": "7"
      },
      {
        "name": "Sofia Muñoz Fernandez",
        "dorsal": "11"
      },
      {
        "name": "Adriana Moreno Rivas",
        "dorsal": "15",
        "originCategory": "Alevín"
      },
      {
        "name": "Adriana Herrera Pérez",
        "dorsal": "17"
      },
      {
        "name": "Anna Buetto Domanova",
        "dorsal": "24"
      },
      {
        "name": "Sofia Luque Moreno",
        "dorsal": "28",
        "originCategory": "Alevín"
      },
      {
        "name": "Carlos Alberto Alcántara González",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7375",
    "teamId": "team-if-gris",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "COSTA DEL VOLEY NEGRO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO – P3 (San Pedro de Alcántara)",
    "matchDate": "2026-12-12T15:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 7,
        "away": 25
      },
      {
        "home": 13,
        "away": 25
      },
      {
        "home": 10,
        "away": 25
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7375",
    "isFeatured": false,
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "court": "Pista P3",
    "locality": "San Pedro de Alcántara",
    "homeScore": 0,
    "awayScore": 3,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Ainara Gutierrez Naranjo",
        "dorsal": "5"
      },
      {
        "name": "Cayetana Jurado Guzman",
        "dorsal": "7"
      },
      {
        "name": "Sofia Muñoz Fernandez",
        "dorsal": "11"
      },
      {
        "name": "Alba Lucía Escalona Vivaldi",
        "dorsal": "15"
      },
      {
        "name": "Anna Buetto Domanova",
        "dorsal": "24"
      },
      {
        "name": "Martina Morrison Vergara",
        "dorsal": "25",
        "isCaptain": true
      },
      {
        "name": "Pilar Megens Marin",
        "dorsal": "27"
      },
      {
        "name": "Adriana Herrera Pérez",
        "dorsal": "71"
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Martina Lucia Pereira Torres",
        "dorsal": "1"
      },
      {
        "name": "Zoe Ferraro",
        "dorsal": "7"
      },
      {
        "name": "Lucía Peral Callado",
        "dorsal": "9"
      },
      {
        "name": "Sara Casado Vilchez",
        "dorsal": "10"
      },
      {
        "name": "Victoria Lonych Krishtaf",
        "dorsal": "11"
      },
      {
        "name": "Maria Jose Vasquez Valdes",
        "dorsal": "14"
      },
      {
        "name": "Álex Párraga Sánchez",
        "dorsal": "20"
      },
      {
        "name": "Valery Velez Diaz",
        "dorsal": "24"
      },
      {
        "name": "Carmen Salas Teutsch",
        "dorsal": "27",
        "isCaptain": true
      },
      {
        "name": "Shannon Kelly Contreras",
        "dorsal": "34"
      },
      {
        "name": "Pérez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7378",
    "teamId": "team-if-gris",
    "round": 7,
    "homeTeamName": "EMV ALHAURIN EL GRANDE ROJO",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL ALHAURIN EL GRANDE (Alhaurín el Grande)",
    "matchDate": "2026-12-20T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 25,
        "away": 6
      },
      {
        "home": 25,
        "away": 19
      },
      {
        "home": 25,
        "away": 9
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7378",
    "isFeatured": false,
    "statusText": "Finalizado",
    "locality": "Alhaurín el Grande",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20ALHAURIN%20EL%20GRANDE%20Alhaur%C3%ADn%20el%20Grande",
    "homeScore": 3,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeRoster": [
      {
        "name": "Aymara Andrade Vaca",
        "dorsal": "1"
      },
      {
        "name": "Carmen Roa Guerrero",
        "dorsal": "3"
      },
      {
        "name": "Carolina Ordoñez Moldovan",
        "dorsal": "4"
      },
      {
        "name": "Sofía Serrano Jiménez",
        "dorsal": "5"
      },
      {
        "name": "Alejandra Arjona Pérez",
        "dorsal": "7"
      },
      {
        "name": "Anna Maria Bustos Benavides",
        "dorsal": "8"
      },
      {
        "name": "Naomi Ebube Martine Navarro",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "Naima Heredia Garcia",
        "dorsal": "10"
      },
      {
        "name": "Paula Fuentes Tirado",
        "dorsal": "11"
      },
      {
        "name": "Blanca Madrid Otero",
        "dorsal": "12"
      },
      {
        "name": "Martín",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Noah Alcantara Agenjo",
        "dorsal": "1",
        "originCategory": "Alevín"
      },
      {
        "name": "Samira Ailen Sanabria Cañete",
        "dorsal": "3",
        "originCategory": "Alevín"
      },
      {
        "name": "Ainara Gutierrez Naranjo",
        "dorsal": "5"
      },
      {
        "name": "Helena De Lope Moraga",
        "dorsal": "6",
        "originCategory": "Alevín"
      },
      {
        "name": "Ana Valle Maese",
        "dorsal": "14",
        "originCategory": "Alevín"
      },
      {
        "name": "Adriana Moreno Rivas",
        "dorsal": "15",
        "originCategory": "Alevín"
      },
      {
        "name": "Anna Buetto Domanova",
        "dorsal": "24",
        "isCaptain": true
      },
      {
        "name": "Lola Valle Maese",
        "dorsal": "25",
        "originCategory": "Alevín"
      },
      {
        "name": "Sofia Luque Moreno",
        "dorsal": "28",
        "originCategory": "Alevín"
      },
      {
        "name": "Carlos Alberto Alcántara González",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-7381",
    "teamId": "team-if-gris",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "CEV INFANTIL NEGRO",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7381",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true,
    "homeRoster": [
      {
        "name": "Noah Alcantara Agenjo",
        "dorsal": "1",
        "originCategory": "Alevín"
      },
      {
        "name": "Samira Ailen Sanabria Cañete",
        "dorsal": "3",
        "originCategory": "Alevín"
      },
      {
        "name": "Ainara Gutierrez Naranjo",
        "dorsal": "5"
      },
      {
        "name": "Helena De Lope Moraga",
        "dorsal": "6",
        "originCategory": "Alevín"
      },
      {
        "name": "Ana Valle Maese",
        "dorsal": "14",
        "originCategory": "Alevín"
      },
      {
        "name": "Adriana Moreno Rivas",
        "dorsal": "15",
        "originCategory": "Alevín"
      },
      {
        "name": "Anna Buetto Domanova",
        "dorsal": "24",
        "isCaptain": true
      },
      {
        "name": "Lola Valle Maese",
        "dorsal": "25",
        "originCategory": "Alevín"
      },
      {
        "name": "Sofia Luque Moreno",
        "dorsal": "28",
        "originCategory": "Alevín"
      }
    ]
  },
  {
    "id": "favb-7384",
    "teamId": "team-if-gris",
    "round": 9,
    "homeTeamName": "NUEVA OLA",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7384",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7392",
    "teamId": "team-if-gris",
    "round": 11,
    "homeTeamName": "3STEVOLEY B",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7392",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7397",
    "teamId": "team-if-gris",
    "round": 12,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "FUENGIROLA CV B",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7397",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7402",
    "teamId": "team-if-gris",
    "round": 13,
    "homeTeamName": "MIJAS VOLEY BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7402",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7407",
    "teamId": "team-if-gris",
    "round": 14,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "UDA BENALMADENA B",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7407",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7411",
    "teamId": "team-if-gris",
    "round": 15,
    "homeTeamName": "COSTA DEL VOLEY NEGRO",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7411",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7414",
    "teamId": "team-if-gris",
    "round": 16,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "EMV ALHAURIN EL GRANDE ROJO",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7414",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7417",
    "teamId": "team-if-gris",
    "round": 17,
    "homeTeamName": "CEV INFANTIL NEGRO",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7417",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-7420",
    "teamId": "team-if-gris",
    "round": 18,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "NUEVA OLA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=7420",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11633",
    "teamId": "team-am-rojo",
    "round": 1,
    "homeTeamName": "3STEVOLEY A",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T15:00:00.000Z",
    "status": "FINISHED",
    "homeScore": 0,
    "awayScore": 2,
    "setScores": [
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 6,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11633",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Iris Justicia Casado"
      }
    ]
  },
  {
    "id": "favb-11634",
    "teamId": "team-am-negro",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "3STEVOLEY B",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T15:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 7
      },
      {
        "home": 15,
        "away": 0
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11634",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "homeRoster": [
      {
        "name": "Jim Chandler Labiano Razo",
        "dorsal": "1"
      },
      {
        "name": "Ignacio Lamas Fernandez Villamor",
        "dorsal": "5"
      },
      {
        "name": "Lucas Mcminn",
        "dorsal": "7"
      },
      {
        "name": "Cayetano Campuzano Gomez",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "Leon Gamboa Perez-pla",
        "dorsal": "10"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Alonso Rosa Baixauli",
        "dorsal": "1"
      },
      {
        "name": "Enzo Camero Aragon",
        "dorsal": "2"
      },
      {
        "name": "Fabio Robles Arjona",
        "dorsal": "3"
      },
      {
        "name": "Guillermo Iglesias Flores",
        "dorsal": "4"
      },
      {
        "name": "Marcos García Haro",
        "dorsal": "5"
      },
      {
        "name": "Rafael Rosa Baixauli",
        "dorsal": "6"
      },
      {
        "name": "Sergio Aragón Sarria",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Llorente",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Daniel Menéndez Valiente"
      }
    ]
  },
  {
    "id": "favb-11638",
    "teamId": "team-am-rojo",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "3STEVOLEY B",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T16:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 7
      },
      {
        "home": 15,
        "away": 2
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11638",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "homeRoster": [
      {
        "name": "Antonio Garcia Gonzalez",
        "dorsal": "2"
      },
      {
        "name": "Daniel Moreno Ruiz",
        "dorsal": "3",
        "isCaptain": true
      },
      {
        "name": "Lucas Naranjo Ventura",
        "dorsal": "10"
      },
      {
        "name": "Franny Garcia Drago",
        "dorsal": "13"
      },
      {
        "name": "Mario Torres Vazquez",
        "dorsal": "15"
      },
      {
        "name": "Adrián Galán Toro",
        "dorsal": "99"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Alonso Rosa Baixauli",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Enzo Camero Aragon",
        "dorsal": "2"
      },
      {
        "name": "Fabio Robles Arjona",
        "dorsal": "3"
      },
      {
        "name": "Guillermo Iglesias Flores",
        "dorsal": "4"
      },
      {
        "name": "Marcos García Haro",
        "dorsal": "5"
      },
      {
        "name": "Rafael Rosa Baixauli",
        "dorsal": "6"
      },
      {
        "name": "Sergio Aragón Sarria",
        "dorsal": "7"
      },
      {
        "name": "Angoloti",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Daniel Menéndez Valiente"
      }
    ]
  },
  {
    "id": "favb-11640",
    "teamId": "team-am-negro",
    "round": 2,
    "homeTeamName": "CARTAMA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 3
      },
      {
        "home": 15,
        "away": 8
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11640",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Iris Justicia Casado"
      }
    ]
  },
  {
    "id": "favb-11643",
    "teamId": "team-am-rojo",
    "round": 3,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 10,
        "away": 15
      },
      {
        "home": 2,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11643",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "homeScore": 0,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Iris Justicia Casado"
      }
    ]
  },
  {
    "id": "favb-11646",
    "teamId": "team-am-negro",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T18:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 15,
        "away": 17
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11646",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "homeScore": 0,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Daniel Menéndez Valiente"
      }
    ]
  },
  {
    "id": "favb-11648",
    "teamId": "team-am-rojo",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "CARTAMA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-19T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 10
      },
      {
        "home": 16,
        "away": 14
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11648",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ]
  },
  {
    "id": "favb-11652",
    "teamId": "team-am-negro",
    "round": 4,
    "homeTeamName": "UNION MALAGUEÑA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-19T09:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 12
      },
      {
        "home": 15,
        "away": 12
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11652",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ]
  },
  {
    "id": "favb-11653",
    "teamId": "team-am-rojo",
    "round": 5,
    "homeTeamName": "COSTA DEL VOLEY",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-19T10:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 6
      },
      {
        "home": 11,
        "away": 15
      },
      {
        "home": 10,
        "away": 8
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11653",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 2,
    "awayScore": 1,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ]
  },
  {
    "id": "favb-11657",
    "teamId": "team-am-negro",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "3STEVOLEY A",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-19T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 13
      },
      {
        "home": 5,
        "away": 15
      },
      {
        "home": 4,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11657",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 1,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ]
  },
  {
    "id": "favb-11658",
    "teamId": "team-am-rojo",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-19T11:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 6
      },
      {
        "home": 18,
        "away": 16
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11658",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ]
  },
  {
    "id": "favb-11661",
    "teamId": "team-am-negro",
    "round": 6,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-19T12:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 11
      },
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 5,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11661",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 1,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Israel Drago Figueras"
      }
    ]
  },
  {
    "id": "favb-11663",
    "teamId": "team-am-rojo",
    "round": 7,
    "homeTeamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11663",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11665",
    "teamId": "team-am-negro",
    "round": 7,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "COSTA DEL VOLEY",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11665",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11668",
    "teamId": "team-am-rojo",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "UNION MALAGUEÑA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11668",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11669",
    "teamId": "team-am-negro",
    "round": 8,
    "homeTeamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11669",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11673",
    "teamId": "team-am-negro",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11673",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11680",
    "teamId": "team-af-rojo",
    "round": 1,
    "homeTeamName": "COSTA DEL VOLEY BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T09:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 10
      },
      {
        "home": 9,
        "away": 15
      },
      {
        "home": 3,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11680",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "homeScore": 1,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Sergio Marín Estrada"
      }
    ]
  },
  {
    "id": "favb-11681",
    "teamId": "team-af-negro",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "COSTA DEL VOLEY ROSA",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T09:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 7,
        "away": 15
      },
      {
        "home": 9,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11681",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Jose Pablo Vargas Fernandez"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11686",
    "teamId": "team-af-rojo",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "FUENGIROLA CV",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 17
      },
      {
        "home": 15,
        "away": 10
      },
      {
        "home": 5,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11686",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "homeScore": 1,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Sergio Marín Estrada"
      }
    ]
  },
  {
    "id": "favb-11687",
    "teamId": "team-af-negro",
    "round": 2,
    "homeTeamName": "NUEVA OLA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 5,
        "away": 15
      },
      {
        "home": 3,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11687",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Jose Pablo Vargas Fernandez"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11692",
    "teamId": "team-af-negro",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-12-20T15:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 10,
        "away": 15
      },
      {
        "home": 8,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11692",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Mauricio Dorian Kevin Roca Martinez"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11696",
    "teamId": "team-af-negro",
    "round": 4,
    "homeTeamName": "3STEVOLEY",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-12-20T16:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 13,
        "away": 15
      },
      {
        "home": 10,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11696",
    "isFeatured": false,
    "locality": "Cártama",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "homeScore": 0,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Mauricio Dorian Kevin Roca Martinez"
      }
    ]
  },
  {
    "id": "favb-11697",
    "teamId": "team-af-rojo",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-12-20T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 13
      },
      {
        "home": 5,
        "away": 15
      },
      {
        "home": 3,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11697",
    "isFeatured": false,
    "locality": "Cártama",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "homeScore": 1,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucía Raquel Mata Béjar"
      }
    ]
  },
  {
    "id": "favb-11700",
    "teamId": "team-af-negro",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "COSTA DEL VOLEY BLANCO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-12-20T17:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 12
      },
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 10,
        "away": 6
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11700",
    "isFeatured": false,
    "locality": "Cártama",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "homeScore": 2,
    "awayScore": 1,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Mauricio Dorian Kevin Roca Martinez"
      }
    ]
  },
  {
    "id": "favb-11701",
    "teamId": "team-af-rojo",
    "round": 5,
    "homeTeamName": "CARTAMA",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-12-20T18:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 11
      },
      {
        "home": 15,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11701",
    "isFeatured": false,
    "locality": "Cártama",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucía Raquel Mata Béjar"
      }
    ]
  },
  {
    "id": "favb-11704",
    "teamId": "team-af-negro",
    "round": 6,
    "homeTeamName": "FUENGIROLA CV",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11704",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11705",
    "teamId": "team-af-rojo",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "COSTA DEL VOLEY ROSA",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11705",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11708",
    "teamId": "team-af-negro",
    "round": 7,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA MORADO",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11708",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11709",
    "teamId": "team-af-rojo",
    "round": 7,
    "homeTeamName": "NUEVA OLA",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11709",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11713",
    "teamId": "team-af-rojo",
    "round": 8,
    "homeTeamName": "CV PIZARRA LA FUENSANTA MORADO",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11713",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11714",
    "teamId": "team-af-negro",
    "round": 8,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11714",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11719",
    "teamId": "team-af-rojo",
    "round": 9,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "3STEVOLEY",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11719",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11720",
    "teamId": "team-af-negro",
    "round": 9,
    "homeTeamName": "CARTAMA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11720",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11723",
    "teamId": "team-af-verde",
    "round": 1,
    "homeTeamName": "AD ASUNCIÓN",
    "awayTeamName": "VOLEIBOL SAN PEDRO VERDE",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 17,
        "away": 15
      },
      {
        "home": 15,
        "away": 6
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11723",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Avril Montes Leiva"
      }
    ],
    "homeScore": 2,
    "awayScore": 0,
    "homeRoster": [
      {
        "name": "Marta Mendoza Moreno",
        "dorsal": "2"
      },
      {
        "name": "Paula Parody Solano",
        "dorsal": "3"
      },
      {
        "name": "Triana Mendoza Gallardo",
        "dorsal": "5"
      },
      {
        "name": "Lucía Gómez Molina",
        "dorsal": "9"
      },
      {
        "name": "Mónica Schiaffino Cívico",
        "dorsal": "12"
      },
      {
        "name": "Blanca Murillo De La Puerta",
        "dorsal": "16",
        "isCaptain": true
      },
      {
        "name": "Lola Núñez Escribano",
        "dorsal": "18"
      },
      {
        "name": "Irene Calles Callejon",
        "dorsal": "22"
      },
      {
        "name": "Arizon",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-11724",
    "teamId": "team-af-rosa",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROSA",
    "awayTeamName": "CEV ALEVIN",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 6,
        "away": 15
      },
      {
        "home": 13,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11724",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucía Martín Palomino"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11725",
    "teamId": "team-af-azul",
    "round": 1,
    "homeTeamName": "COSTA DEL VOLEY NEGRO",
    "awayTeamName": "VOLEIBOL SAN PEDRO AZUL",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T09:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 9
      },
      {
        "home": 15,
        "away": 0
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11725",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Avril Montes Leiva"
      }
    ],
    "homeScore": 2,
    "awayScore": 0
  },
  {
    "id": "favb-11727",
    "teamId": "team-af-verde",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO VERDE",
    "awayTeamName": "CEV ALEVIN",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T10:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 11
      },
      {
        "home": 9,
        "away": 15
      },
      {
        "home": 4,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11727",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Avril Montes Leiva"
      }
    ],
    "homeScore": 1,
    "awayScore": 2
  },
  {
    "id": "favb-11729",
    "teamId": "team-af-rosa",
    "round": 2,
    "homeTeamName": "EMV ALHAURIN EL GRANDE",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROSA",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T10:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 5
      },
      {
        "home": 16,
        "away": 14
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11729",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Avril Montes Leiva"
      }
    ],
    "homeScore": 2,
    "awayScore": 0
  },
  {
    "id": "favb-11730",
    "teamId": "team-af-azul",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO AZUL",
    "awayTeamName": "MIJAS VOLEY AZUL",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T10:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 10,
        "away": 15
      },
      {
        "home": 9,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11730",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucía Martín Palomino"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11731",
    "teamId": "team-af-verde",
    "round": 3,
    "homeTeamName": "COSTA DEL VOLEY NEGRO",
    "awayTeamName": "VOLEIBOL SAN PEDRO VERDE",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 6
      },
      {
        "home": 15,
        "away": 12
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11731",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Avril Montes Leiva"
      }
    ],
    "homeScore": 2,
    "awayScore": 0
  },
  {
    "id": "favb-11734",
    "teamId": "team-af-rosa",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROSA",
    "awayTeamName": "VOLEIBOL SAN PEDRO AZUL",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T15:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 12
      },
      {
        "home": 10,
        "away": 15
      },
      {
        "home": 8,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11734",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeScore": 1,
    "awayScore": 2
  },
  {
    "id": "favb-11735",
    "teamId": "team-af-verde",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO VERDE",
    "awayTeamName": "EMV ALHAURIN EL GRANDE",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T15:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 8
      },
      {
        "home": 4,
        "away": 15
      },
      {
        "home": 5,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11735",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeScore": 1,
    "awayScore": 2
  },
  {
    "id": "favb-11737",
    "teamId": "team-af-azul",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO AZUL",
    "awayTeamName": "CEV ALEVIN",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T16:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 5,
        "away": 15
      },
      {
        "home": 13,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11737",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11738",
    "teamId": "team-af-rosa",
    "round": 4,
    "homeTeamName": "AD ASUNCIÓN",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROSA",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T16:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 9
      },
      {
        "home": 15,
        "away": 13
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11738",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Santiago Román Sánchez"
      }
    ],
    "homeRoster": [
      {
        "name": "Marta Mendoza Moreno",
        "dorsal": "2",
        "isCaptain": true
      },
      {
        "name": "Paula Parody Solano",
        "dorsal": "3"
      },
      {
        "name": "Triana Mendoza Gallardo",
        "dorsal": "5"
      },
      {
        "name": "Lucía Gómez Molina",
        "dorsal": "9"
      },
      {
        "name": "Mónica Schiaffino Cívico",
        "dorsal": "12"
      },
      {
        "name": "Blanca Murillo De La Puerta",
        "dorsal": "16"
      },
      {
        "name": "Lola Núñez Escribano",
        "dorsal": "18"
      },
      {
        "name": "Cabra",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "homeScore": 2,
    "awayScore": 0,
    "awayRoster": [
      {
        "name": "Estrella Macías Chaves",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Julia Del Carmen Marín Radu",
        "dorsal": "2"
      },
      {
        "name": "Valeria Alfayate Castellanos",
        "dorsal": "3"
      },
      {
        "name": "Leah Walker",
        "dorsal": "4"
      },
      {
        "name": "Nadeau",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-11739",
    "teamId": "team-af-verde",
    "round": 5,
    "homeTeamName": "MIJAS VOLEY AZUL",
    "awayTeamName": "VOLEIBOL SAN PEDRO VERDE",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T16:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 8
      },
      {
        "home": 16,
        "away": 14
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11739",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ]
  },
  {
    "id": "favb-11740",
    "teamId": "team-af-azul",
    "round": 5,
    "homeTeamName": "EMV ALHAURIN EL GRANDE",
    "awayTeamName": "VOLEIBOL SAN PEDRO AZUL",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 8,
        "away": 15
      },
      {
        "home": 15,
        "away": 12
      },
      {
        "home": 10,
        "away": 8
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11740",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 2,
    "awayScore": 1,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Santiago Román Sánchez"
      }
    ],
    "awayRoster": [
      {
        "name": "Nadira Garcia Arenas",
        "dorsal": "1"
      },
      {
        "name": "Alexia Alfayate Bazan",
        "dorsal": "2"
      },
      {
        "name": "Martina Manzanares Portilla",
        "dorsal": "3"
      },
      {
        "name": "Alba Martin Ruiz",
        "dorsal": "4"
      },
      {
        "name": "Valeria Rodriguez Nieto",
        "dorsal": "5"
      },
      {
        "name": "Valentina Manzanares Portilla",
        "dorsal": "6",
        "isCaptain": true
      },
      {
        "name": "Martínez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-11741",
    "teamId": "team-af-rosa",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROSA",
    "awayTeamName": "COSTA DEL VOLEY NEGRO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 5,
        "away": 15
      },
      {
        "home": 7,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11741",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 0,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ]
  },
  {
    "id": "favb-11743",
    "teamId": "team-af-verde",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO VERDE",
    "awayTeamName": "VOLEIBOL SAN PEDRO AZUL",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11743",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11744",
    "teamId": "team-af-rosa",
    "round": 6,
    "homeTeamName": "MIJAS VOLEY AZUL",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROSA",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11744",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11747",
    "teamId": "team-af-rosa",
    "round": 7,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROSA",
    "awayTeamName": "VOLEIBOL SAN PEDRO VERDE",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11747",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11748",
    "teamId": "team-af-azul",
    "round": 7,
    "homeTeamName": "VOLEIBOL SAN PEDRO AZUL",
    "awayTeamName": "AD ASUNCIÓN",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11748",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11751",
    "teamId": "team-af-gris",
    "round": 1,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 12
      },
      {
        "home": 11,
        "away": 15
      },
      {
        "home": 10,
        "away": 2
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11751",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeScore": 2,
    "awayScore": 1,
    "homeRoster": [
      {
        "name": "Maria Benitez Martin",
        "dorsal": "3"
      },
      {
        "name": "Lucia Ledesma Gutierrez",
        "dorsal": "7"
      },
      {
        "name": "Carla Sierra Solorza",
        "dorsal": "8"
      },
      {
        "name": "Martina Marín Martín",
        "dorsal": "10"
      },
      {
        "name": "Alejandra Grant Montesinos",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Maria Prados Carrillo",
        "dorsal": "15"
      },
      {
        "name": "Alia Maria Roman Stanescu",
        "dorsal": "17"
      },
      {
        "name": "Maddie Gogue Adjam",
        "dorsal": "71"
      },
      {
        "name": "Olazabal",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sofia El Ouahabi Almanzor",
        "dorsal": "3"
      },
      {
        "name": "Sofia Cherkasov Veretelnik",
        "dorsal": "5"
      },
      {
        "name": "Adriana Camacho Calvo",
        "dorsal": "8"
      },
      {
        "name": "Catalina Seret Bruno",
        "dorsal": "9"
      },
      {
        "name": "Valentina Carolina Paniagua Rojas",
        "dorsal": "15",
        "isCaptain": true
      },
      {
        "name": "Angelina Cherkasov Veretelnik",
        "dorsal": "18"
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "Rodríguez",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-11752",
    "teamId": "team-af-blanco",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "COSTA DEL VOLEY VERDE",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 2,
        "away": 15
      },
      {
        "home": 3,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11752",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Rodolfo Drago Ravelo"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11755",
    "teamId": "team-af-gris",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "COSTA DEL VOLEY VERDE",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T10:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 15,
        "away": 11
      },
      {
        "home": 2,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11755",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeScore": 1,
    "awayScore": 2,
    "homeRoster": [
      {
        "name": "Sofia El Ouahabi Almanzor",
        "dorsal": "3"
      },
      {
        "name": "Sofia Cherkasov Veretelnik",
        "dorsal": "5"
      },
      {
        "name": "Adriana Camacho Calvo",
        "dorsal": "8"
      },
      {
        "name": "Catalina Seret Bruno",
        "dorsal": "9",
        "isCaptain": true
      },
      {
        "name": "Valentina Carolina Paniagua Rojas",
        "dorsal": "15"
      },
      {
        "name": "Angelina Cherkasov Veretelnik",
        "dorsal": "18"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-11757",
    "teamId": "team-af-blanco",
    "round": 2,
    "homeTeamName": "EMV ALH. GRANDE ROJO",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T10:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 6
      },
      {
        "home": 15,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11757",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeScore": 2,
    "awayScore": 0,
    "homeRoster": [
      {
        "name": "Lina Kadi Touzani Ghannay",
        "dorsal": "3"
      },
      {
        "name": "Sofia Porras Torres",
        "dorsal": "6"
      },
      {
        "name": "Lucía Sanchez Medina",
        "dorsal": "7",
        "isCaptain": true
      },
      {
        "name": "Alicia Duran Claros",
        "dorsal": "8"
      },
      {
        "name": "Adriana Aragon Briales",
        "dorsal": "9"
      },
      {
        "name": "Macarena Concepcion Solano Rodriguez",
        "dorsal": "10"
      },
      {
        "name": "Miriam Jimenez Guzman",
        "dorsal": "14"
      },
      {
        "name": "Alexandra Maria Deco -",
        "dorsal": "16"
      },
      {
        "name": "Martín",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Elena Domínguez Blázquez",
        "dorsal": "1"
      },
      {
        "name": "Elena Ortiz Perez",
        "dorsal": "3"
      },
      {
        "name": "Paula Fornieles Rodriguez",
        "dorsal": "7"
      },
      {
        "name": "Pilar Parra Aguado",
        "dorsal": "14"
      },
      {
        "name": "Mar Gomez Lomeña",
        "dorsal": "17"
      },
      {
        "name": "Paula Tineo Lopez-lago",
        "dorsal": "19"
      },
      {
        "name": "Blanca Rojas Pinedo",
        "dorsal": "20"
      },
      {
        "name": "Paula Acevedo De Luca",
        "dorsal": "22",
        "isCaptain": true
      },
      {
        "name": "Lucia Buscemi Restrepo",
        "dorsal": "30"
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-11759",
    "teamId": "team-af-gris",
    "round": 3,
    "homeTeamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-29T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 3
      },
      {
        "home": 15,
        "away": 9
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11759",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Christian Samir Darias Drago"
      }
    ],
    "homeScore": 2,
    "awayScore": 0,
    "homeRoster": [
      {
        "name": "Meryem Kouani",
        "dorsal": "1"
      },
      {
        "name": "Eva Trujillo López",
        "dorsal": "2"
      },
      {
        "name": "Elsa Moreno Perez",
        "dorsal": "5"
      },
      {
        "name": "Emma Brenes Villar",
        "dorsal": "8"
      },
      {
        "name": "Olivia Moncayo Casas",
        "dorsal": "12"
      },
      {
        "name": "Leyre López Subires",
        "dorsal": "13",
        "isCaptain": true
      },
      {
        "name": "Laura Gonzalez Doblas",
        "dorsal": "18"
      },
      {
        "name": "Carmen Berlanga Naranjo",
        "dorsal": "21"
      },
      {
        "name": "Nerea Aguilar González",
        "dorsal": "29"
      },
      {
        "name": "A Cruzado",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "L Cruzado",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sofia El Ouahabi Almanzor",
        "dorsal": "3"
      },
      {
        "name": "Sofia Cherkasov Veretelnik",
        "dorsal": "5"
      },
      {
        "name": "Adriana Camacho Calvo",
        "dorsal": "8"
      },
      {
        "name": "Catalina Seret Bruno",
        "dorsal": "9"
      },
      {
        "name": "Valentina Carolina Paniagua Rojas",
        "dorsal": "15"
      },
      {
        "name": "Angelina Cherkasov Veretelnik",
        "dorsal": "18",
        "isCaptain": true
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-11762",
    "teamId": "team-af-blanco",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "NERJA ATLETISMO CLUB",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 9
      },
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 10,
        "away": 8
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11762",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucia Cuervo Cardenas"
      }
    ],
    "homeRoster": [
      {
        "name": "Elena Domínguez Blázquez",
        "dorsal": "1"
      },
      {
        "name": "Lucila Cestino Gabernet",
        "dorsal": "5"
      },
      {
        "name": "Paula Fornieles Rodriguez",
        "dorsal": "7"
      },
      {
        "name": "Pilar Parra Aguado",
        "dorsal": "14",
        "isCaptain": true
      },
      {
        "name": "Mar Gomez Lomeña",
        "dorsal": "17"
      },
      {
        "name": "Paula Tineo Lopez-lago",
        "dorsal": "19"
      },
      {
        "name": "Blanca Rojas Pinedo",
        "dorsal": "20"
      },
      {
        "name": "Paula Acevedo De Luca",
        "dorsal": "22"
      },
      {
        "name": "Lucia Buscemi Restrepo",
        "dorsal": "30"
      },
      {
        "name": "Maya El Hammoud Aoulad Touimi",
        "dorsal": "44"
      },
      {
        "name": "García",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Sofia Fikry Benghachout",
        "dorsal": "3"
      },
      {
        "name": "Elsa Mourtard Vignerón",
        "dorsal": "6"
      },
      {
        "name": "Candela Rodriguez García",
        "dorsal": "9"
      },
      {
        "name": "Adriana Page Jiménez",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Consuelo Carrasco Chacón",
        "dorsal": "11"
      },
      {
        "name": "Carolina Ibañez Trujillo",
        "dorsal": "14"
      },
      {
        "name": "Armijo",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "homeScore": 2,
    "awayScore": 1
  },
  {
    "id": "favb-11763",
    "teamId": "team-af-gris",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "EMV ALH. GRANDE ROJO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T09:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 9
      },
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 10,
        "away": 8
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11763",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucia Cuervo Cardenas"
      }
    ],
    "homeRoster": [
      {
        "name": "Nora Calvente Doña",
        "dorsal": "2"
      },
      {
        "name": "Sofia Cherkasov Veretelnik",
        "dorsal": "5"
      },
      {
        "name": "Adriana Camacho Calvo",
        "dorsal": "8"
      },
      {
        "name": "Catalina Seret Bruno",
        "dorsal": "9"
      },
      {
        "name": "Valentina Carolina Paniagua Rojas",
        "dorsal": "15"
      },
      {
        "name": "Sofia El Ouahabi Almanzor",
        "dorsal": "17",
        "isCaptain": true
      },
      {
        "name": "Angelina Cherkasov Veretelnik",
        "dorsal": "18"
      },
      {
        "name": "Ylenia Quiñonez Chaparro",
        "dorsal": "19"
      },
      {
        "name": "Renouard",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Lina Kadi Touzani Ghannay",
        "dorsal": "2"
      },
      {
        "name": "Lucía Sanchez Medina",
        "dorsal": "7"
      },
      {
        "name": "Macarena Concepcion Solano Rodriguez",
        "dorsal": "8"
      },
      {
        "name": "Vasti Luisana Martínez Barbero",
        "dorsal": "9"
      },
      {
        "name": "Alexandra Maria Deco -",
        "dorsal": "10",
        "isCaptain": true
      },
      {
        "name": "Miriam Jimenez Guzman",
        "dorsal": "11"
      },
      {
        "name": "Alicia Duran Claros",
        "dorsal": "17"
      },
      {
        "name": "Adriana Aragon Briales",
        "dorsal": "18"
      },
      {
        "name": "López",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "homeScore": 2,
    "awayScore": 1
  },
  {
    "id": "favb-11766",
    "teamId": "team-af-blanco",
    "round": 4,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T10:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 6
      },
      {
        "home": 15,
        "away": 9
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11766",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Itzíar Rosillo Nagy"
      }
    ],
    "homeScore": 2,
    "awayScore": 0,
    "homeRoster": [
      {
        "name": "Maria Benitez Martin",
        "dorsal": "3"
      },
      {
        "name": "Lucia Ledesma Gutierrez",
        "dorsal": "7"
      },
      {
        "name": "Martina Marín Martín",
        "dorsal": "10"
      },
      {
        "name": "Alejandra Grant Montesinos",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Blanca Maria Lucena Blanco",
        "dorsal": "12"
      },
      {
        "name": "Maria Prados Carrillo",
        "dorsal": "15"
      },
      {
        "name": "Alia Maria Roman Stanescu",
        "dorsal": "17"
      },
      {
        "name": "Olazabal",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ]
  },
  {
    "id": "favb-11767",
    "teamId": "team-af-gris",
    "round": 5,
    "homeTeamName": "MIJAS VOLEY BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T10:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 1,
        "away": 15
      },
      {
        "home": 9,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11767",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 0,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucia Cuervo Cardenas"
      }
    ]
  },
  {
    "id": "favb-11769",
    "teamId": "team-af-blanco",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-20T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 7,
        "away": 15
      },
      {
        "home": 9,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11769",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "statusText": "Finalizado",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "homeScore": 0,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Lucia Cuervo Cardenas"
      }
    ]
  },
  {
    "id": "favb-11771",
    "teamId": "team-af-gris",
    "round": 6,
    "homeTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "awayTeamName": "NERJA ATLETISMO CLUB",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11771",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11772",
    "teamId": "team-af-blanco",
    "round": 6,
    "homeTeamName": "MIJAS VOLEY BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isClubHome": false,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11772",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11775",
    "teamId": "team-af-blanco",
    "round": 7,
    "homeTeamName": "VOLEIBOL SAN PEDRO BLANCO",
    "awayTeamName": "VOLEIBOL SAN PEDRO GRIS",
    "isClubHome": true,
    "venueName": "Por confirmar",
    "matchDate": "",
    "status": "SCHEDULED",
    "setScores": [],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11775",
    "isFeatured": false,
    "statusText": "Sin fecha",
    "dateUnconfirmed": true,
    "timeUnconfirmed": true
  },
  {
    "id": "favb-11612",
    "teamId": "team-bm",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "CARTAMA",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T15:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 9,
        "away": 15
      },
      {
        "home": 13,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11612",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "homeRoster": [
      {
        "name": "Carlos Garcia Gonzalez",
        "dorsal": "24"
      },
      {
        "name": "Jorge Fabian Jimenez",
        "dorsal": "28",
        "isCaptain": true
      },
      {
        "name": "Joshua Caleb Drago Diaz",
        "dorsal": "30"
      },
      {
        "name": "Mikołaj Woźniak",
        "dorsal": "31"
      },
      {
        "name": "Galán",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Mateo Ortega Surano",
        "dorsal": "5"
      },
      {
        "name": "Eric Lema Arévalo",
        "dorsal": "10"
      },
      {
        "name": "Jeronimo Rubio Dovado",
        "dorsal": "11",
        "isCaptain": true
      },
      {
        "name": "Aníbal Cañete González",
        "dorsal": "13"
      },
      {
        "name": "Campos",
        "isStaff": true,
        "staffRole": "2º Entrenador/a"
      },
      {
        "name": "Escobar",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "statusText": "Finalizado",
    "homeScore": 0,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Marina Vega Guillen"
      }
    ]
  },
  {
    "id": "favb-11613",
    "teamId": "team-bm",
    "round": 2,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T15:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 14,
        "away": 16
      },
      {
        "home": 11,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11613",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "homeScore": 0,
    "awayScore": 2,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Marina Vega Guillen"
      }
    ]
  },
  {
    "id": "favb-11615",
    "teamId": "team-bm",
    "round": 4,
    "homeTeamName": "CARTAMA",
    "awayTeamName": "VOLEIBOL SAN PEDRO",
    "isClubHome": false,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T16:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 15,
        "away": 5
      },
      {
        "home": 15,
        "away": 11
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11615",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "homeScore": 2,
    "awayScore": 1,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Marina Vega Guillen"
      }
    ]
  },
  {
    "id": "favb-11616",
    "teamId": "team-bm",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO",
    "awayTeamName": "ALHAURÍN DE LA TORRE",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO MUNICIPAL DE CARTAMA (Cártama)",
    "matchDate": "2026-11-21T17:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 6
      },
      {
        "home": 15,
        "away": 9
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11616",
    "isFeatured": false,
    "locality": "Cártama",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20MUNICIPAL%20DE%20CARTAMA%20C%C3%A1rtama",
    "statusText": "Finalizado",
    "homeScore": 2,
    "awayScore": 0,
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Marina Vega Guillen"
      }
    ]
  },
  {
    "id": "favb-11618",
    "teamId": "team-bf-rojo",
    "round": 1,
    "homeTeamName": "ALHAURÍN DE LA TORRE",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 12,
        "away": 15
      },
      {
        "home": 10,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11618",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Vanesa Benítez Martín"
      }
    ],
    "homeRoster": [
      {
        "name": "Eleonor María Rey Forsmark",
        "dorsal": "1"
      },
      {
        "name": "Daniela Espuch García",
        "dorsal": "8"
      },
      {
        "name": "Daniela Santana De Bel",
        "dorsal": "12"
      },
      {
        "name": "Hailey Esteves",
        "dorsal": "17"
      },
      {
        "name": "Ariane Gugliotta Larrea",
        "dorsal": "18"
      },
      {
        "name": "Iria Castaño Alcántara",
        "dorsal": "21"
      },
      {
        "name": "Valeria Bravo Anula",
        "dorsal": "23",
        "isCaptain": true
      },
      {
        "name": "Alcoholado",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "awayRoster": [
      {
        "name": "Mia Jiménez Fernández",
        "dorsal": "1",
        "isCaptain": true
      },
      {
        "name": "Nara Molino López",
        "dorsal": "2"
      },
      {
        "name": "Zoe González Pérez",
        "dorsal": "3"
      },
      {
        "name": "Elsa Cubero Maderal",
        "dorsal": "4"
      },
      {
        "name": "Emma Camacho Calvo",
        "dorsal": "5"
      },
      {
        "name": "Jimena Martin Ordoñez",
        "dorsal": "6"
      },
      {
        "name": "Dounia Infantino",
        "dorsal": "7"
      },
      {
        "name": "Candela Martínez Millán",
        "dorsal": "8"
      },
      {
        "name": "Adriana Guerra Saez",
        "dorsal": "9"
      },
      {
        "name": "Vázquez",
        "isStaff": true,
        "staffRole": "1º Entrenador/a"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11619",
    "teamId": "team-bf-negro",
    "round": 1,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "COSTA DEL VOLEY",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 2,
        "away": 15
      },
      {
        "home": 3,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11619",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Joaquin Etienne Vilte"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11621",
    "teamId": "team-bf-rojo",
    "round": 2,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "COSTA DEL VOLEY",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T09:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 2,
        "away": 15
      },
      {
        "home": 1,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11621",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Joaquin Etienne Vilte"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11623",
    "teamId": "team-bf-negro",
    "round": 2,
    "homeTeamName": "MIJAS VOLEY",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T10:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 5
      },
      {
        "home": 15,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11623",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Joaquin Etienne Vilte"
      }
    ],
    "homeScore": 2,
    "awayScore": 0
  },
  {
    "id": "favb-11624",
    "teamId": "team-bf-rojo",
    "round": 3,
    "homeTeamName": "CV PIZARRA LA FUENSANTA",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T10:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 3
      },
      {
        "home": 15,
        "away": 10
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11624",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Vanesa Benítez Martín"
      }
    ],
    "homeScore": 2,
    "awayScore": 0
  },
  {
    "id": "favb-11626",
    "teamId": "team-bf-negro",
    "round": 3,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "ALHAURÍN DE LA TORRE",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 7,
        "away": 15
      },
      {
        "home": 13,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11626",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Vanesa Benítez Martín"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11627",
    "teamId": "team-bf-rojo",
    "round": 4,
    "homeTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "awayTeamName": "MIJAS VOLEY",
    "isClubHome": true,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T11:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 9,
        "away": 15
      },
      {
        "home": 5,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11627",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Joaquin Etienne Vilte"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  },
  {
    "id": "favb-11628",
    "teamId": "team-bf-negro",
    "round": 4,
    "homeTeamName": "CV PIZARRA LA FUENSANTA",
    "awayTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isClubHome": false,
    "venueName": "Pabellón Municipal Dani Pacheco (Pizarra)",
    "matchDate": "2026-11-28T11:30:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 15,
        "away": 4
      },
      {
        "home": 15,
        "away": 7
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11628",
    "isFeatured": false,
    "locality": "Pizarra",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Municipal%20Dani%20Pacheco%20Pizarra",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Vanesa Benítez Martín"
      }
    ],
    "homeScore": 2,
    "awayScore": 0
  },
  {
    "id": "favb-11630",
    "teamId": "team-bf-negro",
    "round": 5,
    "homeTeamName": "VOLEIBOL SAN PEDRO NEGRO",
    "awayTeamName": "VOLEIBOL SAN PEDRO ROJO",
    "isClubHome": true,
    "venueName": "POLIDEPORTIVO SERGIO SCARIOLO (San Pedro de Alcántara)",
    "matchDate": "2026-12-12T09:00:00.000Z",
    "status": "FINISHED",
    "setScores": [
      {
        "home": 11,
        "away": 15
      },
      {
        "home": 12,
        "away": 15
      }
    ],
    "favbMatchUrl": "https://favoley.net/publico/seccion.php?seccion=marcador&id=11630",
    "isFeatured": false,
    "locality": "San Pedro de Alcántara",
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=POLIDEPORTIVO%20SERGIO%20SCARIOLO%20San%20Pedro%20de%20Alc%C3%A1ntara",
    "statusText": "Finalizado",
    "referees": [
      {
        "role": "Árbitro Principal",
        "name": "Ana Xiao Díaz Sánchez"
      }
    ],
    "homeScore": 0,
    "awayScore": 2
  }
];

export const FAVB_STANDINGS: Standings[] = [
  {
    "id": "std-cat-senior-fem-1",
    "categoryId": "cat-senior-fem",
    "teamName": "LAS FLORES SEVILLA",
    "isCurrentClub": false,
    "played": 10,
    "won": 9,
    "lost": 1,
    "pg3": 9,
    "pg2": 0,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 28,
    "setsAgainst": 11,
    "setCoef": 2.545,
    "pointsFor": 928,
    "pointsAgainst": 796,
    "pointCoef": 1.166,
    "points": 27
  },
  {
    "id": "std-cat-senior-fem-2",
    "categoryId": "cat-senior-fem",
    "teamName": "3STEVOLEY AIRZONE",
    "isCurrentClub": false,
    "played": 9,
    "won": 8,
    "lost": 1,
    "pg3": 7,
    "pg2": 1,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 24,
    "setsAgainst": 8,
    "setCoef": 3,
    "pointsFor": 754,
    "pointsAgainst": 623,
    "pointCoef": 1.21,
    "points": 23
  },
  {
    "id": "std-cat-senior-fem-3",
    "categoryId": "cat-senior-fem",
    "teamName": "AL-BAYYANA ROQUETAS",
    "isCurrentClub": false,
    "played": 9,
    "won": 7,
    "lost": 2,
    "pg3": 7,
    "pg2": 0,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 22,
    "setsAgainst": 7,
    "setCoef": 3.143,
    "pointsFor": 712,
    "pointsAgainst": 622,
    "pointCoef": 1.145,
    "points": 21
  },
  {
    "id": "std-cat-senior-fem-4",
    "categoryId": "cat-senior-fem",
    "teamName": "ACADEMIA VC ISONDA",
    "isCurrentClub": false,
    "played": 10,
    "won": 7,
    "lost": 3,
    "pg3": 7,
    "pg2": 0,
    "pp1": 0,
    "pp0": 3,
    "setsFor": 22,
    "setsAgainst": 11,
    "setCoef": 2,
    "pointsFor": 775,
    "pointsAgainst": 702,
    "pointCoef": 1.104,
    "points": 21
  },
  {
    "id": "std-cat-senior-fem-5",
    "categoryId": "cat-senior-fem",
    "teamName": "FUNDACIÓN CAJASOL ANDALUCÍA 1AF",
    "isCurrentClub": false,
    "played": 11,
    "won": 7,
    "lost": 4,
    "pg3": 5,
    "pg2": 2,
    "pp1": 0,
    "pp0": 4,
    "setsFor": 23,
    "setsAgainst": 17,
    "setCoef": 1.353,
    "pointsFor": 901,
    "pointsAgainst": 804,
    "pointCoef": 1.121,
    "points": 19
  },
  {
    "id": "std-cat-senior-fem-6",
    "categoryId": "cat-senior-fem",
    "teamName": "CDU ATARFE 1AF",
    "isCurrentClub": false,
    "played": 10,
    "won": 5,
    "lost": 5,
    "pg3": 3,
    "pg2": 2,
    "pp1": 1,
    "pp0": 4,
    "setsFor": 21,
    "setsAgainst": 20,
    "setCoef": 1.05,
    "pointsFor": 903,
    "pointsAgainst": 871,
    "pointCoef": 1.037,
    "points": 14
  },
  {
    "id": "std-cat-senior-fem-7",
    "categoryId": "cat-senior-fem",
    "teamName": "CV CIUDAD DE MÁLAGA",
    "isCurrentClub": false,
    "played": 10,
    "won": 5,
    "lost": 5,
    "pg3": 4,
    "pg2": 1,
    "pp1": 0,
    "pp0": 5,
    "setsFor": 17,
    "setsAgainst": 18,
    "setCoef": 0.944,
    "pointsFor": 759,
    "pointsAgainst": 779,
    "pointCoef": 0.974,
    "points": 14
  },
  {
    "id": "std-cat-senior-fem-8",
    "categoryId": "cat-senior-fem",
    "teamName": "AKUMAL SPORT NUTRITION CVSA",
    "isCurrentClub": false,
    "played": 10,
    "won": 3,
    "lost": 7,
    "pg3": 3,
    "pg2": 0,
    "pp1": 1,
    "pp0": 6,
    "setsFor": 14,
    "setsAgainst": 23,
    "setCoef": 0.609,
    "pointsFor": 783,
    "pointsAgainst": 857,
    "pointCoef": 0.914,
    "points": 10
  },
  {
    "id": "std-cat-senior-fem-9",
    "categoryId": "cat-senior-fem",
    "teamName": "VOLEIBOL SAN PEDRO",
    "isCurrentClub": true,
    "played": 10,
    "won": 2,
    "lost": 8,
    "pg3": 2,
    "pg2": 0,
    "pp1": 2,
    "pp0": 6,
    "setsFor": 12,
    "setsAgainst": 25,
    "setCoef": 0.48,
    "pointsFor": 741,
    "pointsAgainst": 839,
    "pointCoef": 0.883,
    "points": 8
  },
  {
    "id": "std-cat-senior-fem-10",
    "categoryId": "cat-senior-fem",
    "teamName": "GRANAVOLEY ESPAGRUAS",
    "isCurrentClub": false,
    "played": 10,
    "won": 2,
    "lost": 8,
    "pg3": 2,
    "pg2": 0,
    "pp1": 2,
    "pp0": 6,
    "setsFor": 12,
    "setsAgainst": 25,
    "setCoef": 0.48,
    "pointsFor": 742,
    "pointsAgainst": 841,
    "pointCoef": 0.882,
    "points": 8
  },
  {
    "id": "std-cat-senior-fem-11",
    "categoryId": "cat-senior-fem",
    "teamName": "SIERRA ELVIRA",
    "isCurrentClub": false,
    "played": 11,
    "won": 0,
    "lost": 11,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 11,
    "setsFor": 3,
    "setsAgainst": 33,
    "setCoef": 0.091,
    "pointsFor": 620,
    "pointsAgainst": 884,
    "pointCoef": 0.701,
    "points": 0
  },
  {
    "id": "std-cat-senior-masc-1",
    "categoryId": "cat-senior-masc",
    "teamName": "FUENGIROLA CV",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 4,
    "pg2": 1,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 15,
    "setsAgainst": 4,
    "setCoef": 3.75,
    "pointsFor": 452,
    "pointsAgainst": 373,
    "pointCoef": 1.212,
    "points": 14
  },
  {
    "id": "std-cat-senior-masc-2",
    "categoryId": "cat-senior-masc",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 4,
    "pg2": 1,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 15,
    "setsAgainst": 4,
    "setCoef": 3.75,
    "pointsFor": 455,
    "pointsAgainst": 388,
    "pointCoef": 1.173,
    "points": 14
  },
  {
    "id": "std-cat-senior-masc-3",
    "categoryId": "cat-senior-masc",
    "teamName": "CD VOLEYPLAYA LINENSE 2X2",
    "isCurrentClub": false,
    "played": 6,
    "won": 3,
    "lost": 3,
    "pg3": 3,
    "pg2": 0,
    "pp1": 1,
    "pp0": 2,
    "setsFor": 13,
    "setsAgainst": 10,
    "setCoef": 1.3,
    "pointsFor": 505,
    "pointsAgainst": 512,
    "pointCoef": 0.986,
    "points": 10
  },
  {
    "id": "std-cat-senior-masc-4",
    "categoryId": "cat-senior-masc",
    "teamName": "JUST VOLEY CV A",
    "isCurrentClub": false,
    "played": 6,
    "won": 3,
    "lost": 3,
    "pg3": 3,
    "pg2": 0,
    "pp1": 1,
    "pp0": 2,
    "setsFor": 12,
    "setsAgainst": 12,
    "setCoef": 1,
    "pointsFor": 543,
    "pointsAgainst": 514,
    "pointCoef": 1.056,
    "points": 10
  },
  {
    "id": "std-cat-senior-masc-5",
    "categoryId": "cat-senior-masc",
    "teamName": "VOLEIBOL SAN PEDRO",
    "isCurrentClub": true,
    "played": 6,
    "won": 3,
    "lost": 3,
    "pg3": 2,
    "pg2": 1,
    "pp1": 0,
    "pp0": 3,
    "setsFor": 11,
    "setsAgainst": 13,
    "setCoef": 0.846,
    "pointsFor": 540,
    "pointsAgainst": 524,
    "pointCoef": 1.031,
    "points": 8
  },
  {
    "id": "std-cat-senior-masc-6",
    "categoryId": "cat-senior-masc",
    "teamName": "LA CORACHA B",
    "isCurrentClub": false,
    "played": 6,
    "won": 1,
    "lost": 5,
    "pg3": 1,
    "pg2": 0,
    "pp1": 1,
    "pp0": 4,
    "setsFor": 8,
    "setsAgainst": 16,
    "setCoef": 0.5,
    "pointsFor": 477,
    "pointsAgainst": 553,
    "pointCoef": 0.863,
    "points": 4
  },
  {
    "id": "std-cat-senior-masc-7",
    "categoryId": "cat-senior-masc",
    "teamName": "INTER PLAYAS",
    "isCurrentClub": false,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 6,
    "setsFor": 3,
    "setsAgainst": 18,
    "setCoef": 0.167,
    "pointsFor": 409,
    "pointsAgainst": 517,
    "pointCoef": 0.791,
    "points": 0
  },
  {
    "id": "std-cat-juvenil-masc-1",
    "categoryId": "cat-juvenil-masc",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 8,
    "won": 7,
    "lost": 1,
    "pg3": 6,
    "pg2": 1,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 21,
    "setsAgainst": 5,
    "setCoef": 4.2,
    "pointsFor": 607,
    "pointsAgainst": 479,
    "pointCoef": 1.267,
    "points": 20
  },
  {
    "id": "std-cat-juvenil-masc-2",
    "categoryId": "cat-juvenil-masc",
    "teamName": "UDA BENALMADENA",
    "isCurrentClub": false,
    "played": 8,
    "won": 6,
    "lost": 2,
    "pg3": 5,
    "pg2": 1,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 19,
    "setsAgainst": 10,
    "setCoef": 1.9,
    "pointsFor": 672,
    "pointsAgainst": 572,
    "pointCoef": 1.175,
    "points": 17
  },
  {
    "id": "std-cat-juvenil-masc-3",
    "categoryId": "cat-juvenil-masc",
    "teamName": "INTER PLAYAS",
    "isCurrentClub": false,
    "played": 8,
    "won": 5,
    "lost": 3,
    "pg3": 5,
    "pg2": 0,
    "pp1": 2,
    "pp0": 1,
    "setsFor": 19,
    "setsAgainst": 10,
    "setCoef": 1.9,
    "pointsFor": 649,
    "pointsAgainst": 563,
    "pointCoef": 1.153,
    "points": 17
  },
  {
    "id": "std-cat-juvenil-masc-4",
    "categoryId": "cat-juvenil-masc",
    "teamName": "FUENGIROLA CV A",
    "isCurrentClub": false,
    "played": 8,
    "won": 2,
    "lost": 6,
    "pg3": 2,
    "pg2": 0,
    "pp1": 0,
    "pp0": 6,
    "setsFor": 8,
    "setsAgainst": 19,
    "setCoef": 0.421,
    "pointsFor": 510,
    "pointsAgainst": 632,
    "pointCoef": 0.807,
    "points": 6
  },
  {
    "id": "std-cat-juvenil-masc-5",
    "categoryId": "cat-juvenil-masc",
    "teamName": "VOLEIBOL SAN PEDRO",
    "isCurrentClub": true,
    "played": 8,
    "won": 0,
    "lost": 8,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 8,
    "setsFor": 1,
    "setsAgainst": 24,
    "setCoef": 0.042,
    "pointsFor": 427,
    "pointsAgainst": 619,
    "pointCoef": 0.69,
    "points": 0
  },
  {
    "id": "std-cat-juvenil-fem-rojo-1",
    "categoryId": "cat-juvenil-fem-rojo",
    "teamName": "CARTAMA AZUL",
    "isCurrentClub": false,
    "played": 10,
    "won": 10,
    "lost": 0,
    "pg3": 10,
    "pg2": 0,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 30,
    "setsAgainst": 1,
    "setCoef": 30,
    "pointsFor": 772,
    "pointsAgainst": 420,
    "pointCoef": 1.838,
    "points": 30
  },
  {
    "id": "std-cat-juvenil-fem-rojo-2",
    "categoryId": "cat-juvenil-fem-rojo",
    "teamName": "COSTA DEL VOLEY ROSA",
    "isCurrentClub": false,
    "played": 10,
    "won": 8,
    "lost": 2,
    "pg3": 7,
    "pg2": 1,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 25,
    "setsAgainst": 8,
    "setCoef": 3.125,
    "pointsFor": 733,
    "pointsAgainst": 640,
    "pointCoef": 1.145,
    "points": 23
  },
  {
    "id": "std-cat-juvenil-fem-rojo-3",
    "categoryId": "cat-juvenil-fem-rojo",
    "teamName": "INTER PLAYAS A",
    "isCurrentClub": false,
    "played": 10,
    "won": 6,
    "lost": 4,
    "pg3": 6,
    "pg2": 0,
    "pp1": 1,
    "pp0": 3,
    "setsFor": 20,
    "setsAgainst": 13,
    "setCoef": 1.538,
    "pointsFor": 735,
    "pointsAgainst": 671,
    "pointCoef": 1.095,
    "points": 19
  },
  {
    "id": "std-cat-juvenil-fem-rojo-4",
    "categoryId": "cat-juvenil-fem-rojo",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 10,
    "won": 4,
    "lost": 6,
    "pg3": 3,
    "pg2": 1,
    "pp1": 0,
    "pp0": 6,
    "setsFor": 12,
    "setsAgainst": 23,
    "setCoef": 0.522,
    "pointsFor": 729,
    "pointsAgainst": 772,
    "pointCoef": 0.944,
    "points": 11
  },
  {
    "id": "std-cat-juvenil-fem-rojo-5",
    "categoryId": "cat-juvenil-fem-rojo",
    "teamName": "NUEVA OLA",
    "isCurrentClub": false,
    "played": 10,
    "won": 2,
    "lost": 8,
    "pg3": 0,
    "pg2": 2,
    "pp1": 1,
    "pp0": 7,
    "setsFor": 10,
    "setsAgainst": 28,
    "setCoef": 0.357,
    "pointsFor": 689,
    "pointsAgainst": 867,
    "pointCoef": 0.795,
    "points": 5
  },
  {
    "id": "std-cat-juvenil-fem-rojo-6",
    "categoryId": "cat-juvenil-fem-rojo",
    "teamName": "LA VEGA VOLEY",
    "isCurrentClub": false,
    "played": 10,
    "won": 0,
    "lost": 10,
    "pg3": 0,
    "pg2": 0,
    "pp1": 2,
    "pp0": 8,
    "setsFor": 6,
    "setsAgainst": 30,
    "setCoef": 0.2,
    "pointsFor": 564,
    "pointsAgainst": 852,
    "pointCoef": 0.662,
    "points": 2
  },
  {
    "id": "std-cat-juvenil-fem-negro-1",
    "categoryId": "cat-juvenil-fem-negro",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 5,
    "pg2": 0,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 15,
    "setsAgainst": 2,
    "setCoef": 7.5,
    "pointsFor": 422,
    "pointsAgainst": 310,
    "pointCoef": 1.361,
    "points": 15
  },
  {
    "id": "std-cat-juvenil-fem-negro-2",
    "categoryId": "cat-juvenil-fem-negro",
    "teamName": "3STEVOLEY B",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 3,
    "pg2": 1,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 12,
    "setsAgainst": 6,
    "setCoef": 2,
    "pointsFor": 417,
    "pointsAgainst": 338,
    "pointCoef": 1.234,
    "points": 11
  },
  {
    "id": "std-cat-juvenil-fem-negro-3",
    "categoryId": "cat-juvenil-fem-negro",
    "teamName": "CEV JUVENIL",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 3,
    "pg2": 0,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 9,
    "setsAgainst": 7,
    "setCoef": 1.286,
    "pointsFor": 376,
    "pointsAgainst": 304,
    "pointCoef": 1.237,
    "points": 9
  },
  {
    "id": "std-cat-juvenil-fem-negro-4",
    "categoryId": "cat-juvenil-fem-negro",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 6,
    "won": 3,
    "lost": 3,
    "pg3": 2,
    "pg2": 1,
    "pp1": 0,
    "pp0": 3,
    "setsFor": 11,
    "setsAgainst": 13,
    "setCoef": 0.846,
    "pointsFor": 490,
    "pointsAgainst": 541,
    "pointCoef": 0.906,
    "points": 8
  },
  {
    "id": "std-cat-juvenil-fem-negro-5",
    "categoryId": "cat-juvenil-fem-negro",
    "teamName": "INTER PLAYAS C",
    "isCurrentClub": false,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 1,
    "pg2": 1,
    "pp1": 1,
    "pp0": 2,
    "setsFor": 9,
    "setsAgainst": 11,
    "setCoef": 0.818,
    "pointsFor": 410,
    "pointsAgainst": 433,
    "pointCoef": 0.947,
    "points": 6
  },
  {
    "id": "std-cat-juvenil-fem-negro-6",
    "categoryId": "cat-juvenil-fem-negro",
    "teamName": "FUENGIROLA CV B",
    "isCurrentClub": false,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 1,
    "pg2": 0,
    "pp1": 1,
    "pp0": 3,
    "setsFor": 7,
    "setsAgainst": 13,
    "setCoef": 0.538,
    "pointsFor": 387,
    "pointsAgainst": 454,
    "pointCoef": 0.852,
    "points": 4
  },
  {
    "id": "std-cat-juvenil-fem-negro-7",
    "categoryId": "cat-juvenil-fem-negro",
    "teamName": "LA CORACHA",
    "isCurrentClub": false,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 1,
    "pp0": 4,
    "setsFor": 4,
    "setsAgainst": 15,
    "setCoef": 0.267,
    "pointsFor": 319,
    "pointsAgainst": 441,
    "pointCoef": 0.723,
    "points": 1
  },
  {
    "id": "std-cat-cadete-masc-1",
    "categoryId": "cat-cadete-masc",
    "teamName": "3STEVOLEY",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 4,
    "pg2": 1,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 15,
    "setsAgainst": 3,
    "setCoef": 5,
    "pointsFor": 429,
    "pointsAgainst": 320,
    "pointCoef": 1.341,
    "points": 14
  },
  {
    "id": "std-cat-cadete-masc-2",
    "categoryId": "cat-cadete-masc",
    "teamName": "CV PIZARRA LA FUENSANTA",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 4,
    "pg2": 0,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 14,
    "setsAgainst": 4,
    "setCoef": 3.5,
    "pointsFor": 419,
    "pointsAgainst": 352,
    "pointCoef": 1.19,
    "points": 13
  },
  {
    "id": "std-cat-cadete-masc-3",
    "categoryId": "cat-cadete-masc",
    "teamName": "ALHAURÍN DE LA TORRE A",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 3,
    "pg2": 0,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 11,
    "setsAgainst": 6,
    "setCoef": 1.833,
    "pointsFor": 384,
    "pointsAgainst": 330,
    "pointCoef": 1.164,
    "points": 9
  },
  {
    "id": "std-cat-cadete-masc-4",
    "categoryId": "cat-cadete-masc",
    "teamName": "VOLEIBOL SAN PEDRO",
    "isCurrentClub": true,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 2,
    "pg2": 0,
    "pp1": 0,
    "pp0": 3,
    "setsFor": 6,
    "setsAgainst": 10,
    "setCoef": 0.6,
    "pointsFor": 339,
    "pointsAgainst": 371,
    "pointCoef": 0.914,
    "points": 6
  },
  {
    "id": "std-cat-cadete-masc-5",
    "categoryId": "cat-cadete-masc",
    "teamName": "UDA BENALMADENA",
    "isCurrentClub": false,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 1,
    "pg2": 0,
    "pp1": 0,
    "pp0": 4,
    "setsFor": 4,
    "setsAgainst": 13,
    "setCoef": 0.308,
    "pointsFor": 319,
    "pointsAgainst": 409,
    "pointCoef": 0.78,
    "points": 3
  },
  {
    "id": "std-cat-cadete-masc-6",
    "categoryId": "cat-cadete-masc",
    "teamName": "UNION MALAGUEÑA",
    "isCurrentClub": false,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 5,
    "setsFor": 1,
    "setsAgainst": 15,
    "setCoef": 0.067,
    "pointsFor": 289,
    "pointsAgainst": 397,
    "pointCoef": 0.728,
    "points": 0
  },
  {
    "id": "std-cat-cadete-fem-rojo-1",
    "categoryId": "cat-cadete-fem-rojo",
    "teamName": "FUENGIROLA CV A",
    "isCurrentClub": false,
    "played": 7,
    "won": 6,
    "lost": 1,
    "pg3": 5,
    "pg2": 1,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 19,
    "setsAgainst": 6,
    "setCoef": 3.167,
    "pointsFor": 593,
    "pointsAgainst": 473,
    "pointCoef": 1.254,
    "points": 17
  },
  {
    "id": "std-cat-cadete-fem-rojo-2",
    "categoryId": "cat-cadete-fem-rojo",
    "teamName": "CARTAMA BLANCO",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 5,
    "pg2": 0,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 17,
    "setsAgainst": 4,
    "setCoef": 4.25,
    "pointsFor": 500,
    "pointsAgainst": 359,
    "pointCoef": 1.393,
    "points": 16
  },
  {
    "id": "std-cat-cadete-fem-rojo-3",
    "categoryId": "cat-cadete-fem-rojo",
    "teamName": "3STEVOLEY A",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 3,
    "pg2": 2,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 15,
    "setsAgainst": 7,
    "setCoef": 2.143,
    "pointsFor": 495,
    "pointsAgainst": 420,
    "pointCoef": 1.179,
    "points": 13
  },
  {
    "id": "std-cat-cadete-fem-rojo-4",
    "categoryId": "cat-cadete-fem-rojo",
    "teamName": "CV PIZARRA LA FUENSANTA",
    "isCurrentClub": false,
    "played": 7,
    "won": 4,
    "lost": 3,
    "pg3": 2,
    "pg2": 2,
    "pp1": 1,
    "pp0": 2,
    "setsFor": 15,
    "setsAgainst": 13,
    "setCoef": 1.154,
    "pointsFor": 600,
    "pointsAgainst": 573,
    "pointCoef": 1.047,
    "points": 11
  },
  {
    "id": "std-cat-cadete-fem-rojo-5",
    "categoryId": "cat-cadete-fem-rojo",
    "teamName": "UDA BENALMADENA A",
    "isCurrentClub": false,
    "played": 7,
    "won": 1,
    "lost": 6,
    "pg3": 1,
    "pg2": 0,
    "pp1": 2,
    "pp0": 4,
    "setsFor": 8,
    "setsAgainst": 19,
    "setCoef": 0.421,
    "pointsFor": 516,
    "pointsAgainst": 609,
    "pointCoef": 0.847,
    "points": 5
  },
  {
    "id": "std-cat-cadete-fem-rojo-6",
    "categoryId": "cat-cadete-fem-rojo",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 7,
    "won": 1,
    "lost": 6,
    "pg3": 1,
    "pg2": 0,
    "pp1": 1,
    "pp0": 5,
    "setsFor": 6,
    "setsAgainst": 18,
    "setCoef": 0.333,
    "pointsFor": 443,
    "pointsAgainst": 550,
    "pointCoef": 0.805,
    "points": 4
  },
  {
    "id": "std-cat-cadete-fem-rojo-7",
    "categoryId": "cat-cadete-fem-rojo",
    "teamName": "NUEVA OLA A",
    "isCurrentClub": false,
    "played": 6,
    "won": 1,
    "lost": 5,
    "pg3": 1,
    "pg2": 0,
    "pp1": 0,
    "pp0": 5,
    "setsFor": 3,
    "setsAgainst": 16,
    "setCoef": 0.188,
    "pointsFor": 301,
    "pointsAgainst": 464,
    "pointCoef": 0.649,
    "points": 3
  },
  {
    "id": "std-cat-cadete-fem-negro-1",
    "categoryId": "cat-cadete-fem-negro",
    "teamName": "C.V. CIUDAD DE MÁLAGA",
    "isCurrentClub": false,
    "played": 6,
    "won": 6,
    "lost": 0,
    "pg3": 4,
    "pg2": 2,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 18,
    "setsAgainst": 5,
    "setCoef": 3.6,
    "pointsFor": 528,
    "pointsAgainst": 427,
    "pointCoef": 1.237,
    "points": 16
  },
  {
    "id": "std-cat-cadete-fem-negro-2",
    "categoryId": "cat-cadete-fem-negro",
    "teamName": "SOHO MALAGA",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 5,
    "pg2": 0,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 15,
    "setsAgainst": 4,
    "setCoef": 3.75,
    "pointsFor": 447,
    "pointsAgainst": 334,
    "pointCoef": 1.338,
    "points": 15
  },
  {
    "id": "std-cat-cadete-fem-negro-3",
    "categoryId": "cat-cadete-fem-negro",
    "teamName": "CEV CADETE BLANCO",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 3,
    "pg2": 1,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 14,
    "setsAgainst": 9,
    "setCoef": 1.556,
    "pointsFor": 522,
    "pointsAgainst": 430,
    "pointCoef": 1.214,
    "points": 11
  },
  {
    "id": "std-cat-cadete-fem-negro-4",
    "categoryId": "cat-cadete-fem-negro",
    "teamName": "LA CORACHA",
    "isCurrentClub": false,
    "played": 6,
    "won": 3,
    "lost": 3,
    "pg3": 3,
    "pg2": 0,
    "pp1": 2,
    "pp0": 1,
    "setsFor": 13,
    "setsAgainst": 10,
    "setCoef": 1.3,
    "pointsFor": 479,
    "pointsAgainst": 461,
    "pointCoef": 1.039,
    "points": 11
  },
  {
    "id": "std-cat-cadete-fem-negro-5",
    "categoryId": "cat-cadete-fem-negro",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 2,
    "pg2": 0,
    "pp1": 1,
    "pp0": 3,
    "setsFor": 11,
    "setsAgainst": 12,
    "setCoef": 0.917,
    "pointsFor": 497,
    "pointsAgainst": 487,
    "pointCoef": 1.021,
    "points": 7
  },
  {
    "id": "std-cat-cadete-fem-negro-6",
    "categoryId": "cat-cadete-fem-negro",
    "teamName": "FUENGIROLA CV D",
    "isCurrentClub": false,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 2,
    "pg2": 0,
    "pp1": 0,
    "pp0": 4,
    "setsFor": 7,
    "setsAgainst": 13,
    "setCoef": 0.538,
    "pointsFor": 386,
    "pointsAgainst": 443,
    "pointCoef": 0.871,
    "points": 6
  },
  {
    "id": "std-cat-cadete-fem-negro-7",
    "categoryId": "cat-cadete-fem-negro",
    "teamName": "3STEVOLEY C",
    "isCurrentClub": false,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 2,
    "pg2": 0,
    "pp1": 0,
    "pp0": 4,
    "setsFor": 6,
    "setsAgainst": 13,
    "setCoef": 0.462,
    "pointsFor": 359,
    "pointsAgainst": 423,
    "pointCoef": 0.849,
    "points": 6
  },
  {
    "id": "std-cat-cadete-fem-negro-8",
    "categoryId": "cat-cadete-fem-negro",
    "teamName": "INTER PLAYAS B",
    "isCurrentClub": false,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 6,
    "setsFor": 0,
    "setsAgainst": 18,
    "setCoef": 0,
    "pointsFor": 237,
    "pointsAgainst": 450,
    "pointCoef": 0.527,
    "points": 0
  },
  {
    "id": "std-cat-infantil-masc-1",
    "categoryId": "cat-infantil-masc",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 8,
    "won": 8,
    "lost": 0,
    "pg3": 8,
    "pg2": 0,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 24,
    "setsAgainst": 2,
    "setCoef": 12,
    "pointsFor": 644,
    "pointsAgainst": 403,
    "pointCoef": 1.598,
    "points": 24
  },
  {
    "id": "std-cat-infantil-masc-2",
    "categoryId": "cat-infantil-masc",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 8,
    "won": 7,
    "lost": 1,
    "pg3": 7,
    "pg2": 0,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 22,
    "setsAgainst": 4,
    "setCoef": 5.5,
    "pointsFor": 637,
    "pointsAgainst": 404,
    "pointCoef": 1.577,
    "points": 21
  },
  {
    "id": "std-cat-infantil-masc-3",
    "categoryId": "cat-infantil-masc",
    "teamName": "COSTA DEL VOLEY",
    "isCurrentClub": false,
    "played": 8,
    "won": 7,
    "lost": 1,
    "pg3": 4,
    "pg2": 3,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 21,
    "setsAgainst": 10,
    "setCoef": 2.1,
    "pointsFor": 689,
    "pointsAgainst": 600,
    "pointCoef": 1.148,
    "points": 18
  },
  {
    "id": "std-cat-infantil-masc-4",
    "categoryId": "cat-infantil-masc",
    "teamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isCurrentClub": false,
    "played": 8,
    "won": 6,
    "lost": 2,
    "pg3": 5,
    "pg2": 1,
    "pp1": 1,
    "pp0": 1,
    "setsFor": 21,
    "setsAgainst": 9,
    "setCoef": 2.333,
    "pointsFor": 675,
    "pointsAgainst": 558,
    "pointCoef": 1.21,
    "points": 18
  },
  {
    "id": "std-cat-infantil-masc-5",
    "categoryId": "cat-infantil-masc",
    "teamName": "FUENGIROLA CV",
    "isCurrentClub": false,
    "played": 9,
    "won": 4,
    "lost": 5,
    "pg3": 4,
    "pg2": 0,
    "pp1": 3,
    "pp0": 2,
    "setsFor": 19,
    "setsAgainst": 17,
    "setCoef": 1.118,
    "pointsFor": 780,
    "pointsAgainst": 719,
    "pointCoef": 1.085,
    "points": 15
  },
  {
    "id": "std-cat-infantil-masc-6",
    "categoryId": "cat-infantil-masc",
    "teamName": "NUEVA OLA",
    "isCurrentClub": false,
    "played": 9,
    "won": 5,
    "lost": 4,
    "pg3": 4,
    "pg2": 1,
    "pp1": 0,
    "pp0": 4,
    "setsFor": 17,
    "setsAgainst": 14,
    "setCoef": 1.214,
    "pointsFor": 664,
    "pointsAgainst": 636,
    "pointCoef": 1.044,
    "points": 14
  },
  {
    "id": "std-cat-infantil-masc-7",
    "categoryId": "cat-infantil-masc",
    "teamName": "UDA BENALMADENA A",
    "isCurrentClub": false,
    "played": 9,
    "won": 3,
    "lost": 6,
    "pg3": 2,
    "pg2": 1,
    "pp1": 1,
    "pp0": 5,
    "setsFor": 11,
    "setsAgainst": 21,
    "setCoef": 0.524,
    "pointsFor": 611,
    "pointsAgainst": 717,
    "pointCoef": 0.852,
    "points": 9
  },
  {
    "id": "std-cat-infantil-masc-8",
    "categoryId": "cat-infantil-masc",
    "teamName": "VOLEIBOL SAN PEDRO",
    "isCurrentClub": true,
    "played": 9,
    "won": 2,
    "lost": 7,
    "pg3": 2,
    "pg2": 0,
    "pp1": 0,
    "pp0": 7,
    "setsFor": 7,
    "setsAgainst": 21,
    "setCoef": 0.333,
    "pointsFor": 506,
    "pointsAgainst": 636,
    "pointCoef": 0.796,
    "points": 6
  },
  {
    "id": "std-cat-infantil-masc-9",
    "categoryId": "cat-infantil-masc",
    "teamName": "3STEVOLEY",
    "isCurrentClub": false,
    "played": 9,
    "won": 1,
    "lost": 8,
    "pg3": 1,
    "pg2": 0,
    "pp1": 1,
    "pp0": 7,
    "setsFor": 6,
    "setsAgainst": 24,
    "setCoef": 0.25,
    "pointsFor": 538,
    "pointsAgainst": 694,
    "pointCoef": 0.775,
    "points": 4
  },
  {
    "id": "std-cat-infantil-masc-10",
    "categoryId": "cat-infantil-masc",
    "teamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isCurrentClub": false,
    "played": 9,
    "won": 0,
    "lost": 9,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 9,
    "setsFor": 1,
    "setsAgainst": 27,
    "setCoef": 0.037,
    "pointsFor": 319,
    "pointsAgainst": 696,
    "pointCoef": 0.458,
    "points": 0
  },
  {
    "id": "std-cat-infantil-fem-rojo-1",
    "categoryId": "cat-infantil-fem-rojo",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 7,
    "won": 7,
    "lost": 0,
    "pg3": 7,
    "pg2": 0,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 21,
    "setsAgainst": 0,
    "setCoef": 0,
    "pointsFor": 525,
    "pointsAgainst": 225,
    "pointCoef": 2.333,
    "points": 21
  },
  {
    "id": "std-cat-infantil-fem-rojo-2",
    "categoryId": "cat-infantil-fem-rojo",
    "teamName": "COSTA DEL VOLEY ROSA (ORO)",
    "isCurrentClub": false,
    "played": 7,
    "won": 6,
    "lost": 1,
    "pg3": 6,
    "pg2": 0,
    "pp1": 0,
    "pp0": 1,
    "setsFor": 18,
    "setsAgainst": 4,
    "setCoef": 4.5,
    "pointsFor": 520,
    "pointsAgainst": 310,
    "pointCoef": 1.677,
    "points": 18
  },
  {
    "id": "std-cat-infantil-fem-rojo-3",
    "categoryId": "cat-infantil-fem-rojo",
    "teamName": "3STEVOLEY A",
    "isCurrentClub": false,
    "played": 8,
    "won": 6,
    "lost": 2,
    "pg3": 5,
    "pg2": 1,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 18,
    "setsAgainst": 8,
    "setCoef": 2.25,
    "pointsFor": 531,
    "pointsAgainst": 471,
    "pointCoef": 1.127,
    "points": 17
  },
  {
    "id": "std-cat-infantil-fem-rojo-4",
    "categoryId": "cat-infantil-fem-rojo",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 8,
    "won": 3,
    "lost": 5,
    "pg3": 2,
    "pg2": 1,
    "pp1": 1,
    "pp0": 4,
    "setsFor": 11,
    "setsAgainst": 17,
    "setCoef": 0.647,
    "pointsFor": 540,
    "pointsAgainst": 557,
    "pointCoef": 0.969,
    "points": 9
  },
  {
    "id": "std-cat-infantil-fem-rojo-5",
    "categoryId": "cat-infantil-fem-rojo",
    "teamName": "UNION MALAGUEÑA",
    "isCurrentClub": false,
    "played": 8,
    "won": 1,
    "lost": 7,
    "pg3": 1,
    "pg2": 0,
    "pp1": 1,
    "pp0": 6,
    "setsFor": 6,
    "setsAgainst": 21,
    "setCoef": 0.286,
    "pointsFor": 412,
    "pointsAgainst": 630,
    "pointCoef": 0.654,
    "points": 4
  },
  {
    "id": "std-cat-infantil-fem-rojo-6",
    "categoryId": "cat-infantil-fem-rojo",
    "teamName": "FORVOLEY TORREMOLINOS",
    "isCurrentClub": false,
    "played": 8,
    "won": 0,
    "lost": 8,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 8,
    "setsFor": 0,
    "setsAgainst": 24,
    "setCoef": 0,
    "pointsFor": 266,
    "pointsAgainst": 601,
    "pointCoef": 0.443,
    "points": 0
  },
  {
    "id": "std-cat-infantil-fem-negro-1",
    "categoryId": "cat-infantil-fem-negro",
    "teamName": "FUENGIROLA CV A",
    "isCurrentClub": false,
    "played": 6,
    "won": 6,
    "lost": 0,
    "pg3": 6,
    "pg2": 0,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 18,
    "setsAgainst": 2,
    "setCoef": 9,
    "pointsFor": 486,
    "pointsAgainst": 311,
    "pointCoef": 1.563,
    "points": 18
  },
  {
    "id": "std-cat-infantil-fem-negro-2",
    "categoryId": "cat-infantil-fem-negro",
    "teamName": "MIJAS VOLEY AZUL",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 4,
    "pg2": 0,
    "pp1": 1,
    "pp0": 1,
    "setsFor": 15,
    "setsAgainst": 8,
    "setCoef": 1.875,
    "pointsFor": 505,
    "pointsAgainst": 417,
    "pointCoef": 1.211,
    "points": 13
  },
  {
    "id": "std-cat-infantil-fem-negro-3",
    "categoryId": "cat-infantil-fem-negro",
    "teamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 3,
    "pg2": 1,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 13,
    "setsAgainst": 10,
    "setCoef": 1.3,
    "pointsFor": 478,
    "pointsAgainst": 495,
    "pointCoef": 0.966,
    "points": 11
  },
  {
    "id": "std-cat-infantil-fem-negro-4",
    "categoryId": "cat-infantil-fem-negro",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 7,
    "won": 1,
    "lost": 6,
    "pg3": 0,
    "pg2": 1,
    "pp1": 1,
    "pp0": 5,
    "setsFor": 7,
    "setsAgainst": 20,
    "setCoef": 0.35,
    "pointsFor": 500,
    "pointsAgainst": 613,
    "pointCoef": 0.816,
    "points": 3
  },
  {
    "id": "std-cat-infantil-fem-negro-5",
    "categoryId": "cat-infantil-fem-negro",
    "teamName": "UDA BENALMADENA A",
    "isCurrentClub": false,
    "played": 7,
    "won": 1,
    "lost": 6,
    "pg3": 0,
    "pg2": 1,
    "pp1": 1,
    "pp0": 5,
    "setsFor": 7,
    "setsAgainst": 20,
    "setCoef": 0.35,
    "pointsFor": 484,
    "pointsAgainst": 617,
    "pointCoef": 0.784,
    "points": 3
  },
  {
    "id": "std-cat-infantil-fem-blanco-1",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 5,
    "pg2": 0,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 17,
    "setsAgainst": 3,
    "setCoef": 5.667,
    "pointsFor": 481,
    "pointsAgainst": 321,
    "pointCoef": 1.498,
    "points": 16
  },
  {
    "id": "std-cat-infantil-fem-blanco-2",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "CEV INFANTIL BLANCO",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 3,
    "pg2": 2,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 15,
    "setsAgainst": 5,
    "setCoef": 3,
    "pointsFor": 435,
    "pointsAgainst": 349,
    "pointCoef": 1.246,
    "points": 13
  },
  {
    "id": "std-cat-infantil-fem-blanco-3",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "AD ASUNCIÓN",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 4,
    "pg2": 0,
    "pp1": 1,
    "pp0": 1,
    "setsFor": 14,
    "setsAgainst": 6,
    "setCoef": 2.333,
    "pointsFor": 460,
    "pointsAgainst": 351,
    "pointCoef": 1.311,
    "points": 13
  },
  {
    "id": "std-cat-infantil-fem-blanco-4",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 3,
    "pg2": 1,
    "pp1": 1,
    "pp0": 1,
    "setsFor": 14,
    "setsAgainst": 8,
    "setCoef": 1.75,
    "pointsFor": 474,
    "pointsAgainst": 359,
    "pointCoef": 1.32,
    "points": 12
  },
  {
    "id": "std-cat-infantil-fem-blanco-5",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "CLUB NERJA ATLETISMO",
    "isCurrentClub": false,
    "played": 6,
    "won": 3,
    "lost": 3,
    "pg3": 2,
    "pg2": 1,
    "pp1": 1,
    "pp0": 2,
    "setsFor": 12,
    "setsAgainst": 12,
    "setCoef": 1,
    "pointsFor": 499,
    "pointsAgainst": 508,
    "pointCoef": 0.982,
    "points": 9
  },
  {
    "id": "std-cat-infantil-fem-blanco-6",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isCurrentClub": true,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 2,
    "pg2": 0,
    "pp1": 0,
    "pp0": 3,
    "setsFor": 6,
    "setsAgainst": 10,
    "setCoef": 0.6,
    "pointsFor": 304,
    "pointsAgainst": 364,
    "pointCoef": 0.835,
    "points": 6
  },
  {
    "id": "std-cat-infantil-fem-blanco-7",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "LA VEGA",
    "isCurrentClub": false,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 1,
    "pg2": 0,
    "pp1": 0,
    "pp0": 4,
    "setsFor": 3,
    "setsAgainst": 12,
    "setCoef": 0.25,
    "pointsFor": 282,
    "pointsAgainst": 367,
    "pointCoef": 0.768,
    "points": 3
  },
  {
    "id": "std-cat-infantil-fem-blanco-8",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "EMV ALH.GRANDE",
    "isCurrentClub": false,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 0,
    "pg2": 1,
    "pp1": 0,
    "pp0": 4,
    "setsFor": 3,
    "setsAgainst": 14,
    "setCoef": 0.214,
    "pointsFor": 250,
    "pointsAgainst": 406,
    "pointCoef": 0.616,
    "points": 2
  },
  {
    "id": "std-cat-infantil-fem-blanco-9",
    "categoryId": "cat-infantil-fem-blanco",
    "teamName": "INTER PLAYAS",
    "isCurrentClub": false,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 1,
    "pp0": 5,
    "setsFor": 4,
    "setsAgainst": 18,
    "setCoef": 0.222,
    "pointsFor": 359,
    "pointsAgainst": 519,
    "pointCoef": 0.692,
    "points": 1
  },
  {
    "id": "std-cat-infantil-fem-gris-1",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "EMV ALHAURIN EL GRANDE ROJO",
    "isCurrentClub": false,
    "played": 6,
    "won": 6,
    "lost": 0,
    "pg3": 5,
    "pg2": 1,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 18,
    "setsAgainst": 3,
    "setCoef": 6,
    "pointsFor": 509,
    "pointsAgainst": 277,
    "pointCoef": 1.838,
    "points": 17
  },
  {
    "id": "std-cat-infantil-fem-gris-2",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "FUENGIROLA CV B",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 5,
    "pg2": 0,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 17,
    "setsAgainst": 4,
    "setCoef": 4.25,
    "pointsFor": 488,
    "pointsAgainst": 353,
    "pointCoef": 1.382,
    "points": 16
  },
  {
    "id": "std-cat-infantil-fem-gris-3",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "COSTA DEL VOLEY NEGRO",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 3,
    "pg2": 1,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 16,
    "setsAgainst": 10,
    "setCoef": 1.6,
    "pointsFor": 549,
    "pointsAgainst": 485,
    "pointCoef": 1.132,
    "points": 13
  },
  {
    "id": "std-cat-infantil-fem-gris-4",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "3STEVOLEY B",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 3,
    "pg2": 1,
    "pp1": 1,
    "pp0": 1,
    "setsFor": 14,
    "setsAgainst": 9,
    "setCoef": 1.556,
    "pointsFor": 493,
    "pointsAgainst": 470,
    "pointCoef": 1.049,
    "points": 12
  },
  {
    "id": "std-cat-infantil-fem-gris-5",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "MIJAS VOLEY BLANCO",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 3,
    "pg2": 1,
    "pp1": 0,
    "pp0": 2,
    "setsFor": 13,
    "setsAgainst": 8,
    "setCoef": 1.625,
    "pointsFor": 459,
    "pointsAgainst": 422,
    "pointCoef": 1.088,
    "points": 11
  },
  {
    "id": "std-cat-infantil-fem-gris-6",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "UDA BENALMADENA B",
    "isCurrentClub": false,
    "played": 7,
    "won": 3,
    "lost": 4,
    "pg3": 3,
    "pg2": 0,
    "pp1": 1,
    "pp0": 3,
    "setsFor": 12,
    "setsAgainst": 13,
    "setCoef": 0.923,
    "pointsFor": 490,
    "pointsAgainst": 557,
    "pointCoef": 0.88,
    "points": 10
  },
  {
    "id": "std-cat-infantil-fem-gris-7",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "NUEVA OLA",
    "isCurrentClub": false,
    "played": 7,
    "won": 2,
    "lost": 5,
    "pg3": 1,
    "pg2": 1,
    "pp1": 0,
    "pp0": 5,
    "setsFor": 6,
    "setsAgainst": 17,
    "setCoef": 0.353,
    "pointsFor": 438,
    "pointsAgainst": 541,
    "pointCoef": 0.81,
    "points": 5
  },
  {
    "id": "std-cat-infantil-fem-gris-8",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "CEV INFANTIL NEGRO",
    "isCurrentClub": false,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 6,
    "setsFor": 3,
    "setsAgainst": 18,
    "setCoef": 0.167,
    "pointsFor": 371,
    "pointsAgainst": 520,
    "pointCoef": 0.713,
    "points": 0
  },
  {
    "id": "std-cat-infantil-fem-gris-9",
    "categoryId": "cat-infantil-fem-gris",
    "teamName": "VOLEIBOL SAN PEDRO GRIS",
    "isCurrentClub": true,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 0,
    "pp0": 6,
    "setsFor": 1,
    "setsAgainst": 18,
    "setCoef": 0.056,
    "pointsFor": 294,
    "pointsAgainst": 466,
    "pointCoef": 0.631,
    "points": 0
  },
  {
    "id": "std-cat-alevin-masc-rojo-1",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "COSTA DEL VOLEY",
    "isCurrentClub": false,
    "played": 6,
    "won": 6,
    "lost": 0,
    "pg3": 0,
    "pg2": 6,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 12,
    "setsAgainst": 1,
    "setCoef": 12,
    "pointsFor": 186,
    "pointsAgainst": 87,
    "pointCoef": 2.138,
    "points": 12
  },
  {
    "id": "std-cat-alevin-masc-rojo-2",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 0,
    "pg2": 5,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 11,
    "setsAgainst": 2,
    "setCoef": 5.5,
    "pointsFor": 183,
    "pointsAgainst": 121,
    "pointCoef": 1.512,
    "points": 11
  },
  {
    "id": "std-cat-alevin-masc-rojo-3",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 0,
    "pg2": 5,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 2,
    "setCoef": 5,
    "pointsFor": 174,
    "pointsAgainst": 100,
    "pointCoef": 1.74,
    "points": 11
  },
  {
    "id": "std-cat-alevin-masc-rojo-4",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "3STEVOLEY A",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 0,
    "pg2": 4,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 6,
    "setCoef": 1.333,
    "pointsFor": 167,
    "pointsAgainst": 149,
    "pointCoef": 1.121,
    "points": 10
  },
  {
    "id": "std-cat-alevin-masc-rojo-5",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isCurrentClub": false,
    "played": 6,
    "won": 3,
    "lost": 3,
    "pg3": 0,
    "pg2": 3,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 7,
    "setsAgainst": 6,
    "setCoef": 1.167,
    "pointsFor": 159,
    "pointsAgainst": 159,
    "pointCoef": 1,
    "points": 9
  },
  {
    "id": "std-cat-alevin-masc-rojo-6",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 0,
    "pg2": 2,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 5,
    "setsAgainst": 9,
    "setCoef": 0.556,
    "pointsFor": 152,
    "pointsAgainst": 169,
    "pointCoef": 0.899,
    "points": 8
  },
  {
    "id": "std-cat-alevin-masc-rojo-7",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isCurrentClub": false,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 0,
    "pg2": 2,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 8,
    "setCoef": 0.5,
    "pointsFor": 133,
    "pointsAgainst": 162,
    "pointCoef": 0.821,
    "points": 8
  },
  {
    "id": "std-cat-alevin-masc-rojo-8",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "UNION MALAGUEÑA",
    "isCurrentClub": false,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 0,
    "pg2": 2,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 8,
    "setCoef": 0.5,
    "pointsFor": 122,
    "pointsAgainst": 168,
    "pointCoef": 0.726,
    "points": 8
  },
  {
    "id": "std-cat-alevin-masc-rojo-9",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 6,
    "won": 1,
    "lost": 5,
    "pg3": 0,
    "pg2": 1,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 3,
    "setsAgainst": 10,
    "setCoef": 0.3,
    "pointsFor": 118,
    "pointsAgainst": 176,
    "pointCoef": 0.67,
    "points": 7
  },
  {
    "id": "std-cat-alevin-masc-rojo-10",
    "categoryId": "cat-alevin-masc-rojo",
    "teamName": "3STEVOLEY B",
    "isCurrentClub": false,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 6,
    "pp0": 0,
    "setsFor": 0,
    "setsAgainst": 12,
    "setCoef": 0,
    "pointsFor": 77,
    "pointsAgainst": 180,
    "pointCoef": 0.428,
    "points": 6
  },
  {
    "id": "std-cat-alevin-masc-negro-1",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "COSTA DEL VOLEY",
    "isCurrentClub": false,
    "played": 6,
    "won": 6,
    "lost": 0,
    "pg3": 0,
    "pg2": 6,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 12,
    "setsAgainst": 1,
    "setCoef": 12,
    "pointsFor": 186,
    "pointsAgainst": 87,
    "pointCoef": 2.138,
    "points": 12
  },
  {
    "id": "std-cat-alevin-masc-negro-2",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 0,
    "pg2": 5,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 11,
    "setsAgainst": 2,
    "setCoef": 5.5,
    "pointsFor": 183,
    "pointsAgainst": 121,
    "pointCoef": 1.512,
    "points": 11
  },
  {
    "id": "std-cat-alevin-masc-negro-3",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 0,
    "pg2": 5,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 2,
    "setCoef": 5,
    "pointsFor": 174,
    "pointsAgainst": 100,
    "pointCoef": 1.74,
    "points": 11
  },
  {
    "id": "std-cat-alevin-masc-negro-4",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "3STEVOLEY A",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 0,
    "pg2": 4,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 6,
    "setCoef": 1.333,
    "pointsFor": 167,
    "pointsAgainst": 149,
    "pointCoef": 1.121,
    "points": 10
  },
  {
    "id": "std-cat-alevin-masc-negro-5",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isCurrentClub": false,
    "played": 6,
    "won": 3,
    "lost": 3,
    "pg3": 0,
    "pg2": 3,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 7,
    "setsAgainst": 6,
    "setCoef": 1.167,
    "pointsFor": 159,
    "pointsAgainst": 159,
    "pointCoef": 1,
    "points": 9
  },
  {
    "id": "std-cat-alevin-masc-negro-6",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 0,
    "pg2": 2,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 5,
    "setsAgainst": 9,
    "setCoef": 0.556,
    "pointsFor": 152,
    "pointsAgainst": 169,
    "pointCoef": 0.899,
    "points": 8
  },
  {
    "id": "std-cat-alevin-masc-negro-7",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isCurrentClub": false,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 0,
    "pg2": 2,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 8,
    "setCoef": 0.5,
    "pointsFor": 133,
    "pointsAgainst": 162,
    "pointCoef": 0.821,
    "points": 8
  },
  {
    "id": "std-cat-alevin-masc-negro-8",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "UNION MALAGUEÑA",
    "isCurrentClub": false,
    "played": 6,
    "won": 2,
    "lost": 4,
    "pg3": 0,
    "pg2": 2,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 8,
    "setCoef": 0.5,
    "pointsFor": 122,
    "pointsAgainst": 168,
    "pointCoef": 0.726,
    "points": 8
  },
  {
    "id": "std-cat-alevin-masc-negro-9",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 6,
    "won": 1,
    "lost": 5,
    "pg3": 0,
    "pg2": 1,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 3,
    "setsAgainst": 10,
    "setCoef": 0.3,
    "pointsFor": 118,
    "pointsAgainst": 176,
    "pointCoef": 0.67,
    "points": 7
  },
  {
    "id": "std-cat-alevin-masc-negro-10",
    "categoryId": "cat-alevin-masc-negro",
    "teamName": "3STEVOLEY B",
    "isCurrentClub": false,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 6,
    "pp0": 0,
    "setsFor": 0,
    "setsAgainst": 12,
    "setCoef": 0,
    "pointsFor": 77,
    "pointsAgainst": 180,
    "pointCoef": 0.428,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-rojo-1",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 0,
    "pg2": 5,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 11,
    "setsAgainst": 2,
    "setCoef": 5.5,
    "pointsFor": 180,
    "pointsAgainst": 96,
    "pointCoef": 1.875,
    "points": 11
  },
  {
    "id": "std-cat-alevin-fem-rojo-2",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 2,
    "setCoef": 5,
    "pointsFor": 163,
    "pointsAgainst": 85,
    "pointCoef": 1.918,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-rojo-3",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "CV PIZARRA LA FUENSANTA MORADO",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 0,
    "pg2": 4,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 4,
    "setCoef": 2,
    "pointsFor": 153,
    "pointsAgainst": 121,
    "pointCoef": 1.264,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-rojo-4",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 5,
    "setCoef": 1.2,
    "pointsFor": 131,
    "pointsAgainst": 124,
    "pointCoef": 1.056,
    "points": 8
  },
  {
    "id": "std-cat-alevin-fem-rojo-5",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "FUENGIROLA CV",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 7,
    "setCoef": 0.857,
    "pointsFor": 154,
    "pointsAgainst": 156,
    "pointCoef": 0.987,
    "points": 8
  },
  {
    "id": "std-cat-alevin-fem-rojo-6",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "COSTA DEL VOLEY BLANCO",
    "isCurrentClub": false,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 6,
    "setCoef": 1,
    "pointsFor": 134,
    "pointsAgainst": 140,
    "pointCoef": 0.957,
    "points": 7
  },
  {
    "id": "std-cat-alevin-fem-rojo-7",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 7,
    "setCoef": 0.857,
    "pointsFor": 144,
    "pointsAgainst": 150,
    "pointCoef": 0.96,
    "points": 7
  },
  {
    "id": "std-cat-alevin-fem-rojo-8",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "COSTA DEL VOLEY ROSA",
    "isCurrentClub": false,
    "played": 4,
    "won": 2,
    "lost": 2,
    "pg3": 0,
    "pg2": 2,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 4,
    "setCoef": 1,
    "pointsFor": 92,
    "pointsAgainst": 100,
    "pointCoef": 0.92,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-rojo-9",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "3STEVOLEY",
    "isCurrentClub": false,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 6,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 12,
    "setCoef": 0.083,
    "pointsFor": 107,
    "pointsAgainst": 183,
    "pointCoef": 0.585,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-rojo-10",
    "categoryId": "cat-alevin-fem-rojo",
    "teamName": "NUEVA OLA",
    "isCurrentClub": false,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 10,
    "setCoef": 0.1,
    "pointsFor": 54,
    "pointsAgainst": 157,
    "pointCoef": 0.344,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-negro-1",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 6,
    "won": 5,
    "lost": 1,
    "pg3": 0,
    "pg2": 5,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 11,
    "setsAgainst": 2,
    "setCoef": 5.5,
    "pointsFor": 180,
    "pointsAgainst": 96,
    "pointCoef": 1.875,
    "points": 11
  },
  {
    "id": "std-cat-alevin-fem-negro-2",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "CV PIZARRA LA FUENSANTA AZUL",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 2,
    "setCoef": 5,
    "pointsFor": 163,
    "pointsAgainst": 85,
    "pointCoef": 1.918,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-negro-3",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "CV PIZARRA LA FUENSANTA MORADO",
    "isCurrentClub": false,
    "played": 6,
    "won": 4,
    "lost": 2,
    "pg3": 0,
    "pg2": 4,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 4,
    "setCoef": 2,
    "pointsFor": 153,
    "pointsAgainst": 121,
    "pointCoef": 1.264,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-negro-4",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 5,
    "setCoef": 1.2,
    "pointsFor": 131,
    "pointsAgainst": 124,
    "pointCoef": 1.056,
    "points": 8
  },
  {
    "id": "std-cat-alevin-fem-negro-5",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "FUENGIROLA CV",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 7,
    "setCoef": 0.857,
    "pointsFor": 154,
    "pointsAgainst": 156,
    "pointCoef": 0.987,
    "points": 8
  },
  {
    "id": "std-cat-alevin-fem-negro-6",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "COSTA DEL VOLEY BLANCO",
    "isCurrentClub": false,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 6,
    "setCoef": 1,
    "pointsFor": 134,
    "pointsAgainst": 140,
    "pointCoef": 0.957,
    "points": 7
  },
  {
    "id": "std-cat-alevin-fem-negro-7",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 7,
    "setCoef": 0.857,
    "pointsFor": 144,
    "pointsAgainst": 150,
    "pointCoef": 0.96,
    "points": 7
  },
  {
    "id": "std-cat-alevin-fem-negro-8",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "COSTA DEL VOLEY ROSA",
    "isCurrentClub": false,
    "played": 4,
    "won": 2,
    "lost": 2,
    "pg3": 0,
    "pg2": 2,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 4,
    "setCoef": 1,
    "pointsFor": 92,
    "pointsAgainst": 100,
    "pointCoef": 0.92,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-negro-9",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "3STEVOLEY",
    "isCurrentClub": false,
    "played": 6,
    "won": 0,
    "lost": 6,
    "pg3": 0,
    "pg2": 0,
    "pp1": 6,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 12,
    "setCoef": 0.083,
    "pointsFor": 107,
    "pointsAgainst": 183,
    "pointCoef": 0.585,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-negro-10",
    "categoryId": "cat-alevin-fem-negro",
    "teamName": "NUEVA OLA",
    "isCurrentClub": false,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 10,
    "setCoef": 0.1,
    "pointsFor": 54,
    "pointsAgainst": 157,
    "pointCoef": 0.344,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-azul-1",
    "categoryId": "cat-alevin-fem-azul",
    "teamName": "COSTA DEL VOLEY NEGRO",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 0,
    "setCoef": 0,
    "pointsFor": 151,
    "pointsAgainst": 86,
    "pointCoef": 1.756,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-azul-2",
    "categoryId": "cat-alevin-fem-azul",
    "teamName": "EMV ALHAURIN EL GRANDE",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 4,
    "setCoef": 2.5,
    "pointsFor": 166,
    "pointsAgainst": 138,
    "pointCoef": 1.203,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-azul-3",
    "categoryId": "cat-alevin-fem-azul",
    "teamName": "CEV ALEVIN",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 9,
    "setsAgainst": 3,
    "setCoef": 3,
    "pointsFor": 160,
    "pointsAgainst": 130,
    "pointCoef": 1.231,
    "points": 9
  },
  {
    "id": "std-cat-alevin-fem-azul-4",
    "categoryId": "cat-alevin-fem-azul",
    "teamName": "MIJAS VOLEY AZUL",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 7,
    "setsAgainst": 4,
    "setCoef": 1.75,
    "pointsFor": 140,
    "pointsAgainst": 115,
    "pointCoef": 1.217,
    "points": 8
  },
  {
    "id": "std-cat-alevin-fem-azul-5",
    "categoryId": "cat-alevin-fem-azul",
    "teamName": "AD ASUNCIÓN",
    "isCurrentClub": false,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 6,
    "setCoef": 0.667,
    "pointsFor": 129,
    "pointsAgainst": 137,
    "pointCoef": 0.942,
    "points": 7
  },
  {
    "id": "std-cat-alevin-fem-azul-6",
    "categoryId": "cat-alevin-fem-azul",
    "teamName": "VOLEIBOL SAN PEDRO AZUL",
    "isCurrentClub": true,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 0,
    "pg2": 1,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 3,
    "setsAgainst": 9,
    "setCoef": 0.333,
    "pointsFor": 118,
    "pointsAgainst": 156,
    "pointCoef": 0.756,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-azul-7",
    "categoryId": "cat-alevin-fem-azul",
    "teamName": "VOLEIBOL SAN PEDRO VERDE",
    "isCurrentClub": true,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 2,
    "setsAgainst": 10,
    "setCoef": 0.2,
    "pointsFor": 113,
    "pointsAgainst": 162,
    "pointCoef": 0.698,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-azul-8",
    "categoryId": "cat-alevin-fem-azul",
    "teamName": "VOLEIBOL SAN PEDRO ROSA",
    "isCurrentClub": true,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 10,
    "setCoef": 0.1,
    "pointsFor": 105,
    "pointsAgainst": 158,
    "pointCoef": 0.665,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-rosa-1",
    "categoryId": "cat-alevin-fem-rosa",
    "teamName": "COSTA DEL VOLEY NEGRO",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 0,
    "setCoef": 0,
    "pointsFor": 151,
    "pointsAgainst": 86,
    "pointCoef": 1.756,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-rosa-2",
    "categoryId": "cat-alevin-fem-rosa",
    "teamName": "EMV ALHAURIN EL GRANDE",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 4,
    "setCoef": 2.5,
    "pointsFor": 166,
    "pointsAgainst": 138,
    "pointCoef": 1.203,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-rosa-3",
    "categoryId": "cat-alevin-fem-rosa",
    "teamName": "CEV ALEVIN",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 9,
    "setsAgainst": 3,
    "setCoef": 3,
    "pointsFor": 160,
    "pointsAgainst": 130,
    "pointCoef": 1.231,
    "points": 9
  },
  {
    "id": "std-cat-alevin-fem-rosa-4",
    "categoryId": "cat-alevin-fem-rosa",
    "teamName": "MIJAS VOLEY AZUL",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 7,
    "setsAgainst": 4,
    "setCoef": 1.75,
    "pointsFor": 140,
    "pointsAgainst": 115,
    "pointCoef": 1.217,
    "points": 8
  },
  {
    "id": "std-cat-alevin-fem-rosa-5",
    "categoryId": "cat-alevin-fem-rosa",
    "teamName": "AD ASUNCIÓN",
    "isCurrentClub": false,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 6,
    "setCoef": 0.667,
    "pointsFor": 129,
    "pointsAgainst": 137,
    "pointCoef": 0.942,
    "points": 7
  },
  {
    "id": "std-cat-alevin-fem-rosa-6",
    "categoryId": "cat-alevin-fem-rosa",
    "teamName": "VOLEIBOL SAN PEDRO AZUL",
    "isCurrentClub": true,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 0,
    "pg2": 1,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 3,
    "setsAgainst": 9,
    "setCoef": 0.333,
    "pointsFor": 118,
    "pointsAgainst": 156,
    "pointCoef": 0.756,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-rosa-7",
    "categoryId": "cat-alevin-fem-rosa",
    "teamName": "VOLEIBOL SAN PEDRO VERDE",
    "isCurrentClub": true,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 2,
    "setsAgainst": 10,
    "setCoef": 0.2,
    "pointsFor": 113,
    "pointsAgainst": 162,
    "pointCoef": 0.698,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-rosa-8",
    "categoryId": "cat-alevin-fem-rosa",
    "teamName": "VOLEIBOL SAN PEDRO ROSA",
    "isCurrentClub": true,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 10,
    "setCoef": 0.1,
    "pointsFor": 105,
    "pointsAgainst": 158,
    "pointCoef": 0.665,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-verde-1",
    "categoryId": "cat-alevin-fem-verde",
    "teamName": "COSTA DEL VOLEY NEGRO",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 0,
    "setCoef": 0,
    "pointsFor": 151,
    "pointsAgainst": 86,
    "pointCoef": 1.756,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-verde-2",
    "categoryId": "cat-alevin-fem-verde",
    "teamName": "EMV ALHAURIN EL GRANDE",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 4,
    "setCoef": 2.5,
    "pointsFor": 166,
    "pointsAgainst": 138,
    "pointCoef": 1.203,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-verde-3",
    "categoryId": "cat-alevin-fem-verde",
    "teamName": "CEV ALEVIN",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 9,
    "setsAgainst": 3,
    "setCoef": 3,
    "pointsFor": 160,
    "pointsAgainst": 130,
    "pointCoef": 1.231,
    "points": 9
  },
  {
    "id": "std-cat-alevin-fem-verde-4",
    "categoryId": "cat-alevin-fem-verde",
    "teamName": "MIJAS VOLEY AZUL",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 7,
    "setsAgainst": 4,
    "setCoef": 1.75,
    "pointsFor": 140,
    "pointsAgainst": 115,
    "pointCoef": 1.217,
    "points": 8
  },
  {
    "id": "std-cat-alevin-fem-verde-5",
    "categoryId": "cat-alevin-fem-verde",
    "teamName": "AD ASUNCIÓN",
    "isCurrentClub": false,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 6,
    "setCoef": 0.667,
    "pointsFor": 129,
    "pointsAgainst": 137,
    "pointCoef": 0.942,
    "points": 7
  },
  {
    "id": "std-cat-alevin-fem-verde-6",
    "categoryId": "cat-alevin-fem-verde",
    "teamName": "VOLEIBOL SAN PEDRO AZUL",
    "isCurrentClub": true,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 0,
    "pg2": 1,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 3,
    "setsAgainst": 9,
    "setCoef": 0.333,
    "pointsFor": 118,
    "pointsAgainst": 156,
    "pointCoef": 0.756,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-verde-7",
    "categoryId": "cat-alevin-fem-verde",
    "teamName": "VOLEIBOL SAN PEDRO VERDE",
    "isCurrentClub": true,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 2,
    "setsAgainst": 10,
    "setCoef": 0.2,
    "pointsFor": 113,
    "pointsAgainst": 162,
    "pointCoef": 0.698,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-verde-8",
    "categoryId": "cat-alevin-fem-verde",
    "teamName": "VOLEIBOL SAN PEDRO ROSA",
    "isCurrentClub": true,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 10,
    "setCoef": 0.1,
    "pointsFor": 105,
    "pointsAgainst": 158,
    "pointCoef": 0.665,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-blanco-1",
    "categoryId": "cat-alevin-fem-blanco",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 2,
    "setCoef": 5,
    "pointsFor": 157,
    "pointsAgainst": 116,
    "pointCoef": 1.353,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-blanco-2",
    "categoryId": "cat-alevin-fem-blanco",
    "teamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 9,
    "setsAgainst": 3,
    "setCoef": 3,
    "pointsFor": 164,
    "pointsAgainst": 100,
    "pointCoef": 1.64,
    "points": 9
  },
  {
    "id": "std-cat-alevin-fem-blanco-3",
    "categoryId": "cat-alevin-fem-blanco",
    "teamName": "COSTA DEL VOLEY VERDE",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 3,
    "setCoef": 2.667,
    "pointsFor": 167,
    "pointsAgainst": 97,
    "pointCoef": 1.722,
    "points": 9
  },
  {
    "id": "std-cat-alevin-fem-blanco-4",
    "categoryId": "cat-alevin-fem-blanco",
    "teamName": "NERJA ATLETISMO CLUB",
    "isCurrentClub": false,
    "played": 4,
    "won": 2,
    "lost": 2,
    "pg3": 0,
    "pg2": 2,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 5,
    "setsAgainst": 4,
    "setCoef": 1.25,
    "pointsFor": 104,
    "pointsAgainst": 100,
    "pointCoef": 1.04,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-blanco-5",
    "categoryId": "cat-alevin-fem-blanco",
    "teamName": "EMV ALH. GRANDE ROJO",
    "isCurrentClub": false,
    "played": 4,
    "won": 2,
    "lost": 2,
    "pg3": 0,
    "pg2": 2,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 5,
    "setCoef": 0.8,
    "pointsFor": 101,
    "pointsAgainst": 122,
    "pointCoef": 0.828,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-blanco-6",
    "categoryId": "cat-alevin-fem-blanco",
    "teamName": "VOLEIBOL SAN PEDRO GRIS",
    "isCurrentClub": true,
    "played": 4,
    "won": 1,
    "lost": 3,
    "pg3": 0,
    "pg2": 1,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 6,
    "setCoef": 0.667,
    "pointsFor": 100,
    "pointsAgainst": 112,
    "pointCoef": 0.893,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-blanco-7",
    "categoryId": "cat-alevin-fem-blanco",
    "teamName": "MIJAS VOLEY BLANCO",
    "isCurrentClub": false,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 10,
    "setCoef": 0.1,
    "pointsFor": 77,
    "pointsAgainst": 155,
    "pointCoef": 0.497,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-blanco-8",
    "categoryId": "cat-alevin-fem-blanco",
    "teamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isCurrentClub": true,
    "played": 4,
    "won": 0,
    "lost": 4,
    "pg3": 0,
    "pg2": 0,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 0,
    "setsAgainst": 8,
    "setCoef": 0,
    "pointsFor": 52,
    "pointsAgainst": 120,
    "pointCoef": 0.433,
    "points": 4
  },
  {
    "id": "std-cat-alevin-fem-gris-1",
    "categoryId": "cat-alevin-fem-gris",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 2,
    "setCoef": 5,
    "pointsFor": 157,
    "pointsAgainst": 116,
    "pointCoef": 1.353,
    "points": 10
  },
  {
    "id": "std-cat-alevin-fem-gris-2",
    "categoryId": "cat-alevin-fem-gris",
    "teamName": "CV PIZARRA LA FUENSANTA BLANCO",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 9,
    "setsAgainst": 3,
    "setCoef": 3,
    "pointsFor": 164,
    "pointsAgainst": 100,
    "pointCoef": 1.64,
    "points": 9
  },
  {
    "id": "std-cat-alevin-fem-gris-3",
    "categoryId": "cat-alevin-fem-gris",
    "teamName": "COSTA DEL VOLEY VERDE",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 3,
    "setCoef": 2.667,
    "pointsFor": 167,
    "pointsAgainst": 97,
    "pointCoef": 1.722,
    "points": 9
  },
  {
    "id": "std-cat-alevin-fem-gris-4",
    "categoryId": "cat-alevin-fem-gris",
    "teamName": "NERJA ATLETISMO CLUB",
    "isCurrentClub": false,
    "played": 4,
    "won": 2,
    "lost": 2,
    "pg3": 0,
    "pg2": 2,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 5,
    "setsAgainst": 4,
    "setCoef": 1.25,
    "pointsFor": 104,
    "pointsAgainst": 100,
    "pointCoef": 1.04,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-gris-5",
    "categoryId": "cat-alevin-fem-gris",
    "teamName": "EMV ALH. GRANDE ROJO",
    "isCurrentClub": false,
    "played": 4,
    "won": 2,
    "lost": 2,
    "pg3": 0,
    "pg2": 2,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 5,
    "setCoef": 0.8,
    "pointsFor": 101,
    "pointsAgainst": 122,
    "pointCoef": 0.828,
    "points": 6
  },
  {
    "id": "std-cat-alevin-fem-gris-6",
    "categoryId": "cat-alevin-fem-gris",
    "teamName": "VOLEIBOL SAN PEDRO GRIS",
    "isCurrentClub": true,
    "played": 4,
    "won": 1,
    "lost": 3,
    "pg3": 0,
    "pg2": 1,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 6,
    "setCoef": 0.667,
    "pointsFor": 100,
    "pointsAgainst": 112,
    "pointCoef": 0.893,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-gris-7",
    "categoryId": "cat-alevin-fem-gris",
    "teamName": "MIJAS VOLEY BLANCO",
    "isCurrentClub": false,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 1,
    "setsAgainst": 10,
    "setCoef": 0.1,
    "pointsFor": 77,
    "pointsAgainst": 155,
    "pointCoef": 0.497,
    "points": 5
  },
  {
    "id": "std-cat-alevin-fem-gris-8",
    "categoryId": "cat-alevin-fem-gris",
    "teamName": "VOLEIBOL SAN PEDRO BLANCO",
    "isCurrentClub": true,
    "played": 4,
    "won": 0,
    "lost": 4,
    "pg3": 0,
    "pg2": 0,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 0,
    "setsAgainst": 8,
    "setCoef": 0,
    "pointsFor": 52,
    "pointsAgainst": 120,
    "pointCoef": 0.433,
    "points": 4
  },
  {
    "id": "std-cat-benjamin-masc-1",
    "categoryId": "cat-benjamin-masc",
    "teamName": "CARTAMA",
    "isCurrentClub": false,
    "played": 4,
    "won": 4,
    "lost": 0,
    "pg3": 0,
    "pg2": 4,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 1,
    "setCoef": 8,
    "pointsFor": 132,
    "pointsAgainst": 76,
    "pointCoef": 1.737,
    "points": 8
  },
  {
    "id": "std-cat-benjamin-masc-2",
    "categoryId": "cat-benjamin-masc",
    "teamName": "VOLEIBOL SAN PEDRO",
    "isCurrentClub": true,
    "played": 4,
    "won": 2,
    "lost": 2,
    "pg3": 0,
    "pg2": 2,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 5,
    "setsAgainst": 4,
    "setCoef": 1.25,
    "pointsFor": 114,
    "pointsAgainst": 112,
    "pointCoef": 1.018,
    "points": 6
  },
  {
    "id": "std-cat-benjamin-masc-3",
    "categoryId": "cat-benjamin-masc",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 4,
    "won": 0,
    "lost": 4,
    "pg3": 0,
    "pg2": 0,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 0,
    "setsAgainst": 8,
    "setCoef": 0,
    "pointsFor": 63,
    "pointsAgainst": 121,
    "pointCoef": 0.521,
    "points": 4
  },
  {
    "id": "std-cat-benjamin-fem-rojo-1",
    "categoryId": "cat-benjamin-fem-rojo",
    "teamName": "COSTA DEL VOLEY",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 0,
    "setCoef": 0,
    "pointsFor": 150,
    "pointsAgainst": 62,
    "pointCoef": 2.419,
    "points": 10
  },
  {
    "id": "std-cat-benjamin-fem-rojo-2",
    "categoryId": "cat-benjamin-fem-rojo",
    "teamName": "CV PIZARRA LA FUENSANTA",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 2,
    "setCoef": 4,
    "pointsFor": 146,
    "pointsAgainst": 91,
    "pointCoef": 1.604,
    "points": 9
  },
  {
    "id": "std-cat-benjamin-fem-rojo-3",
    "categoryId": "cat-benjamin-fem-rojo",
    "teamName": "MIJAS VOLEY",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 5,
    "setCoef": 1.2,
    "pointsFor": 144,
    "pointsAgainst": 119,
    "pointCoef": 1.21,
    "points": 8
  },
  {
    "id": "std-cat-benjamin-fem-rojo-4",
    "categoryId": "cat-benjamin-fem-rojo",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 6,
    "setCoef": 0.667,
    "pointsFor": 90,
    "pointsAgainst": 135,
    "pointCoef": 0.667,
    "points": 7
  },
  {
    "id": "std-cat-benjamin-fem-rojo-5",
    "categoryId": "cat-benjamin-fem-rojo",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 0,
    "pg2": 1,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 3,
    "setsAgainst": 8,
    "setCoef": 0.375,
    "pointsFor": 100,
    "pointsAgainst": 147,
    "pointCoef": 0.68,
    "points": 6
  },
  {
    "id": "std-cat-benjamin-fem-rojo-6",
    "categoryId": "cat-benjamin-fem-rojo",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 0,
    "setsAgainst": 10,
    "setCoef": 0,
    "pointsFor": 74,
    "pointsAgainst": 150,
    "pointCoef": 0.493,
    "points": 5
  },
  {
    "id": "std-cat-benjamin-fem-negro-1",
    "categoryId": "cat-benjamin-fem-negro",
    "teamName": "COSTA DEL VOLEY",
    "isCurrentClub": false,
    "played": 5,
    "won": 5,
    "lost": 0,
    "pg3": 0,
    "pg2": 5,
    "pp1": 0,
    "pp0": 0,
    "setsFor": 10,
    "setsAgainst": 0,
    "setCoef": 0,
    "pointsFor": 150,
    "pointsAgainst": 62,
    "pointCoef": 2.419,
    "points": 10
  },
  {
    "id": "std-cat-benjamin-fem-negro-2",
    "categoryId": "cat-benjamin-fem-negro",
    "teamName": "CV PIZARRA LA FUENSANTA",
    "isCurrentClub": false,
    "played": 5,
    "won": 4,
    "lost": 1,
    "pg3": 0,
    "pg2": 4,
    "pp1": 1,
    "pp0": 0,
    "setsFor": 8,
    "setsAgainst": 2,
    "setCoef": 4,
    "pointsFor": 146,
    "pointsAgainst": 91,
    "pointCoef": 1.604,
    "points": 9
  },
  {
    "id": "std-cat-benjamin-fem-negro-3",
    "categoryId": "cat-benjamin-fem-negro",
    "teamName": "MIJAS VOLEY",
    "isCurrentClub": false,
    "played": 5,
    "won": 3,
    "lost": 2,
    "pg3": 0,
    "pg2": 3,
    "pp1": 2,
    "pp0": 0,
    "setsFor": 6,
    "setsAgainst": 5,
    "setCoef": 1.2,
    "pointsFor": 144,
    "pointsAgainst": 119,
    "pointCoef": 1.21,
    "points": 8
  },
  {
    "id": "std-cat-benjamin-fem-negro-4",
    "categoryId": "cat-benjamin-fem-negro",
    "teamName": "VOLEIBOL SAN PEDRO ROJO",
    "isCurrentClub": true,
    "played": 5,
    "won": 2,
    "lost": 3,
    "pg3": 0,
    "pg2": 2,
    "pp1": 3,
    "pp0": 0,
    "setsFor": 4,
    "setsAgainst": 6,
    "setCoef": 0.667,
    "pointsFor": 90,
    "pointsAgainst": 135,
    "pointCoef": 0.667,
    "points": 7
  },
  {
    "id": "std-cat-benjamin-fem-negro-5",
    "categoryId": "cat-benjamin-fem-negro",
    "teamName": "ALHAURÍN DE LA TORRE",
    "isCurrentClub": false,
    "played": 5,
    "won": 1,
    "lost": 4,
    "pg3": 0,
    "pg2": 1,
    "pp1": 4,
    "pp0": 0,
    "setsFor": 3,
    "setsAgainst": 8,
    "setCoef": 0.375,
    "pointsFor": 100,
    "pointsAgainst": 147,
    "pointCoef": 0.68,
    "points": 6
  },
  {
    "id": "std-cat-benjamin-fem-negro-6",
    "categoryId": "cat-benjamin-fem-negro",
    "teamName": "VOLEIBOL SAN PEDRO NEGRO",
    "isCurrentClub": true,
    "played": 5,
    "won": 0,
    "lost": 5,
    "pg3": 0,
    "pg2": 0,
    "pp1": 5,
    "pp0": 0,
    "setsFor": 0,
    "setsAgainst": 10,
    "setCoef": 0,
    "pointsFor": 74,
    "pointsAgainst": 150,
    "pointCoef": 0.493,
    "points": 5
  }
];
