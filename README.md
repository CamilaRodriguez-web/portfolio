# Portfolio MEUI · Camila Rodriguez

Sitio estático en HTML, CSS y JavaScript (sin frameworks ni build).
En pantallas de 900px o más se ve como un escritorio. En el celular, como una pantalla de inicio con apps.

## Estructura

```
index.html              Esqueleto de la página (casi no hace falta tocarlo)
favicon.ico             Ícono de la pestaña (la "C." bordó)
css/
  tokens.css            Colores, tipografías y tema claro/oscuro
  shared.css            Piezas comunes: nota, personaje, botones, terminal, intro
  desktop.css           Vista escritorio
  mobile.css            Vista celular
js/
  data/projects.js      ← LOS PROYECTOS (acá agregás uno nuevo)
  data/profile.js       ← Tus datos, textos y links
  data/cases.js         ← El contenido completo de cada caso ("Abrir caso →")
  main.js               Une los datos con los módulos
  modules/              Lógica separada por función
    desktop.js          Íconos, ventanas, nota, personaje, dock y caso maximizado
    mobile.js           Apps, widget destacado, hojas que suben
    case.js             Resumen de un proyecto (ventana chica)
    case-reader.js      Caso completo: portada, secciones, cierre (lo comparten las dos vistas)
    router.js           Dirección propia de cada caso (#smart-lab) y botón Atrás
    terminal.js         Comandos de la terminal
    theme.js            Modo claro / oscuro
    intro.js            Video de bienvenida
    drag.js             Arrastrar ventanas y personaje
    dom.js              Utilidades e íconos
assets/
  projects/             Capturas de los proyectos
  logos/                Isologotipos (solo para las apps en mobile)
  icons/                Ícono de la pestaña en PNG y el de iPhone
  character/            Ilustraciones de Camila
  intro/                Videos de intro (horizontal y vertical)
```

## Agregar un proyecto nuevo

1. Guardá la captura en `assets/projects/` (formato .webp o .jpg, unos 1200px de ancho).
2. Guardá el logo en `assets/logos/` (.svg o .png con fondo transparente).
3. Abrí `js/data/projects.js`, copiá un bloque `{ ... }` y cambiá los textos:

```js
{
  id: 'mi-proyecto',
  title: 'Mi proyecto',
  kicker: 'Freelance · 2027',
  summary: 'Qué es y qué hice, en una o dos oraciones.',
  details: [['Rol', 'UX/UI'], ['Año', '2027']],
  image: 'assets/projects/mi-proyecto.webp',
  imageAlt: 'Pantalla principal de Mi proyecto',
  logo: 'assets/logos/mi-proyecto.svg',
  iconBg: '#1f1517',
  link: 'https://www.behance.net/...'
},
```

Listo. Sin tocar nada más, el proyecto aparece como carpeta en el escritorio, como app en el celular y en la terminal (`proyectos`, `open mi-proyecto`).

- El orden de la lista es el orden en pantalla.
- Para mostrarlo en el widget "Destacado" del celular, poné `featured: true` y un `badge`. Dejá un solo proyecto destacado.
- Si todavía no tenés captura, poné `image: null` y se muestra un espacio reservado.

## Caso completo ("Abrir caso →")

Cada proyecto puede tener un caso de estudio completo en `js/data/cases.js`, con el mismo `id` que en `projects.js`.
En el escritorio la ventana se expande dentro de la página; en el celular se abre en una hoja a pantalla completa.

- Cada caso tiene su dirección: `.../#smart-lab`. Si compartís ese link, el caso se abre directo.
- El botón Atrás del navegador y la tecla Esc lo cierran.
- Los textos `pendiente` no se publican. Para verlos mientras los escribís, abrí el sitio con `?borradores` (por ejemplo `http://localhost:8000/?borradores#life-os`).
- Si un proyecto no tiene caso en `cases.js`, su ventana sigue mostrando "Ver caso completo →" con su `link`.
- "Ver en Behance ↗" aparece arriba del caso cuando el proyecto tiene un `link` real (no `#`).
- Las imágenes de cada caso van en `assets/projects/<id>/`; poné la ruta en `src` y su tamaño en píxeles en `ancho` y `alto` (con `src: null` queda un lugar reservado).
- Las capturas se ven enteras, sin recortar. Dos verticales seguidas van de a 2 por fila; las demás ocupan todo el ancho. Al tocarlas se abren en grande en otra pestaña.
- Un video lleva `tipo: "video"`, el `.mp4` en `src` y la imagen de tapa en `poster`. No arranca solo.

## Cambiar logos provisorios

Reemplazá los archivos de `assets/logos/` por los isologotipos reales con el mismo nombre, o cambiá la ruta `logo` en `projects.js`.

## Probarlo en tu compu

Como usa módulos de JavaScript, no funciona abriendo el `index.html` con doble clic. Usá un servidor local:

- En VS Code, con la extensión **Live Server**: clic derecho en `index.html` → *Open with Live Server*.
- O en una terminal, dentro de la carpeta: `python -m http.server` y abrí http://localhost:8000
- Mejor todavía: `python .claude/serve.py`. Es lo mismo, pero sin caché: cada recarga muestra los últimos cambios, sin tener que forzarla.

## Publicarlo gratis con GitHub Pages

1. Creá un repositorio (por ejemplo `portfolio`) y subí todos estos archivos.
2. En el repo: *Settings → Pages → Branch: main / root → Save*.
3. En un minuto queda en `https://camilarodriguez-web.github.io/portfolio/`.

## Pendientes

- Links "Ver caso completo" (`link` de cada proyecto) y PDF del CV (`cv` en `profile.js`).
- Isologotipos reales.

## Brief para clientes (`brief.html`)

Formulario para que un cliente nuevo cuente su proyecto. Se comparte con el link `tu-sitio/brief.html` y se abre también desde "Trabajemos" en la barra, el botón de "Sobre mí", la pill "Disponible para proyectos" y el comando `brief` de la terminal.

- Las preguntas viven solo en `js/data/brief.js` (tipos: text, email, tel, textarea, choice, multi).
- La página se arma en `js/brief.js` y sus estilos están en `css/brief.css` (usa las variables de `css/tokens.css`).
- Envío: si `briefKey` en `js/data/profile.js` está vacío, se abre el correo del cliente con las respuestas ya escritas. Con una clave gratis de web3forms.com, las respuestas te llegan directo al mail sin que el cliente abra su correo.
