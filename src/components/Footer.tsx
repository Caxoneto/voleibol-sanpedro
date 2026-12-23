'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Code, ExternalLink, Handshake, MapPin } from 'lucide-react';
import { CLUB_INFO } from '@/lib/club-info';
import type { CurrentSponsor } from '@/lib/types';
import CookieSettingsButton from '@/components/CookieSettingsButton';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from '@/components/SocialIcons';

type FooterSectionKey = 'club' | 'sede' | 'enlaces' | 'apoya';

// Catálogo ligero estático de patrocinadores para no arrastrar data-store.ts / favb-data.ts al bundle común
const FOOTER_SPONSORS: CurrentSponsor[] = [
  {
    id: 'sponsor-inch',
    name: 'INCH',
    tagline: 'Thai Noodles • Ramen • Sushi',
    logoUrl: '/images/sponsors/inch.png',
    url: 'https://inchbar.es/inch-san-pedro/',
    bgClass: 'bg-white',
  },
  {
    id: 'sponsor-biscottino',
    name: 'Heladería Biscottino',
    tagline: 'Elaboración artesanal diaria y a la vista',
    logoUrl: '/images/sponsors/heladeria-biscottino.png',
    url: 'https://www.instagram.com/heladeriabiscottino1y2/',
    bgClass: 'bg-white',
  },
  {
    id: 'sponsor-pimentel',
    name: 'Pimentel Artes Gráficas',
    tagline: 'Artes Gráficas',
    logoUrl: '/images/sponsors/pimentel-artes-graficas.png',
    url: 'https://pimentel.es/',
    bgClass: 'bg-white',
  },
  {
    id: 'sponsor-gaucho',
    name: 'Grupo Gaucho',
    tagline: '',
    logoUrl: '/images/sponsors/grupo-gaucho.png',
    url: 'https://grupogaucho.es/',
    bgClass: 'bg-[#0b0a09]',
  },
  {
    id: 'sponsor-morales',
    name: 'Morales Obra Civil',
    tagline: '952 78 19 33',
    logoUrl: '/images/sponsors/morales-obra-civil.png',
    url: 'https://www.valledelsol.org/',
    bgClass: 'bg-white',
  },
  {
    id: 'sponsor-the-unit-fit',
    name: 'The Unit Fit',
    tagline: 'Gimnasio Personalizado • Marbella',
    logoUrl: '/images/sponsors/the-unit-fit.png',
    url: 'https://theunitfit.com/',
    bgClass: 'bg-[#0b0a09]',
  },
  {
    id: 'sponsor-ayuntamiento-marbella',
    name: 'Tenencia de Alcaldía de San Pedro Alcántara • Ayuntamiento de Marbella',
    tagline: 'Ayuntamiento de Marbella',
    logoUrl: '/images/sponsors/ayuntamiento-marbella.png',
    url: 'https://www.marbella.es/',
    bgClass: 'bg-[#0074BD]',
  },
];

function getSafeExternalUrl(raw?: string | null): string {
  if (!raw) return '#';
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.toString() : '#';
  } catch {
    return '#';
  }
}

export default function Footer() {
  const pathname = usePathname();
  const isAdminRoute =
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/club') ||
    pathname?.startsWith('/mi-club');
  const [copyrightYear, setCopyrightYear] = useState<string>('2026');

  const [openSections, setOpenSections] = useState<Record<FooterSectionKey, boolean>>({
    club: false,
    sede: false,
    enlaces: false,
    apoya: false,
  });

  useEffect(() => {
    try {
      const madridYear = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Madrid',
        year: 'numeric',
      }).format(new Date());
      if (/^\d{4}$/.test(madridYear)) {
        setCopyrightYear(madridYear);
      }
    } catch {
      // Fallback seguro
    }
  }, []);

  const toggleSection = (key: FooterSectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // En el área privada de administración mantenemos únicamente el pie legal mínimo
  if (isAdminRoute) {
    return (
      <footer className="w-full bg-surface-container-lowest border-t border-white/5 py-4 text-on-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-tertiary">
          <nav aria-label="Enlaces legales" className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <Link href="/aviso-legal" className="hover:text-primary transition-colors">
              Aviso Legal
            </Link>
            <span className="text-white/20 select-none" aria-hidden="true">•</span>
            <Link href="/privacidad" className="hover:text-primary transition-colors">
              Política de Privacidad
            </Link>
            <span className="text-white/20 select-none" aria-hidden="true">•</span>
            <Link href="/cookies" className="hover:text-primary transition-colors">
              Política de Cookies
            </Link>
            <span className="text-white/20 select-none" aria-hidden="true">•</span>
            <Link href="/accesibilidad" className="hover:text-primary transition-colors">
              Accesibilidad
            </Link>
            <span className="text-white/20 select-none" aria-hidden="true">•</span>
            <Link href="/proteccion-menor" className="text-emerald-300 hover:text-emerald-200 font-semibold transition-colors">
              Protección al Menor (LOPIVI)
            </Link>
            <span className="text-white/20 select-none" aria-hidden="true">•</span>
            <CookieSettingsButton />
          </nav>
          <p className="text-[11px] text-tertiary/80 text-center sm:text-right">
            © {copyrightYear} {CLUB_INFO.federationRegisteredName} (CIF: {CLUB_INFO.cif})
          </p>
        </div>
      </footer>
    );
  }

  const safeMapsUrl = getSafeExternalUrl(CLUB_INFO.venueMapsUrl);

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-amber-300/20 pt-8 pb-8 text-on-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Mensaje festivo navideño con corona 3D en footer público */}
        <div className="mb-6 flex items-center justify-center sm:justify-between gap-3 px-4 py-2.5 bg-gradient-to-r from-[#1f1215] via-[#2a1216] to-[#1a1812] border border-amber-300/30 text-xs text-amber-100">
          <span className="inline-flex items-center gap-2.5 font-label-md uppercase tracking-wider font-bold">
            <img
              src="/images/navidad/christmas-wreath.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="w-7 h-7 object-contain shrink-0"
            />
            <span>Felices Fiestas y Próspero 2027 · C.D. Voleibol San Pedro</span>
          </span>
          <span className="hidden sm:inline text-amber-200/80 text-[11px] uppercase tracking-widest">
            Volvemos en Enero 2027 ✦
          </span>
        </div>

        {/* Cabecera del Footer + RRSS siempre visibles */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 overflow-hidden rounded-none border border-white/10 shrink-0">
              <Image
                src="/images/logo.jpg"
                alt="C.D. Voleibol San Pedro"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="font-headline-sm text-lg uppercase tracking-wider text-on-surface block font-bold leading-tight">
                {CLUB_INFO.name}
              </span>
              <span className="font-label-sm text-[10px] uppercase tracking-widest text-primary font-bold">
                {CLUB_INFO.city} • {CLUB_INFO.socialHashtag}
              </span>
            </div>
          </div>

          {/* Redes Sociales Oficiales con contraste WCAG AA */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <span className="text-[11px] text-tertiary font-semibold uppercase tracking-wider">
              Redes Oficiales:
            </span>
            <div className="grid grid-cols-3 sm:flex items-center gap-2">
              <a
                href={getSafeExternalUrl(CLUB_INFO.instagramUrl)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Oficial del C.D. Voleibol San Pedro"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r from-[#7a219f] via-[#b80022] to-[#9e021d] hover:opacity-95 text-white text-[11px] uppercase tracking-wider font-bold transition-all shadow-[3px_3px_0px_0px_#0e0e0e]"
              >
                <InstagramIcon className="w-4 h-4 text-white shrink-0" />
                <span>Instagram</span>
              </a>
              <a
                href={getSafeExternalUrl(CLUB_INFO.facebookUrl)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Oficial del C.D. Voleibol San Pedro"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#1460c7] hover:bg-[#1150a8] text-white text-[11px] uppercase tracking-wider font-bold transition-all shadow-[3px_3px_0px_0px_#0e0e0e]"
              >
                <FacebookIcon className="w-4 h-4 text-white shrink-0" />
                <span>Facebook</span>
              </a>
              <a
                href={getSafeExternalUrl(CLUB_INFO.whatsappUrl)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Oficial del C.D. Voleibol San Pedro"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#25D366] hover:bg-[#20ba59] text-black text-[11px] uppercase tracking-wider font-bold transition-all shadow-[3px_3px_0px_0px_#0e0e0e]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Secciones Desplegables con la información del Club */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-start gap-2.5 sm:gap-4 py-5">
          {/* Sección 1: Datos Oficiales del Club */}
          <div className="bg-surface-container-low/70 border border-white/10">
            <button
              type="button"
              onClick={() => toggleSection('club')}
              aria-expanded={openSections.club}
              aria-controls="footer-sec-club"
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-surface-container-high/60 transition-colors cursor-pointer"
            >
              <span className="font-headline-sm text-sm uppercase tracking-wider text-primary font-bold">
                Datos del Club
              </span>
              <ChevronDown
                className={`w-5 h-5 text-tertiary transition-transform duration-200 ${
                  openSections.club ? 'rotate-180 text-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openSections.club && (
              <div
                id="footer-sec-club"
                className="px-4 pb-4 pt-2 border-t border-white/5 text-[11px] text-tertiary space-y-1.5 font-body-sm"
              >
                <p>
                  <span className="text-on-surface font-semibold">Club Federado:</span>{' '}
                  {CLUB_INFO.federationRegisteredName}
                </p>
                <p>
                  <span className="text-on-surface font-semibold">Adscripción:</span> Deporte Base • Federación Andaluza de Voleibol (FAVB)
                </p>
                <p>
                  <span className="text-on-surface font-semibold">CIF:</span> {CLUB_INFO.cif}
                </p>
                {CLUB_INFO.raedNumber && (
                  <p>
                    <span className="text-on-surface font-semibold">Reg. RAED:</span> {CLUB_INFO.raedNumber}
                  </p>
                )}
                <p>
                  <span className="text-on-surface font-semibold">Presidente:</span> {CLUB_INFO.president}
                </p>
              </div>
            )}
          </div>

          {/* Sección 2: Sede y Entrenamientos */}
          <div className="bg-surface-container-low/70 border border-white/10">
            <button
              type="button"
              onClick={() => toggleSection('sede')}
              aria-expanded={openSections.sede}
              aria-controls="footer-sec-sede"
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-surface-container-high/60 transition-colors cursor-pointer"
            >
              <span className="font-headline-sm text-sm uppercase tracking-wider text-primary font-bold">
                Sede y Entrenamientos
              </span>
              <ChevronDown
                className={`w-5 h-5 text-tertiary transition-transform duration-200 ${
                  openSections.sede ? 'rotate-180 text-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openSections.sede && (
              <div
                id="footer-sec-sede"
                className="px-4 pb-4 pt-2 border-t border-white/5 text-xs text-tertiary space-y-1.5 font-body-sm"
              >
                <p className="text-on-surface-variant font-medium">{CLUB_INFO.venueName}</p>
                <p>{CLUB_INFO.venueAddress}</p>
                <a
                  href={safeMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:text-white transition-colors uppercase font-bold tracking-wider pt-0.5 font-label-sm"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Abrir en Google Maps</span>
                </a>
                <div className="pt-2 border-t border-white/5 space-y-1">
                  <p className="font-semibold text-on-surface">Domicilio Social:</p>
                  <p>{CLUB_INFO.officialAddress}</p>
                  <p className="font-semibold text-on-surface pt-1">Contacto Club:</p>
                  <a
                    href={`tel:${CLUB_INFO.contactPhone.replace(/\s+/g, '')}`}
                    className="text-on-surface hover:text-primary transition-colors flex items-center min-h-[24px] font-mono"
                  >
                    {CLUB_INFO.contactPhone}
                  </a>
                  <a
                    href={`mailto:${CLUB_INFO.contactEmail}`}
                    className="text-primary hover:underline flex items-center min-h-[24px] break-all"
                  >
                    {CLUB_INFO.contactEmail}
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Sección 3: Enlaces y FAVB */}
          <div className="bg-surface-container-low/70 border border-white/10">
            <button
              type="button"
              onClick={() => toggleSection('enlaces')}
              aria-expanded={openSections.enlaces}
              aria-controls="footer-sec-enlaces"
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-surface-container-high/60 transition-colors cursor-pointer"
            >
              <span className="font-headline-sm text-sm uppercase tracking-wider text-primary font-bold">
                Enlaces y FAVB
              </span>
              <ChevronDown
                className={`w-5 h-5 text-tertiary transition-transform duration-200 ${
                  openSections.enlaces ? 'rotate-180 text-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openSections.enlaces && (
              <div id="footer-sec-enlaces" className="px-4 pb-4 pt-2 border-t border-white/5">
                <ul className="flex flex-col gap-2 font-body-sm text-xs text-tertiary">
                  <li>
                    <Link href="/plantillas" className="hover:text-primary transition-colors">
                      Plantillas y Cantera
                    </Link>
                  </li>
                  <li>
                    <Link href="/calendario" className="hover:text-primary transition-colors">
                      Calendario de Partidos
                    </Link>
                  </li>
                  <li>
                    <Link href="/clasificacion" className="hover:text-primary transition-colors">
                      Clasificación Oficial FAVB
                    </Link>
                  </li>
                  <li>
                    <Link href="/noticias" className="hover:text-primary transition-colors">
                      Crónicas y Sala de Prensa
                    </Link>
                  </li>
                  <li>
                    <Link href="/fan-zone" className="hover:text-primary transition-colors">
                      Fan-Zone del Club
                    </Link>
                  </li>
                  <li>
                    <Link href="/proteccion-menor" className="text-emerald-300 hover:text-emerald-200 font-bold transition-colors">
                      Protección al Menor y Canal LOPIVI
                    </Link>
                  </li>
                  <li>
                    <a
                      href={getSafeExternalUrl(CLUB_INFO.federationUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline font-bold"
                    >
                      <span>Portal FAVB (favoley.net)</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Sección 4: Apoya al Deporte Base */}
          <div className="bg-surface-container-low/70 border border-white/10">
            <button
              type="button"
              onClick={() => toggleSection('apoya')}
              aria-expanded={openSections.apoya}
              aria-controls="footer-sec-apoya"
              className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-surface-container-high/60 transition-colors cursor-pointer"
            >
              <span className="font-headline-sm text-sm uppercase tracking-wider text-primary font-bold">
                Apoya al Deporte Base
              </span>
              <ChevronDown
                className={`w-5 h-5 text-tertiary transition-transform duration-200 ${
                  openSections.apoya ? 'rotate-180 text-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {openSections.apoya && (
              <div id="footer-sec-apoya" className="px-4 pb-4 pt-2 border-t border-white/5 space-y-3">
                <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                  ¿Tienes un negocio en San Pedro Alcántara o la Costa del Sol? Colabora con la cantera.
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/patrocinio"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary-container hover:bg-cta-hover text-white text-xs uppercase tracking-wider font-bold transition-all shadow-[4px_4px_0px_0px_#0e0e0e]"
                  >
                    <Handshake className="w-4 h-4" aria-hidden="true" />
                    <span>Dossier de Patrocinio</span>
                  </Link>
                  <a
                    href={getSafeExternalUrl(CLUB_INFO.whatsappUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20ba59] text-black text-xs uppercase tracking-wider font-bold transition-all shadow-[4px_4px_0px_0px_#0e0e0e]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Directo</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Banda Armónica de Empresas Colaboradoras */}
        <div className="py-5 border-t border-white/5">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-1.5 h-1.5 bg-primary-container" aria-hidden="true" />
              <span className="font-label-sm text-[11px] uppercase tracking-widest text-tertiary font-bold">
                Empresas que ya forman parte del equipo
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 items-center gap-2 sm:gap-2.5 w-full">
              {FOOTER_SPONSORS.map((sponsor) => (
                <a
                  key={sponsor.id}
                  href={getSafeExternalUrl(sponsor.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={sponsor.name}
                  aria-label={`Visitar web o perfil de ${sponsor.name}`}
                  className={`group relative h-[56px] sm:h-[66px] px-2 py-1.5 flex items-center justify-center rounded-sm border border-white/15 hover:border-primary-container transition-all duration-300 ease-out hover:scale-105 hover:z-10 hover:shadow-[0_8px_22px_rgba(217,4,41,0.28)] shadow-sm overflow-hidden ${
                    sponsor.bgClass || 'bg-white'
                  }`}
                >
                  <Image
                    src={sponsor.logoUrl}
                    alt={sponsor.name}
                    width={160}
                    height={60}
                    className="h-[38px] sm:h-[46px] w-auto max-w-full object-contain opacity-95 group-hover:opacity-100 transition-transform duration-300 ease-out group-hover:scale-[1.12]"
                  />
                </a>
              ))}
              <Link
                href="/patrocinio"
                className="h-[56px] sm:h-[66px] px-2 flex flex-col sm:flex-row items-center justify-center gap-1 border border-dashed border-white/20 hover:border-primary text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-tertiary hover:text-primary transition-colors rounded-sm text-center"
              >
                <span>¿Hacemos equipo?</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Enlaces Legales y Copyright */}
        <div className="pt-5 border-t border-white/5 space-y-3 text-xs text-tertiary">
          <div className="flex flex-wrap items-center justify-between gap-y-2.5 gap-x-6">
            <nav aria-label="Enlaces legales" className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              <Link href="/aviso-legal" className="hover:text-primary transition-colors">
                Aviso Legal
              </Link>
              <span className="text-white/20 select-none" aria-hidden="true">•</span>
              <Link href="/privacidad" className="hover:text-primary transition-colors">
                Política de Privacidad
              </Link>
              <span className="text-white/20 select-none" aria-hidden="true">•</span>
              <Link href="/cookies" className="hover:text-primary transition-colors">
                Política de Cookies
              </Link>
              <span className="text-white/20 select-none" aria-hidden="true">•</span>
              <Link href="/accesibilidad" className="text-on-surface-variant hover:text-white text-xs transition-colors">
                Accesibilidad
              </Link>
              <span className="text-white/20 select-none" aria-hidden="true">•</span>
              <Link href="/proteccion-menor" className="text-emerald-300 hover:text-emerald-200 font-semibold text-xs transition-colors">
                Canal LOPIVI · Protección al Menor
              </Link>
              <span className="text-white/20 select-none" aria-hidden="true">•</span>
              <CookieSettingsButton />
            </nav>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-start sm:justify-end sm:ml-auto">
              <span className="italic hidden md:inline">«{CLUB_INFO.motto}»</span>
              <span className="text-white/20 select-none hidden md:inline" aria-hidden="true">•</span>
              <a
                href="mailto:caxon2@gmail.com"
                className="hover:text-primary transition-colors flex items-center gap-1 font-medium text-xs text-tertiary hover:text-white"
                title="Contacto de desarrollo web"
              >
                <Code className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>Web por <strong className="text-white/90 font-semibold">caxon2@gmail.com</strong></span>
              </a>
            </div>
          </div>

          <div className="pt-2.5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[11px] text-tertiary/80">
            <p>© {copyrightYear} {CLUB_INFO.federationRegisteredName} (CIF: {CLUB_INFO.cif}). Todos los derechos reservados.</p>
            <p className="text-center sm:text-right">Portal Oficial del {CLUB_INFO.name} | {CLUB_INFO.city} ({CLUB_INFO.province})</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
