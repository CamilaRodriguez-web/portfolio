/**
 * CASOS DE ESTUDIO (la vista que se abre con "Abrir caso →")
 * ------------------------------------------------------------
 * Cada caso va con el mismo id que su proyecto en projects.js.
 * Si un proyecto no tiene caso acá, su ventana sigue mostrando el link de siempre.
 * Es el mismo contenido que design/casos-contenido.json.
 *
 * Campos del caso:
 *   kicker, titulo, lectura, bajada   textos de la portada
 *   portada / portadaAlt              imagen grande (o null) y su descripción
 *   portadaAncho / portadaAlto        píxeles de la portada (para reservar su lugar)
 *   datos                             4 filas { etiqueta, valor }
 *   siguiente                         id del caso que se ofrece al final
 *   secciones                         lista de secciones (ver abajo)
 *
 * Cada sección tiene etiqueta (ej. CONTEXTO), indice (texto del índice) y titulo,
 * y además cualquiera de estos bloques:
 *   texto       un párrafo
 *   pendiente   texto que todavía tenés que escribir: NO se publica.
 *               Para verlo, abrí el sitio con ?borradores al final de la dirección.
 *   cita        una pregunta o frase destacada
 *   pasos       lista de textos (tarjetas numeradas)
 *   flujo       { etiqueta, items: [...] } (franja con flechas)
 *   cifras      [{ valor, texto, destacado }] (3 tarjetas)
 *   imagenes    [{ descripcion, src, ancho, alto }]
 *               descripcion es el texto alternativo y el epígrafe.
 *               ancho y alto son los píxeles del archivo: sirven para reservar
 *               el lugar y para el armado (dos verticales seguidas van de a 2
 *               por fila; las demás ocupan todo el ancho).
 *               src: null deja un lugar reservado.
 *               Video: { tipo: "video", src: el .mp4, poster: la imagen de tapa }.
 * Las imágenes de cada caso van en assets/projects/<id>/.
 */
export const cases = {
  "smart-lab": {
    "kicker": "FINALISTA · CHALLENGE 2026",
    "titulo": "Smart Lab",
    "lectura": "Lectura de 4 min",
    "bajada": "Un tablero en tiempo real para que el laboratorio de una refinería vea sus instrumentos sin esperar al reporte.",
    "portada": "assets/projects/smart-lab/smart-lab-cover.webp",
    "portadaAncho": 2000,
    "portadaAlto": 1100,
    "portadaAlt": "Dashboard de Smart Lab en un monitor del laboratorio",
    "datos": [
      {
        "etiqueta": "ROL",
        "valor": "UX/UI, video pitch y defensa ante jurado"
      },
      {
        "etiqueta": "EQUIPO",
        "valor": "3 personas · Quantia"
      },
      {
        "etiqueta": "PARA",
        "valor": "Refinería Bahía Blanca"
      },
      {
        "etiqueta": "HERRAMIENTAS",
        "valor": "Figma · Premiere Pro · OBS Studio"
      }
    ],
    "siguiente": "folio",
    "secciones": [
      {
        "etiqueta": "CONTEXTO",
        "indice": "Contexto",
        "titulo": "Un laboratorio que trabaja con datos dispersos",
        "texto": "El laboratorio analítico de la refinería controla la calidad de los combustibles con instrumentos como el destilador OptiDist y el densímetro DMA. Cada equipo guarda sus resultados por separado, y el seguimiento depende de reportes y registros manuales."
      },
      {
        "etiqueta": "PROBLEMA",
        "indice": "Problema",
        "titulo": "Los desvíos se detectan tarde",
        "texto": "Sin una vista unificada, una variable fuera de rango o una falla del equipo aparece recién cuando alguien revisa el informe.",
        "cita": "¿Cómo podría el laboratorio ver el estado de sus instrumentos en el momento, sin esperar al reporte?"
      },
      {
        "etiqueta": "PROCESO",
        "indice": "Proceso",
        "titulo": "De la visita a la planta al prototipo",
        "pasos": [
          "Visita a la refinería y lectura de la documentación de los instrumentos",
          "Seis variables prioritarias para el destilador",
          "Storyboards y mockups del dashboard en Figma",
          "Plan piloto, video pitch y defensa"
        ],
        "imagenes": [
          {
            "descripcion": "Flujo de validación por excepción y sistema de diseño",
            "src": "assets/projects/smart-lab/smart-lab-proceso.png",
            "ancho": 2000,
            "alto": 961
          },
          {
            "descripcion": "Pantalla del densímetro en tiempo real",
            "src": "assets/projects/smart-lab/smart-lab-densimetro.png",
            "ancho": 2000,
            "alto": 1622
          }
        ]
      },
      {
        "etiqueta": "SOLUCIÓN",
        "indice": "Solución",
        "titulo": "Un tablero que avisa antes",
        "texto": "Diseñé un dashboard que muestra las variables del instrumento en vivo, con estados de color para leerlo de un vistazo. El sistema propone además detectar anomalías en la curva de destilación y anticipar el mantenimiento.",
        "flujo": {
          "etiqueta": "ARQUITECTURA",
          "items": [
            "Instrumento",
            "Python",
            "MQTT",
            "ASP.NET Core + SignalR",
            "Dashboard"
          ]
        },
        "imagenes": [
          {
            "descripcion": "Dashboard en escritorio, tablet y celular",
            "src": "assets/projects/smart-lab/smart-lab-dashboard.png",
            "ancho": 2000,
            "alto": 1517
          }
        ]
      },
      {
        "etiqueta": "RESULTADO",
        "indice": "Resultado",
        "titulo": "Finalistas del Challenge 2026",
        "cifras": [
          {
            "valor": "Finalistas",
            "texto": "entre los equipos del Challenge",
            "destacado": true
          },
          {
            "valor": "Presencial",
            "texto": "defensa del proyecto ante el jurado",
            "destacado": false
          }
        ],
        "imagenes": [
          {
            "descripcion": "Video pitch (2 min)",
            "src": "assets/projects/smart-lab/smart-lab-video-pitch.mp4",
            "poster": "assets/projects/smart-lab/smart-lab-video-pitch.jpg",
            "tipo": "video",
            "ancho": 1280,
            "alto": 720
          }
        ]
      },
      {
        "etiqueta": "APRENDIZAJE",
        "indice": "Aprendizaje",
        "titulo": "Lo que me llevo",
        "pendiente": "Espacio para tu reflexión, en primera persona y en dos o tres oraciones. Por ejemplo: qué aprendiste de diseñar para un entorno industrial y de defender el proyecto ante un jurado."
      }
    ]
  },
  "life-os": {
    "kicker": "PRODUCTO PROPIO · 2026",
    "titulo": "Life OS",
    "lectura": "Lectura de 3 min",
    "bajada": "Una app para organizar trabajo, estudio y vida personal en un solo lugar, que diseñé, programé y lancé.",
    "portada": "assets/projects/life-os/life-os-cover.webp",
    "portadaAncho": 2000,
    "portadaAlto": 1100,
    "portadaAlt": "Pantalla de inicio de Life OS con tareas, proyectos y calendario",
    "datos": [
      {
        "etiqueta": "ROL",
        "valor": "Diseño UX/UI y desarrollo"
      },
      {
        "etiqueta": "EQUIPO",
        "valor": "Proyecto propio"
      },
      {
        "etiqueta": "ESTADO",
        "valor": "En uso · app.lifeos.com.ar"
      },
      {
        "etiqueta": "STACK",
        "valor": "Angular · ASP.NET Core · PostgreSQL"
      }
    ],
    "siguiente": "smart-lab",
    "secciones": [
      {
        "etiqueta": "CONTEXTO",
        "indice": "Contexto",
        "titulo": "Todo en un solo lugar",
        "texto": "Life OS nació para organizar en un mismo lugar las campañas de UGC, la universidad, el portfolio y la vida personal."
      },
      {
        "etiqueta": "PROBLEMA",
        "indice": "Problema",
        "titulo": "Qué le faltaba a otras apps",
        "pendiente": "Contá en dos o tres oraciones qué te faltaba en las apps que usabas antes y por qué decidiste hacer la tuya."
      },
      {
        "etiqueta": "PROCESO",
        "indice": "Proceso",
        "titulo": "Del MVP al producto",
        "pasos": [
          "MVP diseñado en Figma",
          "Design system propio",
          "Desarrollo en Angular y .NET",
          "Lanzamiento por invitación"
        ],
        "imagenes": [
          {
            "descripcion": "MVP: sistema de diseño y primeras pantallas",
            "src": "assets/projects/life-os/life-os-mvp.png",
            "ancho": 1536,
            "alto": 1024
          },
          {
            "descripcion": "Design system",
            "src": "assets/projects/life-os/life-os-design-system.png",
            "ancho": 1536,
            "alto": 481
          }
        ]
      },
      {
        "etiqueta": "SOLUCIÓN",
        "indice": "Solución",
        "titulo": "Una app en producción",
        "flujo": {
          "etiqueta": "STACK",
          "items": [
            "Angular",
            "ASP.NET Core · Render",
            "PostgreSQL · Neon"
          ]
        }
      },
      {
        "etiqueta": "RESULTADO",
        "indice": "Resultado",
        "titulo": "De la idea al uso real",
        "cifras": [
          {
            "valor": "En uso",
            "texto": "app.lifeos.com.ar",
            "destacado": true
          },
          {
            "valor": "~5",
            "texto": "personas usándola por invitación",
            "destacado": false
          },
          {
            "valor": "Full stack",
            "texto": "del diseño al deploy",
            "destacado": false
          }
        ]
      },
      {
        "etiqueta": "APRENDIZAJE",
        "indice": "Aprendizaje",
        "titulo": "Lo que me llevo",
        "pendiente": "Espacio para tu reflexión, en primera persona y en dos o tres oraciones. Por ejemplo: qué aprendiste de diseñar y programar tu propio producto."
      }
    ]
  },
  "folio": {
    "kicker": "PROYECTO INFORMÁTICO 2026 · UPSO",
    "titulo": "folio.",
    "lectura": "Lectura de 4 min",
    "bajada": "Portfolio de proyectos y desarrolladores. Diseñé la interfaz completa en Figma: 11 pantallas, sus estados y el sistema visual compartido.",
    "portada": "assets/projects/folio/folio-cover.webp",
    "portadaAncho": 2000,
    "portadaAlto": 1100,
    "portadaAlt": "Portada de folio.",
    "datos": [
      {
        "etiqueta": "ROL",
        "valor": "Diseño UX/UI completo · co-desarrollo del front"
      },
      {
        "etiqueta": "EQUIPO",
        "valor": "5 integrantes · Grupo 1"
      },
      {
        "etiqueta": "CONTEXTO",
        "valor": "Proyecto final · defensa en vivo"
      },
      {
        "etiqueta": "HERRAMIENTAS",
        "valor": "Figma · HTML, CSS y JS · Flask · MySQL"
      }
    ],
    "siguiente": "life-os",
    "secciones": [
      {
        "etiqueta": "OVERVIEW",
        "indice": "Overview",
        "titulo": "Portfolios que se entienden de un vistazo",
        "texto": "Cada desarrollador declara qué lenguajes y tecnologías maneja, con su nivel, y publica sus proyectos con su etapa, su stack y sus links. Cualquiera puede mirar sin cuenta."
      },
      {
        "etiqueta": "EL DESAFÍO",
        "indice": "Desafío",
        "titulo": "Una consigna con restricciones reales",
        "cita": "¿Cómo hago que un portfolio se entienda de un vistazo, sin fotos, y que cada uno pueda editar lo suyo sin perderse?",
        "pasos": [
          "Dos tipos de usuario: un visitante que mira sin cuenta y un dueño que administra solo lo suyo, en las mismas pantallas.",
          "JavaScript puro, sin framework: pantallas pensadas para que dos personas las construyan en paralelo.",
          "Un catálogo que no es nuestro: los lenguajes vienen de la API de la cátedra y pueden cambiar o no responder."
        ]
      },
      {
        "etiqueta": "PROCESO",
        "indice": "Proceso",
        "titulo": "De la consigna al sistema visual",
        "texto": "Diseñé primero los dos recorridos y después cada pantalla con sus estados. Cada frame del Figma lleva una nota con el endpoint que usa, para acordar el diseño con el backend antes de programar.",
        "flujo": {
          "etiqueta": "PÚBLICO",
          "items": [
            "Explorar",
            "Detalle de proyecto",
            "Portfolio público",
            "Copiar link"
          ]
        },
        "imagenes": [
          {
            "descripcion": "Mi portfolio, con sesión",
            "src": "assets/projects/folio/folio-mi-portfolio.png",
            "ancho": 1600,
            "alto": 1013
          },
          {
            "descripcion": "Estados y diálogos",
            "src": "assets/projects/folio/folio-estados.png",
            "ancho": 1600,
            "alto": 1378
          },
          {
            "descripcion": "Guía de estilo (styles.css)",
            "src": "assets/projects/folio/folio-guia-estilo.png",
            "ancho": 1600,
            "alto": 1667
          }
        ]
      },
      {
        "etiqueta": "DECISIONES",
        "indice": "Decisiones",
        "titulo": "Lo que hace que funcione",
        "pasos": [
          "Portadas de color en vez de fotos: el color y el símbolo del lenguaje principal hacen que la grilla se lea de un vistazo.",
          "El nivel, visible: básico, intermedio y avanzado como barras de tres segmentos, el mismo componente en todas las pantallas.",
          "Vista previa en vivo: al crear un proyecto, la tarjeta se arma al lado del formulario.",
          "Mismas pantallas, dos modos: con sesión aparecen las acciones de editar y eliminar."
        ],
        "imagenes": [
          {
            "descripcion": "Explorar, la puerta de entrada",
            "src": "assets/projects/folio/folio-explorar.png",
            "ancho": 1600,
            "alto": 2142
          },
          {
            "descripcion": "Detalle de proyecto",
            "src": "assets/projects/folio/folio-detalle.png",
            "ancho": 1600,
            "alto": 1910
          }
        ]
      },
      {
        "etiqueta": "RESULTADO",
        "indice": "Resultado",
        "titulo": "Defendido en vivo",
        "cifras": [
          {
            "valor": "11",
            "texto": "pantallas diseñadas, más sus estados y menús",
            "destacado": true
          },
          {
            "valor": "78",
            "texto": "tests de la API en Bruno, todos OK",
            "destacado": false
          },
          {
            "valor": "5",
            "texto": "integrantes en una defensa en vivo",
            "destacado": false
          }
        ]
      },
      {
        "etiqueta": "APRENDIZAJES",
        "indice": "Aprendizajes",
        "titulo": "Lo que me llevo",
        "pasos": [
          "Los estados también son el producto: diseñar el vacío, el 404 y la sesión vencida evitó que el visitante viera un error técnico en la demo.",
          "Diseñar para que otro construya: las notas con endpoints y los tokens compartidos hicieron que dos personas armaran el front sin chocar.",
          "Mostrar sin fotos: las portadas por lenguaje resolvieron la identidad visual de cada proyecto sin pedir imágenes al usuario."
        ]
      }
    ]
  }
};
