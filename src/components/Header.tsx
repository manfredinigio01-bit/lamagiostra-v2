import { Users, Menu, X, MessageCircle, MapPin, Leaf, Phone } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { pathFor, raccontiAttivi, type Page, type StaticPage } from '../lib/routes';
import { whatsappLink } from '../lib/company';

interface Props {
  language: string;
  page: Page;
  onNavigate: (page: StaticPage, anchor?: string) => void;
  onLanguageChange: (lang: string) => void;
}

type NavPage = StaticPage;

export default function Header({ language, page, onNavigate, onLanguageChange }: Props) {
  // Un solo tasto con le tre righe, in alto a destra: su computer apre un piccolo menù
  // (Come arrivare, Fornitori, Contatti, Ordina ora), su telefono il menù completo.
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const it = language === 'it';

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [mobileOpen]);

  // Le pagine di approfondimento evidenziano la sezione da cui si arriva.
  const activeSection = (p: NavPage) =>
    page === p || (p === 'staff' && page === 'persona') || (p === 'fornitori' && page === 'produttore') || (p === 'racconti' && page === 'racconto');

  // Ogni voce ha il suo "bottoncino" leggermente più scuro dello sfondo, così le voci restano staccate.
  const navLinkClass = (p: NavPage) =>
    `whitespace-nowrap text-[15px] 2xl:text-base font-medium px-2.5 2xl:px-3 py-1.5 rounded-full transition-colors ${
      activeSection(p) ? 'bg-emerald-700 text-white' : 'bg-emerald-900/[0.06] text-stone-700 hover:bg-emerald-900/[0.12] hover:text-emerald-900'
    }`;

  const mobileLinkClass = (p: NavPage) =>
    `block w-full text-left px-4 py-3 rounded-lg transition-colors font-medium ${
      activeSection(p) ? 'bg-emerald-100 text-emerald-900' : 'text-stone-700 hover:bg-stone-100'
    }`;

  const menuVoce = (active: boolean) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
      active ? 'bg-emerald-100 text-emerald-900' : 'text-stone-700 hover:bg-stone-100'
    }`;

  const langClass = (active: boolean) =>
    `px-3 py-1 rounded-md text-sm font-medium transition-colors ${
      active ? 'bg-emerald-700 text-white' : 'text-stone-600 hover:bg-stone-100'
    }`;

  // Link veri (<a href>): funzionano con clic centrale, "copia indirizzo" e per i motori di ricerca.
  function go(e: React.MouseEvent, p: NavPage, anchor?: string) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(p, anchor);
    setMobileOpen(false);
  }

  const labels: Record<'classici' | 'ricorrenze' | 'racconti' | 'fornitori' | 'dove', string> = {
    classici: it ? 'I nostri classici' : 'Our Classics',
    ricorrenze: it ? 'Ricorrenze' : 'Celebrations',
    racconti: it ? 'Racconti' : 'Stories',
    fornitori: it ? 'Fornitori' : 'Suppliers',
    dove: it ? 'Come arrivare' : 'Find us',
  };
  // Voci sempre visibili su computer. "Racconti" compare solo quando c'è almeno un racconto (vedi src/data/racconti.ts).
  const navItems: NavPage[] = ['home', 'classici', 'ricorrenze', ...(raccontiAttivi() ? (['racconti'] as NavPage[]) : [])];
  const labelFor = (p: NavPage) => (p === 'home' ? 'Home' : labels[p as keyof typeof labels]);

  return (
    <header ref={menuRef} className="bg-cream text-stone-800 sticky top-0 z-50 border-b border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-3 shrink-0">
            {/* Sorpresa: in home, toccando il sole si apre la pagina sul significato di "magiostra". */}
            <a
              href={page === 'home' ? pathFor('magiostra') : pathFor('home')}
              onClick={(e) => go(e, page === 'home' ? 'magiostra' : 'home')}
              aria-label={page === 'home' ? (it ? 'Cosa vuol dire magiostra?' : 'What does magiostra mean?') : 'La Magiostra – Home'}
              title={page === 'home' ? (it ? 'Cosa vuol dire magiostra?' : 'What does magiostra mean?') : undefined}
              className="h-10 sm:h-12 block shrink-0 transition-transform duration-500 hover:rotate-20"
            >
              <img
                src="/logo_magiostra_transparent.webp"
                alt=""
                fetchPriority="high"
                className="h-full w-auto object-contain"
              />
            </a>
          <a href={pathFor('home')} onClick={(e) => go(e, 'home')} className="flex items-center hover:opacity-80 transition-opacity">
            <div className="text-left">
              <p className="font-display text-lg sm:text-2xl font-bold leading-tight text-emerald-900 whitespace-nowrap">La Magiostra</p>
              <p className="text-stone-600 text-xs sm:text-sm whitespace-nowrap hidden sm:block lg:hidden xl:block">
                {it ? 'Negozio di alimentari dal 1987' : 'Grocery store since 1987'}
              </p>
            </div>
          </a>
          </div>

          <div className="flex items-center gap-4">
            <nav className="hidden lg:flex gap-1.5 items-center" aria-label={it ? 'Menu principale' : 'Main menu'}>
              {navItems.map((p) => (
                <a
                  key={p}
                  href={pathFor(p)}
                  onClick={(e) => go(e, p)}
                  aria-current={page === p ? 'page' : undefined}
                  className={navLinkClass(p)}
                >
                  {labelFor(p)}
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex gap-1 items-center">
              <a
                href={pathFor('staff')}
                onClick={(e) => go(e, 'staff')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-colors text-sm font-medium ${
                  activeSection('staff') ? 'bg-emerald-100 text-emerald-900' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Staff</span>
              </a>
              <button onClick={() => onLanguageChange('it')} aria-pressed={language === 'it'} aria-label="IT, italiano" lang="it" className={langClass(language === 'it')}>
                IT
              </button>
              <button onClick={() => onLanguageChange('en')} aria-pressed={language === 'en'} aria-label="EN, English" lang="en" className={langClass(language === 'en')}>
                EN
              </button>
            </div>

            <div className="relative">
              <button
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={it ? 'Menù' : 'Menu'}
                aria-expanded={mobileOpen}
                aria-controls="menu-tre-righe"
              >
                {mobileOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
              </button>

              {/* Su computer: il piccolo menù a tendina sotto il tasto. */}
              {mobileOpen && (
                <div
                  id="menu-tre-righe"
                  className="hidden lg:block absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl ring-1 ring-emerald-900/10 p-2"
                >
                  <a href={pathFor('dove')} onClick={(e) => go(e, 'dove')} className={menuVoce(activeSection('dove'))}>
                    <MapPin className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                    {labels.dove}
                  </a>
                  <a href={pathFor('fornitori')} onClick={(e) => go(e, 'fornitori')} className={menuVoce(activeSection('fornitori'))}>
                    <Leaf className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                    {labels.fornitori}
                  </a>
                  <a href={`${pathFor('home')}#contact`} onClick={(e) => go(e, 'home', 'contact')} className={menuVoce(false)}>
                    <Phone className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                    {it ? 'Contatti' : 'Contact'}
                  </a>
                  <a
                    href={whatsappLink(language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="mt-1 flex items-center gap-3 px-3 py-2.5 rounded-lg bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    {it ? 'Ordina ora' : 'Order now'}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Su telefono e tablet: il menù completo. */}
      {mobileOpen && (
        <div className="lg:hidden bg-cream border-t border-emerald-900/10 px-4 py-4 space-y-1">
          {[...navItems, 'dove' as NavPage, 'fornitori' as NavPage].map((p) => (
            <a key={p} href={pathFor(p)} onClick={(e) => go(e, p)} className={mobileLinkClass(p)}>
              {labelFor(p)}
            </a>
          ))}
          <a
            href={`${pathFor('home')}#contact`}
            onClick={(e) => go(e, 'home', 'contact')}
            className="block px-4 py-3 rounded-lg transition-colors font-medium text-stone-700 hover:bg-stone-100"
          >
            {it ? 'Contatti' : 'Contact'}
          </a>
          <a href={pathFor('staff')} onClick={(e) => go(e, 'staff')} className={mobileLinkClass('staff')}>
            Staff
          </a>
          <a
            href={whatsappLink(language)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-4 py-3 rounded-lg bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            {it ? 'Ordina ora' : 'Order now'}
          </a>
          <div className="flex gap-2 px-4 pt-3">
            <button
              onClick={() => { onLanguageChange('it'); setMobileOpen(false); }}
              aria-pressed={language === 'it'}
              aria-label="IT, italiano"
              lang="it"
              className={langClass(language === 'it')}
            >
              IT
            </button>
            <button
              onClick={() => { onLanguageChange('en'); setMobileOpen(false); }}
              aria-pressed={language === 'en'}
              aria-label="EN, English"
              lang="en"
              className={langClass(language === 'en')}
            >
              EN
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
