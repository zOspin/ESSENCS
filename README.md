# ESSENCS Perfumería

> Tienda en línea de perfumería con estética *dark luxury*: catálogo filtrable, bolsa de compras y pedidos que llegan directo por WhatsApp.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Tests-Playwright-2EAD33?logo=playwright&logoColor=white)

## ¿Qué hace?

ESSENCS es un e-commerce para una perfumería que vende por WhatsApp. En lugar de una pasarela de pago, el cliente arma su pedido en la web y lo envía con un clic como un mensaje ya redactado.

- **Catálogo de 23 perfumes** con foto, video al pasar el mouse, familia olfativa y pirámide de notas (salida, corazón y fondo).
- **Filtros**: por género (dama / caballero; los unisex salen en ambos) y por nota olfativa. Los perfumes destacados aparecen primero.
- **Tres presentaciones** por perfume (5, 10 y 100 ml), con precio calculado por tamaño o definido a mano.
- **Promociones**: sección propia con los perfumes que tienen precio de oferta.
- **Bolsa de compras** que se guarda en el navegador (`localStorage`) y genera el pedido para WhatsApp con tamaños, cantidades y total en pesos colombianos.
- **11 idiomas**, incluido árabe con escritura de derecha a izquierda, y **tema claro / oscuro**.
- **Panel de administración local** (`/#admin`) para agregar, editar, destacar o eliminar perfumes y subir sus fotos. Solo existe en desarrollo: la web publicada no lo incluye.

## Capturas

<!-- Reemplaza estas rutas por tus capturas reales -->
| Inicio | Colección |
|---|---|
| ![Inicio](docs/capturas/inicio.png) | ![Colección](docs/capturas/coleccion.png) |

| Ficha del perfume | Bolsa y pedido por WhatsApp |
|---|---|
| ![Ficha](docs/capturas/ficha.png) | ![Bolsa](docs/capturas/bolsa.png) |

| Panel de administración | Vista móvil |
|---|---|
| ![Admin](docs/capturas/admin.png) | ![Móvil](docs/capturas/movil.png) |

## Tecnologías

| Área | Herramientas |
|---|---|
| Interfaz | React 19, Tailwind CSS 4 (tokens con `@theme`) |
| Build y servidor local | Vite 7 + plugin propio con una API de administración |
| Datos | Catálogo en JSON (`public/catalog.json`) |
| Internacionalización | Sistema i18n propio, 11 idiomas con soporte RTL |
| Pruebas | Playwright (pruebas end-to-end) |

### Arquitectura

El código separa la interfaz de la lógica de negocio:

- **`services/`** concentra las reglas: filtrar y ordenar el catálogo, calcular totales, armar el mensaje de WhatsApp y guardar cambios desde el panel.
- **`components/`** solo presenta: `common/` (botones, chips, precio), `catalog/`, `modals/`, `layout/` y `admin/`.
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
npm test           # pruebas end-to-end con Playwright
npm run test:ui    # pruebas en modo interactivo
```

### Administrar el catálogo

1. Ejecuta `npm run dev` y abre `http://localhost:5173/#admin`.
2. Agrega, edita, destaca o elimina perfumes.
3. Los cambios se guardan en `public/catalog.json` y las fotos en `public/assets/products/`.
4. Haz commit y push para publicarlos.

## Estructura

```text
ESSENCS/
├── public/
│   ├── catalog.json          catálogo de perfumes
│   └── assets/               fotos, videos y logotipos
├── src/
│   ├── config/               marca, WhatsApp, tamaños, tokens de diseño
│   ├── services/             productos, pedido por WhatsApp, administración
│   ├── components/           common, catalog, modals, layout, admin
│   ├── i18n/                 traducciones (11 idiomas)
│   ├── utils/                formato de moneda, bolsa guardada, tema, animaciones
│   └── styles/               Tailwind y animaciones
├── vite-plugins/adminApi.js  API local del panel (solo en desarrollo)
├── tests/                    pruebas Playwright
├── originales/               fotos originales del catálogo y logotipo en alta resolución
└── docs/                     especificación (PERFUMERIA.md) y capturas
```

La especificación completa (diseño, arquitectura y requisitos) está en [docs/PERFUMERIA.md](docs/PERFUMERIA.md).

## Autor

**Emmanuel Ospina** · [@zOspin](https://github.com/zOspin)
