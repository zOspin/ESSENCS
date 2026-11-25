import PerfumeryArt from './PerfumeryArt.jsx';

// Fondo compartido por la intro y el inicio: negro, ingredientes y bruma de perfume casi
// transparentes, un resplandor dorado en el centro y polvo dorado que sube despacio. Al ser el mismo en los dos, la intro se funde con el inicio sin corte.
// Las partículas se sortean una sola vez al cargar la página; los retrasos negativos hacen que
// ya estén en el aire desde el primer cuadro, como si el polvo nunca se detuviera.
const PARTICLES = Array.from({ length: 36 }, (_, i) => {
  const duration = 5 + Math.random() * 5;
  return {
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${1 + Math.random() * 2.5}px`,
    duration: `${duration}s`,
    delay: `${-Math.random() * duration}s`,
    drift: `${(Math.random() - 0.5) * 120}px`,
  };
});

// `auraIn`: el resplandor se enciende poco a poco (solo en la intro).
export default function GoldDust({ auraIn = false }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <PerfumeryArt />
      <div className={`gold-aura absolute inset-0 ${auraIn ? 'gold-aura-in' : ''}`} />
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="gold-dust"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--drift': p.drift,
          }}
        />
      ))}
    </div>
  );
}
