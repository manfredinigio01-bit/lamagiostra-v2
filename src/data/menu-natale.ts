// Menù di Natale "Sapori sotto l'albero" (solo su prenotazione, ritiro il 24 dicembre).
//
// Compare in home e nella pagina Ricorrenze fino al giorno del ritiro ("visibileFinoA").
// Dopo la data "ordiniEntro" il riquadro resta ma dice che le prenotazioni sono chiuse.
// Per l'anno prossimo: cambiare date, piatti e prezzi qui sotto; il resto si aggiorna da solo.

export interface Piatto {
  nome: string;
  descrizione: string;
  prezzo: number;
}

export interface Portata {
  titolo: { it: string; en: string };
  piatti: Piatto[];
}

export interface FuoriMenu {
  nome: string;
  nota?: string;
  /** Prezzo all'etto. */
  prezzoEtto: number;
}

export const MENU_NATALE = {
  anno: 2026,
  titolo: "Sapori sotto l'albero",
  /** Ultimo giorno per prenotare (compreso). */
  ordiniEntro: '2026-12-19',
  ordiniEntroTesto: 'sabato 19 dicembre',
  /** Giorno del ritiro: dopo questa data il riquadro sparisce. */
  visibileFinoA: '2026-12-24',
  ritiroTesto: 'giovedì 24 dicembre',
  ritiroOrario: '10:00–14:30',
  prezzoMenu: 58,
  /** Due menù completi con lo sconto del 15%. */
  prezzoDueMenu: 98.6,
  scontoDueMenu: 15,
  /** Locandina (stessa grafica del post Facebook). */
  locandina: '/natale/menu-natale-2026.webp',
  locandinaPiccola: '/natale/menu-natale-2026-640.webp',
  intro:
    'Laura, Nicola e Giovanni, la cucina della Magiostra, vi propongono i piatti più buoni delle Feste. Tutto il menù è vegano, preparato nel nostro laboratorio con le verdure d’inverno dei nostri produttori.',
  intolleranze: 'Intolleranze? Possiamo sostituire alcuni piatti: chiedici quando prenoti.',
  portate: [
    {
      titolo: { it: 'Antipasti', en: 'Starters' },
      piatti: [
        {
          nome: 'Torta di rose al radicchio e gorgonzola vegetale',
          descrizione: 'Un lievitato soffice arrotolato a rose: bello da vedere e da portare in tavola.',
          prezzo: 5,
        },
        {
          nome: 'Fior di rapa rossa',
          descrizione: 'Petali di barbabietola con una crema di anacardi: il rosso del Natale.',
          prezzo: 5,
        },
      ],
    },
    {
      titolo: { it: 'Primi', en: 'First courses' },
      piatti: [
        {
          nome: 'Crespelle ai carciofi',
          descrizione: 'Ripiene di carciofi e besciamella vegetale, gratinate al forno.',
          prezzo: 9,
        },
        {
          nome: 'Zuppa di funghi e castagne',
          descrizione: 'Calda, avvolgente e profumata: castagne e funghi sono il sapore dell’inverno.',
          prezzo: 9,
        },
      ],
    },
    {
      titolo: { it: 'Secondi', en: 'Main courses' },
      piatti: [
        {
          nome: 'Polpette di legumi e cime di rapa',
          descrizione: 'Morbide e saporite, cotte al forno: un secondo che piace a tutti.',
          prezzo: 8,
        },
        {
          nome: 'Cardi in besciamella',
          descrizione: 'L’ortaggio invernale delle nostre campagne, gratinato fino a diventare dorato.',
          prezzo: 7,
        },
      ],
    },
    {
      titolo: { it: 'Contorno', en: 'Side dish' },
      piatti: [{ nome: 'Purè di patate', descrizione: 'Morbido e vellutato, come quello di casa.', prezzo: 5 }],
    },
    {
      titolo: { it: 'Dolci', en: 'Desserts' },
      piatti: [
        { nome: 'Zabaione con biscotti', descrizione: 'Crema di zabaione vegetale con i nostri biscotti.', prezzo: 5 },
        {
          nome: 'Dolce di castagne e amaretti',
          descrizione:
            'La ricetta di nonna Wanda in chiave vegana: castagne, marsala e amaretti fatti da noi con aquafaba e mandorle.',
          prezzo: 5,
        },
      ],
    },
  ] as Portata[],
  fuoriMenu: [
    { nome: 'Insalata capricciosa', prezzoEtto: 2.4 },
    { nome: 'Insalata russa', prezzoEtto: 2.4 },
    { nome: 'Lasagne vegane', prezzoEtto: 2.5 },
    { nome: 'Pizza di scarola', prezzoEtto: 2.6 },
    { nome: 'Torta salata con la cotognata', nota: 'vegetariana, contiene formaggio', prezzoEtto: 3 },
    { nome: 'Treccione di Natale', nota: 'con canditi e frutta secca', prezzoEtto: 3 },
  ] as FuoriMenu[],
};

/** Il riquadro si vede fino a fine giornata del ritiro. */
export function menuNataleVisibile(oggi = new Date()): boolean {
  return oggi <= new Date(`${MENU_NATALE.visibileFinoA}T23:59:59`);
}

/** Si può ancora prenotare (fino a fine giornata di "ordiniEntro"). */
export function prenotazioniAperte(oggi = new Date()): boolean {
  return oggi <= new Date(`${MENU_NATALE.ordiniEntro}T23:59:59`);
}

/** Prezzo all'italiana: 5 → "5,00", 98.6 → "98,60". */
export const euro = (n: number) => n.toFixed(2).replace('.', ',');

/** Messaggio WhatsApp precompilato per prenotare. */
export const MESSAGGIO_PRENOTA = {
  it: `Ciao! Vorrei prenotare il menù di Natale (ritiro ${MENU_NATALE.ritiroTesto}).\nMenù completi: \nPiatti singoli o fuori menù: \nNome: `,
  en: `Hi! I would like to book the Christmas menu (pick-up on 24 December).\nFull menus: \nSingle dishes or extras: \nName: `,
};
