import { useEffect, useRef, useState } from 'react';
import Overlay from '../common/Overlay.jsx';
import Button from '../common/Button.jsx';
import ProductImage from '../catalog/ProductImage.jsx';
import OlfactoryPyramid from '../catalog/OlfactoryPyramid.jsx';
import { playWithSound, stopVideo } from '../../utils/videoSound.js';
import { useI18n } from '../../i18n/I18n.jsx';
import Price from '../common/Price.jsx';
import SizeOptions from '../common/SizeOptions.jsx';
import { DEFAULT_SIZE } from '../../config/constants.js';

// Los videos son horizontales: arriba y a todo el ancho se ven completos, sin recortar el frasco.
const MEDIA_SIZE = 'h-80 md:h-auto md:aspect-video';

// Si el perfume tiene video, se abre reproduciéndolo con sonido; se puede alternar con la foto.
function ProductMedia({ product }) {
  const [showVideo, setShowVideo] = useState(Boolean(product.video));
  const { t } = useI18n();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!showVideo || !video) return;
    let alive = true;
    playWithSound(video, () => alive);
    return () => {
      alive = false;
      stopVideo(video, { rewind: false });
    };
  }, [showVideo]);

  return (
    <div className="relative">
      {showVideo ? (
        <video
          ref={videoRef}
          src={product.video}
          loop
          playsInline
          controls
          className={`w-full bg-black object-cover ${MEDIA_SIZE}`}
        />
      ) : (
        <ProductImage product={product} className={MEDIA_SIZE} imgClassName="p-6" />
      )}
      {product.video && (
        <div className="absolute end-4 top-4 flex gap-1">
          <MediaTab active={showVideo} onClick={() => setShowVideo(true)}>
            {t('detail.video')}
          </MediaTab>
          <MediaTab active={!showVideo} onClick={() => setShowVideo(false)}>
            {t('detail.photo')}
          </MediaTab>
        </div>
      )}
    </div>
  );
}

function MediaTab({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`cursor-pointer rounded-full px-3 py-1.5 text-[13px] transition-colors duration-300 ${
        active ? 'bg-gold-soft text-ink' : 'bg-ink/85 text-soft hover:text-gold-soft'
      }`}
    >
      {children}
    </button>
  );
}

export default function ProductDetailModal({ product, onClose, closing, onAddToCart }) {
  const i18n = useI18n();
  const { t } = i18n;
  // En la ficha los tamaños se eligen aquí mismo, sin otra ventanita encima.
  const [ml, setMl] = useState(DEFAULT_SIZE);
  return (
    <Overlay onClose={onClose} closing={closing} label={product.name}>
      {/* La flecha queda fuera de la zona con scroll: sigue a la vista al bajar por la ficha. */}
      <div className="rise-in relative w-full max-w-4xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={t('detail.backLabel')}
          className="absolute start-4 top-4 z-10 flex h-9 cursor-pointer items-center gap-2 rounded-full bg-ink/90 px-3 text-soft transition-[color,scale] duration-300 hover:text-gold-soft active:scale-[0.95] active:duration-100"
        >
          <svg viewBox="0 0 16 12" className="h-3 w-4 rtl:-scale-x-100" aria-hidden="true">
            <path d="M6 1L1 6l5 5M1 6h14" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          <span className="hidden text-[15px] sm:inline">{t('detail.back')}</span>
        </button>

        <div className="max-h-[90vh] overflow-y-auto rounded-3xl bg-surface">
          <ProductMedia product={product} />

          {/* Debajo del video: nombre y descripción a un lado, las notas al otro. */}
          <div className="grid gap-6 p-8 md:grid-cols-2 md:gap-x-10">
            <div className="flex flex-col gap-6">
              <div className="space-y-2">
                {product.brand && <p className="text-base text-muted">{product.brand}</p>}
                <h2 className="font-display text-4xl font-medium leading-[1.1] tracking-[0.01em] text-gold-soft">{product.name}</h2>
                <p className="text-base text-muted">{[product.family && i18n.family(product.family), product.gender && i18n.gender(product.gender)].filter(Boolean).join(' · ')}</p>
                <Price key={ml} product={product} ml={ml} className="price-swap pt-2 text-2xl" />
              </div>

              {product.description && <p className="text-lg leading-relaxed text-soft">{i18n.description(product)}</p>}
            </div>

            {product.olfactoryPyramid && <OlfactoryPyramid pyramid={product.olfactoryPyramid} />}

            <div className="md:col-span-2">
              <SizeOptions product={product} value={ml} onChange={setMl} name={`detail-size-${product.id}`} />
            </div>

            <div className="flex md:col-span-2 flex-wrap items-center justify-between gap-4 rounded-2xl bg-ink-2 p-4">
              <span className="text-[15px] leading-relaxed text-muted">{t('detail.shipping')}</span>
              <Button
                onClick={() => {
                  onAddToCart(product, ml);
                  onClose();
                }}
              >
                {t('card.add')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Overlay>
  );
}
