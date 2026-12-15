/**
 * PROYECTOS DEL PORTFOLIO
 * ------------------------------------------------------------
 * Para agregar un proyecto nuevo:
 *   1. Copiá uno de los bloques { ... } de abajo y pegalo en la lista.
 *   2. Cambiá sus textos.
 *   3. Poné la captura en assets/projects/ y el logo en assets/logos/.
 * El escritorio, la versión mobile y la terminal se arman solos con esta lista.
 *
 * Campos:
 *   id          identificador corto, sin espacios (se usa en la terminal: "open <id>")
 *   title       nombre visible
 *   kicker      línea chica arriba del título (tipo de proyecto · año)
 *   summary     una o dos oraciones sobre el proyecto
 *   details     filas de datos: [etiqueta, valor]
 *   image       captura principal (o null si todavía no tenés)
 *   imageAlt    descripción de la captura, para accesibilidad
 *   logo        isologotipo para el ícono de la app en mobile (svg o png con fondo
 *               transparente). En escritorio las carpetas van sin logo.
 *   iconBg      color de fondo del ícono de la app en mobile
 *   link        link externo (Behance, PDF, etc.). Si el proyecto tiene caso en cases.js,
 *               aparece como "Ver en Behance ↗" arriba del caso abierto.
 *   featured    true para mostrarlo en el widget "Destacado" de mobile (solo uno)
 *   badge       texto corto del widget destacado
 */
export const projects = [
  {
    id: 'life-os',
    title: 'Life OS',
    kicker: 'Producto propio · 2026',
    summary: 'App de organización que diseñé, programé y lancé. Hoy está en uso real.',
    details: [
      ['Rol', 'Diseño + desarrollo'],
      ['Stack', 'Angular · .NET · PostgreSQL'],
      ['Año', '2026']
    ],
    image: 'assets/projects/life-os/life-os-cover.webp',
    imageAlt: 'Pantalla de inicio de Life OS',
    logo: 'assets/logos/life-os.svg',
    iconBg: '#17140f',
    link: 'https://www.behance.net/gallery/260005841/Life-OS-Del-diseno-al-lanzamiento-de-una-app'
  },
  {
    id: 'smart-lab',
    title: 'Smart Lab',
    kicker: 'Finalista · Challenge 2026',
    summary: 'Monitoreo en tiempo real para el laboratorio de una refinería. Finalistas del Challenge 2026.',
    details: [
      ['Rol', 'UX/UI, video pitch y defensa'],
      ['Equipo', '3 personas'],
      ['Año', '2026']
    ],
    image: 'assets/projects/smart-lab/smart-lab-cover.webp',
    imageAlt: 'Dashboard de Smart Lab',
    logo: 'assets/logos/smart-lab.svg',
    iconBg: '#0f1a2b',
    link: 'https://www.behance.net/gallery/260005563/Smart-Lab-Monitoreo-de-laboratorio-en-tiempo-real',
    featured: true,
    badge: 'Finalista · Challenge 2026'
  },
  {
    id: 'folio',
    title: 'folio.',
    kicker: 'Proyecto final · UPSO',
    summary: 'Plataforma de portfolios para desarrolladores. Diseñé sus 11 pantallas y el sistema visual.',
    details: [
      ['Rol', 'Diseño UX/UI y front'],
      ['Equipo', '5 personas'],
      ['Año', '2026']
    ],
    image: 'assets/projects/folio/folio-cover.webp',
    imageAlt: 'Portada de folio.',
    logo: 'assets/logos/folio.svg',
    iconBg: '#ffffff',
    link: 'https://www.behance.net/gallery/260005757/folio-Plataforma-de-portfolios-para-developers'
  }
];
