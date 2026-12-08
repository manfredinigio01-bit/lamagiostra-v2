import { CalendarClock, MessageCircle } from 'lucide-react';
import { MENU_NATALE, MESSAGGIO_PRENOTA, euro, grafica, menuNataleVisibile, prenotazioniAperte } from '../data/menu-natale';
import { pathFor } from '../lib/routes';
import { whatsappLink } from '../lib/company';

interface Props {
  language: string;
  /** Apre la pagina Ricorrenze alla sezione del menù. */
  onOpen: () => void;
}

/**
 * Riquadro temporaneo in home per il menù di Natale, con i colori delle grafiche social
 * (verde #1c4217, oro #c9a35b). Sparisce da solo dopo il giorno del ritiro (src/data/menu-natale.ts).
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
  const orario = MENU_NATALE.ritiroOrario.replace(/:/g, '.').replace('–', '\u2060–\u2060');

  return (
    <section className="bg-white pt-10 sm:pt-14" aria-labelledby="menu-natale-home-titolo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1c4217] text-white rounded-2xl p-6 sm:p-10 grid lg:grid-cols-[3fr_2fr] gap-8 items-center">
          <div>
            <p className="text-[#c9a35b] text-sm font-semibold tracking-wider uppercase mb-3">
              {it ? `${MENU_NATALE.titolo} · solo su prenotazione` : `${MENU_NATALE.titolo} · pre-order only`}
            </p>
            <h2 id="menu-natale-home-titolo" className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight mb-3">
              {it ? 'Menù di Natale' : 'Christmas menu'}
            </h2>
            <p className="text-[#c9a35b] font-semibold mb-4">{it ? 'La nostra proposta vegana' : 'Our vegan menu'}</p>
            <p className="text-white/90 text-lg mb-6">
              {it
                ? `${piatti.length} piatti delle Feste, dall’antipasto al dolce, preparati nel nostro laboratorio. E per il pranzo di Natale anche i fuori menù, da ordinare a parte.`
                : `${piatti.length} festive dishes, from starter to dessert, made in our kitchen, plus Christmas extras to order separately.`}
            </p>

            <div className="flex flex-wrap gap-x-10 gap-y-3 mb-5">
              <p>
                <span className="block text-3xl font-bold">{euro(MENU_NATALE.prezzoMenu)} €</span>
                <span className="text-white/80">{it ? 'un menù completo' : 'one full menu'}</span>
              </p>
              <p>
                <span className="block text-3xl font-bold">{euro(MENU_NATALE.prezzoDueMenu)} €</span>
                <span className="text-[#c9a35b] font-semibold">
                  {it ? `due menù, sconto ${MENU_NATALE.scontoDueMenu}%` : `two menus, ${MENU_NATALE.scontoDueMenu}% off`}
                </span>
              </p>
            </div>
            <p className="text-white/90 mb-3">
              {it ? 'Ogni piatto è ordinabile singolarmente.' : 'Every dish can be ordered on its own.'}
            </p>
            <p className="flex items-start gap-2 font-semibold mb-7">
              <CalendarClock className="w-5 h-5 shrink-0 mt-0.5 text-[#c9a35b]" aria-hidden="true" />
              {aperte
                ? it
                  ? `Ordini entro ${MENU_NATALE.ordiniEntroTesto} · ritiro in bottega ${MENU_NATALE.ritiroTesto}, ${orario}`
                  : `Order by Saturday 19 December · pick up at the shop on Thursday 24 December, ${orario}`
                : it
                  ? `Ordini chiusi: ci vediamo ${MENU_NATALE.ritiroTesto} per il ritiro, ${orario}`
                  : `Orders are closed: see you on Thursday 24 December for pick-up, ${orario}`}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={href}
                onClick={apri}
                className="inline-flex items-center justify-center gap-2 bg-[#c9a35b] text-[#1c4217] px-6 py-3.5 rounded-lg font-bold hover:bg-[#d6b673] transition-colors"
              >
                {it ? 'Vedi il menù e i fuori menù' : 'See the menu and extras'}
              </a>
              {aperte && (
                <a
                  href={whatsappLink(language, MESSAGGIO_PRENOTA)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/70 text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  {it ? 'Prenota su WhatsApp' : 'Book on WhatsApp'}
                </a>
              )}
            </div>
          </div>

          <a href={href} onClick={apri} className="block max-w-sm w-full mx-auto" aria-label={it ? 'Vedi il menù di Natale completo' : 'See the full Christmas menu'}>
            <img
              src={grafica('menu-copertina', true)}
              srcSet={`${grafica('menu-copertina', true)} 480w, ${grafica('menu-copertina')} 1080w`}
              sizes="(min-width: 1024px) 384px, 90vw"
              width={480}
              height={600}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-xl ring-1 ring-white/20 shadow-2xl"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
