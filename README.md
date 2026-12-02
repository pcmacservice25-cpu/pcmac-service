# PC Mac Service — Sitio web

Sitio estático estilo Apple para PC Mac Service (Envigado, Antioquia).

## Link público
- Web: https://bullwingsalitashot-droid.github.io/pcmac-service/
- Link corto para redes: https://is.gd/pcmacservice

## Archivos
- `index.html` — estructura de la página.
- `styles.css` — diseño.
- `data.js` — **aquí se editan los precios y los repuestos**.
- `app.js` — lógica del catálogo, formulario y WhatsApp.
- `assets/` — logo, fotos y favicon.

## Cómo cambiar los precios
Abre `data.js` y busca el repuesto. Cambia `price: null` por el valor en pesos, sin puntos ni comas:

```js
{ name: 'Batería MacBook Air 13"', note: "M1 / M2 / Intel", price: 250000 }
```

Si dejas `price: null`, la página muestra **“Consultar precio”**.

## Cómo agregar un repuesto
Copia una línea dentro de la categoría y cámbiale el nombre, la nota y el precio:

```js
{ name: "Pantalla MacBook Air 15\"", note: "M2 / M3 · repuesto completo", price: null }
```

## Cómo cambiar el WhatsApp
En `data.js`, cambia:

```js
phoneDisplay: "312 848 3775",
phoneIntl: "573128483775",
```

`phoneIntl` debe ir con `57` y sin espacios.

## Cómo cambiar el correo
En `data.js`, cambia:

```js
email: "pcmacservice25@gmail.com",
```

## Cómo cambiar el horario
En `data.js`, cambia `hours`:

```js
hours: "Lun–Vie 9am–6pm · Sáb 9am–1pm",
```

## Cómo cambiar la dirección
En `data.js`, cambia `address` y `mapsUrl`.

## Cómo publicar
1. Crea un repositorio en GitHub.
2. Sube el contenido de esta carpeta.
3. Activa GitHub Pages en `Settings → Pages → Deploy from branch → main / root`.
4. La página queda en `https://usuario.github.io/repositorio/`.

Alternativa rápida: arrastra la carpeta a [Netlify Drop](https://app.netlify.com/drop).

## Notas
- Las fotos de reparaciones son las de Instagram de PC Mac Service.
- El logo es el que enviaron (versión roja neón).
- Si cambias el número de WhatsApp, revisa también la bio de Instagram y los posts antiguos.
