// En la ficha solo se muestran las notas de salida, con su título en dorado. Las de corazón y
// fondo siguen en el catálogo (el filtro por nota de "Ordenar por" las usa), pero no se listan aquí.
import { useI18n } from '../../i18n/I18n.jsx';

export default function OlfactoryPyramid({ pyramid }) {
  const { t, note } = useI18n();
  const notes = pyramid.topNotes ?? [];
  if (notes.length === 0) return null;

  return (
    <div className="note-in self-start rounded-2xl bg-ink-2 px-5 py-5 text-center" style={{ '--d': '200ms' }}>
      <p className="text-[15px] font-medium text-gold-soft">{t('detail.topNotes')}</p>
      <p className="mt-3 text-base text-soft">{notes.map(note).join(' · ')}</p>
    </div>
  );
}
