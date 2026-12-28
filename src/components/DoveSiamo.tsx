import type { ReactNode } from 'react';
import { Bike, Car, Clock, Footprints, MapPin, Navigation } from 'lucide-react';
import { APPLE_MAPS, GOOGLE_NAVIGATORE, INDICAZIONI, type Mezzo } from '../data/come-arrivare';
import { COMPANY } from '../lib/company';
import AvvisoOrari from './AvvisoOrari';

const ICONE: Record<Mezzo, ReactNode> = {
  auto: <Car className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />,
  piedi: <Footprints className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />,
  bici: <Bike className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />,
};

/** "Come arrivare" in breve, in fondo a tutte le pagine (sopra il piè di pagina). */
export default function DoveSiamo({ language }: { language: string }) {
  const it = language === 'it';
  const voci = INDICAZIONI.filter((v) => v.testo);

  return (
    <section className="bg-white border-t border-emerald-900/10 py-10 sm:py-14" aria-labelledby="dove-siamo-titolo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1fr_1.4fr] gap-8 lg:gap-10">
        <div>
          <h2 id="dove-siamo-titolo" className="text-2xl sm:text-3xl font-bold text-emerald-900 mb-3">
            {it ? 'Come arrivare' : 'How to find us'}
          </h2>
          <p className="flex items-start gap-2 text-stone-800 text-lg mb-5">
            <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
            <span>
              {COMPANY.brand}
              <br />
              {COMPANY.street}, {COMPANY.postalCode} {COMPANY.city}
            </span>
          </p>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={GOOGLE_NAVIGATORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald-700 text-white px-5 py-3 rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
            >
              <Navigation className="w-5 h-5" aria-hidden="true" />
              {it ? 'Portami qui (Google Maps)' : 'Directions (Google Maps)'}
            </a>
            <a
              href={APPLE_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-emerald-700 text-emerald-800 px-5 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
            >
              <MapPin className="w-5 h-5" aria-hidden="true" />
              {it ? 'Mappe di Apple' : 'Apple Maps'}
            </a>
          </div>
        </div>

        <div>
          <h3 className="flex items-center gap-2 font-bold text-emerald-900 text-lg mb-3">
            <Clock className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            {it ? 'Orari' : 'Opening hours'}
          </h3>
          <dl className="text-stone-700 space-y-2">
            <div>
              <dt className="font-semibold">{it ? 'Martedì – Venerdì' : 'Tuesday – Friday'}</dt>
              <dd>{COMPANY.hours.tueFri.replace(/-/g, '–')}</dd>
            </div>
            <div>
              <dt className="font-semibold">{it ? 'Sabato' : 'Saturday'}</dt>
              <dd>{COMPANY.hours.sat.replace(/-/g, '–')}</dd>
            </div>
            <div>
              <dt className="font-semibold">{it ? 'Domenica e lunedì' : 'Sunday and Monday'}</dt>
              <dd>{it ? 'Chiuso' : 'Closed'}</dd>
            </div>
          </dl>
          <AvvisoOrari language={language} className="mt-4" />
        </div>

        <ul className="space-y-4">
          {voci.map((v) => (
            <li key={v.mezzo} className="flex items-start gap-3">
              <span className="mt-0.5">{ICONE[v.mezzo]}</span>
              <span>
                <span className="block font-bold text-emerald-900">{it ? v.titolo.it : v.titolo.en ?? v.titolo.it}</span>
                <span className="text-stone-700">{v.testo && (it ? v.testo.it : v.testo.en ?? v.testo.it)}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
