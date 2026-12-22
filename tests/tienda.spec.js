import { test, expect } from '@playwright/test';

test('el inicio muestra el logo y el botón Catálogo lleva a la colección', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('img', { name: /ESSENCS/ }).first()).toBeVisible();
  // El inicio va limpio: sin la barra de arriba (ni WhatsApp ni bolsa).
  await expect(page.getByRole('button', { name: /Carrito de compras/ })).toHaveCount(0);
  // El clic se fuerza porque el botón todavía está entrando con su animación.
  await page.getByRole('link', { name: 'Catálogo', exact: true }).click({ force: true });
  await expect(page).toHaveURL(/#coleccion/);
  await expect(page.getByRole('heading', { name: /Colección/i })).toBeVisible();
  // En la colección la barra sí aparece.
  await expect(page.getByRole('button', { name: /Carrito de compras/ })).toBeVisible();
});

test('entrar al catálogo mientras la intro se desvanece no la repite', async ({ page }) => {
  // Las pruebas corren con menos movimiento, que omite la intro: aquí hace falta verla.
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.locator('.intro-leave').waitFor({ state: 'attached', timeout: 15_000 });
  await page.getByRole('link', { name: 'Catálogo', exact: true }).click({ force: true });
  await expect(page).toHaveURL(/#coleccion/);
  await expect(page.locator('.intro')).toHaveCount(0, { timeout: 500 });
  await expect(page.getByRole('heading', { name: /Colección/i })).toBeVisible();
});

test('la colección carga los perfumes y filtra por Dama y Caballero', async ({ page }) => {
  // Los perfumes con "hidden": true no salen en la tienda.
  const catalogo = (await (await page.request.get('/catalog.json')).json()).filter((p) => !p.hidden);
  const cuenta = (genero) => catalogo.filter((p) => p.gender === genero || p.gender === 'Unisex').length;

  await page.goto('/#coleccion');
  // Solo la colección: las tarjetas de Promociones no cambian con los filtros.
  const tarjetas = page.getByRole('region', { name: 'Perfumes' }).locator('article');
  await expect(tarjetas).toHaveCount(catalogo.length);

  await page.getByRole('button', { name: 'Dama', exact: true }).click();
  await expect(tarjetas).toHaveCount(cuenta('Mujer'));

  // Caballero también incluye los unisex.
  await page.getByRole('button', { name: 'Caballero', exact: true }).click();
  await expect(tarjetas).toHaveCount(cuenta('Hombre'));

  await page.getByRole('button', { name: 'Todos', exact: true }).click();
  await expect(tarjetas).toHaveCount(catalogo.length);
});

test('los perfumes por llegar salen al final como "Próximamente", sin precio ni compra', async ({ page }) => {
  await page.goto('/#coleccion');
  const catalogo = await (await page.request.get('/catalog.json')).json();
  const tarjetas = page.getByRole('region', { name: 'Perfumes' }).locator('article');
  const pronto = tarjetas.filter({ hasText: 'Próximamente' });
  const cuantos = catalogo.filter((p) => p.soon && !p.hidden).length;
  await expect(pronto).toHaveCount(cuantos);
  if (!cuantos) return;
  await expect(tarjetas.last()).toContainText('Próximamente');
  await expect(pronto.getByRole('button')).toHaveCount(0);
  await expect(pronto.filter({ hasText: '$' })).toHaveCount(0);
});

test('"Ordenar por" filtra por nota de esencia y las tarjetas muestran el precio', async ({ page }) => {
  await page.goto('/#coleccion');
  const tarjetas = page.getByRole('region', { name: 'Perfumes' }).locator('article');
  await expect(tarjetas.first()).toBeVisible();
  const total = await tarjetas.count();

  await page.getByLabel('Ordenar por').selectOption({ value: 'nota:Vainilla' });
  await expect.poll(() => tarjetas.count()).toBeLessThan(total);
  expect(await tarjetas.count()).toBeGreaterThan(0);

  await page.getByLabel('Ordenar por').selectOption({ value: 'featured' });
  await expect(tarjetas).toHaveCount(total);

  // Precio en pesos en cada tarjeta.
  await expect(tarjetas.first()).toContainText('$');
});

test('el encabezado lleva a Promociones y a Nosotros', async ({ page }) => {
  await page.goto('/#coleccion');
  const secciones = page.getByRole('navigation', { name: 'Secciones' }).filter({ visible: true });

  await secciones.getByRole('link', { name: 'Promociones' }).click();
  await expect(page).toHaveURL(/#promociones/);
  await expect(page.getByRole('heading', { name: 'Promociones', level: 1 })).toBeVisible();
  // Con ofertas en el catálogo salen sus tarjetas; sin ninguna, el aviso de que no hay.
  const catalogo = (await (await page.request.get('/catalog.json')).json()).filter((p) => !p.hidden);
  const hayOfertas = catalogo.some((p) => !p.soon && p.offerPrice && p.price && p.offerPrice < p.price);
  if (hayOfertas) await expect(page.locator('article').first()).toContainText('Oferta');
  else await expect(page.getByRole('heading', { name: /muy pronto/ })).toBeVisible();
  // La colección ya no está en esta vista.
  await expect(page.getByRole('region', { name: 'Perfumes' })).toHaveCount(0);

  await secciones.getByRole('link', { name: 'Nosotros' }).click();
  await expect(page).toHaveURL(/#nosotros/);
  await expect(page.getByRole('heading', { name: 'Nosotros', level: 1 })).toBeVisible();

  await secciones.getByRole('link', { name: 'Colección' }).click();
  await expect(page).toHaveURL(/#coleccion/);
  await expect(page.getByRole('region', { name: 'Perfumes' })).toBeVisible();
});

test('Atrás y la flecha de la ficha vuelven a los perfumes, donde estaba', async ({ page, hasTouch }) => {
  await page.goto('/');
  // La intro del logo tapa la página unos segundos: se espera a que termine.
  await page.locator('.intro').waitFor({ state: 'detached', timeout: 15_000 });
  await page.goto('/#coleccion');
  const tarjeta = page.getByRole('region', { name: 'Perfumes' }).locator('article').nth(9);
  await expect(tarjeta).toBeVisible();
  // Salto directo (sin el scroll suave de la página) para medir una posición estable.
  await tarjeta.evaluate((el) => {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'instant' });
  });
  // Las fotos terminan de cargar y acomodan la página unos píxeles: se mide ya quieta.
  await page.waitForTimeout(1500);
  const scroll = await page.evaluate(() => window.scrollY);
  expect(scroll).toBeGreaterThan(0);

  // Toque o clic donde está la foto, como una persona: el click() de Playwright mueve la página
  // para centrar el botón (y el "Ver detalles" se anima), lo que cambiaría la posición a medir.
  const abrir = async () => {
    const caja = await tarjeta.getByRole('button', { name: /Ver detalles de/ }).boundingBox();
    const x = caja.x + caja.width / 2;
    const y = caja.y + Math.min(caja.height / 2, 120);
    if (hasTouch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
  };

  // Botón Atrás del navegador o del celular.
  await abrir();
  const ficha = page.getByRole('dialog');
  await expect(ficha).toBeVisible();
  await page.goBack();
  await expect(ficha).toBeHidden();
  await expect(page).toHaveURL(/#coleccion/);
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll);

  // Flecha de la esquina: tampoco deja pasos de más en el historial.
  await abrir();
  await expect(ficha).toBeVisible();
  await ficha.getByRole('button', { name: 'Volver a los perfumes' }).click();
  await expect(ficha).toBeHidden();
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll);
  await page.goBack();
  await expect(page).not.toHaveURL(/#coleccion/);
});

test('añadir a la bolsa pide el tamaño (5, 10 o 100 ml) y la bolsa lo muestra', async ({ page }) => {
  await page.goto('/#coleccion');
  const add = page.locator('article').first().getByRole('button', { name: 'Añadir' });

  // Primero sale la ventanita de tamaños; se elige 10 ml.
  await add.click();
  const picker = page.getByRole('dialog', { name: /Elegir el tamaño/ });
  await expect(picker.getByRole('radio')).toHaveCount(3);
  await picker.locator('label').filter({ hasText: /^10\s*ml/ }).click();
  await expect(picker.getByRole('radio', { name: /^10\s*ml/ })).toBeChecked();
  await picker.getByRole('button', { name: /Añadir a la bolsa/ }).click();
  await expect(picker).toHaveCount(0);

  // El mismo perfume en 100 ml (el que viene marcado) va en otra línea.
  await add.click();
  await page.getByRole('dialog', { name: /Elegir el tamaño/ }).getByRole('button', { name: /Añadir a la bolsa/ }).click();

  await page.getByRole('button', { name: /Carrito de compras, 2/ }).click();
  const bag = page.getByRole('dialog', { name: 'Carrito de compras' });
  await expect(bag.getByText(/Tu bolsa/i)).toBeVisible();
  await expect(bag.getByRole('listitem')).toHaveCount(2);
  await expect(bag.getByText('10 ml', { exact: true })).toBeVisible();
  await expect(bag.getByText('100 ml', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /Recibir asesoría por WhatsApp/i })).toBeVisible();
});

test('la barra de abajo, "Preguntar" y "Avísame" llevan a WhatsApp con el perfume escrito', async ({ page }) => {
  await page.goto('/#coleccion');
  const mensaje = async (link) => new URL(await link.getAttribute('href')).searchParams.get('text');
  const asesor = page.getByRole('link', { name: 'Hablar con un asesor' });
  const tarjeta = page.getByRole('region', { name: 'Perfumes' }).locator('article').first();
  const nombre = (await tarjeta.getByRole('heading').innerText()).trim();
  await expect(asesor).toHaveCount(0);

  await tarjeta.getByRole('button', { name: 'Ver detalles', exact: true }).click();
  const ficha = page.getByRole('dialog');
  expect((await mensaje(ficha.getByRole('link', { name: 'Preguntar' }))).toLowerCase()).toContain(nombre.toLowerCase());
  await ficha.getByRole('button', { name: 'Añadir a la bolsa' }).click();
  await expect(ficha).toHaveCount(0);

  await expect(asesor).toBeVisible();
  const texto = await mensaje(asesor);
  expect(texto).toContain('asesoría');
  expect(texto.toLowerCase()).toContain(nombre.toLowerCase());

  const avisame = page.getByRole('link', { name: /^Avísame/ }).first();
  expect(await mensaje(avisame)).toContain('avísenme');
});

test('el buscador encuentra por marca o nombre, sin importar tildes', async ({ page }) => {
  await page.goto('/#coleccion');
  const tarjetas = page.getByRole('region', { name: 'Perfumes' }).locator('article');
  await expect(tarjetas.first()).toBeVisible();
  const total = await tarjetas.count();
  await page.getByRole('searchbox').fill('VERSÁCE eros');
  await expect.poll(() => tarjetas.count()).toBeLessThan(total);
  await expect(tarjetas.first()).toContainText(/eros/i);
  await page.getByRole('searchbox').fill('');
  await expect(tarjetas).toHaveCount(total);
});

test('captura de la colección', async ({ page }, testInfo) => {
  await page.goto('/#coleccion');
  await expect(page.locator('article').first()).toBeVisible();
  await page.screenshot({ path: `test-results/capturas/${testInfo.project.name}-coleccion.png`, fullPage: false });
});

test('el tema claro/oscuro y el idioma cambian la tienda y se recuerdan', async ({ page }) => {
  await page.goto('/#coleccion');
  const html = page.locator('html');

  // Tema: cada visita abre en claro (sol); la luna lo pasa a oscuro.
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('radio', { name: 'Claro' })).toHaveAttribute('aria-checked', 'true');

  // Idioma: abre en español; el menú despliega los idiomas y los textos pasan al inglés.
  await expect(html).toHaveAttribute('lang', 'es');
  await page.getByRole('button', { name: /Idioma/ }).click();
  await page.getByRole('menuitemradio', { name: /English/ }).click();
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { name: /Our collection/i })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Women', exact: true })).toBeVisible();

  // Al recargar se conservan las dos elecciones.
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('heading', { name: /Our collection/i })).toBeVisible();

  // Y se puede volver.
  await page.getByRole('radio', { name: 'Dark' }).click();
  await expect(html).not.toHaveAttribute('data-theme', 'light');
  // En la misma visita el oscuro se conserva; una visita nueva vuelve a abrir en claro.
  await page.reload();
  await expect(html).not.toHaveAttribute('data-theme', 'light');
  const visita = await page.context().newPage();
  await visita.goto('/');
  await expect(visita.locator('html')).toHaveAttribute('data-theme', 'light');
  await visita.close();
  // Chino: el menú también lo trae.
  await page.getByRole('button', { name: /Language/ }).click();
  await page.getByRole('menuitemradio', { name: /中文/ }).click();
  await expect(html).toHaveAttribute('lang', 'zh');
  await expect(page.getByRole('button', { name: '女士', exact: true })).toBeVisible();

  // Y de vuelta al español.
  await page.getByRole('button', { name: /语言/ }).click();
  await page.getByRole('menuitemradio', { name: /Español/ }).click();
  await expect(page.getByRole('heading', { name: /Nuestra colección/i })).toBeVisible();
});
