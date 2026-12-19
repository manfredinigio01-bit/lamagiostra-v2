import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { MENU_NATALE, MESSAGGIO_PRENOTA, euro, grafica, prenotazioniAperte } from '../data/menu-natale';
import { pathFor } from '../lib/routes';
import { whatsappLink } from '../lib/company';

const CHIAVE = 'popup-natale-chiuso';

/**
 * Riquadro del menù di Natale che compare poco dopo l'apertura del sito:
 * in basso a destra su computer, in basso su telefono, senza oscurare la pagina.
 * Si chiude con la X (o Esc) e per quella visita non ricompare.
 * Si vede solo finché si può ordinare (MENU_NATALE.ordiniEntro).
 */
export default function PopupNatale({ language, onOpen }: { language: string; onOpen: () => void }) {
  const [aperto, setAperto] = useState(false);
  const it = language === 'it';

  useEffect(() => {
    if (!prenotazioniAperte()) return;
    // Chi arriva dal QR vede già il popup dei social: non ne apriamo due.
    const url = new URL(window.location.href);
    if (url.pathname.replace(/\/+$/, '') === '/benvenuto' || url.searchParams.has('qr')) return;
    try {
      if (sessionStorage.getItem(CHIAVE)) return;
    } catch {
      /* senza sessionStorage lo mostriamo comunque */
    }
    const t = window.setTimeout(() => setAperto(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!aperto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && chiudi();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  function chiudi() {
    setAperto(false);
    try {
      sessionStorage.setItem(CHIAVE, '1');
    } catch {
      /* niente */
    }
  }

  if (!aperto) return null;

  const oggi = new Date();
  const ultimoGiorno =
    `${oggi.getFullYear()}-${String(oggi.getMonth() + 1).padStart(2, '0')}-${String(oggi.getDate()).padStart(2, '0')}` === MENU_NATALE.ordiniEntro;
  const orario = MENU_NATALE.ritiroOrario.replace(/:/g, '.').replace('–', '\u2060–\u2060');

  return (
    <aside
      role="dialog"
      aria-labelledby="popup-natale-titolo"
      className="fixed z-[90] inset-x-3 bottom-3 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px] bg-[#1c4217] text-white rounded-2xl shadow-2xl ring-1 ring-black/10 overflow-hidden animate-[popupNatale_.35s_ease-out]"
    >
      <style>{'@keyframes popupNatale{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}'}</style>
      <button
        type="button"
        onClick={chiudi}
        aria-label={it ? 'Chiudi' : 'Close'}
        className="absolute top-2 right-2 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      <div className="flex gap-4 p-4 pr-12">
        <img
          src={grafica('menu-copertina', true)}
          alt=""
          width={96}
          height={120}
          className="hidden min-[400px]:block w-24 h-30 rounded-lg object-cover shrink-0 ring-1 ring-white/20"
        />
        <div className="min-w-0">
          <p className="text-[#c9a35b] text-xs font-bold tracking-wider uppercase mb-1">
            {ultimoGiorno ? (it ? 'Ultimo giorno per ordinare' : 'Last day to order') : MENU_NATALE.titolo}
          </p>
          <h2 id="popup-natale-titolo" className="text-xl font-extrabold uppercase leading-tight mb-1">
            {it ? 'Menù di Natale' : 'Christmas menu'}
          </h2>
          <p className="text-sm text-white/90 leading-snug">
            {it
              ? `Vegano, ${euro(MENU_NATALE.prezzoMenu)} € a persona · 2 menù ${euro(MENU_NATALE.prezzoDueMenu)} €. `
              : `Vegan, €${euro(MENU_NATALE.prezzoMenu)} per person · 2 menus €${euro(MENU_NATALE.prezzoDueMenu)}. `}
            {ultimoGiorno
              ? it ? 'Ordina entro oggi, ' : 'Order today, '
              : it ? `Ordini entro ${MENU_NATALE.ordiniEntroTesto}, ` : 'Order by 19 December, '}
            {it ? `ritiro il 24 dicembre ${orario}.` : `pick up on 24 December ${orario}.`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 px-4 pb-4">
        <a
          href={`${pathFor('ricorrenze')}#menu-natale`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            chiudi();
            onOpen();
          }}
          className="inline-flex items-center justify-center bg-[#c9a35b] text-[#1c4217] px-3 py-2.5 rounded-lg font-bold text-sm hover:bg-[#d6b673] transition-colors"
        >
          {it ? 'Vedi il menù' : 'See the menu'}
        </a>
        <a
          href={whatsappLink(language, MESSAGGIO_PRENOTA)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={chiudi}
          className="inline-flex items-center justify-center gap-1.5 border border-white/60 px-3 py-2.5 rounded-lg font-semibold text-sm hover:bg-white/10 transition-colors"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {it ? 'Prenota' : 'Book'}
        </a>
      </div>
    </aside>
  );
}
