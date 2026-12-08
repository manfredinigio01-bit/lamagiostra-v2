import { CalendarClock, Info, MessageCircle, Phone, ShoppingBag, Store } from 'lucide-react';
import { MENU_NATALE, MESSAGGIO_PRENOTA, euro, grafica, menuNataleVisibile, prenotazioniAperte } from '../data/menu-natale';
import { COMPANY, whatsappLink } from '../lib/company';

interface Props {
  language: string;
}

// Colori delle grafiche social del menù di Natale.
const VERDE = '#1c4217';

/** Menù di Natale su prenotazione: portate, prezzi, fuori menù, come ordinare e le grafiche del carosello. */
export default function MenuNatale({ language }: Props) {
  if (!menuNataleVisibile()) return null;
  const it = language === 'it';
  const aperte = prenotazioniAperte();
  const m = MENU_NATALE;
  const orario = m.ritiroOrario.replace(/:/g, '.').replace('–', '\u2060–\u2060');

  return (
    <section id="menu-natale" className="scroll-mt-24 mb-12 sm:mb-20" aria-labelledby="menu-natale-titolo">
      <div className="text-center mb-8 sm:mb-10">
        <p className="text-[#8a6a2c] text-sm font-semibold tracking-widest uppercase mb-2">
          {it ? `${m.titolo} · solo su prenotazione` : `${m.titolo} · pre-order only`}
        </p>
        <h2 id="menu-natale-titolo" className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight mb-2" style={{ color: VERDE }}>
          {it ? 'Menù di Natale' : 'Christmas menu'}
        </h2>
        <p className="text-lg font-semibold text-[#8a6a2c] mb-4">{it ? 'La nostra proposta vegana' : 'Our vegan menu'}</p>
        <p className="text-stone-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          {it
            ? m.intro
            : 'Laura, Nicola and Giovanni, the Magiostra kitchen, bring you the best dishes of the holidays. The whole menu is vegan, made in our kitchen with winter vegetables from our producers.'}
        </p>
      </div>

      <div className="grid lg:grid-cols-[3fr_2fr] gap-6 sm:gap-8 items-start">
        {/* Le portate */}
        <div className="bg-[#f4f0e9] rounded-2xl border border-[#1c4217]/10 p-6 sm:p-8">
          {m.portate.map((portata) => (
            <div key={portata.titolo.it} className="mb-7 last:mb-0">
              <h3 className="text-sm font-extrabold tracking-[0.15em] uppercase mb-3 pb-2 border-b border-[#1c4217]/20" style={{ color: VERDE }}>
                {it ? portata.titolo.it : portata.titolo.en}
              </h3>
              <ul className="space-y-4">
                {portata.piatti.map((p) => (
                  <li key={p.nome}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-lg font-bold" style={{ color: VERDE }}>{p.nome}</span>
                      <span className="shrink-0 font-bold tabular-nums" style={{ color: VERDE }}>{euro(p.prezzo)} €</span>
                    </div>
                    {it && <p className="text-stone-700 leading-relaxed">{p.descrizione}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {!it && <p className="text-sm text-stone-600 mt-6">Dish names and descriptions are in Italian: just ask us if you need help.</p>}
        </div>

        {/* Prezzi e come ordinare */}
        <div className="space-y-6 lg:sticky lg:top-28">
          <div className="text-white rounded-2xl p-6 sm:p-8" style={{ backgroundColor: VERDE }}>
            <p className="text-sm font-semibold tracking-widest uppercase text-[#c9a35b] mb-2">{it ? 'Prezzi' : 'Prices'}</p>
            <p className="text-4xl font-bold mb-1">
              {euro(m.prezzoMenu)} € <span className="text-base font-normal text-white/85">{it ? 'un menù completo' : 'one full menu'}</span>
            </p>
            <p className="text-lg mb-4">
              {it ? 'Due menù: ' : 'Two menus: '}
              <b>{euro(m.prezzoDueMenu)} €</b>{' '}
              <span className="text-[#c9a35b] font-semibold">
                {it ? `(sconto ${m.scontoDueMenu}%)` : `(${m.scontoDueMenu}% off)`}
              </span>
            </p>
            <p className="flex items-start gap-2 text-white">
              <ShoppingBag className="w-5 h-5 shrink-0 mt-0.5 text-[#c9a35b]" aria-hidden="true" />
              {it ? 'Ogni piatto è ordinabile singolarmente.' : 'Every dish can be ordered on its own.'}
            </p>
          </div>

          <div className="bg-white border border-[#1c4217]/15 rounded-2xl p-6 sm:p-8">
            <h3 className="text-sm font-extrabold tracking-[0.15em] uppercase mb-4" style={{ color: VERDE }}>
              {it ? 'Come ordinare' : 'How to order'}
            </h3>
            <p className="flex items-start gap-3 text-stone-800 mb-4">
              <CalendarClock className="w-6 h-6 shrink-0" style={{ color: VERDE }} aria-hidden="true" />
              <span>
                {aperte ? (
                  <>
                    <b>{it ? `Ordini entro ${m.ordiniEntroTesto}` : 'Order by Saturday 19 December'}</b>
                    <br />
                    {it ? `Ritiro in bottega ${m.ritiroTesto}, ${orario}.` : `Pick up at the shop on Thursday 24 December, ${orario}.`}
                  </>
                ) : (
                  <>
                    <b>{it ? 'Gli ordini sono chiusi.' : 'Orders are closed.'}</b>
                    <br />
                    {it ? `Chi ha ordinato ritira in bottega ${m.ritiroTesto}, ${orario}.` : `Orders are picked up at the shop on Thursday 24 December, ${orario}.`}
                  </>
                )}
              </span>
            </p>
            {aperte && (
              <p className="flex items-start gap-3 text-stone-800 mb-4">
                <Store className="w-6 h-6 shrink-0" style={{ color: VERDE }} aria-hidden="true" />
                {it ? 'Prenota in negozio, al telefono o su WhatsApp.' : 'Book at the shop, by phone or on WhatsApp.'}
              </p>
            )}
            <p className="flex items-start gap-3 text-stone-700 mb-6">
              <Info className="w-6 h-6 shrink-0" style={{ color: VERDE }} aria-hidden="true" />
              {it ? m.intolleranze : 'Food intolerances? We can swap some dishes: just ask when you book.'}
            </p>
            {aperte && (
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${COMPANY.landline.tel}`}
                  className="inline-flex items-center justify-center gap-2 text-white px-6 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: VERDE }}
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  {it ? 'Chiama la bottega' : 'Call the shop'} · 0372 21415
                </a>
                <a
                  href={whatsappLink(language, MESSAGGIO_PRENOTA)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 px-6 py-3 rounded-lg font-semibold hover:bg-[#f4f0e9] transition-colors"
                  style={{ borderColor: VERDE, color: VERDE }}
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  {it ? 'Prenota su WhatsApp' : 'Book on WhatsApp'}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fuori menù */}
      <div id="fuori-menu-natale" className="scroll-mt-24 mt-10 sm:mt-14 bg-[#f4f0e9] rounded-2xl border border-[#1c4217]/10 p-6 sm:p-10">
        <div className="grid md:grid-cols-[2fr_3fr] gap-6 md:gap-10 items-start">
          <div>
            <p className="text-[#8a6a2c] font-semibold mb-1">{it ? 'Per il pranzo di Natale' : 'For Christmas lunch'}</p>
            <h3 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight mb-3" style={{ color: VERDE }}>
              {it ? 'I fuori menù' : 'Christmas extras'}
            </h3>
            <p className="text-stone-700 mb-2">
              {it ? m.fuoriMenuIntro : 'For Christmas lunch, on top of what you always find at our counter.'}
            </p>
            <p className="text-stone-700">
              {it
                ? `Da ordinare a parte, con le stesse date: ordini entro ${m.ordiniEntroTesto}, ritiro ${m.ritiroTesto}, ${orario}.`
                : `Order separately, same dates: order by 19 December, pick up on 24 December, ${orario}.`}
            </p>
          </div>
          <ul className="divide-y divide-[#1c4217]/10">
            {m.fuoriMenu.map((f) => (
              <li key={f.nome} className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                <span>
                  <span className="font-bold" style={{ color: VERDE }}>{f.nome}</span>
                  {f.nota && <span className="block text-sm text-stone-600">{f.nota}</span>}
                </span>
                <span className="shrink-0 font-bold tabular-nums" style={{ color: VERDE }}>
                  {euro(f.prezzoEtto)} € <span className="text-sm font-normal text-stone-600">{it ? "all'etto" : 'per 100 g'}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Le grafiche del carosello, da guardare o condividere */}
      <div className="mt-10 sm:mt-14">
        <h3 className="text-sm font-extrabold tracking-[0.15em] uppercase text-center mb-5" style={{ color: VERDE }}>
          {it ? 'Le nostre locandine di Natale' : 'Our Christmas posters'}
        </h3>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {m.grafiche.map((g) => (
            <li key={g.file}>
              <a href={grafica(g.file)} target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden ring-1 ring-[#1c4217]/15 hover:ring-[#1c4217]/50 transition-shadow">
                <img src={grafica(g.file, true)} alt={g.alt} width={480} height={600} loading="lazy" decoding="async" className="w-full h-auto" />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-center text-sm text-stone-600 mt-3">
          {it ? 'Tocca un’immagine per aprirla grande e condividerla.' : 'Tap an image to open it full size and share it.'}
        </p>
      </div>

      <p className="text-center font-display italic text-xl mt-8 sm:mt-10" style={{ color: VERDE }}>
        {it ? 'Al pranzo pensiamo noi: a voi il piacere di stare insieme. Buone Feste!' : 'We take care of lunch: you enjoy being together. Happy holidays!'}
      </p>
    </section>
  );
}
