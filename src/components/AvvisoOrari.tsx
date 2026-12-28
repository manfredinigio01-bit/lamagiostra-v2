/** Avvisi vicino agli orari. Ognuno sparisce da solo dopo il giorno "fino". Per un avviso nuovo: cambiare testo e data qui. */
const ORARI = {
  fino: '2027-01-06',
  it: { titolo: 'Orari delle feste', testo: 'giovedì 31 dicembre solo la mattina, 9:30–14:30. Chiusi venerdì 1, sabato 2 e mercoledì 6 gennaio.' },
  en: { titolo: 'Holiday hours', testo: 'Thursday 31 December morning only, 9:30–14:30. Closed on Friday 1, Saturday 2 and Wednesday 6 January.' },
};
const CASSETTA = {
  fino: '2027-01-13',
  it: { titolo: 'Cassetta del venerdì', testo: 'è in pausa, riparte venerdì 15 gennaio. La prenoti entro mercoledì 13.' },
  en: { titolo: 'Friday box', testo: 'on a break, back on Friday 15 January. Order by Wednesday 13.' },
};

/** soloCassetta: mostra soltanto l'avviso della cassetta (pagina I nostri classici). */
export default function AvvisoOrari({ language, className = '', soloCassetta = false }: { language: string; className?: string; soloCassetta?: boolean }) {
  const ora = new Date();
  const avvisi = (soloCassetta ? [CASSETTA] : [ORARI, CASSETTA]).filter((a) => ora <= new Date(`${a.fino}T23:59:59`));
  if (avvisi.length === 0) return null;
  return (
    <div className={`rounded-lg bg-amber-100 text-stone-900 px-4 py-3 space-y-1 ${className}`}>
      {avvisi.map((a) => {
        const t = language === 'it' ? a.it : a.en;
        return (
          <p key={a.fino}>
            <strong className="font-semibold">{t.titolo}:</strong> {t.testo}
          </p>
        );
      })}
    </div>
  );
}
