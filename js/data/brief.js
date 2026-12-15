/**
 * BRIEF PARA CLIENTES
 * Las preguntas del formulario de brief.html. Para agregar, sacar o cambiar
 * una pregunta, editá solo este archivo.
 * type: text | email | tel | textarea | choice (una opción) | multi (varias)
 */
export const brief = {
  kicker: 'Brief del proyecto',
  title: 'Contame sobre <em>tu proyecto</em>',
  intro: 'Con tus respuestas preparo una propuesta a medida. Lleva unos 5 minutos. Si alguna no la sabés, dejala en blanco y la vemos juntos.',
  sections: [
    {
      title: 'Sobre vos y tu negocio',
      fields: [
        { name: 'nombre', label: 'Tu nombre', type: 'text', required: true, autocomplete: 'name' },
        { name: 'email', label: 'Tu mail', type: 'email', required: true, autocomplete: 'email' },
        { name: 'whatsapp', label: 'WhatsApp', type: 'tel', autocomplete: 'tel', placeholder: 'Opcional' },
        { name: 'negocio', label: '¿Cómo se llama tu negocio y a qué se dedica?', type: 'textarea' },
        { name: 'clientes', label: '¿Quiénes son tus clientes?', type: 'textarea' },
        { name: 'links', label: '¿Tenés web o redes hoy? Pasá los links', type: 'text', placeholder: 'instagram.com/tunegocio' }
      ]
    },
    {
      title: 'El proyecto',
      fields: [
        { name: 'necesidad', label: '¿Qué necesitás?', type: 'multi', required: true,
          options: ['Una web nueva', 'Rediseñar mi web', 'Una app o sistema a medida', 'Solo diseño UX/UI', 'Otra cosa'] },
        { name: 'problema', label: '¿Qué problema querés resolver con esto?', type: 'textarea' },
        { name: 'accion', label: '¿Qué tiene que hacer una persona cuando entra?', type: 'text', placeholder: 'Escribirte, comprar, reservar un turno…' },
        { name: 'funciones', label: '¿Qué secciones o funciones imaginás?', type: 'textarea' },
        { name: 'contenido', label: '¿Tenés listos los textos, las fotos y el logo?', type: 'choice',
          options: ['Sí, todo', 'Una parte', 'Todavía no'] },
        { name: 'referencias', label: 'Pasame 2 o 3 webs o apps que te gusten, y por qué', type: 'textarea' }
      ]
    },
    {
      title: 'Parte técnica',
      fields: [
        { name: 'dominio', label: '¿Tenés dominio y hosting?', type: 'choice',
          options: ['Tengo los dos', 'Solo el dominio', 'Ninguno', 'No sé qué es'] },
        { name: 'conexiones', label: '¿Necesita conectarse con algo?', type: 'multi',
          options: ['WhatsApp', 'Mercado Pago', 'Turnos', 'Instagram', 'Una planilla', 'Nada por ahora'] },
        { name: 'actualiza', label: '¿Quién la va a actualizar después?', type: 'text' }
      ]
    },
    {
      title: 'Tiempos y presupuesto',
      fields: [
        { name: 'fecha', label: '¿Para cuándo te gustaría tenerlo?', type: 'text' },
        { name: 'limite', label: '¿Hay una fecha límite real?', type: 'text', placeholder: 'Un lanzamiento, una temporada…' },
        { name: 'presupuesto', label: '¿Qué presupuesto tenés pensado?', type: 'choice',
          options: ['Hasta $500.000', '$500.000 a $1.000.000', '$1.000.000 a $2.000.000', 'Más de $2.000.000', 'Estoy fuera de Argentina (USD)', 'Prefiero hablarlo'] }
      ]
    }
  ],
  done: {
    title: '¡Gracias! <em>Ya lo recibí.</em>',
    text: 'Te escribo dentro de las 48 horas hábiles para coordinar una charla corta.'
  }
};
