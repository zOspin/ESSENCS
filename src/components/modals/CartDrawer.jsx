import { useEffect, useRef, useState } from 'react';
import Overlay from '../common/Overlay.jsx';
import CloseButton from '../common/CloseButton.jsx';
import Button from '../common/Button.jsx';
import WhatsAppIcon from '../common/WhatsAppIcon.jsx';
import ProductImage from '../catalog/ProductImage.jsx';
import Price from '../common/Price.jsx';
import { getCartCount, getCartTotal } from '../../services/productService.js';
import { cartKey } from '../../utils/cartStorage.js';
import { formatPrice } from '../../utils/formatters.js';
import { useI18n } from '../../i18n/I18n.jsx';

const LEAVE_MS = 280;
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function CartDrawer({ items, onClose, closing, onChangeQty, onRemove, onCheckout }) {
  const count = getCartCount(items);
  const total = getCartTotal(items);
  const { t } = useI18n();
  // Líneas que se están yendo: primero se desvanecen y cierran su hueco, luego salen de la bolsa.
  const [leaving, setLeaving] = useState([]);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  function removeLine(key) {
    if (REDUCED) return onRemove(key);
    setLeaving((l) => [...l, key]);
    timers.current.push(
      setTimeout(() => {
        onRemove(key);
        setLeaving((l) => l.filter((k) => k !== key));
      }, LEAVE_MS),
    );
  }

  return (
    <Overlay onClose={onClose} closing={closing} align="right" label={t('cart.label')}>
      <aside className="slide-in-right flex h-full w-full max-w-md flex-col overflow-hidden rounded-s-3xl bg-surface">
        <div className="flex items-center justify-between px-6 pb-4 pt-6">
          <h2 className="font-display text-3xl text-soft">
            {t('cart.title')} <span className="font-ui text-base text-muted tabular-nums">({count})</span>
          </h2>
          <CloseButton onClick={onClose} />
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="font-display text-2xl text-soft">{t('cart.empty')}</p>
            <Button variant="solid" onClick={onClose}>
              {t('cart.discover')}
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto px-6">
              {items.map((item) => {
                const { product, ml, qty } = item;
                const key = cartKey(item);
                return (
                  <li key={key} className={`cart-line ${leaving.includes(key) ? 'is-leaving' : ''}`}>
                    <div className="flex min-h-0 gap-4 overflow-hidden rounded-2xl bg-surface-2 p-3">
                      <ProductImage
                        product={product}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-xl"
                        imgClassName="p-1"
                      />
                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-xl font-medium leading-tight text-gold-soft">
                              {product.name}
                            </p>
                            {/* El tamaño elegido y el precio de esa línea (tamaño × cantidad). */}
                            <p className="mt-0.5 font-ui text-[13px] uppercase tracking-[0.1em] text-muted tabular-nums">
                              {ml} ml
                            </p>
                            <Price product={product} ml={ml} qty={qty} className="mt-1 text-base" />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeLine(key)}
                            aria-label={t('cart.removeOf', `${product.name} ${ml} ml`)}
                            title={t('cart.remove')}
                            className="-m-1 cursor-pointer p-1 text-muted transition-colors duration-300 hover:text-gold-soft"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 002 2h8a2 2 0 002-2l1-12M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" />
                            </svg>
                          </button>
                        </div>
                        <div className="mt-auto flex items-center pt-2">
                          <div className="flex items-center overflow-hidden rounded-full bg-ink">
                            <QtyButton
                              label={t('cart.minus')}
                              onClick={() => (qty <= 1 ? removeLine(key) : onChangeQty(key, qty - 1))}
                            >
                              −
                            </QtyButton>
                            <span className="w-8 overflow-hidden text-center text-base tabular-nums" aria-live="polite">
                              <span key={qty} className="qty-tick inline-block">
                                {qty}
                              </span>
                            </span>
                            <QtyButton label={t('cart.plus')} onClick={() => onChangeQty(key, qty + 1)}>
                              +
                            </QtyButton>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-3 px-6 py-6 text-sm">
              {total > 0 && (
                <p className="flex items-baseline justify-between pb-2 text-soft">
                  <span className="text-base">{t('cart.total')}</span>
                  <span className="font-display text-2xl text-gold-soft tabular-nums">
                    <bdi key={total} className="price-swap inline-block">
                      {formatPrice(total)}
                    </bdi>
                  </span>
                </p>
              )}
              <p className="text-base leading-relaxed text-soft">{t('cart.note')}</p>
              <Button className="mt-2 w-full" onClick={onCheckout}>
                <WhatsAppIcon />
                {t('cart.checkout')}
              </Button>
              <p className="text-center text-[15px] text-muted">{t('cart.opens')}</p>
            </div>
          </>
        )}
      </aside>
    </Overlay>
  );
}

function QtyButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="h-9 w-9 cursor-pointer rounded-full text-lg text-soft transition-[background-color,scale] duration-300 hover:bg-surface active:scale-90 active:duration-100"
    >
      {children}
    </button>
  );
}
