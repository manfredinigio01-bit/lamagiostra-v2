import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { MENU_NATALE, MESSAGGIO_PRENOTA, euro, grafica, prenotazioniAperte } from '../data/menu-natale';
import { pathFor } from '../lib/routes';
import { whatsappLink } from '../lib/company';

const CHIAVE = 'popup-natale-chiuso';

/**
 * Riquadro del menù di Natale che compare poco dopo l'apertura del sito:
 * al centro dello schermo, con un leggero velo dietro.
 * Si chiude con la X, con Esc o toccando fuori, e per quella visita non ricompare.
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
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/40 animate-[popupVelo_.3s_ease-out]"
      onClick={(e) => {
        if (e.target === e.currentTarget) chiudi();
      }}
    >
      <style>{'@keyframes popupVelo{from{opacity:0}to{opacity:1}}@keyframes popupNatale{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}'}</style>
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-natale-titolo"
        className="relative w-full max-w-xl max-h-[calc(100dvh-2rem)] overflow-y-auto bg-[#1c4217] text-white rounded-2xl shadow-2xl ring-1 ring-white/10 overflow-hidden animate-[popupNatale_.35s_ease-out]"
      >
        <button
          type="button"
          onClick={chiudi}
          aria-label={it ? 'Chiudi' : 'Close'}
          className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="w-6 h-6" aria-hidden="true" />
        </button>

        <div className="flex gap-5 sm:gap-6 p-5 sm:p-7 pr-14 sm:pr-16">
          <img
            src={grafica('menu-copertina', true)}
            alt=""
            width={480}
            height={600}
            className="hidden sm:block w-44 h-auto self-start rounded-xl shrink-0 ring-1 ring-white/20 shadow-lg"
          />
          <div className="min-w-0">
            <p className="text-[#c9a35b] text-xs sm:text-sm font-bold tracking-wider uppercase mb-2">
              {ultimoGiorno ? (it ? 'Ultimo giorno per ordinare' : 'Last day to order') : MENU_NATALE.titolo}
            </p>
            <h2 id="popup-natale-titolo" className="text-2xl sm:text-4xl font-extrabold uppercase leading-tight mb-1">
              {it ? 'Menù di Natale' : 'Christmas menu'}
            </h2>
            <p className="text-[#c9a35b] font-semibold mb-3 sm:mb-4">{it ? 'La nostra proposta vegana' : 'Our vegan menu'}</p>
            <p className="text-2xl sm:text-3xl font-bold leading-tight">
              {euro(MENU_NATALE.prezzoMenu)} € <span className="text-sm sm:text-base font-normal text-white/85">{it ? 'a persona' : 'per person'}</span>
            </p>
            <p className="text-white/90 mb-3 sm:mb-4">
              {it ? '2 menù: ' : '2 menus: '}
              <b>{euro(MENU_NATALE.prezzoDueMenu)} €</b>{' '}
              <span className="text-[#c9a35b] font-semibold">{it ? `(sconto ${MENU_NATALE.scontoDueMenu}%)` : `(${MENU_NATALE.scontoDueMenu}% off)`}</span>
            </p>
            <p className="text-sm sm:text-base text-white/90 leading-snug">
              {ultimoGiorno
                ? it ? <b className="text-white">Ordina entro oggi</b> : <b className="text-white">Order today</b>
                : it ? `Ordini entro ${MENU_NATALE.ordiniEntroTesto}` : 'Order by 19 December'}
              {it ? ` · ritiro in bottega giovedì 24 dicembre, ${orario}` : ` · pick up on Thursday 24 December, ${orario}`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 px-5 sm:px-7 pb-5 sm:pb-7">
          <a
            href={`${pathFor('ricorrenze')}#menu-natale`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              chiudi();
              onOpen();
            }}
            className="inline-flex items-center justify-center bg-[#c9a35b] text-[#1c4217] px-4 py-3.5 rounded-lg font-bold hover:bg-[#d6b673] transition-colors"
          >
            {it ? 'Vedi il menù' : 'See the menu'}
          </a>
          <a
            href={whatsappLink(language, MESSAGGIO_PRENOTA)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={chiudi}
            className="inline-flex items-center justify-center gap-2 border border-white/60 px-4 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span className="sm:hidden">{it ? 'Prenota' : 'Book'}</span>
            <span className="hidden sm:inline">{it ? 'Prenota su WhatsApp' : 'Book on WhatsApp'}</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
