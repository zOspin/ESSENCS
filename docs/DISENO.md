# Guía de diseño

Cómo está hecho el aspecto de ESSENCS y qué tocar para cambiarlo.

## Idea

Una boutique de perfumes: mármol negro con vetas, filos de oro y vitrinas de bronce iluminadas. La web muestra; la venta la cierra un asesor por WhatsApp. Por eso cada pantalla lleva a dos acciones: **agregar a la bolsa** y **preguntar**.

## Temas

La web abre siempre en **claro** (marfil). El visitante puede pasar a **oscuro** y se mantiene durante esa visita.

- `<html data-theme="light">` es el tema claro; sin ese atributo, el oscuro.
- Los colores son variables en `src/styles/globals.css`. Lo que cambia por tema se escribe con `:root[data-theme='light']`.

## Letras

| Uso | Letra | Variable |
|---|---|---|
| Títulos, nombres y marca | Bebas Neue | `--font-display`, `--font-brand` |
| Palabra de acento en los títulos | Leckerli One | `--font-script` |
| Textos | Manrope | la de base |

## Imágenes

Todo lo que parece 3D se renderizó en Blender y se sirve como WebP: el navegador no carga ningún motor 3D.

| Carpeta en `public/assets/` | Contenido | La usa |
|---|---|---|
| `nicho/` | Vitrina vacía | `ProductCard.jsx`, `SoonCard.jsx` |
| `vitrina/<id>.webp` | Perfume iluminado, con fondo transparente | `ProductCard.jsx` |
| `recortes/<id>.webp` | Perfume sin fondo | `Thumb.jsx` (bolsa y miniaturas) |
| `portada/` | Cinco frascos, con `sombras/` (claro) y `reflejos/` (oscuro) | `HouseHero.jsx` |
| `formatos/` | Aro de mármol y los tres tamaños | `FormatSteps.jsx` |

`<id>` es el `id` del perfume en `catalog.json`. Si falta alguna de sus imágenes, la web usa la foto de `products/`.

## Movimiento

- Las animaciones están en `src/styles/animations.css`, sin librerías.
- "Decant o frasco" avanza con el scroll mediante variables CSS que actualiza `FormatSteps.jsx`.
- Con *reducir movimiento* activado en el dispositivo, todo queda quieto y a la vista.

## Estados de un perfume en `catalog.json`

| Campo | Efecto |
|---|---|
| `soon: true` | Sale al final como "Próximamente", sin precio ni botón de compra |
| `hidden: true` | No sale en la web |
| `featured: true` | Sale entre los primeros |
