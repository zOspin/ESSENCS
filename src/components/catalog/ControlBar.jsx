import Select from '../common/Select.jsx';
import Chip from '../common/Chip.jsx';
import { GENDER_FILTERS, NOTE_PREFIX } from '../../config/constants.js';
import { useI18n } from '../../i18n/I18n.jsx';

// Filtros de la colección, debajo del título de la portada: el buscador (marca o nombre), para quién y
// "Ordenar por"; apilados en el celular, en una fila en computador. "Ordenar por" es el menú
// que trae Destacados y las notas de esencia más comunes (Vainilla, Ámbar...): elegir una deja solo
// los perfumes que la llevan. El valor de cada nota queda en español (así está en el catálogo);
// solo cambia lo que se lee.
export default function ControlBar({ resultCount, gender, onGenderChange, sortBy, onSortChange, notes = [], query, onQueryChange }) {
  const { t, note } = useI18n();
  const options = [
    { value: 'featured', label: t('filters.featured') },
    ...notes.map(({ name, count }) => ({ value: `${NOTE_PREFIX}${name}`, label: `${note(name)} (${count})` })),
  ];

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-ink-2 p-3 sm:p-4 lg:flex-row lg:items-center lg:gap-5">
      <label className="relative block lg:order-last lg:ms-auto lg:w-72">
        <span className="sr-only">{t('filters.search')}</span>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={t('filters.search')}
          className="h-12 w-full rounded-full bg-surface-2 pe-4 ps-11 text-base text-soft placeholder:text-muted focus:outline-none focus-visible:outline-1 focus-visible:outline-gold lg:h-11 lg:text-[15px]"
        />
      </label>
      <div className="flex items-center gap-2 max-sm:[&>button]:flex-1 max-sm:[&>button]:px-2" role="group" aria-label={t('filters.forWhom')}>
        <Chip active={gender === null} onClick={() => onGenderChange(null)}>
          {t('filters.all')}
        </Chip>
        {GENDER_FILTERS.map((g) => (
          <Chip key={g} active={gender === g} onClick={() => onGenderChange(g)}>
            {t(`filters.${g}`)}
          </Chip>
        ))}
      </div>

      <div className="max-sm:[&_label>span:last-child]:w-full max-sm:[&_select]:h-12 max-sm:[&_select]:w-full max-sm:[&_select]:text-base">
        {/* La cantidad no se muestra, pero los lectores de pantalla sí la anuncian al filtrar. */}
        <p className="sr-only" aria-live="polite">
          {t('filters.count', resultCount)}
        </p>
        <Select id="sort" label={t('filters.sort')} value={sortBy} options={options} onChange={onSortChange} />
      </div>
    </div>
  );
}
