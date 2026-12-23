import { CalendarClock, MessageCircle } from 'lucide-react';
import { coloriStile, euro, orarioRitiro, tx, type MenuFesta } from '../data/menu-feste';
import { pathFor } from '../lib/routes';
import { whatsappLink } from '../lib/company';
import CaroselloFeste from './CaroselloFeste';

interface Props {
  language: string;
  menu: MenuFesta;
  /** Apre la pagina Ricorrenze alla sezione del menù. */
  onOpen: () => void;
}

/** Riquadro in home di un menù delle feste che si può ancora ordinare, con i colori delle sue grafiche. */
export default function MenuFesteHome({ language, menu: m, onOpen }: Props) {
  const it = language === 'it';
  const href = `${pathFor('ricorrenze')}#menu-${m.id}`;
  const apri = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpen();
  };
  const piatti = m.portate.flatMap((p) => p.piatti);

  return (
    <section className="bg-white pt-10 sm:pt-14" aria-labelledby={`menu-${m.id}-home-titolo`} style={coloriStile(m)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-(--f) text-white rounded-2xl p-6 sm:p-10 grid lg:grid-cols-[3fr_2fr] gap-8 items-center">
          <div>
            <p className="text-(--a) text-sm font-semibold tracking-wider uppercase mb-3">
              {m.titolo} · {it ? 'solo su prenotazione' : 'pre-order only'}
            </p>
            <h2 id={`menu-${m.id}-home-titolo`} className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight mb-3">
              {it ? m.nome.it : m.nome.en}
            </h2>
            <p className="text-(--a) font-semibold mb-4">
              {it ? 'La nostra proposta vegana' : 'Our vegan menu'}
              {m.sottotitolo && <span className="text-white/80 font-normal"> · {tx(m.sottotitolo, language)}</span>}
            </p>
            <p className="text-white/90 text-lg mb-6">
              {it
                ? `${piatti.length} piatti dall’antipasto al dolce, preparati nel nostro laboratorio.${m.fuoriMenu?.length ? ' E anche i fuori menù, da ordinare a parte.' : ''}`
                : `${piatti.length} dishes from starter to dessert, made in our kitchen.${m.fuoriMenu?.length ? ' Plus extras to order separately.' : ''}`}
            </p>

            <div className="flex flex-wrap gap-x-10 gap-y-3 mb-5">
              <p>
                <span className="block text-3xl font-bold">{euro(m.prezzoMenu)} €</span>
                <span className="text-white/80">{it ? 'un menù completo' : 'one full menu'}</span>
              </p>
              <p>
                <span className="block text-3xl font-bold">{euro(m.prezzoDueMenu)} €</span>
                <span className="text-(--a) font-semibold">
                  {it ? `due menù, sconto ${m.scontoDueMenu}%` : `two menus, ${m.scontoDueMenu}% off`}
                </span>
              </p>
            </div>
            <p className="text-white/90 mb-3">{it ? 'Ogni piatto è ordinabile singolarmente.' : 'Every dish can be ordered on its own.'}</p>
            <p className="flex items-start gap-2 font-semibold mb-7">
              <CalendarClock className="w-5 h-5 shrink-0 mt-0.5 text-(--a)" aria-hidden="true" />
              {it
                ? `Ordini entro ${m.ordiniEntroTesto.it} · ritiro in bottega ${m.ritiroTesto.it}, ${orarioRitiro(m)}`
                : `Order by ${tx(m.ordiniEntroTesto, 'en')} · pick up at the shop on ${tx(m.ritiroTesto, 'en')}, ${orarioRitiro(m)}`}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={href}
                onClick={apri}
                className="inline-flex items-center justify-center gap-2 bg-(--a) text-(--f) px-6 py-3.5 rounded-lg font-bold hover:brightness-110 transition"
              >
                {it ? 'Vedi il menù' : 'See the menu'}
              </a>
              <a
                href={whatsappLink(language, m.messaggio)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/70 text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                {it ? 'Prenota su WhatsApp' : 'Book on WhatsApp'}
              </a>
            </div>
          </div>

          <CaroselloFeste language={language} menu={m} />
        </div>
      </div>
    </section>
  );
}
