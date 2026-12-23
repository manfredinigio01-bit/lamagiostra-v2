import { ChevronDown } from 'lucide-react';
import { coloriStile, euro, grafica, menuPassati } from '../data/menu-feste';
import { Portate } from './MenuFeste';

/**
 * "I nostri menù delle feste": l'archivio dei menù con gli ordini chiusi, da rivedere.
 * Ogni menù si apre con un tocco e mostra i piatti e le locandine.
 */
export default function ArchivioMenuFeste({ language }: { language: string }) {
  const it = language === 'it';
  const passati = menuPassati();
  if (passati.length === 0) return null;

  return (
    <section id="menu-feste-passati" className="scroll-mt-24 mb-12 sm:mb-20" aria-labelledby="menu-feste-passati-titolo">
      <div className="text-center mb-6 sm:mb-8">
        <h2 id="menu-feste-passati-titolo" className="text-2xl sm:text-4xl font-bold text-stone-800 mb-2">
          {it ? 'I nostri menù delle feste' : 'Our holiday menus'}
        </h2>
        <p className="text-stone-600 max-w-2xl mx-auto">
          {it ? 'I menù che abbiamo preparato per le feste, da rivedere. Tocca un menù per aprirlo.' : 'The menus we made for the holidays. Tap one to open it.'}
        </p>
      </div>

      <div className="space-y-4 max-w-4xl mx-auto">
        {passati.map((m) => (
          <details key={m.id} id={`menu-${m.id}`} className="group bg-white rounded-2xl border border-stone-200 overflow-hidden scroll-mt-24" style={coloriStile(m)}>
            <summary className="flex items-center gap-4 p-4 sm:p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-stone-50">
              <img src={grafica(m, m.grafiche[0].file, true)} alt="" width={480} height={600} loading="lazy" className="w-16 sm:w-20 h-auto rounded-md ring-1 ring-black/10 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold tracking-wider uppercase text-(--at)">{m.titolo}</span>
                <span className="block text-xl sm:text-2xl font-extrabold text-(--f)">
                  {it ? m.nome.it : m.nome.en} {m.anno}
                </span>
                <span className="block text-sm text-stone-600">
                  {m.portate.reduce((n, p) => n + p.piatti.length, 0)} {it ? 'piatti' : 'dishes'} · {euro(m.prezzoMenu)} € {it ? 'il menù completo' : 'full menu'}
                </span>
              </span>
              <ChevronDown className="w-6 h-6 text-stone-500 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>

            <div className="border-t border-stone-200 p-5 sm:p-8 grid md:grid-cols-[3fr_2fr] gap-6 sm:gap-8 bg-(--c)">
              <div>
                <Portate language={language} portate={m.portate} />
                {m.fuoriMenu && m.fuoriMenu.length > 0 && (
                  <div className="mt-7">
                    <h3 className="text-sm font-extrabold tracking-[0.15em] uppercase mb-3 pb-2 border-b border-(--f)/20 text-(--at)">
                      {it ? 'Fuori menù' : 'Extras'}
                    </h3>
                    <ul className="space-y-1.5">
                      {m.fuoriMenu.map((f) => (
                        <li key={f.nome} className="flex items-baseline justify-between gap-4 text-(--f)">
                          <span className="font-semibold">{f.nome}</span>
                          <span className="shrink-0 tabular-nums">
                            {euro(f.prezzoEtto)} € <span className="text-sm text-stone-600">{it ? "all'etto" : 'per 100 g'}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <ul className="grid grid-cols-2 gap-3 content-start">
                {m.grafiche.map((g) => (
                  <li key={g.file}>
                    <a href={grafica(m, g.file)} target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden ring-1 ring-black/10 hover:ring-black/30">
                      <img src={grafica(m, g.file, true)} alt={g.alt} width={480} height={600} loading="lazy" decoding="async" className="w-full h-auto" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
