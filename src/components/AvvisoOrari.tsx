/** Chiusure straordinarie. Spariscono da soli dopo il giorno "fino". Per un avviso nuovo: cambiare testo e data qui. */
const AVVISO = {
  fino: '2027-01-06',
  it: { titolo: 'Chiusure delle feste', testo: 'siamo chiusi venerdì 1, sabato 2 e mercoledì 6 gennaio.' },
  en: { titolo: 'Holiday closures', testo: 'we are closed on Friday 1, Saturday 2 and Wednesday 6 January.' },
};

export default function AvvisoOrari({ language, className = '' }: { language: string; className?: string }) {
  if (new Date() > new Date(`${AVVISO.fino}T23:59:59`)) return null;
  const a = language === 'it' ? AVVISO.it : AVVISO.en;
  return (
    <p className={`rounded-lg bg-amber-100 text-stone-900 px-4 py-3 ${className}`}>
      <strong className="font-semibold">{a.titolo}:</strong> {a.testo}
    </p>
  );
}
