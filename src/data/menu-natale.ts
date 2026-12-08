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
  ritiroOrario: '10:30–14:30',
  prezzoMenu: 58,
  /** Due menù completi con lo sconto del 15%. */
  prezzoDueMenu: 98.6,
  scontoDueMenu: 15,
  /** Le 6 grafiche del carosello social (1080×1350), con la versione piccola "-480". */
  grafiche: [
    { file: 'menu-copertina', alt: "Menù di Natale – Sapori sotto l'albero: ordini entro il 19 dicembre, ritiro il 24 dicembre 10.30–14.30" },
    { file: 'menu-piatti', alt: 'Il menù di Natale: antipasti, primi, secondi, contorno e dolci con i prezzi' },
    { file: 'menu-come-ordinare', alt: 'Come ordinare il menù di Natale: prezzi, date di ordine e ritiro' },
    { file: 'fuori-copertina', alt: 'Fuori menù di Natale: oltre a quello che trovate come sempre nel banco' },
    { file: 'fuori-piatti', alt: 'I fuori menù di Natale con i prezzi all’etto' },
    { file: 'fuori-come-ordinare', alt: 'Come ordinare i fuori menù: date di ordine e ritiro' },
  ],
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
  fuoriMenuIntro: 'Oltre a quello che troverete come sempre nel banco.',
  fuoriMenu: [
    { nome: 'Insalata capricciosa', prezzoEtto: 2.4 },
    { nome: 'Insalata russa', prezzoEtto: 2.4 },
    { nome: 'Pizza di scarola', prezzoEtto: 2.6 },
    { nome: 'Strudel salato zucca e funghi', prezzoEtto: 3 },
    { nome: 'Lasagne vegane', prezzoEtto: 2.5 },
    { nome: 'Torta salata con la cotognata', nota: 'ripiena di cotognata e gorgonzola (vegetariana)', prezzoEtto: 3 },
    { nome: 'Purè di patate', prezzoEtto: 2.5 },
    { nome: 'Treccione di Natale', nota: 'soffice lievitato farcito con frutta secca e canditi', prezzoEtto: 3 },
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

/** Percorso di una grafica: grande (1080 px) o piccola (480 px). */
export const grafica = (file: string, piccola = false) => `/natale/${file}${piccola ? '-480' : ''}.webp`;

/** Prezzo all'italiana: 5 → "5,00", 98.6 → "98,60". */
export const euro = (n: number) => n.toFixed(2).replace('.', ',');

/** Messaggio WhatsApp precompilato per prenotare. */
export const MESSAGGIO_PRENOTA = {
  it: `Ciao! Vorrei prenotare il menù di Natale (ritiro ${MENU_NATALE.ritiroTesto}).\nMenù completi: \nPiatti singoli o fuori menù: \nNome: `,
  en: `Hi! I would like to book the Christmas menu (pick-up on 24 December).\nFull menus: \nSingle dishes or extras: \nName: `,
};
