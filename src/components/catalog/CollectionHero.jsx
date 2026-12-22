import { useI18n } from '../../i18n/I18n.jsx';
import RevealTitle from '../common/RevealTitle.jsx';

// Encabezado de la lista: "Nuestra colección" y, debajo, la barra de filtros.
// La portada grande (ESSENCS y el carrusel) va arriba, en components/vitrina.
// `children`: lo que va debajo del título (la barra de filtros).
export default function CollectionHero({ children }) {
  const { t } = useI18n();

  return (
    // El id `coleccion` va en la portada (HouseHero): al entrar, la vista empieza arriba.
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-8 sm:pb-14 lg:pt-6 lg:pb-16">
        <RevealTitle
          as="h2"
          lines={[t('hero.title1'), t('hero.title2')]}
          className="title-duo font-serif text-[clamp(3.4rem,7vw,7rem)] font-medium leading-[0.92] tracking-[-0.005em] text-soft"
        />
        <div aria-hidden="true" className="title-rule rule-grow mt-5 h-[2px] w-44 origin-left sm:w-64 lg:w-72" />
        {children && (
          <div className="fade-up mt-7 sm:mt-10" style={{ '--d': '250ms' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
