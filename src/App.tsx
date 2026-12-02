import { useState, useEffect, useCallback, useMemo } from 'react';
import { ShoppingBasket, Phone, Mail, MapPin, Clock, MessageCircle, Instagram, Facebook, ChefHat } from 'lucide-react';
import OptimizedImage from './components/OptimizedImage';
import Header from './components/Header';
import StaffPage from './components/StaffPage';
import RicorrenzePage from './components/RicorrenzePage';
import INostriClassiciPage from './components/INostriClassiciPage';
import FornitoriPage from './components/FornitoriPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import CookiePolicyPage from './components/CookiePolicyPage';
import Footer from './components/Footer';
import NotFoundPage from './components/NotFoundPage';
import PersonaPage from './components/PersonaPage';
import ProduttorePage from './components/ProduttorePage';
import ChiamaMenu from './components/ChiamaMenu';
import Pagamenti from './components/Pagamenti';
import Recensioni from './components/Recensioni';
import CestiNataleHome from './components/CestiNataleHome';
import MenuNataleHome from './components/MenuNataleHome';
import RaccontiPage from './components/RaccontiPage';
import RaccontoPage from './components/RaccontoPage';
import { RACCONTI } from './data/racconti';
import MagiostraPage from './components/MagiostraPage';
import ComeArrivarePage from './components/ComeArrivarePage';
import { fornitori, staff } from './data/team';
import BannerProva from './components/BannerProva';
import BenvenutoQr from './components/BenvenutoQr';
import { COMPANY, whatsappLink } from './lib/company';
import { pageFromPath, pathFor, slugFromPath, type StaticPage } from './lib/routes';
import { usePageMeta, useStructuredData, metaPersona, metaFornitore, metaRacconto, type DetailMeta } from './lib/seo';

const translations = {
  it: {
    home: 'Home',
    about: 'Chi siamo',
    products: 'Prodotti',
    gallery: 'Galleria',
    contact: 'Contatti',
    welcome: 'Benvenuti a La Magiostra',
    tagline: 'Dal 1987 a Cremona: prodotti biologici di piccoli produttori, frutta e verdura fresca di stagione e preparazioni vegetariane e vegane fatte nel nostro laboratorio.',
    getInTouch: 'Contattaci',
    ourStory: 'La nostra storia',
    storyText1: 'La Magiostra nasce nel 1987 come spaccio agricolo della Cooperativa Iris, di cui Chiara è socia lavoratrice. Nel 1995 la cooperativa cede il negozio e Chiara ne diventa la titolare.',
    storyText2: 'Negli anni Novanta è il primo negozio biologico di Cremona, dedicato alla sana alimentazione e al rispetto dell\'ambiente. Ancora oggi sceglie piccoli produttori conosciuti di persona, molti dei quali certificati biologici: nella pagina Fornitori trovi chi li certifica, e i certificati te li mostriamo in bottega. Frutta, verdura e pane arrivano freschi ogni mattina, e in cucina usiamo le materie prime degli stessi produttori.',
    storyText3: 'Nel 2018 arriva la cucina: i prodotti del negozio si trasformano in piatti vegetariani e vegani, e in poco tempo La Magiostra diventa un punto di riferimento a Cremona per questa cucina. Chi ci frequenta da anni ci riconosce soprattutto disponibilità, ascolto e attenzione.',
    communityFirst: 'Comunità al centro',
    communityDesc: 'Al servizio di Cremona dal 1987',
    qualityFocus: 'Impegno di qualità',
    qualityDesc: 'Fornitori selezionati con cura',
    organic: 'Qualità e selezione',
    organicDesc: 'Prodotti selezionati con cura',
    freshDaily: 'Fresco ogni giorno',
    freshDesc: 'Piatti pronti fatti in casa',
    whatWe: 'Cosa offriamo',
    organicProducts: 'Pane fresco',
    organicProductsDesc: 'Un\'ampia selezione di prodotti di qualità, dalle basi di cucina agli articoli speciali. Collaboriamo con fornitori di fiducia che condividono il nostro impegno per la qualità e la sostenibilità.',
    gastronomy: 'Gastronomia e piatti pronti',
    gastronomyDesc: 'Al banco della gastronomia troverete ogni giorno i nostri grandi classici: farinata di ceci, hummus di ceci, budini di miglio e insalata russa. Ogni giorno condividiamo su Facebook, Instagram e WhatsApp le proposte della settimana. Il venerdì pubblichiamo la nostra cassetta di frutta e verdura, il sabato un menu speciale.',
    freshProduce: 'Frutta e verdura fresca',
    freshProduceDesc: 'Frutta e verdura di stagione, scelte con cura da produttori locali di fiducia. Ogni articolo deve rispettare i nostri standard di freschezza e sapore.',
    visitUs: 'Vieni a trovarci o contattaci',
    location: 'Indirizzo',
    phone: 'Telefono',
    email: 'Email',
    hours: 'Orari di apertura',
    orderNow: 'Ordina su WhatsApp',
    tuesdayFriday: 'Martedì - Venerdì:',
    saturday: 'Sabato:',
    closedSunday: 'Domenica e Lunedì: Chiuso',
    pioneering: 'Negozio di alimentari a Cremona dal 1987',
    mobile: 'Mobile / WhatsApp:',
    landline: 'Telefono fisso:',
    followUs: 'Seguici sui social',
    galleryTitle: 'Il nostro negozio',
    galleryDesc: 'Uno sguardo alla nostra bottega, al banco gastronomia, alla frutta e verdura fresca e ai nostri tavolini.',
    galleryTavolini: 'I nostri tavolini',
    galleryGastronomia: 'Banco gastronomia',
    galleryCassetta: 'La cassetta del venerdì',
    galleryFrutta: 'Frutta e verdura',
    galleryEsterno: 'Il negozio',
    cassettaLabel: 'Ogni venerdì',
    cookingCourses: 'Corsi di cucina in bottega',
    cookingCoursesDesc: 'Impara a cucinare direttamente nella nostra bottega con Chiara e il nostro staff. Corsi pratici e conviviali dedicati alla cucina vegetariana e vegana, con ingredienti freschi selezionati da noi. Un\'esperienza unica da condividere con amici e familiari.',
    catering: 'Catering fuori porta',
    cateringDesc: 'Portiamo la nostra cucina dove vuoi tu. Organizziamo piccoli catering per eventi privati, aziendali e ricorrenze. Menu su misura con i nostri piatti vegetariani e vegani, preparati con cura e passione per ogni occasione.',
  },
  en: {
    home: 'Home',
    about: 'About',
    products: 'Products',
    gallery: 'Gallery',
    contact: 'Contact',
    welcome: 'Welcome to La Magiostra',
    tagline: 'Since 1987 in Cremona: organic products from small producers, fresh seasonal fruit and vegetables, and vegetarian and vegan dishes made in our own kitchen.',
    getInTouch: 'Get in Touch',
    ourStory: 'Our Story',
    storyText1: 'La Magiostra opened in 1987 as the farm shop of the Iris Cooperative, where Chiara was a working member. In 1995 the cooperative sold the shop and Chiara became its owner.',
    storyText2: 'In the 1990s it was Cremona\'s first organic shop, devoted to healthy eating and respect for the environment. It still chooses small producers it knows personally, many of them certified organic: the Suppliers page shows who certifies them, and we can show you the certificates in the shop. Fruit, vegetables and bread arrive fresh every morning, and our kitchen uses ingredients from the same producers.',
    storyText3: 'In 2018 the kitchen arrived: the shop\'s products became vegetarian and vegan dishes, and La Magiostra soon became a reference point in Cremona for this kind of cooking. Long-time customers know us above all for being available, listening and paying attention.',
    communityFirst: 'Community First',
    communityDesc: 'Serving Cremona since 1987',
    qualityFocus: 'Quality Focus',
    qualityDesc: 'Carefully selected suppliers',
    organic: 'Quality & Selection',
    organicDesc: 'Carefully selected products',
    freshDaily: 'Fresh Daily',
    freshDesc: 'Homemade ready meals',
    whatWe: 'What We Offer',
    organicProducts: 'Selected Products',
    organicProductsDesc: 'A comprehensive selection of quality products, from staple items to specialty goods. We partner with trusted suppliers who share our commitment to quality and sustainability.',
    gastronomy: 'Gastronomia & Ready Meals',
    gastronomyDesc: 'At the deli counter you will find our signature classics every day: chickpea farinata, chickpea hummus, millet puddings and Russian salad. Every day we share the week\'s specials on Facebook, Instagram and WhatsApp. On Fridays we publish our seasonal fruit and vegetable box, on Saturdays a special menu.',
    freshProduce: 'Fresh Produce',
    freshProduceDesc: 'Seasonal fruit and vegetables, carefully chosen from trusted local producers. Every item has to meet our standards for freshness and flavor.',
    visitUs: 'Come and visit us or get in touch',
    location: 'Location',
    phone: 'Phone',
    email: 'Email',
    hours: 'Opening Hours',
    orderNow: 'Order Now on WhatsApp',
    tuesdayFriday: 'Tuesday - Friday:',
    saturday: 'Saturday:',
    closedSunday: 'Sunday & Monday: Closed',
    pioneering: 'Grocery store in Cremona since 1987',
    mobile: 'Mobile / WhatsApp:',
    landline: 'Landline:',
    followUs: 'Follow Us',
    galleryTitle: 'Our Shop',
    galleryDesc: 'A glimpse into our store, the deli counter, fresh fruit and vegetables, and our dining tables.',
    galleryTavolini: 'Our Tables',
    galleryGastronomia: 'Deli Counter',
    galleryCassetta: 'Friday Box',
    galleryFrutta: 'Fruit & Vegetables',
    galleryEsterno: 'The Shop',
    cassettaLabel: 'Every Friday',
    cookingCourses: 'Cooking Courses in Store',
    cookingCoursesDesc: 'Learn to cook directly in our store with Chiara and our staff. Hands-on and convivial courses dedicated to vegetarian and vegan cuisine, using fresh ingredients selected by us. A unique experience to share with friends and family.',
    catering: 'Outside Catering',
    cateringDesc: 'We bring our kitchen to you. We organise small catering events for private, corporate and family occasions. Bespoke menus with our vegetarian and vegan dishes, prepared with care and passion for every event.',
  }
};

function scrollToHashOrTop() {
  // aspetta che la nuova pagina sia disegnata, poi scorre
  window.setTimeout(() => {
    const id = window.location.hash.slice(1);
    const el = id ? document.getElementById(id) : null;
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, 0);
}

/** initialPath serve solo durante il build, quando le pagine vengono preparate in anticipo (strumenti/prerender.mjs). */
function App({ initialPath }: { initialPath?: string } = {}) {
  const [language, setLanguage] = useState('it');
  // L'indirizzo nella barra decide quale pagina mostrare.
  const [path, setPath] = useState(() => initialPath ?? window.location.pathname);
  const page = pageFromPath(path);
  const slug = slugFromPath(path);
  const member = page === 'persona' ? staff.find((s) => s.slug === slug) : undefined;
  const fornitore = page === 'produttore' ? fornitori.find((f) => f.slug === slug) : undefined;
  const racconto = page === 'racconto' ? RACCONTI.find((r) => r.slug === slug) : undefined;
  const t = translations[language as keyof typeof translations];

  const detailMeta = useMemo<DetailMeta | undefined>(() => {
    if (member) return metaPersona(member, path);
    if (fornitore) return metaFornitore(fornitore, path);
    if (racconto) return metaRacconto(racconto, path);
    return undefined;
  }, [member, fornitore, racconto, path]);

  usePageMeta(page, language, detailMeta);
  useStructuredData();

  // Vai a una pagina cambiando l'indirizzo nella barra (senza ricaricare il sito).
  const navigate = useCallback((target: StaticPage, anchor?: string) => {
    const url = pathFor(target) + (anchor ? `#${anchor}` : '');
    if (url !== window.location.pathname + window.location.hash) {
      window.history.pushState({}, '', url);
    }
    setPath(pathFor(target));
    scrollToHashOrTop();
  }, []);

  // Apre un indirizzo qualsiasi del sito (usato dalle pagine di approfondimento).
  const openPath = useCallback((url: string) => {
    if (url !== window.location.pathname) window.history.pushState({}, '', url);
    setPath(url);
    scrollToHashOrTop();
  }, []);

  // Pulsanti "indietro/avanti" del browser
  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname);
      scrollToHashOrTop();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Apertura diretta di un indirizzo con #contatti ecc.
  useEffect(() => {
    if (window.location.hash) scrollToHashOrTop();
  }, []);

  const whatsappHref = whatsappLink(language);

  function renderPage() {
    switch (page) {
      case 'staff':
        return <StaffPage language={language} onOpen={openPath} />;
      case 'ricorrenze':
        return <RicorrenzePage language={language} />;
      case 'classici':
        return <INostriClassiciPage language={language} />;
      case 'fornitori':
        return <FornitoriPage language={language} onOpen={openPath} />;
      case 'persona':
        return member ? <PersonaPage language={language} member={member} onBack={() => navigate('staff')} /> : null;
      case 'produttore':
        return fornitore ? <ProduttorePage language={language} fornitore={fornitore} onBack={() => navigate('fornitori')} /> : null;
      case 'racconti':
        return <RaccontiPage language={language} onOpen={openPath} />;
      case 'racconto':
        return racconto ? <RaccontoPage language={language} racconto={racconto} onBack={() => navigate('racconti')} /> : null;
      case 'dove':
        return <ComeArrivarePage language={language} />;
      case 'magiostra':
        return <MagiostraPage language={language} onHome={() => navigate('home')} />;
      case 'privacy':
        return <PrivacyPolicyPage language={language} />;
      case 'cookie':
        return <CookiePolicyPage language={language} />;
      case 'not-found':
        return <NotFoundPage language={language} onNavigate={navigate} />;
      default:
        return (
          <>
            <section id="home" className="bg-cream">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                <div>
                  <p className="text-emerald-700 text-sm font-semibold tracking-widest uppercase mb-4">
                    {language === 'it' ? 'Dal 1987 · Cremona' : 'Since 1987 · Cremona'}
                  </p>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 mb-5 leading-[1.1]">
                    {t.welcome}
                  </h1>
                  <p className="text-lg sm:text-xl text-stone-600 leading-relaxed mb-8 max-w-xl">
                    {t.tagline}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-emerald-700 text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      {t.orderNow}
                    </a>
                    <ChiamaMenu
                      language={language}
                      className="w-full inline-flex items-center justify-center gap-2 border border-emerald-700 text-emerald-800 px-6 py-3.5 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
                    />
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center gap-2 text-emerald-800 px-4 py-3.5 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
                    >
                      {t.getInTouch}
                    </a>
                  </div>
                </div>
                <picture>
                  <source media="(min-width: 768px)" srcSet="/tavoli_pranzo.webp" type="image/webp" />
                  <img
                    src="/tavoli_pranzo_mobile.webp"
                    alt={language === 'it' ? 'I tavolini della bottega La Magiostra' : 'The tables at La Magiostra'}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full aspect-4/3 lg:aspect-5/4 object-cover rounded-2xl bg-stone-200"
                  />
                </picture>
              </div>
            </section>

            <section aria-label={language === 'it' ? 'Informazioni utili' : 'Useful information'} className="bg-emerald-900 text-emerald-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid sm:grid-cols-3 gap-5 sm:gap-8">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 text-emerald-300 shrink-0" />
                  <a href={COMPANY.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    <span className="block font-semibold text-white">{t.location}</span>
                    Via Grado 1, 26100 Cremona
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 mt-1 text-emerald-300 shrink-0" />
                  <div>
                    <span className="block font-semibold text-white">{t.hours}</span>
                    {language === 'it' ? 'Mar–Ven' : 'Tue–Fri'} {COMPANY.hours.tueFri}
                    <br />
                    {language === 'it' ? 'Sab' : 'Sat'} {COMPANY.hours.sat}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ChefHat className="w-5 h-5 mt-1 text-emerald-300 shrink-0" />
                  <div>
                    <span className="block font-semibold text-white">
                      {language === 'it' ? 'Pranzo in bottega' : 'Lunch in store'}
                    </span>
                    {language === 'it' ? 'Martedì – Sabato · 12:00–14:00' : 'Tue – Sat · 12:00–14:00'}
                  </div>
                </div>
              </div>
            </section>

            <MenuNataleHome language={language} onOpen={() => navigate('ricorrenze', 'menu-natale')} />

            <CestiNataleHome language={language} onOpen={(sezione) => navigate('ricorrenze', sezione)} />

            <section id="about" className="py-14 sm:py-20 bg-cream">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-5 gap-8 md:gap-14 items-start">
                  <div className="md:col-span-3">
                    <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-6">{t.ourStory}</h2>
                    <p className="text-stone-700 text-base sm:text-lg leading-relaxed mb-4">{t.storyText1}</p>
                    <p className="text-stone-700 text-base sm:text-lg leading-relaxed mb-4">{t.storyText2}</p>
                    <p className="text-stone-700 text-base sm:text-lg leading-relaxed">{t.storyText3}</p>
                  </div>
                  <figure className="md:col-span-2 w-full max-w-sm mx-auto md:mx-0 md:ml-auto">
                    <div className="relative rounded-2xl overflow-hidden aspect-3/4">
                      <OptimizedImage
                        src="/foto_chiara_il_boss.webp"
                        alt={language === 'it' ? 'Chiara, titolare di La Magiostra' : 'Chiara, owner of La Magiostra'}
                        className="absolute inset-0 w-full h-full"
                        style={{ objectPosition: '50% 30%' }}
                      />
                    </div>
                    <figcaption className="mt-3">
                      <span className="font-display font-bold text-lg text-emerald-900">Chiara</span>
                      <span className="block text-stone-600 text-sm">
                        {language === 'it' ? 'Titolare di La Magiostra' : 'Owner of La Magiostra'}
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>

            <section id="gallery" className="py-14 sm:py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-8 sm:mb-12">{t.galleryTitle}</h2>
                <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
                  <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 md:col-span-2">
                    <OptimizedImage src="/foto_nego_2.webp" alt={t.galleryEsterno} className="w-full h-full" />
                    <div className="absolute inset-0 bg-linear-to-t from-emerald-950/60 via-transparent to-transparent" />
                    <p className="absolute bottom-4 left-5 text-white font-semibold text-lg drop-shadow-sm">{t.galleryEsterno}</p>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80">
                    <OptimizedImage src="/banco_gastronomia.webp" alt={t.galleryGastronomia} className="w-full h-full" />
                    <div className="absolute inset-0 bg-linear-to-t from-emerald-950/60 via-transparent to-transparent" />
                    <p className="absolute bottom-4 left-5 text-white font-semibold text-lg drop-shadow-sm">{t.galleryGastronomia}</p>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80">
                    <OptimizedImage src="/bancone_frutta_e_verdura.webp" alt={t.galleryFrutta} className="w-full h-full" />
                    <div className="absolute inset-0 bg-linear-to-t from-emerald-950/60 via-transparent to-transparent" />
                    <p className="absolute bottom-4 left-5 text-white font-semibold text-lg drop-shadow-sm">{t.galleryFrutta}</p>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 md:col-span-2">
                    <OptimizedImage src="/tavoli_pranzo_mobile.webp" alt={t.galleryTavolini} className="w-full h-full" />
                    <div className="absolute inset-0 bg-linear-to-t from-emerald-950/80 via-emerald-950/40 to-emerald-950/20" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-8">
                      <p className="text-emerald-200 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-2">
                        {language === 'it' ? 'Martedì – Sabato · 12:00–14:00' : 'Tue – Sat · 12:00–14:00'}
                      </p>
                      <p className="font-display text-white font-bold text-2xl sm:text-3xl leading-tight drop-shadow-sm mb-2">
                        {language === 'it' ? 'Fermati a pranzare da noi!' : 'Stay for lunch with us!'}
                      </p>
                      <p className="text-emerald-50 text-sm sm:text-base leading-relaxed drop-shadow-sm max-w-md">
                        {language === 'it'
                          ? 'I nostri tavolini ti aspettano. Gusta i piatti caldi del banco gastronomia comodamente seduto in bottega.'
                          : 'Our tables are waiting for you. Enjoy warm dishes from the deli counter, comfortably seated in store.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="products" className="py-14 sm:py-20 bg-cream">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-8 sm:mb-12">{t.whatWe}</h2>
                <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
                  <a
                    href={pathFor('classici')}
                    onClick={(e) => { e.preventDefault(); navigate('classici'); }}
                    className="block bg-white rounded-2xl border border-emerald-900/10 overflow-hidden hover:border-emerald-700/40 transition-colors"
                  >
                    <OptimizedImage src="/banco_gastronomia.webp" alt={language === 'it' ? 'I nostri classici' : 'Our Classics'} className="w-full h-56 sm:h-72" />
                    <div className="p-5">
                      <h3 className="flex items-center gap-2 text-xl font-bold text-emerald-900 mb-2">
                        <ShoppingBasket className="w-5 h-5 text-emerald-700" />
                        {language === 'it' ? 'I nostri classici' : 'Our Classics'}
                      </h3>
                      <p className="text-stone-600 text-sm leading-relaxed mb-3">
                        {language === 'it'
                          ? 'Frutta e verdura fresca, gastronomia vegetariana e vegana, pane artigianale ogni mattina e la cassetta del venerdì. Scopri tutto ciò che trovi ogni giorno in bottega.'
                          : 'Fresh fruit and vegetables, vegetarian and vegan deli, artisan bread every morning and the Friday box. Discover everything you find daily in our store.'}
                      </p>
                      <span className="text-emerald-700 font-semibold text-sm">
                        {language === 'it' ? 'Scopri di più →' : 'Learn more →'}
                      </span>
                    </div>
                  </a>

                  <div className="bg-white rounded-2xl border border-emerald-900/10 overflow-hidden">
                    <OptimizedImage src="/corso_cucina.webp" alt={t.cookingCourses} className="w-full h-56 sm:h-72" />
                    <div className="p-5">
                      <h3 className="flex items-center gap-2 text-xl font-bold text-emerald-900 mb-2">
                        <ChefHat className="w-5 h-5 text-emerald-700" />
                        {t.cookingCourses}
                      </h3>
                      <p className="text-stone-600 text-sm leading-relaxed mb-4">{t.cookingCoursesDesc}</p>
                      <a
                        href={whatsappLink(language, { it: 'Ciao! Vorrei informazioni sui prossimi corsi di cucina in bottega.', en: 'Hi! I would like information about your next cooking courses.' })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-11 px-4 rounded-lg border border-emerald-700 text-emerald-800 font-semibold text-sm hover:bg-emerald-50 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {language === 'it' ? 'Chiedi su WhatsApp' : 'Ask on WhatsApp'}
                      </a>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-emerald-900/10 overflow-hidden">
                    <OptimizedImage src="/catering_fuori_porta.webp" alt={t.catering} className="w-full h-56 sm:h-72" />
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-emerald-900 mb-2">{t.catering}</h3>
                      <p className="text-stone-600 text-sm leading-relaxed mb-4">{t.cateringDesc}</p>
                      <a
                        href={whatsappLink(language, { it: 'Ciao! Vorrei informazioni per un catering.', en: 'Hi! I would like information about catering.' })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-11 px-4 rounded-lg border border-emerald-700 text-emerald-800 font-semibold text-sm hover:bg-emerald-50 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {language === 'it' ? 'Chiedi su WhatsApp' : 'Ask on WhatsApp'}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="contact" className="py-14 sm:py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8 sm:mb-12">
                  <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-3">{t.visitUs}</h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
                  <div className="bg-cream border border-emerald-900/10 p-6 rounded-2xl">
                    <MapPin className="w-6 h-6 mb-3 text-emerald-700" />
                    <h3 className="text-lg font-bold text-emerald-900 mb-2">{t.location}</h3>
                    <a
                      href={COMPANY.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-stone-700 hover:text-emerald-800 transition-colors underline decoration-emerald-300 underline-offset-2"
                    >
                      La Magiostra<br />Via Grado 1<br />26100 Cremona, Italy
                    </a>
                  </div>
                  <div className="bg-cream border border-emerald-900/10 p-6 rounded-2xl">
                    <Phone className="w-6 h-6 mb-3 text-emerald-700" />
                    <h3 className="text-lg font-bold text-emerald-900 mb-2">{t.phone}</h3>
                    <p className="text-stone-600 text-sm font-semibold">{t.mobile}</p>
                    <a href={`tel:${COMPANY.mobile.tel}`} className="text-stone-700 hover:text-emerald-800 transition-colors block mb-2">{COMPANY.mobile.display}</a>
                    <p className="text-stone-600 text-sm font-semibold">{t.landline}</p>
                    <a href={`tel:${COMPANY.landline.tel}`} className="text-stone-700 hover:text-emerald-800 transition-colors block">{COMPANY.landline.display}</a>
                  </div>
                  <div className="bg-cream border border-emerald-900/10 p-6 rounded-2xl">
                    <Mail className="w-6 h-6 mb-3 text-emerald-700" />
                    <h3 className="text-lg font-bold text-emerald-900 mb-2">{t.email}</h3>
                    <a href={`mailto:${COMPANY.email}`} className="text-stone-700 hover:text-emerald-800 transition-colors break-all">{COMPANY.email}</a>
                  </div>
                  <div className="bg-cream border border-emerald-900/10 p-6 rounded-2xl">
                    <Clock className="w-6 h-6 mb-3 text-emerald-700" />
                    <h3 className="text-lg font-bold text-emerald-900 mb-2">{t.hours}</h3>
                    <div className="space-y-1 text-stone-700 text-sm">
                      <p><span className="font-semibold">{t.tuesdayFriday}</span> {COMPANY.hours.tueFri}</p>
                      <p><span className="font-semibold">{t.saturday}</span> {COMPANY.hours.sat}</p>
                      <p>{t.closedSunday}</p>
                    </div>
                  </div>
                </div>
                <Pagamenti language={language} className="mb-8" />
                <Recensioni language={language} className="mb-8" />
                <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-emerald-700 text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t.orderNow}
                  </a>
                  <ChiamaMenu
                    language={language}
                    className="w-full inline-flex items-center justify-center gap-2 border border-emerald-700 text-emerald-800 px-6 py-3.5 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
                  />
                  <div className="flex items-center gap-3 sm:ml-auto">
                    <span className="text-stone-600 text-sm font-semibold">{t.followUs}</span>
                    <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-emerald-700 hover:text-emerald-900 transition-colors">
                      <Instagram className="w-7 h-7" />
                    </a>
                    <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-emerald-700 hover:text-emerald-900 transition-colors">
                      <Facebook className="w-7 h-7" />
                    </a>
                    {COMPANY.whatsappChannel && (
                      <a href={COMPANY.whatsappChannel} target="_blank" rel="noopener noreferrer" aria-label={language === 'it' ? 'Canale WhatsApp' : 'WhatsApp channel'} className="text-emerald-700 hover:text-emerald-900 transition-colors">
                        <MessageCircle className="w-7 h-7" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </>
        );
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:bg-white focus:text-emerald-900 focus:px-4 focus:py-2 focus:rounded-lg">
        {language === 'it' ? 'Vai al contenuto' : 'Skip to content'}
      </a>
      <BannerProva />
      <Header
        language={language}
        page={page}
        onNavigate={navigate}
        onLanguageChange={setLanguage}
      />
      <main id="main">{renderPage()}</main>
      <Footer language={language} tagline={t.pioneering} onNavigate={navigate} />
      <BenvenutoQr language={language} />
    </div>
  );
}

export default App;
