import { CalendarClock, MessageCircle, Phone, ShoppingBag, Sparkles, Info } from 'lucide-react';
import { MENU_NATALE, MESSAGGIO_PRENOTA, euro, menuNataleVisibile, prenotazioniAperte } from '../data/menu-natale';
import { COMPANY, whatsappLink } from '../lib/company';

interface Props {
  language: string;
}

/** Menù di Natale su prenotazione: tutte le portate con descrizione, prezzi, fuori menù e come prenotare. */
export default function MenuNatale({ language }: Props) {
  if (!menuNataleVisibile()) return null;
  const it = language === 'it';
  const aperte = prenotazioniAperte();
  const m = MENU_NATALE;

  return (
    <section id="menu-natale" className="scroll-mt-24 mb-12 sm:mb-20" aria-labelledby="menu-natale-titolo">
      <div className="text-center mb-8 sm:mb-10">
        <p className="inline-flex items-center gap-2 text-[#9b4033] text-sm font-semibold tracking-widest uppercase mb-2">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          {it ? `Natale ${m.anno} · solo su prenotazione` : `Christmas ${m.anno} · pre-order only`}
        </p>
        <h2 id="menu-natale-titolo" className="text-2xl sm:text-4xl font-bold text-stone-800 mb-1">
          {it ? 'Il menù di Natale' : 'Our Christmas menu'}
        </h2>
        <p className="font-display italic text-xl sm:text-2xl text-[#9b4033] mb-4">{m.titolo}</p>
        <p className="text-stone-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
          {it
            ? m.intro
            : 'Laura, Nicola and Giovanni, the Magiostra kitchen, bring you the best dishes of the holidays. The whole menu is vegan, made in our kitchen with winter vegetables from our producers.'}
        </p>
      </div>

      <div className="grid lg:grid-cols-[3fr_2fr] gap-6 sm:gap-8 items-start">
        {/* Le portate */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-6 sm:p-8">
          {m.portate.map((portata) => (
            <div key={portata.titolo.it} className="mb-7 last:mb-0">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#9b4033] mb-3 pb-2 border-b border-[#9b4033]/20">
                {it ? portata.titolo.it : portata.titolo.en}
              </h3>
              <ul className="space-y-4">
                {portata.piatti.map((p) => (
                  <li key={p.nome}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-lg font-bold text-emerald-950">{p.nome}</span>
                      <span className="shrink-0 font-semibold text-stone-800 tabular-nums">{euro(p.prezzo)} €</span>
                    </div>
                    {it && <p className="text-stone-600 leading-relaxed">{p.descrizione}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {!it && <p className="text-sm text-stone-500 mt-6">Dish names and descriptions are in Italian: just ask us if you need help.</p>}
        </div>

        {/* Prezzo, date, prenotazione */}
        <div className="space-y-6 lg:sticky lg:top-28">
          <div className="bg-[#9b4033] text-white rounded-2xl p-6 sm:p-8">
            <p className="text-sm font-semibold tracking-widest uppercase text-white/85 mb-2">{it ? 'Menù completo' : 'Full menu'}</p>
            <p className="text-4xl font-bold mb-1">
              {euro(m.prezzoMenu)} € <span className="text-base font-normal text-white/85">{it ? 'a persona' : 'per person'}</span>
            </p>
            <p className="text-lg mb-4">
              {it ? 'Due menù: ' : 'Two menus: '}
              <b>{euro(m.prezzoDueMenu)} €</b>{' '}
              <span className="text-white/85">
                {it ? `invece di ${euro(m.prezzoMenu * 2)} € (sconto del ${m.scontoDueMenu}%)` : `instead of €${euro(m.prezzoMenu * 2)} (${m.scontoDueMenu}% off)`}
              </span>
            </p>
            <p className="flex items-start gap-2 text-white">
              <ShoppingBag className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              {it ? 'Puoi prendere anche i singoli piatti.' : 'You can also order single dishes.'}
            </p>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8">
            <p className="flex items-start gap-3 text-emerald-950 mb-4">
              <CalendarClock className="w-6 h-6 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>
                {aperte ? (
                  <>
                    <b>{it ? `Prenota entro ${m.ordiniEntroTesto}` : 'Book by Saturday 19 December'}</b>
                    <br />
                    {it ? `Ritiro ${m.ritiroTesto} in bottega, dalle ${m.ritiroOrario.replace('–', ' alle ')}.` : `Pick up on Thursday 24 December at the shop, ${m.ritiroOrario}.`}
                  </>
                ) : (
                  <>
                    <b>{it ? 'Le prenotazioni sono chiuse.' : 'Bookings are closed.'}</b>
                    <br />
                    {it ? `Chi ha prenotato ritira ${m.ritiroTesto} in bottega, dalle ${m.ritiroOrario.replace('–', ' alle ')}.` : `Orders are picked up on Thursday 24 December at the shop, ${m.ritiroOrario}.`}
                  </>
                )}
              </span>
            </p>
            <p className="flex items-start gap-3 text-stone-700 mb-6">
              <Info className="w-6 h-6 text-emerald-700 shrink-0" aria-hidden="true" />
              {it ? m.intolleranze : 'Food intolerances? We can swap some dishes: just ask when you book.'}
            </p>
            {aperte && (
              <div className="flex flex-col gap-3">
                <a
                  href={whatsappLink(language, MESSAGGIO_PRENOTA)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-700 text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  {it ? 'Prenota su WhatsApp' : 'Book on WhatsApp'}
                </a>
                <a
                  href={`tel:${COMPANY.landline.tel}`}
                  className="inline-flex items-center justify-center gap-2 border border-emerald-700 text-emerald-800 px-6 py-3.5 rounded-lg font-semibold hover:bg-white transition-colors"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  {it ? 'Chiama la bottega' : 'Call the shop'} · 0372 21415
                </a>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-6 sm:p-8">
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-800 mb-1">{it ? 'Fuori menù' : 'Extras'}</h3>
            <p className="text-sm text-stone-600 mb-4">
              {it ? 'Da ordinare a parte, stesse date di prenotazione e ritiro.' : 'Order separately, same booking and pick-up dates.'}
            </p>
            <ul className="space-y-3">
              {m.fuoriMenu.map((f) => (
                <li key={f.nome} className="flex items-baseline justify-between gap-4">
                  <span>
                    <span className="font-semibold text-emerald-950">{f.nome}</span>
                    {f.nota && <span className="block text-sm italic text-stone-600">{f.nota}</span>}
                  </span>
                  <span className="shrink-0 text-stone-800 tabular-nums">
                    {euro(f.prezzoEtto)} € <span className="text-sm text-stone-500">{it ? "all'etto" : 'per 100 g'}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="text-center font-display italic text-xl text-emerald-800 mt-8 sm:mt-10">
        {it ? 'Al pranzo pensiamo noi: a voi il piacere di stare insieme. Buone Feste!' : 'We take care of lunch: you enjoy being together. Happy holidays!'}
      </p>
    </section>
  );
}
