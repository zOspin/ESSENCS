import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import IntroSplash from './components/layout/IntroSplash.jsx';
import HomeBackdrop from './components/layout/HomeBackdrop.jsx';
import { CTA_FACE, CTA_FRAME, HOME_LOGO_IMG, HOME_STACK } from './components/layout/homeLayout.js';
import ControlBar from './components/catalog/ControlBar.jsx';
import CollectionHero from './components/catalog/CollectionHero.jsx';
import HowToOrder from './components/catalog/HowToOrder.jsx';
import ProductGrid from './components/catalog/ProductGrid.jsx';
import CartDrawer from './components/modals/CartDrawer.jsx';
import ProductDetailModal from './components/modals/ProductDetailModal.jsx';
import SizePicker from './components/modals/SizePicker.jsx';
import BagBar from './components/common/BagBar.jsx';
import Promotions from './components/catalog/Promotions.jsx';
import About from './components/layout/About.jsx';
import HouseHero from './components/vitrina/HouseHero.jsx';
import FeaturedReel from './components/vitrina/FeaturedReel.jsx';
import FormatSteps from './components/vitrina/FormatSteps.jsx';
import {
  filterProducts,
  getCartCount,
  getOffers,
  getProducts,
  getTopNotes,
  sortProducts,
} from './services/productService.js';
import { buildOrderMessage, getWhatsAppUrl } from './services/whatsappService.js';
import { cartKey, loadCart, saveCart } from './utils/cartStorage.js';
import { useExit } from './utils/useExit.js';
import { useI18n } from './i18n/I18n.jsx';
import { BRAND, DEFAULT_SIZE, NOTE_PREFIX } from './config/constants.js';

// El panel de administración solo existe con `npm run dev`; en la web publicada no se incluye.
const ADMIN_ENABLED = import.meta.env.DEV;
// Import dinámico condicionado: el build de producción elimina el panel por completo.
const AdminPanel = ADMIN_ENABLED ? lazy(() => import('./components/admin/AdminPanel.jsx')) : null;

// La página tiene varias vistas según el hash: el inicio (logo y botón), la colección (#coleccion),
// las promociones (#promociones) y nosotros (#nosotros). Así el botón Atrás del navegador funciona.
const STORE_HASHES = ['#coleccion', '#promociones', '#nosotros'];

// La intro se salta si el sistema pide menos movimiento.
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Un perfume con "hidden": true sigue en el catálogo pero no sale en la tienda. Con "soon": true sale
// en la colección como "Próximamente": se ve, pero no tiene precio, ficha ni compra.
const isShown = (p) => !p.hidden;
const isForSale = (p) => !p.hidden && !p.soon;

export default function App() {
  const [products, setProducts] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [gender, setGender] = useState(null);
  const [sortBy, setSortBy] = useState('featured');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  // Perfume al que se le está eligiendo el tamaño (la ventanita de 5, 10 o 100 ml).
  const [sizing, setSizing] = useState(null);
  // Último perfume añadido: la barra de abajo lo confirma un momento.
  const [added, setAdded] = useState(null);
  const clearAdded = useCallback(() => setAdded(null), []);
  const [hash, setHash] = useState(() => window.location.hash);
  const adminOpen = ADMIN_ENABLED && hash === '#admin';
  const storeOpen = STORE_HASHES.includes(hash);
  const [introOpen, setIntroOpen] = useState(() => !REDUCED_MOTION && window.location.hash !== '#admin');
  const closeIntro = useCallback(() => setIntroOpen(false), []);
  // Si la intro se vio, el logo del inicio ya está en su sitio: no vuelve a entrar ni a brillar.
  const [introPlayed] = useState(introOpen);
  // El botón del inicio empieza a entrar cuando la intro comienza a desvanecerse.
  const [homeReady, setHomeReady] = useState(!introOpen);
  const markHomeReady = useCallback(() => setHomeReady(true), []);

  useEffect(() => {
    getProducts()
      .then((list) => {
        setProducts(list);
        setCart(loadCart(list.filter(isForSale)));
        setCartLoaded(true);
      })
      .catch((err) => setLoadError(err.message));
  }, []);

  useEffect(() => {
    const onHash = () => {
      setHash(window.location.hash);
      // Si se cambia de vista mientras la intro se desvanece, se da por vista: la otra pantalla la
      // montaría de nuevo y la animación del logo empezaría otra vez.
      setIntroOpen(false);
      setHomeReady(true);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Al cambiar de vista se empieza arriba.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [hash]);

  // `shop`: lo que ya se puede comprar (bolsa, promociones, destacados y notas). `shown`: además, los
  // que están por llegar. El panel de admin sigue viendo y guardando todos.
  const shop = useMemo(() => products.filter(isForSale), [products]);
  const shown = useMemo(() => products.filter(isShown), [products]);

  // Si el catálogo cambia (p. ej. un precio editado), la bolsa usa los datos nuevos
  // y suelta los perfumes que ya no existen o que se ocultaron.
  useEffect(() => {
    setCart((items) =>
      items
        .map((i) => ({
          ...i,
          product: shop.find((p) => p.id === i.product.id),
        }))
        .filter((i) => i.product),
    );
  }, [shop]);

  // No guardar hasta haber leído la bolsa guardada, o se borraría con la bolsa vacía inicial.
  useEffect(() => {
    if (cartLoaded) saveCart(cart);
  }, [cart, cartLoaded]);

  const i18n = useI18n();
  const { t } = i18n;
  // WhatsApp con la selección escrita: la barra de abajo y la bolsa llevan al mismo chat.
  const advisorUrl = useMemo(() => getWhatsAppUrl(buildOrderMessage(cart, i18n)), [cart, i18n]);
  const checkout = useCallback(() => {
    window.open(advisorUrl, '_blank', 'noopener');
  }, [advisorUrl]);

  const visible = useMemo(() => {
    // "Ordenar por" también elige una nota de esencia: entonces filtra por ella y deja el orden destacado.
    const note = sortBy.startsWith(NOTE_PREFIX) ? sortBy.slice(NOTE_PREFIX.length) : null;
    // De los que están por llegar no se muestran las notas: al filtrar por una, no salen.
    return sortProducts(filterProducts(note ? shop : shown, gender, note, query), note ? 'featured' : sortBy);
  }, [shop, shown, gender, sortBy, query]);
  const topNotes = useMemo(() => getTopNotes(shop), [shop]);
  const offers = useMemo(() => getOffers(shop), [shop]);

  // Cada tamaño es una línea aparte en la bolsa; el mismo perfume y tamaño suma uno.
  const addToCart = useCallback((product, ml = DEFAULT_SIZE) => {
    setCart((items) => {
      const existing = items.find((i) => i.product.id === product.id && i.ml === ml);
      return existing
        ? items.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { product, ml, qty: 1 }];
    });
    setAdded({ product, ml, id: Date.now() });
  }, []);

  // `key`: la línea de la bolsa (perfume + tamaño), ver cartKey.
  const changeQty = useCallback((key, qty) => {
    setCart((items) =>
      qty <= 0 ? items.filter((i) => cartKey(i) !== key) : items.map((i) => (cartKey(i) === key ? { ...i, qty } : i)),
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((items) => items.filter((i) => cartKey(i) !== key));
  }, []);

  // Bolsa y ficha se cierran con su animación de salida antes de desmontarse.
  const [cartClosing, closeCart] = useExit(useCallback(() => setCartOpen(false), []));
  const [detailClosing, exitDetail] = useExit(useCallback(() => setSelected(null), []));
  const [sizingClosing, closeSizing] = useExit(useCallback(() => setSizing(null), []));
  // Abrir un perfume agrega un paso al historial: el botón Atrás (o la flecha de la ficha)
  // cierra la ficha y deja al cliente en la colección, donde estaba.
  // El navegador, al volver, recoloca la página por su cuenta (y la manda casi arriba):
  // la posición se guarda al abrir y se restaura exacta al cerrar.
  const detailScroll = useRef(null);
  const openDetail = useCallback((product) => {
    detailScroll.current = window.scrollY;
    window.history.pushState({ detail: product.id }, '');
    setSelected(product);
  }, []);
  // Con el paso en el historial, se retrocede y el popstate hace la salida; sin él, se sale ya.
  const closeDetail = useCallback(() => {
    if (window.history.state?.detail) window.history.back();
    else exitDetail();
  }, [exitDetail]);
  const onPopRef = useRef(null);
  onPopRef.current = () => {
    if (selected) exitDetail();
  };

  useLayoutEffect(() => {
    if (selected || detailScroll.current === null) return;
    const top = detailScroll.current;
    detailScroll.current = null;
    window.scrollTo({ top, behavior: 'instant' });
    // El navegador puede recolocar la página justo después del Atrás: se corrige una vez más.
    requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }));
  }, [selected]);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    // Tras recargar con la ficha abierta, ese paso ya no tiene ficha que cerrar.
    if (window.history.state?.detail) window.history.replaceState(null, '');
    const onPop = () => onPopRef.current();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  if (adminOpen) {
    return (
      <Suspense fallback={null}>
        <AdminPanel products={products} onProductsChange={setProducts} />
      </Suspense>
    );
  }

  const header = <Header cartCount={getCartCount(cart)} onOpenCart={() => { setAdded(null); setCartOpen(true); }} current={hash} />;

  const modals = (
    <>
      {cartOpen && (
        <CartDrawer
          items={cart}
          onClose={closeCart}
          closing={cartClosing}
          onChangeQty={changeQty}
          onRemove={removeFromCart}
          onCheckout={checkout}
        />
      )}
      {selected && (
        <ProductDetailModal product={selected} onClose={closeDetail} closing={detailClosing} onAddToCart={addToCart} />
      )}
      {sizing && <SizePicker product={sizing} onClose={closeSizing} closing={sizingClosing} onAdd={addToCart} />}
      {introOpen && <IntroSplash onLeave={markHomeReady} onDone={closeIntro} />}
    </>
  );

  // Inicio: una sola pantalla limpia, sin la barra de arriba, con el logo grande sobre el mismo
  // fondo de la intro (polvo dorado, en claro u oscuro según el tema) y el botón al catálogo. La barra aparece al entrar
  // a la colección.
  if (!storeOpen) {
    const logoSrc = document.documentElement.dataset.theme === 'light' ? BRAND.logoLight : BRAND.logoTransparent;
    return (
      <div className="flex h-svh flex-col overflow-hidden">
        {/* El botón espera a que la intro empiece a irse (ver animations.css). Si hubo intro, el logo
            ya está en su sitio debajo de ella y no vuelve a entrar. */}
        <main className={`relative flex-1 ${HOME_STACK} ${homeReady ? 'home-ready' : ''}`}>
          <HomeBackdrop />
          <h1 className="sr-only">
            {BRAND.name} {t('tagline')}
          </h1>
          <div className={`relative ${introPlayed ? '' : 'home-logo'}`}>
            <img
              src={logoSrc}
              alt={`${BRAND.name} ${BRAND.tagline}`}
              width="720"
              height="720"
              className={HOME_LOGO_IMG}
            />
            {!introPlayed && (
              <div
                className="logo-shine pointer-events-none absolute inset-0"
                style={{ '--logo': `url(${logoSrc})` }}
              />
            )}
          </div>
          {/* Botón art déco: esquinas cortadas, filo dorado y letras doradas sobre negro. */}
          <a href="#coleccion" className="catalog-cta home-cta group relative inline-flex">
            <span className={CTA_FRAME}>
              <span className={CTA_FACE}>
                <span className="catalog-cta-shine pointer-events-none absolute inset-0" aria-hidden="true" />
                {/* El espaciado deja aire tras la última letra; el margen negativo lo quita para centrar. */}
                <span className="relative -mr-[0.3em]">{t('home.cta')}</span>
              </span>
            </span>
          </a>
        </main>
        {modals}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      {header}

      {hash === '#promociones' ? (
        <main className="flex-1">
          {/* Se monta con el catálogo ya cargado, para que las tarjetas aparezcan al entrar. */}
          {products.length > 0 && <Promotions products={offers} onExplore={openDetail} onAddToCart={setSizing} />}
        </main>
      ) : hash === '#nosotros' ? (
        <main className="flex-1">
          <About />
        </main>
      ) : (
        <main className="flex-1">
          {/* Portada: ESSENCS con los frascos flotando y, debajo, el carrusel de destacados. */}
          {shop.length > 0 && <HouseHero products={shop} onExplore={openDetail} />}
          {shop.length > 0 && <FeaturedReel products={shop} onExplore={openDetail} onAddToCart={setSizing} />}
          {shop.length > 0 && <FormatSteps products={shop} />}

          {/* Los filtros van debajo de "Nuestra colección". */}
          <CollectionHero>
            <ControlBar
              resultCount={visible.length}
              gender={gender}
              onGenderChange={setGender}
              sortBy={sortBy}
              onSortChange={setSortBy}
              notes={topNotes}
              query={query}
              onQueryChange={setQuery}
            />
          </CollectionHero>

          <section id="perfumes" aria-label={t('grid.label')} className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-32 sm:px-8">
            <div>
              {loadError ? (
                <p className="bg-ink-2 py-20 text-center text-base text-soft">
                  {t('home.loadError')}
                </p>
              ) : (
                <ProductGrid
                  products={visible}
                  onExplore={openDetail}
                  onAddToCart={setSizing}
                  onResetFilters={() => {
                    setGender(null);
                    setSortBy('featured');
                    setQuery('');
                  }}
                />
              )}
            </div>
          </section>

          <HowToOrder />
        </main>
      )}

      <Footer />
      {cart.length > 0 && (
        <>
          {/* Deja libre el alto de la barra para que no tape el final de la página. */}
          <div aria-hidden="true" className="h-[4.75rem] sm:h-24" />
          <BagBar
            count={getCartCount(cart)}
            added={added}
            onAddedGone={clearAdded}
            advisorUrl={advisorUrl}
            onOpenCart={() => {
              setAdded(null);
              setCartOpen(true);
            }}
          />
        </>
      )}
      {modals}
    </div>
  );
}
