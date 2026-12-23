import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { coloriStile, euro, grafica, menuAttivi, orarioRitiro, prenotazioniAperte, tx, ultimoGiorno, type MenuFesta } from '../data/menu-feste';
import { pathFor } from '../lib/routes';
import { whatsappLink } from '../lib/company';

/**
 * Popup del menù delle feste che si può ordinare in questo momento: compare al centro
 * poco dopo l'apertura del sito, con un leggero velo dietro. Si chiude con la X, con Esc
 * o toccando fuori, e per quella visita non ricompare. Sparisce da solo quando chiudono gli ordini.
 */
export default function PopupFeste({ language, onOpen }: { language: string; onOpen: (m: MenuFesta) => void }) {
  const [menu, setMenu] = useState<MenuFesta | null>(null);
  const it = language === 'it';

  useEffect(() => {
    const m = menuAttivi()[0];
    if (!m || !prenotazioniAperte(m)) return;
    // Chi arriva dal QR vede già il popup dei social: non ne apriamo due.
    const url = new URL(window.location.href);
    if (url.pathname.replace(/\/+$/, '') === '/benvenuto' || url.searchParams.has('qr')) return;
    try {
      if (sessionStorage.getItem(`popup-${m.id}-chiuso`)) return;
    } catch {
      /* senza sessionStorage lo mostriamo comunque */
    }
    const t = window.setTimeout(() => setMenu(m), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && chiudi();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  function chiudi() {
    if (menu) {
      try {
        sessionStorage.setItem(`popup-${menu.id}-chiuso`, '1');
      } catch {
        /* niente */
      }
    }
    setMenu(null);
  }

  if (!menu) return null;
  const m = menu;
  const ultimo = ultimoGiorno(m);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/40 animate-[popupVelo_.3s_ease-out]"
      style={coloriStile(m)}
      onClick={(e) => {
        if (e.target === e.currentTarget) chiudi();
      }}
    >
      <style>{'@keyframes popupVelo{from{opacity:0}to{opacity:1}}@keyframes popupFeste{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}'}</style>
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-feste-titolo"
        className="relative w-full max-w-xl max-h-[calc(100dvh-2rem)] overflow-y-auto bg-(--f) text-white rounded-2xl shadow-2xl ring-1 ring-white/10 animate-[popupFeste_.35s_ease-out]"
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
            src={grafica(m, m.grafiche[0].file, true)}
            alt=""
            width={480}
            height={600}
            className="hidden sm:block w-44 h-auto self-start rounded-xl shrink-0 ring-1 ring-white/20 shadow-lg"
          />
          <div className="min-w-0">
            <p className="text-(--a) text-xs sm:text-sm font-bold tracking-wider uppercase mb-2">
              {ultimo ? (it ? 'Ultimo giorno per ordinare' : 'Last day to order') : m.titolo}
            </p>
            <h2 id="popup-feste-titolo" className="text-2xl sm:text-4xl font-extrabold uppercase leading-tight mb-1">
              {it ? m.nome.it : m.nome.en}
            </h2>
            <p className="text-(--a) font-semibold mb-3 sm:mb-4">
              {it ? 'La nostra proposta vegana' : 'Our vegan menu'}
              {m.sottotitolo && <span className="text-white/80 font-normal"> · {tx(m.sottotitolo, language)}</span>}
            </p>
            <p className="text-2xl sm:text-3xl font-bold leading-tight">
              {euro(m.prezzoMenu)} € <span className="text-sm sm:text-base font-normal text-white/85">{it ? 'a persona' : 'per person'}</span>
            </p>
            <p className="text-white/90 mb-3 sm:mb-4">
              {it ? '2 menù: ' : '2 menus: '}
              <b>{euro(m.prezzoDueMenu)} €</b>{' '}
              <span className="text-(--a) font-semibold">{it ? `(sconto ${m.scontoDueMenu}%)` : `(${m.scontoDueMenu}% off)`}</span>
            </p>
            <p className="text-sm sm:text-base text-white/90 leading-snug">
              {ultimo ? (
                <b className="text-white">{it ? 'Ordina entro oggi' : 'Order today'}</b>
              ) : it ? (
                `Ordini entro ${m.ordiniEntroTesto.it}`
              ) : (
                `Order by ${tx(m.ordiniEntroTesto, 'en')}`
              )}
              {it ? ` · ritiro in bottega ${m.ritiroTesto.it}, ${orarioRitiro(m)}` : ` · pick up on ${tx(m.ritiroTesto, 'en')}, ${orarioRitiro(m)}`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 px-5 sm:px-7 pb-5 sm:pb-7">
          <a
            href={`${pathFor('ricorrenze')}#menu-${m.id}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              chiudi();
              onOpen(m);
            }}
            className="inline-flex items-center justify-center bg-(--a) text-(--f) px-4 py-3.5 rounded-lg font-bold hover:brightness-110 transition"
          >
            {it ? 'Vedi il menù' : 'See the menu'}
          </a>
          <a
            href={whatsappLink(language, m.messaggio)}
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
