/**
 * Textos de interfaz (botones, etiquetas, ayudas, errores, éxito, vacío y aria).
 * Español de Colombia, trato de usted, como el sitio actual ("contáctenos", "envíenos").
 * No lleva datos de la empresa: cifras, nombres, correos y teléfonos llegan por parámetro
 * desde los módulos de contenido.
 *
 * Términos fijos: "cotizar" (acción principal), "correo" (no "email"), "línea" (cada una de
 * las 8 soluciones), "proyecto" (cada foto de galería), "caso" (solo Dettol por ahora).
 */
export const microcopy = {
  saltarAlContenido: "Saltar al contenido",

  nav: {
    region: "Navegación principal",
    logo: (empresa: string) => `${empresa}, ir al inicio`,
    nosotros: "Nosotros",
    soluciones: "Soluciones",
    casos: "Casos de éxito",
    blog: "Blog",
    contacto: "Contáctenos",
    abrirMenu: "Abrir menú",
    cerrarMenu: "Cerrar menú",
  },

  cta: {
    cotizar: "Cotizar proyecto",
    verSoluciones: "Ver soluciones",
    conocerEmpresa: "Conózcanos",
    verCompromiso: "Ver sostenibilidad y BIC",
    verCasos: "Ver casos de éxito",
    verLinea: (linea: string) => `Ver ${linea}`,
    leerArticulo: "Leer artículo",
    volverAlBlog: "Volver al blog",
    verVideo: "Ver el vídeo de la planta",
    abrirPdf: "Abrir PDF",
  },

  /** Rótulos de sección que no existen como texto en el sitio actual. */
  secciones: {
    proceso: "Cómo trabajamos",
    cifras: "En cifras",
    testimonios: "Testimonios",
    sostenibilidad: "Sostenibilidad y BIC",
    compromisos: "Ambiente, inclusión y comunidad",
    documentos: "Documentos",
    queHacemos: "¿Qué hacemos?",
    comoLoHacemos: "¿Cómo lo hacemos?",
    pasos: "Proceso",
    proyectos: "Proyectos",
    escribanos: "Escríbanos",
    sedes: "Sedes",
  },

  /** S06 en móvil: una palabra por paso. */
  proceso: {
    pestanas: ["Planear", "Crear", "Producir", "Instalar"],
    paso: (n: number, total: number) => `Paso ${n} de ${total}`,
  },

  /** Metadatos de las tarjetas de proyecto (S09, P08). */
  meta: {
    linea: "Línea",
    cliente: "Cliente",
  },

  carrusel: {
    region: "Casos de éxito y proyectos",
    rol: "carrusel",
    rolDiapositiva: "diapositiva",
    anterior: "Proyecto anterior",
    siguiente: "Proyecto siguiente",
    irA: (n: number, total: number) => `Ir al proyecto ${n} de ${total}`,
    posicion: (n: number, total: number) => `${n} de ${total}`,
  },

  marquee: {
    pausar: "Pausar el movimiento",
    reanudar: "Reanudar el movimiento",
  },

  /** P08: retícula filtrable con "Cargar más". */
  listado: {
    filtros: "Filtrar por línea",
    todas: "Todas",
    cargarMas: "Cargar más",
    mostrando: (visibles: number, total: number) => `Mostrando ${visibles} de ${total}`,
    sinProyectos: {
      titulo: "Esta línea aún no tiene proyectos publicados",
      texto: "Vea los proyectos de todas las líneas o cuéntenos qué necesita.",
      accion: "Ver todos los proyectos",
    },
    sinArticulos: {
      titulo: "No hay artículos en esta categoría",
      texto: "Lea las demás noticias del blog.",
      accion: "Ver todas las noticias",
    },
  },

  panel: {
    abrir: "Ver detalle",
    cerrar: "Cerrar panel",
  },

  enlaces: {
    pestanaNueva: "(se abre en una pestaña nueva)",
    pdf: "(PDF)",
  },

  sedes: {
    direccion: "Dirección",
    telefono: "Teléfono",
    comoLlegar: "Cómo llegar",
    comoLlegarAria: (ciudad: string) => `Cómo llegar a la sede de ${ciudad} en Google Maps`,
    llamarAria: (ciudad: string) => `Llamar a la sede de ${ciudad}`,
  },

  escribanos: {
    correo: "Correo",
    whatsapp: "WhatsApp",
    pqrs: "PQRS",
    trabajo: "Trabaje con nosotros",
  },

  footer: {
    empresa: "Empresa",
    soluciones: "Soluciones",
    contacto: "Contacto",
    siganos: "Síganos",
    legales: "Legales",
    politicaDatos: "Política de tratamiento de datos",
    derechos: (anio: number, empresa: string) => `© ${anio} ${empresa}`,
    redAria: (red: string, empresa: string) => `${red} de ${empresa}`,
  },

  newsletter: {
    titulo: "Reciba noticias de interés",
    etiqueta: "Correo electrónico",
    placeholder: "Su correo",
    boton: "Suscribirme",
    enviando: "Enviando…",
    exito: "Listo. Le enviaremos las novedades a ese correo.",
    errorCorreo: "Revise el correo: le falta la @ o el dominio.",
    errorEnvio: "No pudimos registrar su correo. Intente de nuevo en unos minutos.",
  },

  /** P10. Los mensajes de error los usa `validateContact` (Task 11). */
  formulario: {
    notaObligatorios: "Los campos con * son obligatorios.",
    obligatorio: "obligatorio",
    campos: {
      nombre: { etiqueta: "Nombre", placeholder: "Nombre y apellido" },
      correo: {
        etiqueta: "Correo",
        placeholder: "Su correo",
        ayuda: "Le respondemos a este correo.",
      },
      telefono: {
        etiqueta: "Teléfono",
        placeholder: "Celular o fijo",
        ayuda: "Si está fuera de Colombia, incluya el indicativo del país.",
      },
      empresa: { etiqueta: "Empresa", placeholder: "Nombre de su empresa" },
      linea: {
        etiqueta: "Línea de interés",
        placeholder: "Seleccione una línea",
        noSe: "Aún no lo sé",
      },
      mensaje: {
        etiqueta: "Mensaje",
        placeholder: "Cuéntenos qué necesita: producto, cantidades y fecha de entrega.",
      },
      autorizaDatos: {
        // Etiqueta provisional: IG aprueba el texto final (legales.politicaDatos.autorizacion).
        antesDelEnlace: "Autorizo el tratamiento de mis datos personales según la",
        enlace: "Política de tratamiento de datos",
        despuesDelEnlace: ".",
      },
      /** Campo trampa: oculto a la vista y a los lectores de pantalla. */
      website: { etiqueta: "Deje este campo vacío" },
    },
    enviar: "Enviar mensaje",
    enviando: "Enviando…",
    errores: {
      resumen: (n: number) =>
        n === 1 ? "Revise el campo marcado para continuar." : `Revise los ${n} campos marcados para continuar.`,
      nombre: "Escriba su nombre.",
      correoVacio: "Escriba su correo.",
      correoInvalido: "Revise el correo: le falta la @ o el dominio.",
      telefonoVacio: "Escriba un teléfono de contacto.",
      telefonoInvalido: "Revise el teléfono: escriba solo números, espacios y el signo +.",
      linea: "Seleccione una línea de la lista.",
      mensajeLargo: (max: number) => `El mensaje supera los ${max} caracteres. Resúmalo un poco.`,
      autorizaDatos: "Para enviar el mensaje, autorice el tratamiento de sus datos.",
    },
    exito: {
      titulo: "Mensaje enviado",
      texto: "Gracias por escribirnos. Nuestro equipo le responderá a su correo.",
      otro: "Enviar otro mensaje",
    },
    errorRed: {
      titulo: "No pudimos enviar su mensaje",
      texto: "Revise su conexión a internet e intente de nuevo. Lo que escribió sigue en el formulario.",
      reintentar: "Intentar de nuevo",
    },
    errorServidor: {
      titulo: "No pudimos enviar su mensaje",
      texto: "Tuvimos un problema de nuestro lado. Intente de nuevo en unos minutos o escríbanos por correo.",
    },
    /** D5: la API responde 503 `not_configured`; se ofrece el mismo mensaje por correo. */
    noConfigurado: {
      titulo: "El formulario no está disponible por ahora",
      texto: "Envíenos su mensaje por correo: se abrirá con el asunto y lo que escribió.",
      boton: "Escribir por correo",
      asunto: "Solicitud de cotización desde el sitio web",
    },
  },

  legales: {
    politicaDatos: {
      titulo: "Política de tratamiento de datos",
      texto: "Consulte el documento completo en PDF.",
    },
  },

  noEncontrada: {
    titulo: "No encontramos esta página",
    texto: "Puede que la dirección haya cambiado. Vuelva al inicio o revise nuestras soluciones.",
    inicio: "Ir al inicio",
  },

  /** Marca de contenido faltante, solo con VITE_SHOW_PENDING=1. */
  pendiente: "PENDIENTE",
};
