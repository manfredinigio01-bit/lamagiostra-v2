import { CalendarClock, MessageCircle, Sparkles } from 'lucide-react';
import { MENU_NATALE, MESSAGGIO_PRENOTA, euro, menuNataleVisibile, prenotazioniAperte } from '../data/menu-natale';
import { pathFor } from '../lib/routes';
import { whatsappLink } from '../lib/company';

interface Props {
  language: string;
  /** Apre la pagina Ricorrenze alla sezione del menù. */
  onOpen: () => void;
}

/**
 * Riquadro temporaneo in home per il menù di Natale.
 * Sparisce da solo dopo il giorno del ritiro (src/data/menu-natale.ts).
 */
export default function MenuNataleHome({ language, onOpen }: Props) {
  if (!menuNataleVisibile()) return null;
  const it = language === 'it';
  const aperte = prenotazioniAperte();
  const href = `${pathFor('ricorrenze')}#menu-natale`;
  const apri = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpen();
  };
  const piatti = MENU_NATALE.portate.flatMap((p) => p.piatti);

  return (
    <section className="bg-white pt-10 sm:pt-14" aria-labelledby="menu-natale-home-titolo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-cream border border-emerald-900/10 rounded-2xl p-6 sm:p-10 grid lg:grid-cols-[3fr_2fr] gap-8 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-[#9b4033] text-sm font-semibold tracking-wider uppercase mb-3">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              {it ? `Natale ${MENU_NATALE.anno} · solo su prenotazione` : `Christmas ${MENU_NATALE.anno} · pre-order only`}
            </p>
            <h2 id="menu-natale-home-titolo" className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-1">
              {it ? 'Il menù di Natale vegano' : 'Our vegan Christmas menu'}
            </h2>
            <p className="font-display italic text-xl text-emerald-800 mb-4">{MENU_NATALE.titolo}</p>
            <p className="text-stone-700 text-lg mb-5">
              {it
                ? `${piatti.length} piatti delle Feste, dall’antipasto al dolce, preparati nel nostro laboratorio. Pensiamo noi al pranzo di Natale: a voi il piacere di stare insieme.`
                : `${piatti.length} festive dishes, from starter to dessert, made in our kitchen. We take care of Christmas lunch: you enjoy being together.`}
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-3 mb-5">
              <p>
                <span className="block text-3xl font-bold text-emerald-900">{euro(MENU_NATALE.prezzoMenu)} €</span>
                <span className="text-stone-600">{it ? 'menù completo, a persona' : 'full menu, per person'}</span>
              </p>
              <p>
                <span className="block text-3xl font-bold text-[#9b4033]">{euro(MENU_NATALE.prezzoDueMenu)} €</span>
                <span className="text-stone-600">
                  {it ? `due menù, sconto del ${MENU_NATALE.scontoDueMenu}%` : `two menus, ${MENU_NATALE.scontoDueMenu}% off`}
                </span>
              </p>
            </div>
            <p className="text-stone-700 mb-2">
              {it ? 'Si possono prendere anche i singoli piatti.' : 'Single dishes are also available.'}
            </p>
            <p className="flex items-start gap-2 text-emerald-900 font-semibold mb-6">
              <CalendarClock className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              {aperte
                ? it
                  ? `Prenota entro ${MENU_NATALE.ordiniEntroTesto}, ritiro ${MENU_NATALE.ritiroTesto} in bottega (${MENU_NATALE.ritiroOrario}).`
                  : `Book by Saturday 19 December, pick up on Thursday 24 December at the shop (${MENU_NATALE.ritiroOrario}).`
                : it
                  ? `Le prenotazioni sono chiuse: ci vediamo ${MENU_NATALE.ritiroTesto} per il ritiro (${MENU_NATALE.ritiroOrario}).`
                  : `Bookings are closed: see you on Thursday 24 December for pick-up (${MENU_NATALE.ritiroOrario}).`}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={href}
                onClick={apri}
                className="inline-flex items-center justify-center gap-2 bg-emerald-700 text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
              >
                {it ? 'Vedi il menù completo' : 'See the full menu'}
              </a>
              {aperte && (
                <a
                  href={whatsappLink(language, MESSAGGIO_PRENOTA)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-emerald-700 text-emerald-800 px-6 py-3.5 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  {it ? 'Prenota su WhatsApp' : 'Book on WhatsApp'}
                </a>
              )}
            </div>
          </div>

          <a href={href} onClick={apri} className="block max-w-sm w-full mx-auto" aria-label={it ? 'Vedi il menù di Natale completo' : 'See the full Christmas menu'}>
            <img
              src={MENU_NATALE.locandinaPiccola}
              srcSet={`${MENU_NATALE.locandinaPiccola} 640w, ${MENU_NATALE.locandina} 1100w`}
              sizes="(min-width: 1024px) 384px, 90vw"
              width={640}
              height={905}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
