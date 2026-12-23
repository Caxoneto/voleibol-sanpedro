# Changelog de Arquitectura, Normativa y Correcciones

Este registro documenta el estado consolidado del proyecto y los cambios recientes para evitar que futuros agentes reviertan decisiones ya consensuadas.

---

## 2026-12-23 — Cierre 2026: Retirada Lotería, Dos Nuevas Noticias, Sync Oficial Completo y Ambientación Navideña con Trineo

* **Sincronización Oficial FAVB y AFADE al 23/12/2026 (`src/lib/favb-data.ts`, `src/lib/afade-data.ts`)**:
  * Consultadas las `244/244` actas/fichas oficiales en `favoley.net` (`OK=243, FAIL=1` en el re-chequeo de guarda), actualizando **`151` partidos finalizados FAVB** (`107 -> 151`, incluyendo `favb-11762` y `favb-11763` cerrados por la nueva guarda temporal de `6h`), `80` `dateUnconfirmed`, `0` partidos de Alevines en `2026-12-05`, `FAVB_PLAYERS` `202 -> 219` (`+17` deportistas nuevos y `153` con convocatorias/doblajes actualizados), `FAVB_STAFF` `40 -> 44` (`+4` técnicos) y `191` filas de `FAVB_STANDINGS`.
  * En `afade-data.ts`, actualizados los `17` partidos (`finished 11 -> 15`) y `18` filas de clasificación (`AFADE_STANDINGS`). Total real al cierre de 2026: **`166` partidos finalizados**, **`48` victorias**, **`14` tie-breaks a cinco sets**, **`0` partidos en juego (`LIVE`) antiguos**.
* **Guarda temporal de 6 horas para partidos `SCHEDULED + parciales` (`src/lib/favb-scraper.ts`)**:
  * Si `favoley.net` mantiene `estado: "proximo"` con parciales cargados pero ya han transcurrido `>= 6h` desde la hora programada, `fetchMatchDetailsJson()` los cierra como `FINISHED` (`Finalizado`) si hay ganador claro (`>= 2` sets y distinto marcador) o `POSTPONED` (`Pendiente de cierre`), evitando que partidos pasados (`favb-11762`, `favb-11763`) queden colgados como `LIVE` en la pestaña `Hoy`.
* **Retirada de la Lotería de Navidad del Inicio (`src/components/HeroLiveBlock.tsx`, `src/app/page.tsx`)**:
  * Eliminado el bloque promocional animado del décimo `15.586` de la cabecera del Hero tras finalizar el sorteo del 22 de diciembre, conservando la noticia `art-loteria-2026` únicamente como archivo histórico en `/noticias`.
* **Nuevas Noticias de Cierre 2026 (`src/lib/public-content.ts`)**:
  * `art-felices-fiestas-2026` (`/noticias/felices-fiestas-2026-cd-voleibol-san-pedro`): felicitación institucional de Navidad y Próspero 2027 a los 28 equipos, `219` deportistas y `44` técnicos con acta oficial FAVB más equipos AFADE, familias, patrocinadores y Tenencia de Alcaldía de San Pedro Alcántara / Ayuntamiento de Marbella, con portada `public/images/noticias/felices-fiestas-2026.jpg`.
  * `art-resumen-inicio-temporada-2026` (`/noticias/balance-inicio-temporada-2026-2027-cierre-ano-cd-voleibol-san-pedro`): balance deportivo exacto al `23/12/2026` (**`166` partidos finalizados**, **`48` victorias**, **`14` tie-breaks** a cinco sets), con portada `public/images/noticias/resumen-inicio-temporada-2026.jpg`.
* **Ambientación Navideña Enriquecida (`src/components/ChristmasAtmosphere.tsx`, `src/app/globals.css`, `src/app/layout.tsx`, `src/components/TopMarquee.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/app/page.tsx`)**:
  * Generados y recortados con chroma-key limpio 3 sprites PNG transparentes (`public/images/navidad/santa-sleigh.png`, `christmas-wreath.png`, `santa-hat.png`).
  * Implementado **trineo de Papá Noel con 4 renos y balón de voleibol** viajando en trayectoria ondulada con estela dorada (`santaSleighFlight`, `sleighTrailSparkle`), **nieve realista multicapa en `<canvas>` HTML5** (3 planos de profundidad, cristales de 6 puntas y viento sinusoidal), **guirnalda frondosa de pino y acebo con 32 bombillas glow**, botón flotante `❄ Navidad ON/OFF` persistido en `localStorage` (`cdv_christmas_fx_v1`), gorro 3D sobre el logo del `Navbar`, corona 3D y nieve acumulada SVG con carámbanos en el Banner Navideño del Hero y en el footer público.
  * Excluida automáticamente en `/admin`, `/club`, `/mi-club`, `/autorizaciones`, `/inscripcion` y `/acceso`; animaciones pausadas bajo `document.hidden` o desde los controles explícitos del usuario (`TopMarquee` ⏸/▶ y `Navidad ON/OFF`).
* **Desbloqueo de animaciones con `prefers-reduced-motion` de Windows y rediseño de tarjetas del carrusel (`src/app/globals.css`, `src/components/TopMarquee.tsx`, `src/components/ChristmasAtmosphere.tsx`, `src/components/HeroMatchesCarousel.tsx`)**:
  * Retirado el bloqueo automático de `@media (prefers-reduced-motion: reduce)` sobre marquesina, trineo, nieve en `<canvas>` y adornos navideños (dado que ya cuentan con controles explícitos de pausa/activación en la interfaz).
  * Ancho adaptativo en `HeroMatchesCarousel` (`sm:w-[460px] lg:w-[520px]` para `1` tarjeta, `sm:w-[calc(50%-0.5rem)] lg:max-w-[580px]` para `2` tarjetas, `sm:w-[360px] lg:w-[390px]` para `3+`) y franja superior dedicada de **estado + fecha completa (día, mes, año) + hora** para partidos `FINISHED` y `LIVE`, separada de los encabezados `S1..S5 | SETS` para evitar truncamientos y agolpamiento.

---

## 2026-12-04 — Corrección Integral de Actualizaciones FAVB/AFADE y Fechas Sin Confirmar

* **Refresco Real sin Bloqueo de Caché (`src/lib/sync-access.ts`, `src/app/api/favb/**`, `src/app/api/afade/sync/route.ts`)**:
  * Corregido el bloqueo silencioso de `?force=true` para usuarios públicos en `/api/favb/sync`, `/api/favb/rosters`, `/api/favb/standings`, `/api/favb/match/[id]` y `/api/afade/sync` mediante `resolveForceSyncAccess()` (cooldown de `3s` para sesión Staff/Admin y `15s` público) y desactivación de `Netlify-CDN-Cache-Control` cuando `force=true` (`Cache-Control: no-store, no-cache, must-revalidate`).
  * Actualizadas las claves de caché en `sports_cache` (`favb_matches_v2`, `favb_rosters_v2`, `favb_standings_v2`, `afade_sync_v2`) y en `localStorage` del navegador (`cdv_synced_matches_v9`, `cdv_synced_standings_v7`) para invalidar inmediatamente cachés previas con fechas obsoletas.
* **Fechas Reprogramadas, Limpieza de `Sin fecha` y Estado `dateUnconfirmed` (`src/lib/favb-scraper.ts`, `src/lib/afade-scraper.ts`, `src/lib/date-utils.ts`)**:
  * Propagación real de fechas y horas desde las 244 fichas completas en `syncFavbData(true)` (incluyendo *upsert* completo de AFADE en el snapshot consolidado y persistencia inmediata tras cada `updateMatchLiveScore`).
  * Introducidos los flags `dateUnconfirmed` y `timeUnconfirmed` en `Match` / `FavbMatch` cuando FAVB o AFADE publican un encuentro pendiente sin fecha (`""` / `Sin fecha`): limpia fechas orientativas antiguas (eliminados los `5` partidos fantasma de Alevines del `05/12/2026` y `91` encuentros `Sin fecha` quedan correctamente marcados), evita falsos estados `APLAZADO` por la regla de 12 horas y protege `formatMadridTime`/`formatMadridDateString` ante entradas vacías o epoch `0`.
  * En UI (`/partidos`, `/calendario`, `HeroMatchesCarousel`, `MatchActaModal`, `src/app/page.tsx`) se muestran etiquetados como `Fecha por confirmar` / `Sin fecha`, ordenados al final por jornada y excluidos de botones `.ics`/Google Calendar, portada `Hoy` (salvo `LIVE`) y `Próximos`.
* **Plantillas y Botones Manuales de Sincronización (`src/app/plantillas/page.tsx`, `src/lib/favb-scraper.ts`, `src/lib/intranet/census-sync.ts`)**:
  * Añadido botón manual de actualización en `/plantillas` (`?force=true&teamId=...`), actualización de `syncFavbRosters()` para leer las fechas vivas de `sports_cache` (descartando `dateUnconfirmed` y ampliando el lookback a `28 días` + actas faltantes con `force=true`), deduplicación de apellidos sueltos en `staffByKey` y activación de `force=true` en `checkFederationDiscrepancies()` (`/club/censo`).
* **Catálogos Estáticos Regenerados (`src/lib/favb-data.ts`, `src/lib/afade-data.ts`)**:
  * Consultadas las `244/244` fichas oficiales en `favoley.net` (`OK=244, FAIL=0`), actualizando `167` partidos (`finished 77 -> 107`, `+30` resultados, `91` con `dateUnconfirmed`, `0` partidos de Alevines en `2026-12-05`), `FAVB_PLAYERS` `186 -> 202` (`+16` deportistas nuevos y `46` con convocatorias/doblajes actualizados sin tocar fichas internas de Neon), `FAVB_STAFF` `34 -> 40` (`+6` técnicos) y `191` filas de `FAVB_STANDINGS`. En `afade-data.ts`, actualizados los `17` partidos (`finished 9 -> 11`) y `18` filas de clasificación.

---

## 2026-11-28 (Rev. Actas Oficiales FAVB y AFADE) — Nuevas Plantillas, Cuerpo Técnico, Resultados y Clasificaciones

* **Revisión Integral de Actas FAVB (`src/lib/favb-data.ts`)**:
  * Consultadas `140` actas oficiales en `favoley.net` (`OK=140, FAIL=0`), actualizando **`138` partidos** (con parciales, árbitros, sedes y actas de convocatoria; partidos finalizados **`38 -> 77`**, `+39` nuevos resultados consolidados y evitando congelar directos `'LIVE'` en el catálogo estático).
  * **Plantillas Canónicas (`FAVB_PLAYERS`: `159 -> 186` deportistas canónicos únicos, `+27` incorporaciones reales sin duplicados ni bajas)**:
    * Poblado por primera vez desde acta oficial **Benjamín Femenino Rojo** (`team-bf-rojo`, `+9` jugadoras y `1` entrenador).
    * Nuevas incorporaciones reales por actas en **Infantil Femenino Blanco** (`+7`), **Infantil Femenino Gris** (`+4`), **Juvenil Femenino Rojo** (`+2`), **Senior Masculino** (`+2`), **Cadete Femenino Rojo** (`+1`), **Cadete Femenino Negro** (`+1`) e **Infantil Femenino Rojo** (`+1`), además de **`132` deportistas** con recuento real de convocatorias y doblajes (`secondaryTeamIds` / `otherTeamCallUps`) actualizados sin tocar fichas internas de `intranet_athletes` / `player_census` en Neon.
  * **Cuerpo Técnico (`FAVB_STAFF`: `29 -> 34`, `+5` técnicos nuevos en actas)** y actualización completa de las **`191` filas de clasificación FAVB** (`FAVB_STANDINGS`).
* **Revisión Liga AFADE (`src/lib/afade-data.ts`)**:
  * Actualizados los **`17` partidos** oficiales en `ligaafade.es` (partidos finalizados **`6 -> 9`**: `afade-2035-j5` Senior Fem, `afade-2041-j3` Juvenil Fem y `afade-2043-j3` Infantil Fem) junto a las **`18` filas de clasificación** (`AFADE_STANDINGS`).

---

## 2026-11-28 — Sincronización `LIVE`-first y Filtro por Categoría/Equipo en el Carrusel de Inicio

* **Fusión completa SSR y Cliente con `/api/favb/sync` (`src/app/page.tsx`, `src/components/HeroMatchesCarousel.tsx`)**:
  * Corregida la omisión de partidos reprogramados o no incluidos en la selección inicial del SSR: tanto `HomePage` como `mergeSyncedMatches` realizan ahora *upsert* completo contra todos los partidos del snapshot federativo en vivo y de `cdv_synced_matches_v8`, actualizando también `dateStr` y `matchDate` al refrescar marcadores individuales.
  * Garantizada la visibilidad de todos los partidos `status === 'LIVE'` en la pestaña `Hoy` (con prioridad de ordenación `LIVE` -> `SCHEDULED` -> `FINISHED` -> `POSTPONED`/`CANCELLED` para que aparezcan en las primeras tarjetas a la izquierda) y auto-reposicionamiento cuando entra un nuevo directo.
  * Ajustado el polling de marcadores individuales a lotes escalonados de máximo 6 partidos (`450ms` entre peticiones) priorizando directos y horarios cercanos + refresco periódico silencioso de `/api/favb/sync` cada 2 minutos para evitar ráfagas `429`.
* **Filtro por Categoría y Equipo en el Carrusel (`src/components/HeroMatchesCarousel.tsx`)**:
  * Añadida fila de filtrado por las 6 categorías principales (`Todas`, `Senior`, `Juvenil`, `Cadete`, `Infantil`, `Alevín`, `Benjamín`) con contadores dinámicos por pestaña (`Finalizados` / `Hoy` / `Próximos`), indicador pulsante rojo en categorías con partidos en juego, sub-filtro de equipo cuando una categoría tiene varios equipos con partidos activos y estado vacío contextualizado.

---

## 2026-11-27 (Rev. UX Firma por Email sin OTP) — Confirmación de Firma Clara, Botón `"Obtener código verificación"` y Flujo de 6 Dígitos

* **Eliminación total de `"OTP"` en textos visibles (`src/app/inscripcion/page.tsx`, `src/app/autorizaciones/page.tsx`, `src/lib/email-otp.ts`, `src/lib/pdf-consent.ts`, `src/lib/consent-store.ts`, `src/app/api/intranet/registration/route.ts`, `src/app/api/consent/*/route.ts`, `src/app/privacidad/page.tsx`, `src/app/admin/consentimientos/page.tsx`)**:
  * Sustituido el término técnico `"OTP"` en toda la interfaz, correos electrónicos, resguardos PDF y errores de API por lenguaje claro orientado a familias y deportistas (*"Confirmar Firma"*, *"clave de verificación al email"*, *"código de verificación"*, *"FIRMA DIGITAL"*), conservando intactos los identificadores internos de código, tablas SQL (`otp_challenges`), endpoints (`/api/consent/send-otp`) y sellado `OTP_EMAIL` en base de datos.
* **Rediseño del bloque de firma por correo en `/inscripcion` y `/autorizaciones`**:
  * Reestructurada la maquetación superior en `/inscripcion` Paso 2 con ancho flexible para título (`Confirmar Firma`) y descripción legible sin texto amontonado a la izquierda.
  * Botón de solicitud en rojo corporativo principal (`bg-primary-container`) con texto corto **`Obtener código verificación`** antes de generar la clave (y botón secundario `Reenviar código` una vez enviada).
  * Ocultado por completo el botón final de continuar/finalizar (`Verificar y Finalizar Inscripción` en `/inscripcion`, y envío en enlace directo / modal de `/autorizaciones`) hasta que la clave haya sido enviada y el usuario haya introducido los 6 dígitos completos.

---

## 2026-11-27 — Simplificación de `/plantillas`, Entrenadores Completos y Estabilidad Mobile en Solicitudes

* **Plantillas Públicas (`src/app/plantillas/page.tsx`, `src/app/api/favb/rosters/route.ts`, `src/lib/favb-scraper.ts`, `src/lib/favb-data.ts`)**:
  * Eliminada la cabecera redundante triple (división repetida, `"Sincronizado con favoley.net (HH:MM)"` y descripción duplicada), los badges `"Capitán"` / `"Federado FAVB"` y la fila inferior repetida `"Dorsal #... / Estado FAVB Inscrito"` (y texto `"Inscrito/a"` sin actas).
  * Enriquecimiento del Cuerpo Técnico desde `intranet_team_staff` / `intranet_users` (filtrando cuentas demo), preservación `"APELLIDOS, NOMBRE"` en `formatCoachFullName` y nombre completo sin truncado en las tarjetas de entrenadores.
* **Correcciones Responsive y Navegación Mobile (`globals.css`, `layout.tsx`, `ViewportScrollReset.tsx`, `/inscripcion`, `/autorizaciones`, `/mi-club*`)**:
  * Corregido desbordamiento horizontal de `<input type="date">` en móviles (`appearance: none`, `min-width: 0`, `max-width: 100%` en contenedores y campos).
  * Fijado `font-size: 16px` en inputs/selects/textareas bajo `640px` y añadido `viewport` explícito en `layout.tsx` para evitar el zoom automático del navegador móvil que descuadraba la vista tras cambiar de campo o paso.
  * Nuevo componente `ViewportScrollReset` y reseteo síncrono de scroll + `blur()` + `resize` al cambiar de ruta o de `step` en `/inscripcion`, `/autorizaciones` y `/mi-club/onboarding`.

---

## 2026-11-26 (Rev. Familiar Multi-Hijo, Hermanos, OAuth y Posiciones) — Alta Agrupada, Descuentos Vinculados y Confirmación de Pago

* **Retirada de Posiciones de Juego y Google OAuth**:
  * Eliminadas todas las referencias de demarcación deportiva en UI y endpoints de plantillas/votación (`src/app/plantillas/page.tsx`, `src/app/fan-zone/page.tsx`, `src/components/MatchActaModal.tsx`, `src/app/mi-club/page.tsx`, `src/app/club/censo/page.tsx`, `src/app/api/public/mvp-vote/route.ts`, `src/app/api/intranet/registration/route.ts`), manteniendo la columna *Posición* en `/clasificacion`.
  * Desactivado por completo el inicio de sesión con Google OAuth en `/acceso`, `/api/intranet/auth/me` y `/api/intranet/auth/oauth/[provider]*`.
* **Buscador Autocompletable de Hermano (`>= 3` caracteres) y Reglas `2º/3º Hermano`**:
  * Añadida columna `sibling_athlete_ids` en `intranet_applied_discounts` y sembradas las reglas `2º Hermano (-10€)` y `3º Hermano (-20€)` en `src/lib/intranet/seed-bootstrap.ts`.
  * Creado `src/components/intranet/SiblingSelectorInput.tsx` e integrado en `/club/censo` y `/club/pagos`: filtra a partir de 3 caracteres priorizando misma familia por email tutor y obliga a elegir al hermano al aplicar descuento `SIBLING`.
* **Inscripción Familiar Multi-Hijo y Portal `/mi-club` Único**:
  * Añadida columna `family_group_id` en `intranet_registration_requests`. Desde `/inscripcion`, un tutor legal puede añadir múltiples hijos/as en una única solicitud familiar (`children[]`, una sola cuenta `TUTOR`, consentimientos RGPD por hijo y firma/OTP únicos) con tarjeta agrupada en `/club/censo` (`SOLICITUD FAMILIAR · N HIJOS/AS`) y resolución individual por hijo.
  * Habilitado acceso directo a `/mi-club` para familias con solicitudes en revisión o rechazadas (`src/lib/intranet/auth.ts`, `src/app/api/intranet/member/route.ts`, `src/app/mi-club/page.tsx`), mostrando estado en vivo por hijo, motivo de rechazo + botón de subsanación, selector único multi-hijo y detalle de descuentos aplicados en `Mis Pagos`.
* **Correo Automático de Pago Confirmado (`src/lib/intranet/payments.ts`)**:
  * `recordManualPayment` genera y adjunta automáticamente el recibo PDF oficial (`REC-...`) enviando email de confirmación al tutor/pagador.
* **Validación E2E en Desarrollo**: Recorrido íntegro en `http://localhost:3000` (familia de 3 hijos bajo usuario único, OTP, acuse familiar, aprobación individual con `2º Hermano (-10€)` y búsqueda >= 3 letras, rechazo subsanable de un hermano, cobro confirmado + recibo PDF y limpieza completa en `dev-intranet`).

---

## 2026-11-26 (Rev. UI/API Censo y Solicitudes) — Refinamiento Operativo de `/club/censo` y Limpieza de Producción

* **Inscripciones y Aprobación (`src/app/club/censo/page.tsx`, `src/app/api/intranet/registration/route.ts`)**:
  * Añadido filtro por equipo y paginación de `15` registros por página en `Solicitudes de Alta` (`Todas` y filtradas).
  * Sustituidos los estados técnicos RGPD por etiquetas claras en español (`RGPD: Firmado` / `No firmado` / `Revocado`) con píldoras verde (`Sí autorizo`) y roja (`No autorizo`).
  * Corregida la persistencia de modificaciones del staff en `approve_registration`: la cuota/plan, descuentos, equipos, dorsal, posición, nombre, apellidos y talla elegidos por el staff prevalecen siempre sobre la solicitud original, regeneran matrícula y cargos si aún no hay abonos (con protección `409` si ya existen pagos), actualizan `selected_product_id` / `selected_price_plan_id` y se comunican íntegramente en el email de confirmación al deportista/tutor.
  * Al rechazar una solicitud `staged` sin otra solicitud ni cuenta asociada, la ficha revierte limpiamente a `'IMPORTADO'` (`Sin registrar`).
* **Plantilla y Comprobador FAVB (`src/app/api/intranet/census/route.ts`, `src/lib/intranet/census-sync.ts`)**:
  * Retirado el botón extra de datos sensibles por fila y tarjeta móvil; al abrir el modal de ficha para el staff se cargan directamente todos los campos (incluidos DNI, fecha de nacimiento, alergias y DNI tutor).
  * Reemplazado `window.confirm` de baja por un modal brutalista (`Confirmar Baja`) acorde al diseño del portal.
  * Separado el estado `'IMPORTADO'` (`"Sin registrar"`) de `'PENDIENTE_VALIDAR'` (`"Pendiente validar"` solo cuando existe solicitud `PENDING` real) y añadido filtro anti-demo en `GET /api/intranet/census`.
  * Sustituido el botón de sincronización destructiva por `Comprobar FAVB`, un comprobador federativo de solo lectura (`checkFederationDiscrepancies`) que no crea ni elimina fichas y ofrece subsanación puntual en 1 clic (`resolve_federation_discrepancy`) o copia del enlace de inscripción.
* **Validación y Limpieza**: Verificación E2E completa (suite API/BBDD `24/24 PASS` + QA visual en navegador Desktop `1440x900` y Mobile `375x812`) y purga íntegra de registros de prueba/demo y normalización de estado `IMPORTADO` en `dev-intranet` y producción (`main`).

---

## 2026-11-26 — Unificación Tolerante de Inscripciones, Mejoras UX Staff y Validación E2E Integral

* **Motor de Unificación con Censo Existente (`src/lib/intranet/athlete-matcher.ts`, `src/lib/intranet/census-sync.ts`)**:
  * Incorporada normalización avanzada (`normalizeNameKey` con pre-transliteración Unicode `ł/ø/ß/...`, eliminación de tildes/diacríticos, partículas `de/del/la/los/...`, guiones y abreviaturas españolas), formato de nombre propio (`formatProperPersonName`), compatibilidad con años estimados FAVB (`birth_date_verified = false`) y scoring por niveles con errata máxima de 1 letra (Damerau-Levenshtein) y prioridad por equipo/categoría sin falsos negativos ni duplicación de fichas.
  * Reutilización de `normalizeNameKey` en `census-sync.ts` preservando los equipos asignados de deportistas ya `VERIFICADO`.
* **Flujo `/inscripcion`, `/acceso` y API (`/api/intranet/registration`)**:
  * Nueva acción `validate_step1` que valida credenciales, bloqueos (`409`), DNI de menor distinto al del tutor (`playerDni !== guardianDni`, `400`) y muestra el aviso de ficha existente identificada antes del Paso 2.
  * Ciclo completo de correos de inscripción: `[OTP-CDV]` en Paso 2 -> `[CDV San Pedro] Solicitud de inscripción recibida (pendiente de revisión)` al enviar -> al **aprobar** (`approve_registration`, tanto nuevas fichas como `staged`), envío de confirmación de acceso a `/mi-club` + resguardo oficial `[AUTORIZACION-CDV]` con PDF adjunto -> al **rechazar** (`reject_registration`), liberación limpia (`BAJA` / `REVOKED` en borradores o `PENDIENTE_VALIDAR` intacta en `staged`) y envío de `[CDV San Pedro] Solicitud de inscripción rechazada · Motivo y subsanación` con el motivo y botón directo al formulario para subsanar con el mismo correo y contraseña.
  * Alineamiento del alcance `EQUIPO` mediante `hasScopedRequestAccess` sobre `intranet_athlete_teams` y aviso ámbar dedicado en `/acceso` ante `403 PENDING_ADMIN_APPROVAL`.
* **Panel Administrativo de Staff (`/club/censo?tab=inscripciones`) y Aislamiento de Correo (`src/lib/email-otp.ts`)**:
  * Badge `"Ficha existente unificada"` vs `"Nueva ficha"` en tarjetas y modal de aprobación + modal de confirmación de rechazo con motivo obligatorio (`adminNotes` mín. 5 caracteres) visible en tarjeta y enviado al solicitante.
  * En desarrollo local, validación MIME + PDF completa mediante `buildMimeMessagePayload` hacia `DEV_E2E_OUTBOX_FILE` para buzones `@e2e-test.voleibolsanpedro.local` sin conectar con Zoho SMTP ni enviar copias al correo real del club.
  * Verificación E2E 100 % superada (adultos `+18`, menores `<14` y `14–17` con tutor compartido, rechazo/re-inscripción, matriz de errores/OTP, flujo UI móvil/desktop en navegador real) con limpieza íntegra de datos temporales en `dev-intranet`.

---

## 2026-11-24 — Remediación Integral: Seguridad (F-01 a F-10), Web/SEO/Rendimiento y Sistema de Diseño Impeccable

* **Seguridad de Autenticación y OAuth (`src/app/acceso/page.tsx`, `api/intranet/auth/*`)**:
  * Desactivación definitiva y bloqueo de Microsoft OAuth multi-tenant (`tenant common`), dejando **Google OAuth** como único proveedor externo activo junto a correo/usuario + contraseña y enlace mágico SMTP.
  * Helper compartido `isMemberBlockedByPendingApproval` aplicado uniformemente en login, enlace mágico y callback de Google OAuth; protección anti-DoS en login y endurecimiento de endpoints cron (`check-reminders`, `payments/send-reminders`) rechazando con `401` cualquier `x-cron-secret` inválido sin fallback a sesión.
* **Cifrado RGPD y Solicitudes de Auto-Inscripción (`src/app/api/intranet/registration/*`, `src/lib/consent-store.ts`)**:
  * Añadida la columna `pending_payload_enc` en `intranet_registration_requests` (cifrado AES-256-GCM con AAD `reg_pending:<athleteId>`) para aislar los datos propuestos de auto-registro hasta su aprobación administrativa (`approve_registration`) sin corromper censo ni consentimientos activos.
  * Generación de tokens de enlaces de categoría con `>= 128` bits (`crypto.randomBytes(16).toString('base64url')`).
  * Endurecimiento de `shredPlayerCryptoKey()` (Art. 17 RGPD) para purgar y anonimizar atómicamente también `intranet_athletes` (`status = 'SHREDDED'`), `intranet_sessions`, `intranet_guardianships`, `intranet_athlete_teams`, `intranet_registration_requests` y PII de pagador en `intranet_enrollments` conservando importes contables y respetando las bitácoras WORM.
* **SEO, Rendimiento y Optimizaciones de Cliente (`src/app/noticias/[slug]`, `src/lib/public-content.ts`, `layout.tsx`, `sitemap.ts`, `robots.ts`, `next.config.mjs`)**:
  * Conversión de `/noticias/[slug]` a **Server Component** (`generateStaticParams`, `generateMetadata`, JSON-LD `NewsArticle`, `lucide-react` a través de `CopyLinkButton`).
  * Nuevo módulo seguro para cliente `src/lib/public-content.ts` (editorial, patrocinadores, cánticos y wallpapers sin arrastrar dependencias de servidor).
  * Nuevos `layout.tsx` de metadatos SEO (`canonical` + `openGraph`) en las 8 rutas públicas cliente y `robots: { index: false, follow: false }` en rutas privadas y de autenticación; sitemap ampliado con `/proteccion-menor`, `robots.ts` y `netlify.toml` con directivas `Disallow` / `X-Robots-Tag: noindex, nofollow` para `/club/`, `/mi-club/`, `/acceso`, `/inscripcion/` y `/api/intranet/*`, `Referrer-Policy: no-referrer` en `/autorizaciones`, `/inscripcion`, `/acceso`, y dominio `https://www.ligaafade.es` añadido a CSP y `remotePatterns`.
  * Optimización de imágenes en origen con `sharp` manteniendo `images: { unoptimized: true }` (0 créditos CDN Netlify).
* **Accesibilidad Impeccable y Componentes UI (`IntranetModal`, `CategoryTeamSelectorBar`, formularios)**:
  * Focus trap, retorno de foco y geometría brutalista `0px` (`shadow-brutal-dark`) en modales y paneles clave.
  * Asociación estricta `<label htmlFor>` en formularios de `/mi-club*` y `/club/*`, prevención de modificación de mayoría de edad por menores y aislamiento de alcance `EQUIPO`.

## 2026-11-19 — Soporte de inicio de sesión por nombre de usuario en `/acceso`

* **Cambio**: `/acceso` (`#login-email` como `type="text"`) y `POST /api/intranet/auth/login` permiten ahora iniciar sesión tanto mediante correo electrónico como mediante nombre de usuario/alias local registrado en `intranet_users` manteniendo el rate limiting por IP y por identificador.

---

## 2026-11-18 (Rev. Seguridad) — Auditoría `/security-audit` y Endurecimiento de la Intranet

* **Control de Acceso y Ámbitos RBAC (`src/lib/intranet/rbac.ts`, `auth/me`, `census`, `ClubShell`)**:
  * Restringida la evaluación de `grant.scope === 'PROPIO'` en `can()` para exigir `athleteId` o `targetUserId` (permitiendo invocación sin sujeto solo en autogestión de staff `substitution.request`), impidiendo escaladas implícitas sobre módulos de staff.
  * Exigido `ctx.isStaff` y alcance efectivo válido en `GET /api/intranet/census`; `/api/intranet/auth/me` expone `staffEffectivePermissions` y `effectivePermissionScopes` filtrados para `ClubShell`.
  * Añadida verificación por equipo sobre expediciones existentes en `upsert_staff_trip` y `delete_staff_trip` (`src/app/api/intranet/trips/route.ts`).
* **Autenticación, Enlaces Mágicos, Invitaciones y OAuth2 (`src/lib/intranet/auth.ts`, `magic`, `invite`, `oauth`, `acceso`)**:
  * Enlaces mágicos apuntando a `/acceso?magic=` y canje exclusivo vía `POST /api/intranet/auth/magic` (`action: 'consume'`) inmune a prefetching `GET` de escáneres de correo, con auditoría `LOGIN_MAGIC_LINK`. `GET /api/intranet/auth/magic` redirige sin consumir el token.
  * Unificada la activación atómica (`claimAndApplyInvitation`) para invitaciones por contraseña y por OAuth2 (incluyendo cuentas pre-creadas `INVITED`, asignación `intranet_team_staff`, `intranet_athletes` / `intranet_guardianships` y revocación de sesiones al cambiar contraseña).
  * Cifrado/autenticación AES-256-GCM de la cookie `cdv_oauth_tx` (`sealOAuthTxCookie` / `unsealOAuthTxCookie`), rate limit por IP y por cuenta en `login`, `magic`, `invite` y `oauth/callback`.
  * Bloqueo explícito (`403`) del endpoint residual `/api/intranet/auth/2fa` mientras 2FA permanezca desactivado.
* **Gobernanza, Pagos, Errores y CSV (`gov`, `payments.ts`, `api-helpers.ts`, `csv-utils.ts`)**:
  * Traspaso de presidencia (`transfer_presidency`) ejecutado en único CTE atómico con rate limit y validación de miembro activo de staff.
  * Validación estricta de pertenencia `athlete_id`, estado abierto y suma de imputaciones en `recordManualPayment` para impedir IDOR financiero cruzado entre deportistas.
  * Sanitización estricta en `handleIntranetApiError` evitando exponer mensajes internos o `NeonDbError` en respuestas `500`, escape HTML en correos de invitación y ampliación anti-Formula Injection CSV (`/^[\\s]*[=+\\-@\\t\\r\\n|]/`).

---

## 2026-11-18 — Sistema Interno de Club (/club), Acceso (/acceso) y Zona de Deportistas (/mi-club)

* **Resumen**: Implementación completa de la Intranet del Club (`/club`), Acceso unificado (`/acceso`) y Zona de Deportistas (`/mi-club`) en la rama `feature/intranet-club` utilizando Neon branch `dev-intranet`.
* **Módulos y Utilidades (`src/lib/intranet/`)**: Añadidos `catalog.ts`, `csv-utils.ts` (con protección contra formula injection `=, +, -, @, \t, \r` y BOM UTF-8), `seed-bootstrap.ts`, `audit.ts`, `rbac.ts`, `auth.ts`, `api-helpers.ts`, `census-sync.ts`, `payments.ts` y `pdf-receipt.ts`.
* **Esquema de Base de Datos (`prisma/schema.prisma`)**: Tablas `intranet_*` para identidad, RBAC, permisos, sesiones, invitaciones, estructura deportiva, censo unificado, asistencia con cola offline (`cdv_attendance_offline_queue_v1`), sustituciones, desplazamientos y pagos.
* **Componentes y UI**:
  * `/acceso`: Acceso con contraseña, enlace mágico SMTP, OAuth2 Google/Microsoft tenant `common`, invitaciones `?invite=` y bootstrap de Presidencia (acceso sin 2FA por decisión del club).
  * `/club`: Intranet por roles y matriz de 40 permisos configurables por Presidencia, gestión de censo, asistencia móvil-first, sustituciones, cuadrantes de partidos, pagos y recibos PDF.
  * `/mi-club`: Portal familiar y de deportistas (incluyendo 14–17 años) para fichas, firma/renovación RGPD y consulta de pagos y recibos en solo lectura.
  * Actualización de `Navbar.tsx` (enlace `/acceso` sustituyendo a FeelSports) y `Footer.tsx` (pie legal compacto en `/club` y `/mi-club`).
  * `src/middleware.ts`: Cabeceras de seguridad `no-store`/`noindex` para proteger `/acceso`, `/club`, `/mi-club` y `/api/intranet/*`.

---

## 2026-11-17 — Aviso informativo RGPD en Actas con Menores Anonimizados

* **Diagnóstico**: El refresco en vivo (`/api/favb/match/[id]` -> `updateMatchLiveScore`) sí sincroniza dorsales, capitanes y staff desde `favoley.net`, pero los nombres de jugadoras menores sin autorización `ACTIVE` (`consent_social_media = true`) aparecen anonimizados como `Deportista #dorsal` por la regla obligatoria `default-deny` (RGPD/LOPDGDD).
* **Cambio**: Añadido aviso contextual en [`src/components/MatchActaModal.tsx`](../src/components/MatchActaModal.tsx) cuando hay jugadoras anonimizadas (`Deportista #`), aclarando el motivo de privacidad y enlazando a `/autorizaciones` para nuestro club.

---

## 2026-11-16 — Estado Consolidado y Limpieza Final

### Documentación para Agentes (`doc/` y `AGENTS.md`)
* Creada la carpeta `doc/` (`00-INDEX-AGENTES.md`, `01-ARQUITECTURA-Y-RUTAS.md`, `02-BASE-DE-DATOS-Y-CRIPTOGRAFIA.md`, `03-AUTORIZACIONES-NORMATIVA-Y-FLUJOS.md`, `04-VARIABLES-DESPLIEGUE-Y-QA.md`, `CHANGELOG.md`) y `AGENTS.md` en la raíz como punto de entrada obligatorio para LLMs/agentes.

### Eliminación de etiquetas visibles "Anexo 05" / "Anexo 06"
* **Motivo**: Evitar jerga burocrática innecesaria en interfaz, tabla admin, CSV, correos y PDF, manteniendo la referencia normativa real (*Orden de 18 de noviembre de 2024, BOJA núm. 229*) en la base jurídica.
* **Archivos**: `src/app/admin/consentimientos/page.tsx`, `src/app/autorizaciones/page.tsx`, `src/lib/email-otp.ts`, `src/lib/pdf-consent.ts`, `src/app/privacidad/page.tsx`, `src/app/api/consent/submit/route.ts`, `src/app/api/admin/consent/route.ts`.

### Reset de jugadores de prueba en Neon
* Rehabilitados los **11 jugadores de prueba** (`demo-cm-1..5`, `demo-sf-1..5`, `p-test-prueba`) a estado pendiente (`player_consents`, `player_crypto_keys` y `otp_challenges` limpiados), restaurando `dni_last5` y `birth_date` en `demo-cm-1` (`0001R`, `10/03/2011`) y `demo-cm-3` (`0003A`, `20/06/2010`) manteniendo intacta la tabla inmutable `player_consents_audit`.

### Auditoría Multidisciplinar Consolidada (Legal, AppSec/Backend, UX/PDF/Admin)
* **Neon DDL**:
  * Añadidas `purpose`, `verified_at` a `otp_challenges`.
  * Añadidas `is_minor_14_to_17`, `otp_challenge_id`, `otp_verified_at` a `player_consents` y `player_consents_audit`.
  * Creado índice único `idx_fanvote_match_ip` en `"FanVote"` y migrado `/api/public/mvp-vote` a `ON CONFLICT ("matchId", "ipHash") DO NOTHING`.
* **Seguridad, OTP y Criptografía (`v3`)**:
  * Vinculación criptográfica de `purpose` (`SIGN` | `REVOKE` | `RECEIPT`) en `otp-v2:${purpose}:...` y exigencia de `verified_at IS NOT NULL`.
  * Integridad `v3` en `consent-store.ts` manteniendo retrocompatibilidad `v1`/`v2`.
  * Bloqueo estricto `SHREDDED` (Art. 17 RGPD), bloqueo de nombre `+18` en backend y UI (`readOnly`), TTL de `verificationToken` ampliado a 20 minutos, exención de `mode: 'inspect'` del `failBucket` y preservación de `dni_last5` al editar censo sin reintroducir DNI.
  * Soporte `directToken` en `/api/consent/revoke` y Paso 1B dual (`RECEIPT` vs `REVOKE`) en `/autorizaciones`.
  * Endurecimiento de pasaporte en `src/lib/validators.ts`.
* **Privacidad, PDF y Vistas Públicas**:
  * Anonimización de menores en `/api/favb/match/[id]` (`person.originCategory`) y `INITIAL_ARTICLES[0]`.
  * PDF ajustado con ajuste automático de hasta 2 líneas en `pdf-consent.ts` (1 página A4) y alcance `"de ámbito autonómico y nacional"`.
  * Aviso de cookies técnico `cdv_cookie_consent_v2` (sin toggle ficticio) y actualización de `/privacidad` (purga OTP 24h, Art. 14 RGPD, Art. 37 RGPD sin DPD).
  * Mejoras responsive (`375x812`) y focus traps en `/autorizaciones`, `/admin/consentimientos`, `SignaturePad`, `StreamingModal`, `MatchActaModal`, `/partidos`, `/calendario`, `/plantillas` y `/noticias`.
