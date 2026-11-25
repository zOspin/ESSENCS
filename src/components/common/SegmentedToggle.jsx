// Interruptor de dos opciones en una cápsula de bordes redondeados: una pastilla translúcida se
// desliza bajo la opción elegida. Se usa para el tema (sol/luna) y el idioma (ES/EN).
// `options`: [{ value, label, title }] — `label` puede ser un ícono; `title` es su nombre accesible.
export default function SegmentedToggle({ options, value, onChange, label }) {
  const index = Math.max(0, options.findIndex((o) => o.value === value));

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="relative inline-grid grid-cols-2 rounded-full border border-gold-soft/35 p-0.5"
    >
      <span
        aria-hidden="true"
        className="toggle-thumb pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-gold-soft/20 ring-1 ring-gold-soft/40"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={opt.title}
            title={opt.title}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 grid h-8 min-w-9 cursor-pointer place-items-center rounded-full px-2 font-ui text-[13px] font-semibold transition-colors duration-300 ${
              active ? 'text-gold-soft' : 'text-muted hover:text-soft'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
