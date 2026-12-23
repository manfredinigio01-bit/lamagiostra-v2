// Menù delle feste (Natale, Capodanno, …): solo su prenotazione, ritiro in bottega.
//
// COME FUNZIONA
// - Finché si può ordinare (fino a fine giornata di "ordiniEntro") il menù compare:
//   in home (riquadro con carosello), in cima a Ricorrenze e nel popup all'apertura del sito.
// - Chiusi gli ordini, passa da solo nell'archivio "I nostri menù delle feste" in fondo a Ricorrenze.
// - Grafiche: public/<cartella>/<file>.webp (1080×1350) e <file>-480.webp (480×600).
//
// PER UN MENÙ NUOVO: copiare uno dei menù qui sotto, cambiare id, date, piatti, prezzi, colori e grafiche,
// e metterlo IN CIMA alla lista MENU_FESTE (il più recente per primo).

import type { CSSProperties } from 'react';

export type Testo = { it: string; en?: string };

export interface Piatto {
  nome: string;
  descrizione?: string;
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

export interface MenuFesta {
  /** Identificativo unico, usato anche per il link: /ricorrenze#menu-<id>. */
  id: string;
  nome: { it: string; en: string };
  /** Il motto della grafica, es. "Sapori sotto l'albero". */
  titolo: string;
  /** Riga sotto il nome, es. "per la cena del 31 dicembre". */
  sottotitolo?: Testo;
  anno: number;
  /** Ultimo giorno per ordinare (compreso), AAAA-MM-GG. */
  ordiniEntro: string;
  ordiniEntroTesto: Testo;
  ritiroTesto: Testo;
  ritiroOrario: string;
  prezzoMenu: number;
  /** Due menù completi con lo sconto. */
  prezzoDueMenu: number;
  scontoDueMenu: number;
  /** Colori delle grafiche: fondo scuro, accento (oro), accento leggibile su chiaro, chiaro (crema). */
  colori: { fondo: string; accento: string; accentoTesto: string; chiaro: string };
  /** Cartella delle grafiche in public/. */
  cartella: string;
  grafiche: { file: string; alt: string }[];
  intro?: string;
  intolleranze?: string;
  portate: Portata[];
  fuoriMenuIntro?: string;
  fuoriMenu?: FuoriMenu[];
  /** Messaggio WhatsApp precompilato per prenotare. */
  messaggio: { it: string; en: string };
}

const CAPODANNO_2026: MenuFesta = {
  id: 'capodanno-2026',
  nome: { it: 'Menù di Capodanno', en: "New Year's Eve menu" },
  titolo: 'Brindiamo in bottega',
  sottotitolo: { it: 'per la cena del 31 dicembre', en: 'for dinner on 31 December' },
  anno: 2026,
  ordiniEntro: '2026-12-29',
  ordiniEntroTesto: { it: 'martedì 29 dicembre', en: 'Tuesday 29 December' },
  ritiroTesto: { it: 'giovedì 31 dicembre', en: 'Thursday 31 December' },
  ritiroOrario: '10:30–14:30',
  prezzoMenu: 51,
  prezzoDueMenu: 86.7,
  scontoDueMenu: 15,
  colori: { fondo: '#142038', accento: '#c9a45c', accentoTesto: '#8a6a2c', chiaro: '#f6f1e7' },
  cartella: 'capodanno',
  grafiche: [
    { file: 'menu-copertina', alt: 'Menù di Capodanno – Brindiamo in bottega: ordini entro martedì 29 dicembre, ritiro il 31 dicembre 10.30–14.30' },
    { file: 'menu-piatti', alt: 'Il menù per la cena del 31 dicembre: antipasti, primi, secondo, contorno e dolce con i prezzi' },
    { file: 'menu-come-ordinare', alt: 'Come ordinare: un menù 51 €, due menù 86,70 €, ordini entro martedì 29 dicembre, ritiro giovedì 31 dicembre 10.30–14.30' },
  ],
  intro: 'La cena del 31 dicembre preparata nel nostro laboratorio, da ritirare in bottega e portare in tavola. Tutto il menù è vegano.',
  portate: [
    {
      titolo: { it: 'Antipasti', en: 'Starters' },
      piatti: [
        { nome: 'Sedano rapa tonnato', descrizione: 'con salsa tonnata vegetale', prezzo: 5 },
        { nome: 'Caponata di sedano', descrizione: 'sedano in agrodolce, olive e capperi', prezzo: 5 },
        { nome: 'Torta salata con la cotognata', descrizione: 'zucca, cotognata e gorgonzola vegano', prezzo: 5 },
      ],
    },
    {
      titolo: { it: 'Primi', en: 'First courses' },
      piatti: [
        { nome: 'Canederli agli spinaci', prezzo: 9 },
        { nome: 'Cannelloni alla zucca', prezzo: 9 },
      ],
    },
    {
      titolo: { it: 'Secondo', en: 'Main course' },
      piatti: [{ nome: 'Torta di patate e lenticchie', descrizione: 'le lenticchie portafortuna', prezzo: 8 }],
    },
    {
      titolo: { it: 'Contorno', en: 'Side dish' },
      piatti: [{ nome: 'Insalata di rinforzo', descrizione: 'la tradizione napoletana delle feste', prezzo: 5 }],
    },
    {
      titolo: { it: 'Dolce', en: 'Dessert' },
      piatti: [{ nome: 'Torta Sacher', prezzo: 5 }],
    },
  ],
  messaggio: {
    it: 'Ciao! Vorrei prenotare il menù di Capodanno (ritiro giovedì 31 dicembre).\nMenù completi: \nPiatti singoli: \nNome: ',
    en: "Hi! I would like to book the New Year's Eve menu (pick-up on 31 December).\nFull menus: \nSingle dishes: \nName: ",
  },
};

const NATALE_2026: MenuFesta = {
  id: 'natale-2026',
  nome: { it: 'Menù di Natale', en: 'Christmas menu' },
  titolo: "Sapori sotto l'albero",
  anno: 2026,
  ordiniEntro: '2026-12-19',
  ordiniEntroTesto: { it: 'sabato 19 dicembre', en: 'Saturday 19 December' },
  ritiroTesto: { it: 'giovedì 24 dicembre', en: 'Thursday 24 December' },
  ritiroOrario: '10:30–14:30',
  prezzoMenu: 58,
  prezzoDueMenu: 98.6,
  scontoDueMenu: 15,
  colori: { fondo: '#1c4217', accento: '#c9a35b', accentoTesto: '#8a6a2c', chiaro: '#f4f0e9' },
  cartella: 'natale',
  grafiche: [
    { file: 'menu-copertina', alt: "Menù di Natale – Sapori sotto l'albero: ordini entro il 19 dicembre, ritiro il 24 dicembre 10.30–14.30" },
    { file: 'menu-piatti', alt: 'Il menù di Natale: antipasti, primi, secondi, contorno e dolci con i prezzi' },
    { file: 'fuori-piatti-v2', alt: 'I fuori menù di Natale con i prezzi all’etto' },
    { file: 'menu-come-ordinare', alt: 'Come ordinare: prezzi, ordini entro sabato 19 dicembre, ritiro giovedì 24 dicembre 10.30–14.30' },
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
  ],
  fuoriMenuIntro: 'Oltre a quello che troverete come sempre nel banco.',
  fuoriMenu: [
    { nome: 'Insalata capricciosa', prezzoEtto: 2.4 },
    { nome: 'Insalata russa', prezzoEtto: 2.4 },
    { nome: 'Pizza di scarola', prezzoEtto: 2.6 },
    { nome: 'Strudel salato zucca e funghi', prezzoEtto: 3 },
    { nome: 'Lasagne vegane', prezzoEtto: 2.5 },
    { nome: 'Torta salata con la cotognata', nota: 'ripiena di cotognata e gorgonzola (vegetariana)', prezzoEtto: 3 },
  ],
  messaggio: {
    it: 'Ciao! Vorrei prenotare il menù di Natale (ritiro giovedì 24 dicembre).\nMenù completi: \nPiatti singoli o fuori menù: \nNome: ',
    en: 'Hi! I would like to book the Christmas menu (pick-up on 24 December).\nFull menus: \nSingle dishes or extras: \nName: ',
  },
};

/** Tutti i menù delle feste, dal più recente. */
export const MENU_FESTE: MenuFesta[] = [CAPODANNO_2026, NATALE_2026];

/** Si può ancora ordinare (fino a fine giornata di "ordiniEntro"). */
export const prenotazioniAperte = (m: MenuFesta, oggi = new Date()) => oggi <= new Date(`${m.ordiniEntro}T23:59:59`);

/** Menù che si possono ancora ordinare: compaiono in home, in Ricorrenze e nel popup. */
export const menuAttivi = (oggi = new Date()) => MENU_FESTE.filter((m) => prenotazioniAperte(m, oggi));

/** Menù con gli ordini chiusi: vanno nell'archivio da rivedere. */
export const menuPassati = (oggi = new Date()) => MENU_FESTE.filter((m) => !prenotazioniAperte(m, oggi));

/** Oggi è l'ultimo giorno per ordinare. */
export function ultimoGiorno(m: MenuFesta, oggi = new Date()): boolean {
  const g = `${oggi.getFullYear()}-${String(oggi.getMonth() + 1).padStart(2, '0')}-${String(oggi.getDate()).padStart(2, '0')}`;
  return g === m.ordiniEntro;
}

/** Percorso di una grafica: grande (1080 px) o piccola (480 px). */
export const grafica = (m: MenuFesta, file: string, piccola = false) => `/${m.cartella}/${file}${piccola ? '-480' : ''}.webp`;

/** Prezzo all'italiana: 5 → "5,00", 98.6 → "98,60". */
export const euro = (n: number) => n.toFixed(2).replace('.', ',');

/** Orario con il punto e senza andare a capo: "10:30–14:30" → "10.30–14.30". */
export const orarioRitiro = (m: MenuFesta) => m.ritiroOrario.replace(/:/g, '.').replace('–', '\u2060–\u2060');

/** Testo nella lingua giusta. */
export const tx = (t: Testo, language: string) => (language === 'it' ? t.it : t.en ?? t.it);

/** Stile con i colori del menù, da usare con le classi bg-(--f) text-(--a) ecc. */
export const coloriStile = (m: MenuFesta) =>
  ({ '--f': m.colori.fondo, '--a': m.colori.accento, '--at': m.colori.accentoTesto, '--c': m.colori.chiaro }) as CSSProperties;
