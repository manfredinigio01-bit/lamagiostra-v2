import { CalendarClock, Info, MessageCircle, Phone, ShoppingBag, Store } from 'lucide-react';
import { coloriStile, euro, grafica, orarioRitiro, tx, type MenuFesta, type Portata } from '../data/menu-feste';
import { COMPANY, whatsappLink } from '../lib/company';

/** Elenco delle portate con prezzi (usato anche nell'archivio). */
export function Portate({ language, portate }: { language: string; portate: Portata[] }) {
  const it = language === 'it';
  return (
    <>
      {portate.map((portata) => (
        <div key={portata.titolo.it} className="mb-7 last:mb-0">
          <h3 className="text-sm font-extrabold tracking-[0.15em] uppercase mb-3 pb-2 border-b border-(--f)/20 text-(--at)">
            {it ? portata.titolo.it : portata.titolo.en}
          </h3>
          <ul className="space-y-3">
            {portata.piatti.map((p) => (
              <li key={p.nome}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-lg font-bold text-(--f)">{p.nome}</span>
                  <span className="shrink-0 font-bold tabular-nums text-(--f)">{euro(p.prezzo)} €</span>
                </div>
                {it && p.descrizione && <p className="text-stone-700 leading-relaxed">{p.descrizione}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

/** Sezione completa in Ricorrenze di un menù delle feste che si può ancora ordinare. */
export default function MenuFeste({ language, menu: m }: { language: string; menu: MenuFesta }) {
  const it = language === 'it';
  const orario = orarioRitiro(m);

  return (
    <section id={`menu-${m.id}`} className="scroll-mt-24 mb-12 sm:mb-20" aria-labelledby={`menu-${m.id}-titolo`} style={coloriStile(m)}>
      <div className="text-center mb-8 sm:mb-10">
        <p className="text-(--at) text-sm font-semibold tracking-widest uppercase mb-2">
          {m.titolo} · {it ? 'solo su prenotazione' : 'pre-order only'}
        </p>
        <h2 id={`menu-${m.id}-titolo`} className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight mb-2 text-(--f)">
          {it ? m.nome.it : m.nome.en}
        </h2>
        <p className="text-lg font-semibold text-(--at) mb-4">
          {it ? 'La nostra proposta vegana' : 'Our vegan menu'}
          {m.sottotitolo && <span className="font-normal"> · {tx(m.sottotitolo, language)}</span>}
        </p>
        {it && m.intro && <p className="text-stone-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">{m.intro}</p>}
      </div>

      <div className="grid lg:grid-cols-[3fr_2fr] gap-6 sm:gap-8 items-start">
        <div className="bg-(--c) rounded-2xl border border-(--f)/10 p-6 sm:p-8">
          <Portate language={language} portate={m.portate} />
          {!it && <p className="text-sm text-stone-600 mt-6">Dish names and descriptions are in Italian: just ask us if you need help.</p>}
        </div>

        <div className="space-y-6 lg:sticky lg:top-28">
          <div className="text-white rounded-2xl p-6 sm:p-8 bg-(--f)">
            <p className="text-sm font-semibold tracking-widest uppercase text-(--a) mb-2">{it ? 'Prezzi' : 'Prices'}</p>
            <p className="text-4xl font-bold mb-1">
              {euro(m.prezzoMenu)} € <span className="text-base font-normal text-white/85">{it ? 'un menù completo' : 'one full menu'}</span>
            </p>
            <p className="text-lg mb-4">
              {it ? 'Due menù: ' : 'Two menus: '}
              <b>{euro(m.prezzoDueMenu)} €</b>{' '}
              <span className="text-(--a) font-semibold">{it ? `(sconto ${m.scontoDueMenu}%)` : `(${m.scontoDueMenu}% off)`}</span>
            </p>
            <p className="flex items-start gap-2 text-white">
              <ShoppingBag className="w-5 h-5 shrink-0 mt-0.5 text-(--a)" aria-hidden="true" />
              {it ? 'Ogni piatto è ordinabile singolarmente.' : 'Every dish can be ordered on its own.'}
            </p>
          </div>

          <div className="bg-white border border-(--f)/15 rounded-2xl p-6 sm:p-8">
            <h3 className="text-sm font-extrabold tracking-[0.15em] uppercase mb-4 text-(--f)">{it ? 'Come ordinare' : 'How to order'}</h3>
            <p className="flex items-start gap-3 text-stone-800 mb-4">
              <CalendarClock className="w-6 h-6 shrink-0 text-(--f)" aria-hidden="true" />
              <span>
                <b>{it ? `Ordini entro ${m.ordiniEntroTesto.it}` : `Order by ${tx(m.ordiniEntroTesto, 'en')}`}</b>
                <br />
                {it ? `Ritiro in bottega ${m.ritiroTesto.it}, ${orario}.` : `Pick up at the shop on ${tx(m.ritiroTesto, 'en')}, ${orario}.`}
              </span>
            </p>
            <p className="flex items-start gap-3 text-stone-800 mb-4">
              <Store className="w-6 h-6 shrink-0 text-(--f)" aria-hidden="true" />
              {it ? 'Prenota in negozio, al telefono o su WhatsApp.' : 'Book at the shop, by phone or on WhatsApp.'}
            </p>
            {m.intolleranze && (
              <p className="flex items-start gap-3 text-stone-700 mb-6">
                <Info className="w-6 h-6 shrink-0 text-(--f)" aria-hidden="true" />
                {it ? m.intolleranze : 'Food intolerances? We can swap some dishes: just ask when you book.'}
              </p>
            )}
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${COMPANY.landline.tel}`}
                className="inline-flex items-center justify-center gap-2 text-white bg-(--f) px-6 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                {it ? 'Chiama la bottega' : 'Call the shop'} · 0372 21415
              </a>
              <a
                href={whatsappLink(language, m.messaggio)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-(--f) text-(--f) px-6 py-3 rounded-lg font-semibold hover:bg-(--c) transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                {it ? 'Prenota su WhatsApp' : 'Book on WhatsApp'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {m.fuoriMenu && m.fuoriMenu.length > 0 && (
        <div className="mt-10 sm:mt-14 bg-(--c) rounded-2xl border border-(--f)/10 p-6 sm:p-10">
          <div className="grid md:grid-cols-[2fr_3fr] gap-6 md:gap-10 items-start">
            <div>
              <h3 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight mb-3 text-(--f)">{it ? 'I fuori menù' : 'Extras'}</h3>
              {it && m.fuoriMenuIntro && <p className="text-stone-700 mb-2">{m.fuoriMenuIntro}</p>}
              <p className="text-stone-700">
                {it
                  ? `Da ordinare a parte, con le stesse date: ordini entro ${m.ordiniEntroTesto.it}, ritiro ${m.ritiroTesto.it}, ${orario}.`
                  : `Order separately, same dates and pick-up, ${orario}.`}
              </p>
            </div>
            <ul className="divide-y divide-(--f)/10">
              {m.fuoriMenu.map((f) => (
                <li key={f.nome} className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                  <span>
                    <span className="font-bold text-(--f)">{f.nome}</span>
                    {f.nota && <span className="block text-sm text-stone-600">{f.nota}</span>}
                  </span>
                  <span className="shrink-0 font-bold tabular-nums text-(--f)">
                    {euro(f.prezzoEtto)} € <span className="text-sm font-normal text-stone-600">{it ? "all'etto" : 'per 100 g'}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="mt-10 sm:mt-14">
        <h3 className="text-sm font-extrabold tracking-[0.15em] uppercase text-center mb-5 text-(--f)">{it ? 'Le nostre locandine' : 'Our posters'}</h3>
        <ul className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
          {m.grafiche.map((g) => (
            <li key={g.file} className="w-[calc(50%-0.375rem)] sm:w-[calc(25%-0.75rem)]">
              <a
                href={grafica(m, g.file)}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg overflow-hidden ring-1 ring-(--f)/15 hover:ring-(--f)/50 transition-shadow"
              >
                <img src={grafica(m, g.file, true)} alt={g.alt} width={480} height={600} loading="lazy" decoding="async" className="w-full h-auto" />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-center text-sm text-stone-600 mt-3">
          {it ? 'Tocca un’immagine per aprirla grande e condividerla.' : 'Tap an image to open it full size and share it.'}
        </p>
      </div>
    </section>
  );
}
