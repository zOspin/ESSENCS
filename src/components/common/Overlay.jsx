import { useEffect } from 'react';

// Fondo oscuro compartido por drawers y modales: cierra con Escape o clic fuera
// y bloquea el scroll de la página mientras está abierto.
// `closing`: se está yendo; animations.css hace la salida (todo a la vez, por donde entró).
export default function Overlay({ onClose, align = 'center', label, closing = false, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  // 'sheet': en el celular sube desde abajo, a todo el ancho (los botones quedan junto al pulgar);
  // desde sm es una ventana centrada como las demás.
  const placement = {
    right: 'justify-end',
    center: 'items-center justify-center p-4',
    sheet: 'items-end justify-center sm:items-center sm:p-4',
  }[align];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={`fade-in fixed inset-0 z-50 flex bg-black/70 backdrop-blur-sm ${placement} ${closing ? 'is-closing pointer-events-none' : ''}`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      {children}
    </div>
  );
}
