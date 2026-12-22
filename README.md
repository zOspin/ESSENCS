# ESSENCS Perfumería

> Catálogo en línea de una perfumería: cada perfume en su vitrina de mármol y oro, una bolsa para guardar los que gustan y un asesor que atiende el pedido por WhatsApp.

**Web publicada:** [essencs.vercel.app](https://essencs.vercel.app)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Tests-Playwright-2EAD33?logo=playwright&logoColor=white)

## ¿Qué hace?

ESSENCS no cobra en línea. El cliente mira el catálogo, agrega a la bolsa lo que le gusta y la envía con un clic: a WhatsApp llega un mensaje ya redactado y un asesor lo ayuda a elegir. Está pensada primero para el celular.

- **Catálogo de 58 perfumes**: 22 a la venta y 36 anunciados como "Próximamente", con familia olfativa, notas y video en los que lo tienen.
- **Tres presentaciones**: decant de 5 ml, decant de 10 ml y frasco de 100 ml, cada una con su precio.
- **Buscador y filtros** por género (los unisex salen en dama y en caballero) y por nota olfativa.
- **Asesoría por WhatsApp**: desde la bolsa, con tamaños, cantidades y total, o preguntando por un perfume desde su ficha.
- **Bolsa guardada** en el navegador (`localStorage`), siempre a la mano en una barra inferior.
- **11 idiomas**, incluido árabe de derecha a izquierda, y **tema claro u oscuro** (abre en claro).
- **Panel de administración local** (`/#admin`) para agregar, editar, destacar, marcar como "Próximamente" o eliminar perfumes. Solo funciona en desarrollo: la web publicada no lo incluye.

## Capturas

| Inicio | Portada de la colección |
|---|---|
| ![Inicio](docs/capturas/inicio.jpg) | ![Portada de la colección](docs/capturas/coleccion.jpg) |

| Vitrinas del catálogo | Decant o frasco |
|---|---|
| ![Vitrinas](docs/capturas/vitrinas.jpg) | ![Decants](docs/capturas/decants.jpg) |

| Ficha del perfume | En el celular |
|---|---|
| ![Ficha](docs/capturas/ficha.jpg) | ![Celular](docs/capturas/movil.jpg) |

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | React 19, Tailwind CSS 4 (tokens con `@theme`) |
| Build y servidor local | Vite 7 + plugin propio con una API de administración |
| Imágenes 3D | Blender: logotipo, vitrinas y frascos, ya renderizados en WebP |
| Datos | Catálogo en JSON (`public/catalog.json`) |
| Internacionalización | Sistema i18n propio, 11 idiomas con soporte RTL |
| Pruebas | Playwright (pruebas end-to-end) |

### Arquitectura

El código separa la interfaz de la lógica de negocio:

- **`services/`** concentra las reglas: filtrar y ordenar el catálogo, calcular totales, armar el mensaje de WhatsApp y guardar cambios desde el panel.
- **`components/`** solo presenta: `common/` (botones, chips, precio), `vitrina/`, `catalog/`, `modals/`, `layout/` y `admin/`.
- **`config/`** reúne la marca, los tamaños, las familias olfativas y los tokens de diseño en un solo lugar.

## Cómo correrlo

**Requisitos:** Node.js 20 o superior.

```bash
git clone https://github.com/zOspin/ESSENCS.git
cd ESSENCS
npm install
npm run dev        # http://localhost:5173
```

Otros comandos:

```bash
npm run build      # build de producción en dist/
npm run preview    # sirve dist/ en local
npm run preview -- --host   # igual, y se puede abrir desde un celular en la misma red
npm test           # pruebas end-to-end con Playwright
npm run test:ui    # pruebas en modo interactivo
```

### Administrar el catálogo

1. Ejecuta `npm run dev` y abre `http://localhost:5173/#admin`.
2. Agrega, edita, destaca o elimina perfumes.
3. Los cambios se guardan en `public/catalog.json` y las fotos en `public/assets/products/`.
4. Haz commit y push a `main`: Vercel publica la nueva versión.

Un perfume nuevo funciona solo con su foto. Para que además luzca en su vitrina, agrega sus imágenes recortadas como explica la [guía de diseño](docs/DISENO.md).

## Estructura

```text
ESSENCS/
├── public/
│   ├── catalog.json          catálogo de perfumes
│   ├── fonts/                Bebas Neue y Leckerli One
│   └── assets/
│       ├── brand/            logotipos, grabados botánicos y humo del inicio
│       ├── portada/          frascos de la portada, con su sombra y su reflejo
│       ├── nicho/            la vitrina vacía de mármol y oro
│       ├── vitrina/          cada perfume iluminado para su vitrina
│       ├── recortes/         cada perfume sin fondo (bolsa y miniaturas)
│       ├── formatos/         decants, frasco y aro de "Decant o frasco"
│       ├── products/         fotos originales de los perfumes
│       └── videos/           videos de los perfumes
├── src/
│   ├── config/               marca, WhatsApp, tamaños, tokens de diseño
│   ├── services/             productos, pedido por WhatsApp, administración
│   ├── components/
│   │   ├── vitrina/          portada, destacados y "Decant o frasco"
│   │   ├── catalog/          tarjetas, filtros, promociones y cómo pedir
│   │   ├── modals/           ficha, tamaños y bolsa
│   │   ├── layout/           intro, encabezado, nosotros y pie
│   │   ├── common/           botones, precio, logo, barra de la bolsa
│   │   └── admin/            panel local
│   ├── i18n/                 traducciones (11 idiomas)
│   ├── utils/                formato de moneda, bolsa guardada, tema, animaciones
│   └── styles/               Tailwind y animaciones
├── vite-plugins/adminApi.js  API local del panel (solo en desarrollo)
├── tests/                    pruebas Playwright
├── originales/               fotos originales del catálogo y logotipo en alta resolución
└── docs/                     guía de diseño, especificación inicial y capturas
```

## Documentación

- [Guía de diseño](docs/DISENO.md): colores, letras, imágenes y movimiento de la versión actual.
- [Especificación inicial](docs/PERFUMERIA.md): el documento con el que arrancó el proyecto. Se conserva como referencia; el diseño ya cambió.

## Créditos

- Letras: [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) y [Leckerli One](https://fonts.google.com/specimen/Leckerli+One), con licencia SIL Open Font License.
- Grabados botánicos de dominio público, de Wikimedia Commons.
- Las marcas y los nombres de los perfumes pertenecen a sus dueños.

## Autor

**Emmanuel Ospina** · [@zOspin](https://github.com/zOspin)
