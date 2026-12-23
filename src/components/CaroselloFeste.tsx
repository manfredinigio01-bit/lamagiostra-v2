import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { grafica, type MenuFesta } from '../data/menu-feste';

/**
 * Carosello delle grafiche di un menù delle feste: si sfoglia con le frecce,
 * con i pallini o scorrendo col dito (scorrimento nativo a "scatti").
 */
export default function CaroselloFeste({ language, menu }: { language: string; menu: MenuFesta }) {
  const it = language === 'it';
  const slides = menu.grafiche;
  const pistaRef = useRef<HTMLDivElement>(null);
  const [attiva, setAttiva] = useState(0);

  // Aggiorna il pallino attivo mentre si scorre (anche col dito).
  useEffect(() => {
    const pista = pistaRef.current;
    if (!pista) return;
    const onScroll = () => setAttiva(Math.round(pista.scrollLeft / pista.clientWidth));
    pista.addEventListener('scroll', onScroll, { passive: true });
    return () => pista.removeEventListener('scroll', onScroll);
  }, []);

  const vai = (i: number) => {
    const pista = pistaRef.current;
    if (!pista) return;
    const n = (i + slides.length) % slides.length;
    pista.scrollTo({ left: n * pista.clientWidth, behavior: 'smooth' });
    setAttiva(n);
  };

  const freccia =
    'w-11 h-11 rounded-full bg-(--c) text-(--f) flex items-center justify-center hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-(--a)';

  return (
    <div
      className="max-w-sm w-full mx-auto"
      role="region"
      aria-roledescription={it ? 'carosello' : 'carousel'}
      aria-label={it ? `Le grafiche del ${menu.nome.it.toLowerCase()}` : `${menu.nome.en} graphics`}
    >
      <div
        ref={pistaRef}
        className="flex overflow-x-auto snap-x snap-mandatory rounded-xl ring-1 ring-white/20 shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            vai(attiva + 1);
          }
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            vai(attiva - 1);
          }
        }}
      >
        {slides.map((g, i) => (
          <img
            key={g.file}
            src={grafica(menu, g.file, true)}
            srcSet={`${grafica(menu, g.file, true)} 480w, ${grafica(menu, g.file)} 1080w`}
            sizes="(min-width: 1024px) 384px, 90vw"
            width={480}
            height={600}
            alt={g.alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            aria-roledescription={it ? 'diapositiva' : 'slide'}
            aria-label={`${i + 1} / ${slides.length}`}
            className="w-full h-auto shrink-0 snap-center select-none"
          />
        ))}
      </div>

      <div className="flex items-center justify-center gap-1 mt-3">
        <button type="button" onClick={() => vai(attiva - 1)} className={freccia} aria-label={it ? 'Grafica precedente' : 'Previous graphic'}>
          <ChevronLeft className="w-6 h-6" aria-hidden="true" />
        </button>
        {slides.map((g, i) => (
          <button
            key={g.file}
            type="button"
            onClick={() => vai(i)}
            aria-label={it ? `Vai alla grafica ${i + 1}` : `Go to graphic ${i + 1}`}
            aria-current={i === attiva}
            className="w-8 h-8 flex items-center justify-center"
          >
            <span className={`block h-2 rounded-full transition-all ${i === attiva ? 'w-6 bg-(--a)' : 'w-2 bg-white/50'}`} />
          </button>
        ))}
        <button type="button" onClick={() => vai(attiva + 1)} className={freccia} aria-label={it ? 'Grafica successiva' : 'Next graphic'}>
          <ChevronRight className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
