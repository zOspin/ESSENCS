import { SIZES } from '../../config/constants.js';
import { useI18n } from '../../i18n/I18n.jsx';
import Price from './Price.jsx';

// Los tres tamaños (5, 10 y 100 ml) como tarjetitas, cada una con su precio. Son radios de verdad:
// con el teclado se cambia con las flechas. El elegido queda con filo dorado.
export default function SizeOptions({ product, value, onChange, name }) {
  const { t } = useI18n();
  return (
    <fieldset>
      <legend className="mb-3 font-display text-[15px] font-medium uppercase tracking-[0.14em] text-gold-soft">
        {t('size.title')}
      </legend>
      <div className="grid grid-cols-3 gap-2">
        {SIZES.map((ml) => {
          const active = ml === value;
          return (
            <label
              key={ml}
              className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border px-2 py-3 text-center transition-[background-color,border-color,scale] duration-300 active:scale-[0.97] active:duration-100 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-soft ${
                active ? 'border-gold-soft bg-gold-soft/10' : 'border-gold-line bg-ink-2 hover:border-gold-soft/60'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={ml}
                checked={active}
                onChange={() => onChange(ml)}
                className="sr-only"
              />
              <span className={`font-display text-2xl leading-none tabular-nums ${active ? 'text-gold-soft' : 'text-soft'}`}>
                {ml}
                <span className="ms-1 font-ui text-[13px] uppercase tracking-[0.06em]">ml</span>
              </span>
              {/* Sin precio no se repite "Consultar precio" en cada tamaño: ya sale arriba. */}
              {product.price && <Price product={product} ml={ml} className="justify-center gap-x-1.5 text-[13px] sm:text-sm" />}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
