// Indicazioni per arrivare in bottega: usate dalla pagina "Come arrivare"
// e dal riquadro in fondo a tutte le pagine (DoveSiamo).
import type { Testo } from './team';
import { COMPANY } from '../lib/company';

export type Mezzo = 'auto' | 'piedi' | 'bici';

export const INDICAZIONI: { mezzo: Mezzo; titolo: Testo; testo?: Testo; suggerimento: string }[] = [
  {
    mezzo: 'auto',
    titolo: { it: 'In auto', en: 'By car' },
    testo: {
      it: 'Facilmente raggiungibile in auto da Via Dante o Via Ghinaglia: parcheggia in Piazza Castello ed entra a trovarci.',
      en: 'Easy to reach by car from Via Dante or Via Ghinaglia: park in Piazza Castello and come in.',
    },
    suggerimento: 'Come arrivare in auto e dove parcheggiare.',
  },
  {
    mezzo: 'piedi',
    titolo: { it: 'A piedi', en: 'On foot' },
    testo: {
      it: 'A soli 15 minuti a piedi da Piazza del Duomo.',
      en: 'Just a 15-minute walk from Piazza del Duomo.',
    },
    suggerimento: 'Quanto dista dal centro.',
  },
  {
    mezzo: 'bici',
    titolo: { it: 'In bicicletta', en: 'By bike' },
    testo: {
      it: 'A soli 5 minuti dal centro: troverete spazio per lasciare la vostra bici ed entrare da noi.',
      en: 'Just 5 minutes from the centre: you will find space to leave your bike and come in.',
    },
    suggerimento: 'Dove si può lasciare la bici.',
  },
];

export const INDIRIZZO = `${COMPANY.street}, ${COMPANY.postalCode} ${COMPANY.city}`;
const query = encodeURIComponent(`La Magiostra, ${INDIRIZZO}`);
export const APPLE_MAPS = `https://maps.apple.com/?q=${query}`;
export const GOOGLE_NAVIGATORE = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
