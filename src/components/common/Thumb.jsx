import { useState } from 'react';
import ProductImage from '../catalog/ProductImage.jsx';

// Miniatura del perfume (bolsa y ventana de tamaños): la foto sin fondo, que llena el recuadro; la
// original trae mucho blanco alrededor y se veía diminuta. Si no hay recorte, usa la original.
export default function Thumb({ product, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <ProductImage product={product} className={className} imgClassName="p-1" />;
  return (
    <span className={`grid place-items-center bg-ink ${className}`}>
      <img
        src={`/assets/recortes/${product.id}.webp`}
        alt=""
        onError={() => setFailed(true)}
        className="h-full w-full object-contain p-1.5"
      />
    </span>
  );
}
