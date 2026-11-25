import Select from '../common/Select.jsx';
import Chip from '../common/Chip.jsx';
import { GENDER_FILTERS, NOTE_PREFIX } from '../../config/constants.js';
import { useI18n } from '../../i18n/I18n.jsx';

// Filtros de la colección, debajo del título de la portada: arriba para quién; abajo "Ordenar por",
// que trae Destacados y las notas de esencia más comunes (Vainilla, Ámbar...): elegir una deja solo
// los perfumes que la llevan. El valor de cada nota queda en español (así está en el catálogo);
// solo cambia lo que se lee.
export default function ControlBar({ resultCount, gender, onGenderChange, sortBy, onSortChange, notes = [] }) {
  const { t, note } = useI18n();
  const options = [
    { value: 'featured', label: t('filters.featured') },
    ...notes.map(({ name, count }) => ({ value: `${NOTE_PREFIX}${name}`, label: `${note(name)} (${count})` })),
  ];

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-ink-2 px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t('filters.forWhom')}>
        <Chip active={gender === null} onClick={() => onGenderChange(null)}>
          {t('filters.all')}
        </Chip>
        {GENDER_FILTERS.map((g) => (
          <Chip key={g} active={gender === g} onClick={() => onGenderChange(g)}>
            {t(`filters.${g}`)}
          </Chip>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {/* La cantidad no se muestra, pero los lectores de pantalla sí la anuncian al filtrar. */}
        <p className="sr-only" aria-live="polite">
          {t('filters.count', resultCount)}
        </p>
        <Select id="sort" label={t('filters.sort')} value={sortBy} options={options} onChange={onSortChange} />
      </div>
    </div>
  );
}
