# Sito La Magiostra (www.lamagiostra.it) – note per le modifiche

Sito vetrina di La Magiostra (gastronomia vegetariana e vegana, Cremona). Vite + React + TypeScript + Tailwind, nessun database. Utente: Giovanni, senza basi di programmazione: spiegare in italiano semplice. Repository PUBBLICO: mai chiavi, password o dati personali nei file.
Guide complete (aprirle solo se servono): `docs/COME-MODIFICARE.md`, `docs/PUBBLICAZIONE.md` (hosting, dominio, sicurezza, build fallite), `docs/V3-SITO-DI-PROVA.md`.

## File da NON aprire
- `package-lock.json` (104 KB), `docs/materiali-grafici/` (logo SVG 103 KB e PDF), immagini in `public/` (.webp, .png).
- `src/data/ricette-corsi.ts` (34 KB) e `src/App.tsx` (34 KB): solo il tratto che serve (`grep -n`, poi quelle righe).
- Ricerche: `grep -rn --exclude-dir={node_modules,public,dist,dist-ssr,docs,.git} PAROLA src worker`

## Dove si cambia cosa
| Cosa | File |
| --- | --- |
| Telefoni, orari, P.IVA, REA, PEC, e-mail, social | `src/lib/company.ts` (numeri cliccabili: `src/lib/telefoni.tsx`) |
| Testi della home (italiano e inglese) | `src/App.tsx` |
| Staff e fornitori | `src/data/team.ts` + foto in `public/staff/`, `public/fornitori/` (verticali 2:3, .webp) |
| Pagine: I nostri classici, Ricorrenze, Racconti, Fornitori, Staff, Come arrivare, Magiostra | `src/components/<Nome>Page.tsx` |
| Indirizzi delle pagine (/i-nostri-classici, /ricorrenze, /racconti, /fornitori, /staff, /come-arrivare, /magiostra, /privacy, /cookie, QR /benvenuto) | `src/lib/routes.ts` |
| Racconti e ricette dei corsi | `src/data/racconti.ts`, `src/data/ricette-corsi.ts` (bozze visibili solo sulla v3: per pubblicarne una, aggiungere `copertina` e togliere `bozza: true`) |
| Menù delle feste (Natale, Capodanno…): riquadro in home, sezione in Ricorrenze, popup, carosello, archivio dei menù passati | `src/data/menu-feste.ts` (un menù nuovo = copiarne uno e metterlo in cima a `MENU_FESTE`), `src/components/MenuFeste*.tsx`, `PopupFeste.tsx`, `CaroselloFeste.tsx`, `ArchivioMenuFeste.tsx`, grafiche in `public/<cartella>/` (1080×1350 + versione -480). Finché si può ordinare il menù è in home, in Ricorrenze e nel popup; chiusi gli ordini passa da solo nell'archivio |
| Natale: cesti e panettoni | `src/data/cesti.ts`, `src/components/*Natale*.tsx`, foto in `public/cesti/` |
| Allergeni, come arrivare | `src/data/allergeni.ts`, `src/data/come-arrivare.ts` |
| Titoli e descrizioni per Google | `src/lib/seo.ts` |
| Privacy e Cookie | `src/components/PrivacyPolicyPage.tsx`, `CookiePolicyPage.tsx` (dopo ogni modifica: farle rileggere a un professionista) |
| Menu della settimana e cassetta dai post Facebook/Instagram | `worker/index.ts`, `worker/instagram.ts` (risponde solo a `/api/*`; segreto `FB_TOKEN` solo su Cloudflare) |
| Sito di prova (fascia gialla, noindex) | `src/lib/ambiente.ts`, `src/components/BannerProva.tsx` (variabile `VITE_AMBIENTE=prova`) |

## Come si pubblica
1. Si lavora prima sul ramo **`v3`** (sito di prova `lamagiostra-v3`, *.workers.dev): Giovanni guarda anche dal telefono.
2. Quello che gli piace va su `main` con una pull request per argomento. Ogni merge su `main` pubblica da solo www.lamagiostra.it (circa 1,5 minuti).
3. Prima di chiedere il merge: `npm run typecheck && npm run lint && npm run build` (lo stesso controllo gira su ogni pull request: X rossa = non unire).
4. Unire UNA pull request alla volta e aspettare la spunta verde "Workers Builds" su `main` prima della successiva.
- Su Cloudflare "Retry build" ricompila lo stesso commit vecchio: per pubblicare serve un commit nuovo.
- Build bloccata con `npm ci`: `package-lock.json` non allineato, rigenerarlo con `npm install`.

## Regole del codice
- `npm run build` disegna in anticipo ogni pagina (`strumenti/prerender.mjs`, `src/entry-server.tsx`): mai leggere `window` o `document` mentre la pagina si disegna, solo dentro `useEffect` o nei clic. Se il build dice "prerender: … è quasi vuota", non pubblicare.
- Ciò che dipende dalla data (cesti visibili fino a…) viene fotografato al build: dopo la scadenza serve una pubblicazione qualsiasi per aggiornare il testo per Google.
- Non toccare senza chiedere: `wrangler.jsonc`, `public/_headers` (sicurezza e CSP), `.env.production` (`VITE_SITE_URL`).
- Niente cookie né tracciamento; unico script esterno: Cloudflare Web Analytics. Niente mappe o contenuti di terzi incorporati.
- Foto di persone solo con consenso scritto (`docs/liberatoria-foto-staff.md`).

## Decisioni di Giovanni
- Sul sito resta la parola "biologico" (titolo e descrizioni per Google): vendono prodotti bio certificati anche se il negozio non è certificato. Non riproporre di cambiarla.
- Direzione da dicembre 2026: SEMPLIFICARE, sito più semplice e pulito.
- Pagine dei fornitori senza foto per ora.
- `lamagiostra-website1` è il vecchio sito di riserva, senza dominio: non usarlo.
- Copia di sicurezza in Drive "La Magiostra/software/01-Sito-lamagiostra.it".
