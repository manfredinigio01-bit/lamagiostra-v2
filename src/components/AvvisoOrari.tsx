/** Avvisi vicino agli orari. Ognuno sparisce da solo dopo il giorno "fino". Per un avviso nuovo: cambiare testo e data qui. */
const ORARI = {
  fino: '2027-01-06',
  it: { titolo: 'Orari delle feste', testo: 'chiusi da venerdì 1 a mercoledì 6 gennaio. Riapriamo giovedì 7 gennaio.' },
  en: { titolo: 'Holiday hours', testo: 'closed from Friday 1 to Wednesday 6 January. We reopen on Thursday 7 January.' },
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
