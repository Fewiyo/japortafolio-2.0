/* =============================================================
   data.js — EDITA SOLO ESTE ARCHIVO PARA CAMBIAR EL CONTENIDO
   Todo el sitio (inicio, proyectos, historia) se genera desde aquí.
   ============================================================= */

const SITE = {
  /* ---------- Identidad ---------- */
  nombre: "Vicente Cáceres Farías",
  rol: "Diseñador industrial · Experiencias de aprendizaje",
  email: "vicentecfarias@gmail.com",

  /* WhatsApp: todos los botones de contacto abren el chat con este
     mensaje ya escrito. El numero va sin "+" ni espacios. */
  whatsapp: "56988291250",
  whatsappMensaje: "Hola Vicente, vi tu portafolio y tengo un proyecto que me gustaría conversar contigo. ¿Podemos coordinar una conversación?",

  /* Titular del inicio. El texto entre <em> queda en gris. */
  titular:
    "Hola, soy Vicente, diseñador industrial experto en <em>diseño de experiencias de aprendizaje, laboratorios maker y STEAM</em>.",

  /* Frase corta bajo el botón */
  bajada:
    "8 años entre docencia, diseño de servicios y fabricación digital. Capacito equipos docentes y asesoro a instituciones en innovación STEAM y maker.",

  cta: "Conversemos tu proyecto",

  /* ---------- Actualmente ----------
     Lo que hago hoy, bajo el titular del inicio. Se actualiza a mano
     cuando cambia un cargo o termina un programa. */
  actualmente: [
    { area: "Dirección I+D+i", texto: "Director de Investigación, Desarrollo e Innovación en Ideo Maker" },
    { area: "Posgrado", texto: "Magíster en Ciencias del Diseño, Universidad Adolfo Ibáñez" },
    { area: "Formación", texto: "Ciencia de Datos en Desafío Latam" }
  ],

  /* ---------- Organizaciones ----------
     Son los filtros principales del catálogo. Al elegir una, bajo los
     filtros aparece su presentación, sus enlaces y mi cargo ahí.
     id: tambien es la direccion para compartir (japortafolio.com/#ideo-maker).
     Cada tarjeta cae en una sola: los proyectos por su "estudio" u "org",
     los cursos en penta-uc y las aplicaciones en propios. */
  organizaciones: [
    {
      id: "ideo-maker",
      nombre: "Ideo Maker",
      texto: "Empresa de innovación social dedicada al diseño e implementación de experiencias educativas basadas en tecnología, innovación y cultura maker. Desarrolla programas educativos, laboratorios de fabricación digital, aulas maker y recursos pedagógicos que integran la robótica, la programación, la electrónica y la fabricación digital a comunidades educativas, promoviendo el aprendizaje práctico, la experimentación y la resolución creativa de desafíos.",
      enlaces: [
        { texto: "ideomaker.cl", url: "https://www.ideomaker.cl" },
        { texto: "LinkedIn", url: "https://cl.linkedin.com/company/ideo-maker" },
        { texto: "Instagram", url: "https://www.instagram.com/ideo.maker/" },
        { texto: "YouTube", url: "https://www.youtube.com/@ideomaker4274" }
      ],
      cargo: "Director de Investigación, Desarrollo e Innovación",
      fechas: "2022 – hoy"
    },
    {
      id: "penta-uc",
      nombre: "PENTA UC",
      texto: "Programa de la Pontificia Universidad Católica de Chile para estudiantes con talento académico, de 6º básico a IV medio, creado en 2001. Desde enero de 2025 forma parte de la Academia de Desarrollo de Talentos UC Rolando Chuaqui, junto al programa CREA UC.",
      enlaces: [
        { texto: "academiadetalentos.uc.cl", url: "https://academiadetalentos.uc.cl/" }
      ],
      cargo: "Profesor titular y creador de siete cursos",
      fechas: "2022 – 2025"
    },
    {
      id: "faad-udp",
      nombre: "FAAD UDP",
      texto: "La Facultad de Arquitectura, Arte y Diseño de la Universidad Diego Portales es parte de un campus-ciudad abierto en el centro de Santiago. Con más de 1.200 estudiantes, impulsa la interdisciplina, la diversidad y la producción de conocimiento que impacta en la ciudad y la sociedad.",
      enlaces: [
        { texto: "faad.udp.cl", url: "https://faad.udp.cl/" },
        { texto: "Escuela de Diseño", url: "https://diseno.udp.cl/" },
        { texto: "Instagram", url: "https://www.instagram.com/faad_udp/" }
      ],
      cargo: "Estudiante de Diseño Industrial, titulado con distinción",
      fechas: "2015 – 2021"
    },
    {
      id: "magister-uai",
      nombre: "Magíster UAI",
      texto: "Magíster en Ciencias del Diseño de la Universidad Adolfo Ibáñez, que curso desde agosto de 2026. Acá están las entregas de los cursos del programa.",
      enlaces: [
        { texto: "uai.cl", url: "https://www.uai.cl/" }
      ],
      cargo: "Estudiante del Magíster en Ciencias del Diseño",
      fechas: "Desde agosto de 2026"
    },
    {
      id: "converso",
      nombre: "Converso",
      texto: "Agencia de comunicaciones que trabajaba como equipo externo para el Ministerio de Salud.",
      enlaces: [],
      cargo: "Jefe de Diseño",
      fechas: "Segundo semestre de 2021"
    },
    {
      id: "propios",
      nombre: "Proyectos propios",
      texto: "Aplicaciones y plataformas que construyo con IA a partir de un problema concreto: entrenamiento, salud mental, tareas del hogar, compras públicas o la búsqueda de un posgrado.",
      enlaces: [
        { texto: "LinkedIn", url: "https://www.linkedin.com/in/vicente-caceres-farias" },
        { texto: "GitHub", url: "https://github.com/Fewiyo" }
      ],
      cargo: "",
      fechas: ""
    }
  ],

  /* ---------- Blog ----------
     Pestana del menu que apunta a la otra plataforma.
     Pega la URL aqui cuando la tengas y el enlace se activa solo
     (se abre en una pestana nueva). Mientras este vacia, la pestana
     aparece atenuada y no lleva a ninguna parte. */
  blog: {
    texto: "Blog",
    url: "https://proyectoja.cl/"
  },

  /* ---------- Analítica ----------
     GoatCounter: sin cookies, sin banner de consentimiento, gratis.
     Pega aquí el código del sitio (lo que va antes de ".goatcounter.com")
     y el script se activa solo en las 31 páginas. Mientras esté vacío,
     no se agrega nada. */
  analitica: {
    codigo: "vicentecaceresfarias"
  },

  /* ---------- Encabezados de seccion ----------
     Cada seccion abre con una etiqueta chica y un titulo grande.
     El campo "intro" es opcional: si lo dejas en "" no se muestra. */
  secciones: {
    /* El catálogo reúne proyectos y cursos en una sola grilla,
       ordenada del año más reciente al más antiguo. */
    catalogo: {
      eyebrow: "01 / Catálogo",
      titulo: "Proyectos, cursos y aplicaciones.",
      intro: "Cursos para PENTA UC, aplicaciones hechas con IA y proyectos de Ideo Maker en que participé como parte de su equipo, del más reciente al más antiguo."
    },
    /* El blog reúne mis proyectos maker abiertos: se pueden copiar y
       adaptar, con la licencia a la vista en cada uno. */
    blog: {
      eyebrow: "Blog",
      titulo: "Proyectos maker abiertos.",
      intro: "Proyectos propios que armo, grabo y comparto para que cualquiera los copie y los mejore. Cada uno indica su licencia.",
      construccion: "Las fichas con la etiqueta Ejemplo son de muestra, para ver cómo se verán los proyectos reales cuando los suba.",
      licenciaTitulo: "Licencias: qué puedes hacer con estos proyectos",
      licenciaIntro: "Todo lo que publico aquí es abierto. Puedes copiarlo, compartirlo y adaptarlo, incluso en tu trabajo o en clases. A cambio te pido una sola cosa: que me menciones. Cada proyecto indica qué licencia usa y se resume así.",
      licenciaEjemplo: "Cómo mencionarme: «Nombre del proyecto» de Vicente Cáceres Farías, japortafolio.com, licencia CC BY 4.0."
    },
    servicios: {
      eyebrow: "02 / Servicios",
      titulo: "Charlas, clases, asesoría y capacitación en innovación STEAM, maker y metodologías de diseño.",
      intro: ""
    }
  },

  /* ---------- Redes / enlaces ---------- */
  redes: [
    { nombre: "LinkedIn",  url: "https://www.linkedin.com/in/vicente-caceres-farias" },
    { nombre: "Instagram", url: "https://www.instagram.com/proyectoja.cl/" },
    { nombre: "GitHub",    url: "https://github.com/Fewiyo" },
    { nombre: "Behance",   url: "https://behance.net/vcntja" }
  ],

  /* ---------- Curriculum ----------
     Aparecen como tarjetas al final de cada pagina (id="cv"). */
  cv: [
    { titulo: "CV completo",    detalle: "Todo en detalle · 3 págs.",url: "assets/files/cv-vicente-caceres-completo.pdf" },
    { titulo: "CV profesional", detalle: "Proyectos · 2 págs.",url: "assets/files/cv-vicente-caceres-profesional.pdf" },
    { titulo: "CV académico",   detalle: "Formación y docencia · 2 págs.",url: "assets/files/cv-vicente-caceres-academico.pdf" }
  ],

  /* ---------- Descargas ----------
     Van junto al boton de contacto. El que tenga la url vacia no se
     muestra, asi que no queda ningun enlace roto: sube el archivo a
     assets/files/ y pega el nombre aqui para que aparezca solo. */
  descargas: [
    { nombre: "Descargar portafolio", url: "" }
  ],

  /* ---------- Servicios ---------- */
  servicios: [
    {
      titulo: "Charlas y conferencias",
      texto:
        "Charlas sobre la cultura maker en Chile, sobre cómo se unen la educación y la tecnología a través del diseño, y sobre inteligencia artificial aplicada a la creación de proyectos maker. Para congresos, colegios, universidades y equipos."
    },
    {
      titulo: "Docencia en educación superior",
      texto:
        "Clases y talleres de prototipado, fabricación digital, innovación y metodologías de diseño en universidades e institutos, desde una sesión invitada hasta una asignatura completa."
    },
    {
      titulo: "Consultoría en innovación STEAM y maker",
      texto:
        "Acompaño a colegios, liceos y fundaciones a planificar y aprovechar un laboratorio maker: diagnóstico, uso pedagógico del espacio, selección de tecnologías, protocolos de seguridad y plan de uso."
    },
    {
      titulo: "Capacitación docente",
      texto:
        "Formación práctica en fabricación digital, robótica educativa, programación y realidad virtual, con sesiones presenciales y bitácoras, para que el equipo docente use el laboratorio sin depender de nadie."
    },
    {
      titulo: "Metodologías ágiles y de diseño",
      texto:
        "Talleres y facilitación en design thinking, co-diseño y metodologías ágiles, para equipos que necesitan pasar de la idea al prototipo, y de ahí a un proyecto que avanza por ciclos."
    },
    {
      titulo: "Programas y kits educativos",
      texto:
        "Cursos, talleres y kits educativos diseñados con design thinking, con prototipos hechos en impresión 3D, corte láser y electrónica, listos para usar en el aula."
    },
    {
      titulo: "Diseño de servicios",
      texto:
        "Mapeo de experiencia, arquitectura de la propuesta y modelos de gestión. Aterrizo procesos complejos en servicios que una institución puede operar de verdad."
    },
    {
      titulo: "Aplicaciones y plataformas web",
      texto:
        "Herramientas digitales a partir de un problema concreto: acompañamiento en salud mental, entrenamiento, tareas del hogar o la búsqueda de un postgrado. Diez proyectos construidos con IA, del prototipo a algo que se usa todos los días."
    },
    {
      titulo: "Diseño editorial y de información",
      texto:
        "Publicaciones, guías, instructivos e infografías que hacen legible un contenido técnico. Del manual de un kit a un plan nacional de salud impreso."
    },
    {
      titulo: "Fotografía",
      texto:
        "Registro de proyectos, procesos y actividades, para informes, prensa y portafolio. He fotografiado para la CEPAL y la Organización Panamericana de la Salud."
    }
  ],

  /* ---------- Proyectos ----------
     id: se usa en la URL → proyecto.html?id=salas-maker
     img: portada de la tarjeta del catálogo.
     bloques: el caso de estudio, de arriba a abajo.
              tipo: "texto" | "imagen" | "cita" | "lista"
     ---------------------------------------------------------- */
  proyectos: [
    {
      id: "tecno-cultivo",
      titulo: "Tecno-cultivo",
      estudio: "Ideo Maker",
      cliente: "para Fundación Mustakis",
      participacion: "Diseño de la experiencia y de la garra robótica",
      anio: "2023",
      tags: ["Diseño de producto", "Fabricación digital", "Impresión 3D", "Educación"],
      resumen:
        "Una experiencia sobre cultivo y tecnología para KAOS, de Fundación Mustakis, construida alrededor de un brazo con tres herramientas intercambiables.",
      img: "assets/img/proyectos/tecno-cultivo/02-garra-tierra.jpg",
      bloques: [
        { tipo: "texto", valor: "Tecno-cultivo es una experiencia educativa sobre cultivo y tecnología que Ideo Maker desarrolló para KAOS, el espacio creativo de la Fundación Mustakis. Los participantes recorren cuatro mesas y en cada una hacen una tarea del cultivo de la papa con un brazo mecánico: excavar la tierra, removerla, sembrar y regar." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Diseño de la experiencia inicial, junto a Elvis Andrade", "Diseño de la garra robótica", "Fabricación con impresión 3D y corte láser", "Ayudante en algunos talleres"] },
        { tipo: "lista", titulo: "Equipo Ideo Maker", valor: ["Vicente Cáceres", "Elvis Andrade", "Patricia Ramírez", "Sebastián Higuera", "Javiera Matus"] },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/01-garra-papa.jpg", pie: "La garra, sosteniendo una papa." },
        { tipo: "texto", titulo: "Un brazo, tres herramientas", valor: "El centro de la experiencia es un solo brazo al que se le cambia la herramienta según la tarea: una pala para la tierra, una garra para tomar y sembrar las papas, y un gotero para regar. La garra es la pieza mecánicamente más compleja del conjunto." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/08-render-garra.jpg", pie: "La garra, en el modelo 3D." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/09-render-brazo-completo.jpg", pie: "El brazo completo con la garra." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/10-render-gotero.jpg", pie: "El mismo brazo con el gotero." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/11-render-pala.jpg", pie: "Y con la pala." },
        { tipo: "texto", titulo: "La experiencia", valor: "La referencia fue Overcooked, el videojuego en que un equipo cocina repartiéndose estaciones. Aquí las estaciones son las cuatro mesas del cultivo. Cada mesa tiene seis brazos, uno de cada color, y al final del recorrido están los maceteros, ordenados por los mismos colores." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/07-esquema.jpg", pie: "El recorrido: cuatro mesas, una tarea del cultivo en cada una." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/03-garras-en-mesa.jpg", pie: "Los brazos, fijados a la mesa con prensas, antes de la actividad." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/04-espacio-kaos.jpg", pie: "El Espacio KAOS, montado para Tecno-cultivo." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/05-garra-y-tierra.jpg", pie: "El brazo con la pala, llevando tierra hasta un vaso." },
        { tipo: "imagen", valor: "assets/img/proyectos/tecno-cultivo/06-operando-la-garra.jpg", pie: "El gotero en uso: se acciona con una jeringa." },
        { tipo: "texto", titulo: "Cómo fue cambiando", valor: "El primer diseño lo hicimos con Elvis Andrade. Después lo mejoraron Patricia Ramírez y Sebastián Higuera, y se siguió afinando en los propios talleres, que dictaron Patricia Ramírez y Javiera Matus. Yo estuve como ayudante en algunos de ellos." }
      ]
    },
    {
      id: "aula-impulsa-maria-elena",
      titulo: "Liceo H.C. T.P. María Elena",
      estudio: "Ideo Maker",
      cliente: "para Fundación Chile",
      participacion: "Diseño del espacio, modelo 3D, habilitación y capacitación docente",
      anio: "2025",
      tags: ["FabLab", "Diseño de espacios", "Capacitación docente", "Modelado 3D", "Educación"],
      resumen:
        "Aula Impulsa 4.0 para el liceo técnico-profesional de María Elena: diseñada junto a su comunidad, habilitada en terreno e inaugurada en septiembre de 2025.",
      img: "assets/img/proyectos/aula-impulsa-maria-elena/00-portada.jpg",
      img_credito: "Alianza CCM-Eleva",
      bloques: [
        { tipo: "texto", valor: "Un Aula Impulsa para el Liceo H.C. T.P. María Elena, en la región de Antofagasta. Impulsa 4.0 es un programa de Fundación Chile que financian Antofagasta Minerals, BHP, Codelco, Novandino Litio y SQM, y que busca acercar a estudiantes y docentes a cuatro tecnologías de la industria 4.0: robótica, realidad virtual y aumentada, programación y prototipado. Ideo Maker ejecutó el proyecto completo, desde el diseño participativo hasta la capacitación de los docentes, en paralelo con el aula del Liceo Bicentenario Agropecuario Likan Antai, en San Pedro de Atacama." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Diseño del espacio y modelo 3D en Unreal Engine", "Presupuestos, carta Gantt y logística", "Habilitación en terreno: armado e instalación del mobiliario", "Capacitación docente en las cuatro tecnologías"] },
        { tipo: "lista", titulo: "Equipo Ideo Maker", valor: ["Sebastián Higuera", "Patricia Ramírez", "Vicente Cáceres", "Nelson Mora", "Javiera Matus", "Diego López"] },
        { tipo: "texto", titulo: "El co-diseño", valor: "La primera etapa fue en terreno, en abril de 2025: una entrevista con el equipo directivo, una feria maker con encuesta a los estudiantes, un focus group con docentes y un levantamiento técnico de la sala. Lo que salió de ahí definió la distribución del espacio, las tecnologías que se compraron y las obras que había que hacer antes de instalar nada." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/01-render-interior.jpg", pie: "El aula, modelada en Unreal Engine antes de construirse." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/02-render-patio.jpg", pie: "El patio, en el modelo." },
        { tipo: "texto", titulo: "La habilitación", valor: "La sala no estaba lista para recibir tecnología. La red eléctrica tenía pocos puntos y ninguna distribución bajo las mesas, no había climatización y el mobiliario estaba empotrado, así que no se podía reorganizar por estaciones. Por eso el proyecto sumó electricidad, climatización y pintura interior y exterior a la compra de equipos y mobiliario. La sala se pintó con la paleta de Ideo Maker." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/10-sala.jpg", pie: "El aula terminada, con las zonas de realidad virtual, electrónica e impresión 3D.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/11-sala-completa.jpg", pie: "Robótica y pañol al fondo.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/12-herramientas.jpg", pie: "El muro de herramientas.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/13-sala-mesas.jpg", pie: "Las mesas de trabajo.", credito: "Alianza CCM-Eleva" },
        { tipo: "texto", titulo: "La capacitación docente", valor: "Entre octubre y noviembre de 2025 se capacitó al equipo docente en fabricación digital, realidad virtual, programación y robótica educativa. Cada tecnología tuvo dos sesiones presenciales, una actividad asincrónica y una bitácora donde cada docente registró sus prototipos. El orden de los módulos lo pusieron los propios docentes durante el co-diseño, partiendo por lo que podían usar al día siguiente." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/18-capacitacion-robotica.jpg", pie: "Robótica educativa con MK-BOT, el kit de Ideo Maker." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/18-capacitacion-prototipo.jpg", pie: "Una docente trabajando con el kit de domótica." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/19-capacitacion-programacion.jpg", pie: "La sesión de programación." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/19-capacitacion-realidad-virtual.jpg", pie: "La sesión de realidad virtual." },
        { tipo: "texto", valor: "El aula se inauguró el 2 de septiembre de 2025 y quedó con garantía, mantención y acompañamiento técnico y pedagógico hasta agosto de 2026." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/20-equipo-habilitador.jpg", pie: "El equipo habilitador del modelo Aulas Impulsa, en la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/21-corte-de-cinta.jpg", pie: "El corte de cinta.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-maria-elena/22-reconocimiento.jpg", pie: "La entrega del galardón del Aula Impulsa 4.0.", credito: "Alianza CCM-Eleva" },
        { tipo: "enlaces", titulo: "En la prensa", valor: [
          { texto: "Álbum de fotos de la inauguración", fuente: "Alianza CCM-Eleva · Flickr", url: "https://www.flickr.com/photos/alianza-ccm-eleva/albums/72177720328670393/" },
          { texto: "Minería unida por la educación: cuatro compañías inauguran aulas tecnológicas de enseñanza STEM", fuente: "Portal Minero · 2 de septiembre de 2025", url: "https://www.portalminero.com/mineria-unida-por-la-educacion-cuatro-companias-inauguran-aulas-tecnologicas-de-ensenanza-stem-para-jovenes" }
        ] },
      ]
    },
    {
      id: "aula-maker-copiapo",
      titulo: "Liceo Fernando Ariztía Ruiz de Paipote",
      estudio: "Ideo Maker",
      cliente: "para Fundación Chile",
      participacion: "Habilitación en terreno y capacitación docente",
      anio: "2026",
      tags: ["FabLab", "Diseño de espacios", "Capacitación docente", "Modelado 3D", "Educación"],
      resumen:
        "Un Aula Maker STEM para el liceo técnico-profesional más grande de la región de Atacama: de taller de artes deteriorado a aula de fabricación digital, robótica y realidad virtual.",
      img: "assets/img/proyectos/aula-maker-copiapo/17-sala-terminada.jpg",
      bloques: [
        { tipo: "texto", valor: "Un Aula Maker STEM para el Liceo Fernando Ariztía Ruiz, en Paipote, Copiapó, el liceo técnico-profesional más grande de la región de Atacama, con más de 1.500 estudiantes. Es parte de MakerSTEM, un proyecto de Fundación Chile con Assist International y la Fundación Caterpillar, que se lanzó en abril de 2026. Ideo Maker ejecutó el aula completa, desde el levantamiento y el co-diseño hasta la capacitación de los docentes." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Presupuestos, carta Gantt y logística", "Habilitación en terreno: armado e instalación del mobiliario", "Capacitación docente en las tecnologías del aula", "Redacción de los informes del proyecto"] },
        { tipo: "lista", titulo: "Equipo Ideo Maker", valor: ["Sebastián Higuera", "Patricia Ramírez", "Vicente Cáceres", "Elvis Andrade", "Nelson Mora", "Julio Higuera", "Diego López"] },
        { tipo: "texto", titulo: "El punto de partida", valor: "La sala asignada era un antiguo taller de artes, en avanzado estado de deterioro: el suelo en malas condiciones y tanto mobiliario acumulado que no se podía recorrer entera para medirla. A favor tenía superficie, estructura sólida, luz natural, conexiones eléctricas y salida directa a un patio." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/01-antes.jpg", pie: "La sala asignada, un antiguo taller de artes, antes de intervenir." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/02-antes-mesones.jpg", pie: "Los mesones y el mobiliario acumulado, durante el levantamiento." },
        { tipo: "texto", titulo: "El co-diseño", valor: "El diseño partió de una entrevista con el equipo directivo, una feria maker con encuesta a estudiantes y un focus group con docentes. De ahí salió la zonificación: mesas modulares de trabajo colaborativo al centro, zonas diferenciadas por tecnología y el patio como zona de pruebas para robótica móvil y de espera mientras corren la impresión 3D o el corte láser." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/03-focus-docentes.jpg", pie: "El focus group con docentes." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/04-planta.jpg", pie: "La planta del aula en el modelo, con sus zonas." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/05-render-mesas.jpg", pie: "Las mesas de trabajo colaborativo, en el modelo." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/06-render-laser.jpg", pie: "La zona de corte láser, en el modelo." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/07-render-realidad-virtual.jpg", pie: "La zona de realidad virtual, en el modelo." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/08-render-panol.jpg", pie: "El pañol, en el modelo." },
        { tipo: "texto", titulo: "La habilitación", valor: "El proyecto sumó obras de infraestructura, instalación eléctrica, muros, pavimento, señalética y seguridad a la instalación del mobiliario y los equipos. El recinto quedó con las zonas de trabajo diferenciadas, la circulación ordenada y listo para empezar la capacitación docente. El propio liceo, junto a sus estudiantes, recuperó el patio contiguo." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/09-llegada-camion.jpg", pie: "La llegada del mobiliario y el equipamiento." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/10-equipamiento.jpg", pie: "El equipamiento, recién recibido." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/11-pintura.jpg", pie: "La sala pintada con la paleta del aula." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/12-pantalla.jpg", pie: "Instalación de la pantalla interactiva." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/13-laser.jpg", pie: "La cortadora láser, con su ficha de uso." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/14-senaletica.jpg", pie: "Señalética de seguridad junto al acceso." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/15-impresoras-3d.jpg", pie: "La zona de impresión 3D." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/16-sala.jpg", pie: "La sala habilitada." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/17-sala-terminada.jpg", pie: "El aula terminada." },
        { tipo: "texto", titulo: "El lanzamiento", valor: "MakerSTEM se lanzó en abril de 2026 con autoridades regionales, Fundación Chile, Assist International y la Fundación Caterpillar." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/20-lanzamiento.jpg", pie: "Autoridades en el lanzamiento de MakerSTEM.", credito: "Reporte Minero" },
        { tipo: "texto", titulo: "La inauguración", valor: "El aula, la primera Aula MakerSTEM de la región, se inauguró el 1 de septiembre de 2026 con autoridades regionales, el ecosistema educativo y el sector productivo. Son más de 100 m² remodelados, con robótica, prototipado, programación y realidad aumentada, y seguirá con acompañamiento pedagógico y formación docente." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-maker-copiapo/21-inauguracion-realidad-virtual.jpg", pie: "Probando la realidad virtual el día de la inauguración, junto a la ficha de uso del aula.", credito: "Fundación Chile" },
        { tipo: "enlaces", titulo: "En la prensa", valor: [
          { texto: "Atacama inaugura su primera Aula MakerSTEM para fortalecer la educación técnico-profesional", fuente: "Fundación Chile · nota oficial · 22 de septiembre de 2026", url: "https://fch.cl/noticias/atacama-inaugura-su-primera-aula-makerstem-para-fortalecer-la-educacion-tecnico-profesional/" },
          { texto: "Inauguración del Aula MakerSTEM en Paipote", fuente: "Fundación Chile · Instagram · septiembre de 2026", url: "https://www.instagram.com/p/Ddj3sxMHGva/" },
          { texto: "Inauguración de la nueva Aula MakerSTEM", fuente: "Miguel Vargas, gobernador regional de Atacama · Instagram · 1 de septiembre de 2026", url: "https://www.instagram.com/reels/Dcwcs86JT6D/" },
          { texto: "MakerSTEM: Fundación Chile impulsa educación STEM en Atacama", fuente: "Reporte Minero · 30 de junio de 2026", url: "https://www.reporteminero.cl/noticia/noticias/2026/06/makerstem-educacion-atacama-paipote-industria-4-0" },
          { texto: "Proyecto MakerSTEM impulsa la futura fuerza laboral de Atacama", fuente: "Guía Minera · 2 de julio de 2026", url: "https://www.guiaminera.cl/proyecto-makerstem-impulsa-la-futura-fuerza-laboral-de-atacama-con-innovadora-aula-con-tecnologias-aplicadas-en-paipote/" }
        ] }
      ]
    },
    {
      id: "aula-impulsa-taltal",
      titulo: "Liceo José Miguel Quiroz de Taltal",
      estudio: "Ideo Maker",
      cliente: "para Fundación Chile",
      participacion: "Habilitación en terreno y capacitación docente",
      anio: "2026",
      tags: ["FabLab", "Diseño de espacios", "Capacitación docente", "Modelado 3D", "Educación"],
      resumen:
        "Aula Impulsa 4.0 para el liceo técnico-profesional de Taltal: diseñada y recorrida en 3D, habilitada en terreno e inaugurada en junio de 2026.",
      img: "assets/img/proyectos/aula-impulsa-taltal/21-en-el-aula.jpg",
      img_credito: "Alianza CCM-Eleva",
      bloques: [
        { tipo: "texto", valor: "Un Aula Impulsa para el Liceo Técnico-Profesional José Miguel Quiroz, en Taltal. Impulsa 4.0 es un programa de Fundación Chile que financian Antofagasta Minerals, BHP, Codelco, Novandino Litio y SQM, y que busca acercar a estudiantes y docentes a cuatro tecnologías de la industria 4.0: robótica, realidad virtual y aumentada, programación y prototipado. Ideo Maker ejecutó el proyecto completo, desde el diseño hasta la capacitación de los docentes, en paralelo con el aula del Liceo B-10 Minero América de Calama." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Presupuestos, carta Gantt y logística", "Habilitación en terreno: armado e instalación del mobiliario", "Capacitación docente en las cuatro tecnologías"] },
        { tipo: "lista", titulo: "Equipo Ideo Maker", valor: ["Sebastián Higuera", "Patricia Ramírez", "Vicente Cáceres", "Nelson Mora", "Javiera Matus", "Diego López", "Elvis Andrade", "Lesly Maldonado"] },
        { tipo: "texto", titulo: "El espacio", valor: "La sala asignada está en el sector central del liceo, con acceso directo desde el pasillo principal, y mide cerca de 5,8 por 7,3 metros. El diseño reparte esa superficie en zonas de trabajo, una por tecnología, y deja el centro para mesas de trabajo colaborativo. La propuesta buscó que el aula conversara con Taltal, su borde costero, la pesca y su patrimonio, para que los proyectos de los estudiantes partieran de su propia comunidad." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/05-planta.jpg", pie: "La planta del aula, con sus zonas de trabajo." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/06-acceso.jpg", pie: "El acceso al aula, en el modelo." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/01-muro-panol.jpg", pie: "El muro del pañol, el router CNC, la robótica y la codificación." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/02-muro-fabricacion.jpg", pie: "El muro de impresión 3D y fabricación digital." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/03-muro-laser.jpg", pie: "El muro de corte láser." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/04-muro-realidad-virtual.jpg", pie: "La zona de realidad virtual y la señalética de seguridad." },
        { tipo: "texto", titulo: "La inauguración", valor: "El aula se inauguró a comienzos de junio de 2026, junto con la del Liceo Minero América de Calama. Se diseñó en un proceso de co-diseño con la comunidad del liceo y se suma a la red de aulas que ya funcionan en Likan Antai y María Elena." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/20-ceremonia.jpg", pie: "Autoridades, docentes y equipos al cierre de la ceremonia.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/21-en-el-aula.jpg", pie: "En el aula, durante la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/22-recorrido.jpg", pie: "El recorrido por el aula, junto al muro del router CNC.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/23-discurso.jpg", pie: "Uno de los discursos de la ceremonia.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/24-discurso.jpg", pie: "Otro de los discursos.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/25-comunidad.jpg", pie: "La comunidad del liceo, el día de la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-taltal/26-estudiantes.jpg", pie: "Estudiantes durante la jornada.", credito: "Alianza CCM-Eleva" },
        { tipo: "enlaces", titulo: "En la prensa", valor: [
          { texto: "Álbum de fotos de la inauguración", fuente: "Alianza CCM-Eleva · Flickr", url: "https://www.flickr.com/photos/alianza-ccm-eleva/albums/72177720333909734/" },
          { texto: "Taltal y Calama cuentan con nuevas Aulas STEM", fuente: "Fundación Chile · nota y fotos oficiales · junio de 2026", url: "https://fch.cl/noticias/taltal-y-calama-cuentan-con-nuevas-aulas-stem-para-impulsar-la-educacion-del-futuro/" },
          { texto: "Aulas STEM en Taltal y Calama impulsan educación para la minería 4.0", fuente: "Reporte Minero · junio de 2026", url: "https://www.reporteminero.cl/noticia/noticias/2026/06/aulas-stem-taltal-calama-mineria-4-0-antofagasta" }
        ] },
      ]
    },
    {
      id: "aula-impulsa-calama",
      titulo: "Liceo B-10 Minero América de Calama",
      estudio: "Ideo Maker",
      cliente: "para Fundación Chile",
      participacion: "Habilitación en terreno y capacitación docente",
      anio: "2026",
      tags: ["FabLab", "Diseño de espacios", "Capacitación docente", "Modelado 3D", "Educación"],
      resumen:
        "Aula Impulsa 4.0 para el Liceo B-10 Minero América de Calama: diseñada y recorrida en 3D, habilitada en terreno e inaugurada en junio de 2026.",
      img: "assets/img/proyectos/aula-impulsa-calama/14-equipo-en-el-aula.jpg",
      img_credito: "Alianza CCM-Eleva",
      bloques: [
        { tipo: "texto", valor: "Un Aula Impulsa para el Liceo B-10 Minero América, en Calama. Impulsa 4.0 es un programa de Fundación Chile que financian Antofagasta Minerals, BHP, Codelco, Novandino Litio y SQM, y que busca acercar a estudiantes y docentes a cuatro tecnologías de la industria 4.0: robótica, realidad virtual y aumentada, programación y prototipado. Ideo Maker ejecutó el proyecto completo, desde el diseño hasta la capacitación de los docentes, en paralelo con el aula del Liceo José Miguel Quiroz de Taltal." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Presupuestos, carta Gantt y logística", "Habilitación en terreno: armado e instalación del mobiliario", "Capacitación docente en las cuatro tecnologías"] },
        { tipo: "lista", titulo: "Equipo Ideo Maker", valor: ["Sebastián Higuera", "Patricia Ramírez", "Vicente Cáceres", "Nelson Mora", "Javiera Matus", "Diego López", "Elvis Andrade", "Lesly Maldonado"] },
        { tipo: "texto", titulo: "El espacio", valor: "La sala está en el primer piso del liceo, junto a un área de uso común, y mide cerca de 7,7 por 6 metros. Antes de diseñar se levantó el plano con la superficie de la sala, la vía de evacuación y las fuentes de ventilación, y con eso se distribuyeron las zonas de trabajo alrededor de un centro de mesas colaborativas." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/07-plano-liceo.jpg", pie: "El plano del primer piso del liceo, con la sala marcada." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/08-plano-sala.jpg", pie: "La sala, la vía de evacuación y el área de uso común." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/05-planta.jpg", pie: "La planta del aula, con sus zonas de trabajo." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/06-acceso.jpg", pie: "El acceso al aula, en el modelo." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/01-muro-fabricacion.jpg", pie: "El muro de impresión 3D y fabricación digital." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/02-muro-panol.jpg", pie: "El muro del pañol y la señalética de seguridad." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/03-muro-laser.jpg", pie: "El muro de corte láser, router CNC, robótica y codificación." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/04-muro-realidad-virtual.jpg", pie: "La zona de realidad virtual." },
        { tipo: "texto", titulo: "El aula en uso", valor: "El día de la inauguración, estudiantes y docentes ya estaban usando cada zona del aula." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/10-realidad-virtual.jpg", pie: "La zona de realidad virtual.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/11-pizarra-interactiva.jpg", pie: "La pizarra interactiva.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/12-robotica.jpg", pie: "Estudiantes en la zona de robótica.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/13-impresion-3d.jpg", pie: "La zona de impresión 3D.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/14-equipo-en-el-aula.jpg", pie: "Docentes, estudiantes y equipos en el aula.", credito: "Alianza CCM-Eleva" },
        { tipo: "texto", titulo: "La inauguración", valor: "El aula se inauguró a comienzos de junio de 2026, junto con la del Liceo José Miguel Quiroz de Taltal. Se diseñó en un proceso de co-diseño con la comunidad del liceo y se suma a la red de aulas que ya funcionan en Likan Antai y María Elena." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/20-autoridades.jpg", pie: "Autoridades y equipos, el día de la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/21-autoridades-en-el-aula.jpg", pie: "En el aula, durante la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/22-asistentes.jpg", pie: "Asistentes a la ceremonia.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/23-comunidad.jpg", pie: "La comunidad del liceo, el día de la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-calama/24-escenario.jpg", pie: "El cierre de la ceremonia.", credito: "Alianza CCM-Eleva" },
        { tipo: "enlaces", titulo: "En la prensa", valor: [
          { texto: "Álbum de fotos de la inauguración", fuente: "Alianza CCM-Eleva · Flickr", url: "https://www.flickr.com/photos/alianza-ccm-eleva/albums/72177720333912187/" },
          { texto: "Taltal y Calama cuentan con nuevas Aulas STEM", fuente: "Fundación Chile · nota y fotos oficiales · junio de 2026", url: "https://fch.cl/noticias/taltal-y-calama-cuentan-con-nuevas-aulas-stem-para-impulsar-la-educacion-del-futuro/" },
          { texto: "Codelco impulsa educación STEM en Calama con Aula 4.0", fuente: "Reporte Minero · junio de 2026", url: "https://www.reporteminero.cl/noticia/noticias/2026/06/codelco-aula-impulsa-4-0-liceo-minero-america-calama" },
          { texto: "Calama suma nueva Aula Impulsa 4.0", fuente: "Diario El América · 27 de junio de 2026", url: "https://elamerica.cl/2026/06/27/con-el-apoyo-de-codelco-calama-suma-nueva-aula-impulsa-4-0-para-acercar-a-estudiantes-a-la-educacion-stem-y-a-la-mineria-del-futuro/" }
        ] },
      ]
    },
    {
      id: "aula-impulsa-likan-antai",
      titulo: "Liceo Bicentenario Agropecuario Likan Antai",
      estudio: "Ideo Maker",
      cliente: "para Fundación Chile",
      participacion: "Diseño del espacio, modelo 3D, habilitación y capacitación docente",
      anio: "2025",
      tags: ["FabLab", "Diseño de espacios", "Capacitación docente", "Modelado 3D", "Educación"],
      resumen:
        "Aula Impulsa 4.0 para el liceo agropecuario de San Pedro de Atacama: diseñada junto a su comunidad, habilitada en terreno e inaugurada en septiembre de 2025.",
      img: "assets/img/proyectos/aula-impulsa-likan-antai/00-portada.jpg",
      img_credito: "Alianza CCM-Eleva",
      bloques: [
        { tipo: "texto", valor: "Un Aula Impulsa para el Liceo Bicentenario Agropecuario Likan Antai, en San Pedro de Atacama. Impulsa 4.0 es un programa de Fundación Chile que financian Antofagasta Minerals, BHP, Codelco, Novandino Litio y SQM, y que busca acercar a estudiantes y docentes a cuatro tecnologías de la industria 4.0: robótica, realidad virtual y aumentada, programación y prototipado. Ideo Maker ejecutó el proyecto completo, desde el diseño participativo hasta la capacitación de los docentes, en paralelo con el aula del Liceo H.C. T.P. María Elena." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Diseño del espacio y modelo 3D en Unreal Engine", "Presupuestos, carta Gantt y logística", "Habilitación en terreno: armado e instalación del mobiliario", "Capacitación docente en las cuatro tecnologías"] },
        { tipo: "lista", titulo: "Equipo Ideo Maker", valor: ["Sebastián Higuera", "Patricia Ramírez", "Vicente Cáceres", "Nelson Mora", "Javiera Matus", "Diego López"] },
        { tipo: "texto", titulo: "El co-diseño", valor: "La primera etapa fue en terreno, en abril de 2025: una entrevista con el equipo directivo, una feria maker con encuesta a los estudiantes, un focus group con docentes y un levantamiento técnico de la sala. Lo que salió de ahí definió la distribución del espacio, las tecnologías que se compraron y las obras que había que hacer antes de instalar nada." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/01-render-interior.jpg", pie: "El aula, modelada en Unreal Engine antes de construirse." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/02-render-exterior.jpg", pie: "El exterior y el patio, en el modelo." },
        { tipo: "texto", titulo: "La habilitación", valor: "La sala elegida era uno de los laboratorios de computación del liceo, con puestos fijos de trabajo individual. La red eléctrica no alcanzaba para instalar tecnología en los muros y había un solo aire acondicionado, en mal estado. Por eso el proyecto sumó electricidad, climatización y pintura a la compra de equipos y mobiliario. La sala se pintó con la paleta de Ideo Maker." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/10-sala.jpg", pie: "El aula terminada.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/11-electronica.jpg", pie: "La zona de electrónica.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/12-impresion-3d.jpg", pie: "La zona de impresión 3D.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/13-cnc.jpg", pie: "El router CNC.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/14-laser.jpg", pie: "La cortadora láser.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/15-herramientas.jpg", pie: "El muro de herramientas.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/16-realidad-virtual.jpg", pie: "La zona de realidad virtual.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/17-prototipado-panol.jpg", pie: "Prototipado y pañol.", credito: "Alianza CCM-Eleva" },
        { tipo: "texto", titulo: "La capacitación docente", valor: "Entre octubre y noviembre de 2025 se capacitó al equipo docente en fabricación digital, realidad virtual, programación y robótica educativa. Cada tecnología tuvo dos sesiones presenciales, una actividad asincrónica y una bitácora donde cada docente registró sus prototipos. El orden de los módulos lo pusieron los propios docentes durante el co-diseño, partiendo por lo que podían usar al día siguiente." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/18-capacitacion-sesion.jpg", pie: "Una sesión de capacitación en el aula." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/18-capacitacion-impresion-3d.jpg", pie: "Una pieza recién impresa en 3D." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/19-capacitacion-robotica.jpg", pie: "Robótica educativa con MK-BOT." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/19-capacitacion-domotica.jpg", pie: "Docentes trabajando con el kit de domótica." },
        { tipo: "texto", valor: "El aula se inauguró el 2 de septiembre de 2025 y quedó con garantía, mantención y acompañamiento técnico y pedagógico hasta agosto de 2026." },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/20-inauguracion.jpg", pie: "La inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/21-impresion-3d-inauguracion.jpg", pie: "La zona de impresión 3D, el día de la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/22-grupo-impulsa.jpg", pie: "Asistentes a la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "imagen", valor: "assets/img/proyectos/aula-impulsa-likan-antai/23-autoridades-y-equipos.jpg", pie: "En el aula, durante la inauguración.", credito: "Alianza CCM-Eleva" },
        { tipo: "enlaces", titulo: "En la prensa", valor: [
          { texto: "Álbum de fotos de la inauguración", fuente: "Alianza CCM-Eleva · Flickr", url: "https://www.flickr.com/photos/alianza-ccm-eleva/albums/72177720328670613/" },
          { texto: "Minería unida por la educación: cuatro compañías inauguran aulas tecnológicas de enseñanza STEM", fuente: "Portal Minero · 2 de septiembre de 2025", url: "https://www.portalminero.com/mineria-unida-por-la-educacion-cuatro-companias-inauguran-aulas-tecnologicas-de-ensenanza-stem-para-jovenes" }
        ] },
      ]
    },
    {
      id: "haalur",
      titulo: "HAALUR",
      sello: "Proyecto universitario UDP",
      org: "faad-udp",
      cliente: "Universidad Diego Portales",
      anio: "2018",
      tags: ["Vehículo solar", "Diseño industrial", "Fotografía", "Competencia"],
      resumen:
        "Auto solar con el que ganamos el primer lugar de la categoría Cruiser en la Carrera Solar Atacama 2018. Fui ayudante de construcción y fotógrafo del equipo.",
      img: "assets/img/proyectos/haalur/01-portada.jpg",
      bloques: [
        { tipo: "lista", titulo: "Mi rol", valor: ["Ayudante de construcción del vehículo", "Fotógrafo oficial del equipo", "Registro de la construcción y de la carrera"] },
        { tipo: "texto", valor: "HAALUR es el auto solar que la Universidad Diego Portales llevó a la Carrera Solar Atacama 2018, donde obtuvo el primer lugar en la categoría Cruiser. Trabajé en el equipo como ayudante de construcción y como fotógrafo: las imágenes de esta página son mías, desde el taller hasta la meta en Arica." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/02-construccion.jpg", pie: "El vehículo en construcción, con la carrocería todavía sin pintar." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/03-chasis.jpg", pie: "Estructura y habitáculo antes del montaje de los paneles." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/13-taller.jpg", pie: "Taller: montaje de los paneles sobre la carrocería, todavía en blanco." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/04-equipo-trabajando.jpg", pie: "Ajustes en ruta: buena parte de la carrera se corre con el auto abierto." },
        { tipo: "texto", titulo: "La competencia", valor: "La edición 2018 fue la más exigente hasta esa fecha. Once equipos enfrentaron el tráfico de la capital, la costa chilena y el desierto de Atacama, en un recorrido de más de 2.500 kilómetros entre Santiago y Arica. Ese año el reglamento se alineó con el del Bridgestone World Solar Challenge, y por primera vez la carrera se corrió en formato continuo en vez de por etapas: cada día se retomaba donde había terminado el anterior." },
        { tipo: "texto", valor: "La categoría Cruiser, estrenada esa edición, reúne vehículos de múltiples ocupantes diseñados para ser prácticos, eficientes y confiables. Son los que más se parecen a un auto de verdad, y por eso mismo los más difíciles: hay que resolver autonomía y espacio habitable al mismo tiempo." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/05-en-pista.jpg", pie: "El auto en pista durante las pruebas previas a la carrera." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/12-equipo-en-el-auto.jpg", pie: "Dos del equipo en el habitáculo, revisando antes de salir." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/06-desierto.jpg", pie: "Ruta de Atacama: más de 2.500 kilómetros entre Santiago y Arica." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/07-atardecer.jpg", pie: "Fin de jornada en ruta." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/11-equipo-en-ruta.jpg", pie: "El equipo completo con el auto, en una parada de la ruta." },
        { tipo: "texto", valor: "Un auto solar no lo hace un diseñador. Lo hace un equipo grande, de varias carreras, que vive tres semanas en la ruta con el vehículo. Mi trabajo fue doble: ayudar en el diseño y ser quien registraba. La mayoría de las fotos de esta página existen porque alguien tenía que dejar constancia de lo que estaba pasando, y ese era yo." },
        { tipo: "cita", valor: "Primer lugar, categoría Cruiser, Carrera Solar Atacama 2018." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/08-podio.jpg", pie: "El equipo en el podio." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/09-meta.jpg", pie: "Llegada a Arica." },
        { tipo: "imagen", valor: "assets/img/proyectos/haalur/10-prensa.jpg", pie: "Cobertura de prensa de la partida de la carrera." }
      ]
    },
    {
      id: "sala-maker-sierra-gorda",
      titulo: "Escuela Caracoles, Sierra Gorda",
      estudio: "Ideo Maker",
      cliente: "para Fundación País Digital",
      participacion: "Modelo 3D, definición del espacio e implementación",
      anio: "2024",
      tags: ["FabLab", "Diseño de espacios", "Modelado 3D", "Educación"],
      resumen:
        "Sala maker para la Escuela Caracoles, en la comuna de Sierra Gorda, modelada y recorrida en 3D antes de construirse, e inaugurada en mayo de 2024.",
      img: "assets/img/proyectos/sala-maker-sierra-gorda/13-sala-completa.jpg",
      bloques: [
        { tipo: "texto", valor: "Sala Maker STEAM para la Escuela Caracoles, en la comuna de Sierra Gorda, región de Antofagasta, desarrollada por Ideo Maker para la Fundación País Digital. Es parte de MASXXI, el programa de transformación educativa de Fundación País Digital, financiado por Spence, de BHP. El proyecto tuvo dos etapas: primero el espacio modelado y recorrido en 3D, y después la sala construida e inaugurada, con los docentes capacitados para usarla." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Modelo 3D del espacio en Unreal Engine", "Definición del Espacio Maker Aula STEAM, junto al equipo", "Proceso de implementación y capacitación"] },
        { tipo: "texto", valor: "Modelar la sala antes de construirla no es un ejercicio de presentación. Permite discutir circulaciones, ubicación de maquinaria y zonas de trabajo con la institución en el momento en que mover una mesa cuesta un clic y no una obra. Cuando el colegio ve el espacio recorrido en primera persona, las observaciones que aparecen son otras." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/02-render-sala.jpg", pie: "Vista general: mesas de trabajo colaborativo al centro y puestos de computador en el perímetro." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/03-render-puestos.jpg", pie: "La línea de puestos de trabajo contra el ventanal." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/04-render-acceso.jpg", pie: "El acceso al espacio maker, con la señalética del proyecto." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/05-render-color.jpg", pie: "Estudio de color del espacio." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/06-render-impresora.jpg", pie: "Zona de impresión 3D con su material de apoyo en el muro." },
        { tipo: "texto", titulo: "La sala construida", valor: "La sala se inauguró en mayo de 2024, junto con una guía impresa que sirve de bibliografía del espacio: enfoque STEAM, pensamiento de diseño y las tres zonas del aula, para que el equipo docente tenga a mano por qué la sala está diseñada así." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/11-muro-steam-real.jpg", pie: "El muro STEAM, construido..." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/12-muro-steam-render.jpg", pie: "...y el mismo muro en el modelo, antes de construirse." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/10-muro-herramientas.jpg", pie: "El muro de herramientas, con la impresora 3D y los kits." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/13-sala-completa.jpg", pie: "La sala completa." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/14-mesa-de-trabajo.jpg", pie: "La mesa de trabajo." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/16-grafica-steam.jpg", pie: "Gráfica de la guía STEAM que se entregó con la sala." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/17-afiche-espacio-maker.jpg", pie: "El afiche del Espacio Maker Aula STEAM." },
        { tipo: "texto", titulo: "La inauguración", valor: "Las salas de las dos escuelas se inauguraron juntas el 23 de mayo de 2024, con autoridades locales, representantes de Spence y la comunidad escolar. Esa jornada Ideo Maker montó una feria maker para estudiantes. Las fotos son de la jornada conjunta con la Escuela Estación Baquedano." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/20-feria-maker.jpg", pie: "La feria maker de Ideo Maker, durante la inauguración.", credito: "Fundación País Digital" },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/21-corte-de-cinta.jpg", pie: "El corte de cinta.", credito: "Fundación País Digital" },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-sierra-gorda/22-inauguracion.jpg", pie: "Autoridades, equipos y la comunidad escolar.", credito: "Fundación País Digital" },
        { tipo: "enlaces", titulo: "En la prensa", valor: [
          { texto: "“Laboratorios del siglo XXI” apoyarán la transformación digital de estudiantes de Sierra Gorda y Baquedano", fuente: "Fundación País Digital · nota y fotos oficiales · 23 de mayo de 2024", url: "https://paisdigital.org/2024/05/23/laboratorios-del-siglo-xxi-apoyaran-la-transformacion-digital-de-estudiantes-de-sierra-gorda-y-baquedano/" }
        ] },
      ]
    },
    {
      id: "sala-maker-baquedano",
      titulo: "Escuela Estación Baquedano",
      estudio: "Ideo Maker",
      cliente: "para Fundación País Digital",
      participacion: "Implementación y capacitación docente",
      anio: "2024",
      tags: ["FabLab", "Diseño de espacios", "Modelado 3D", "Educación"],
      resumen:
        "Sala maker para la Escuela Estación Baquedano, en la comuna de Sierra Gorda, inaugurada el 23 de mayo de 2024.",
      img: "assets/img/proyectos/sala-maker-baquedano/01-sala.jpg",
      bloques: [
        { tipo: "texto", valor: "Sala Maker STEAM para la Escuela Estación Baquedano, en la comuna de Sierra Gorda, región de Antofagasta, desarrollada por Ideo Maker para la Fundación País Digital. Es parte de MASXXI, el programa de transformación educativa de Fundación País Digital, financiado por Spence, de BHP. Se inauguró el 23 de mayo de 2024, el mismo día que la sala de la Escuela Caracoles." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Proceso de implementación y capacitación"] },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/01-sala.jpg", pie: "La sala, con la zona de impresión 3D y la estantería de kits." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/02-acceso.jpg", pie: "El acceso, con el afiche del Espacio Maker." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/03-estanteria-kits.jpg", pie: "La estantería de kits y herramientas." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/04-impresora.jpg", pie: "La zona de impresión 3D." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/05-impresion.jpg", pie: "Una impresión en curso." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/06-mesa-de-trabajo.jpg", pie: "La mesa de trabajo colaborativo." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/07-senal-steam.jpg", pie: "La señalética STEAM del espacio." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/08-zona-interactiva.jpg", pie: "Señalética de la zona interactiva." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/08b-estudiante-electronica.jpg", pie: "Una estudiante armando un circuito en la sala, en abril de 2024.", credito: "Fundación País Digital" },
        { tipo: "texto", titulo: "La capacitación docente", valor: "En abril de 2024, al comenzar el segundo ciclo de MASXXI en Sierra Gorda, capacitamos a los docentes de la escuela para usar la sala y sus tecnologías." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/09-capacitacion-docentes.jpg", pie: "Docentes de la escuela y el equipo de Ideo Maker, en la capacitación de abril de 2024.", credito: "Fundación País Digital" },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/10-capacitacion-3d.jpg", pie: "Capacitación de impresión 3D en otra sala del establecimiento, junto a Sebastián Higuera." },
        { tipo: "texto", titulo: "La inauguración", valor: "Las salas de las dos escuelas se inauguraron juntas el 23 de mayo de 2024, con autoridades locales, representantes de Spence y la comunidad escolar. Esa jornada Ideo Maker montó una feria maker para estudiantes. Las fotos son de la jornada conjunta con la Escuela Caracoles." },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/20-feria-maker.jpg", pie: "La feria maker de Ideo Maker, durante la inauguración.", credito: "Fundación País Digital" },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/21-corte-de-cinta.jpg", pie: "El corte de cinta.", credito: "Fundación País Digital" },
        { tipo: "imagen", valor: "assets/img/proyectos/sala-maker-baquedano/22-inauguracion.jpg", pie: "Autoridades, equipos y la comunidad escolar.", credito: "Fundación País Digital" },
        { tipo: "enlaces", titulo: "En la prensa", valor: [
          { texto: "Fundación País Digital facilita el acceso a la robótica en la pampa de Antofagasta", fuente: "Fundación País Digital · 26 de abril de 2024", url: "https://paisdigital.org/2024/04/26/fundacion-pais-digital-facilita-el-acceso-a-la-robotica-en-la-pampa-de-antofagasta/" },
          { texto: "Fundación País Digital comienza el segundo ciclo de MÁS XXI Sierra Gorda", fuente: "Fundación País Digital · 18 de abril de 2024", url: "https://paisdigital.org/2024/04/18/fundacion-pais-digital-comienza-el-segundo-ciclo-de-mas-xxi-sierra-gorda/" },
          { texto: "“Laboratorios del siglo XXI” apoyarán la transformación digital de estudiantes de Sierra Gorda y Baquedano", fuente: "Fundación País Digital · nota y fotos oficiales · 23 de mayo de 2024", url: "https://paisdigital.org/2024/05/23/laboratorios-del-siglo-xxi-apoyaran-la-transformacion-digital-de-estudiantes-de-sierra-gorda-y-baquedano/" }
        ] },
      ]
    },
    {
      id: "salud-mental",
      titulo: "AnsioSOS: proyecto de título",
      sello: "Proyecto universitario UDP",
      org: "faad-udp",
      cliente: "Universidad Diego Portales",
      anio: "2021",
      tags: ["Proyecto de título", "Diseño de servicios", "Salud mental", "Plataforma digital"],
      resumen:
        "Proyecto de título: plataforma psicoeducativa para manejar la ansiedad en los primeros años de universidad, complementaria al servicio de atención psicológica de la UDP.",
      img: "assets/img/proyectos/salud-mental/01-portada.jpg",
      bloques: [
        { tipo: "lista", titulo: "Ficha", valor: ["Proyecto de título, Diseño Industrial UDP", "Profesora guía: Florencia Adriasola", "Colaboradora: Camila Correa", "Enero de 2021"] },
        { tipo: "texto", titulo: "El problema", valor: "Los altos niveles de ansiedad durante la primera etapa universitaria producen efectos dañinos en la salud mental y repercuten negativamente en el rendimiento académico. El servicio de atención psicológica de la universidad existe, pero atiende por hora agendada: entre que aparece el síntoma y llega la atención hay un espacio que nadie cubre." },
        { tipo: "texto", titulo: "La propuesta", valor: "Una plataforma digital interactiva complementaria al servicio de atención psicológica de la UDP, con actividades psicoeducativas para manejar los síntomas de la ansiedad de manera inmediata y desde cualquier lugar. El objetivo no es reemplazar la atención profesional sino potenciarla, incentivando el autoconocimiento gradual, la relajación y la planificación del tiempo." },
        { tipo: "imagen", valor: "assets/img/proyectos/salud-mental/02-situaciones.jpg", pie: "Situaciones comunes donde aparece la ansiedad, y qué nos decimos cuando estamos ansiosos." },
        { tipo: "imagen", valor: "assets/img/proyectos/salud-mental/03-ejercicios.jpg", pie: "Buscador de ejercicios: respiración, organización del tiempo y otras herramientas descargables." },
        { tipo: "imagen", valor: "assets/img/proyectos/salud-mental/04-quienes-somos.jpg", pie: "La plataforma se presenta como un servicio hecho por estudiantes para estudiantes." },
        { tipo: "imagen", valor: "assets/img/proyectos/salud-mental/05-marca.jpg", pie: "La marca del proyecto." },
        { tipo: "texto", titulo: "Cinco años después", valor: "En 2026 retomé esta memoria y la convertí en una aplicación real, construida con IA. Está en este mismo catálogo como AnsioSOS: el proyecto de título es su origen." }
      ]
    },
    {
      id: "molde-cnc-yeso",
      titulo: "Un molde, dos métodos de fabricación",
      sello: "Entrega de curso, Magíster UAI",
      org: "magister-uai",
      cliente: "",
      participacion: "Modelado, fabricación y registro del proceso",
      anio: "2026",
      tags: ["Fabricación digital", "CNC", "Impresión 3D", "Moldes", "Modelado 3D"],
      resumen:
        "Una misma pieza modelada en Rhinoceros y fabricada por dos caminos: fresada en madera para vaciar cemento, e impresa en 3D para vaciar yeso.",
      img: "assets/img/proyectos/molde-cnc-yeso/11-pieza-cemento.jpg",
      bloques: [
        { tipo: "lista", titulo: "Ficha", valor: ["Entrega del curso Formas Digitales para Diseño y Fabricación, sección 1, 2026/1", "Magíster en Ciencias del Diseño, Universidad Adolfo Ibáñez", "Profesor: Sebastián Valenzuela Montanares", "Ayudante: Sophia Boitano", "Trabajo en pareja con Juan Pablo"] },
        { tipo: "texto", valor: "Una pieza de caras facetadas, modelada una sola vez y fabricada de dos maneras para comparar cómo se comporta cada método. De un lado, un molde tallado en madera con CNC router, para vaciar cemento. Del otro, moldes impresos en 3D, para vaciar yeso." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/01-rhino.jpg", pie: "El modelo en Rhinoceros. De él salen las dos ramas." },
        { tipo: "texto", titulo: "Método A: CNC router y cemento", valor: "Se imprime en 3D el modelo para verlo en la mano y se prepara el archivo que lee la máquina CNC. Sobre la cama de sacrificio, un tablero de pino asegurado a la máquina, se fresa en madera la contraforma de la pieza, es decir su negativo." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/02-impresion-3d.jpg", pie: "Impresión 3D a partir del archivo de Rhino." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/03-archivo-cnc.jpg", pie: "Preparación del archivo: el modelo 3D pasa al formato que lee la CNC." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/04-cama-de-sacrificio.jpg", pie: "Se asegura la cama de sacrificio sobre la máquina." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/05-inicio-cnc.jpg", pie: "Inicio del fresado." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/06-cnc-en-proceso.jpg", pie: "La CNC tallando la contraforma en madera de pino." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/07-molde-de-madera.jpg", pie: "El molde de madera terminado." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/08-vaciado-cemento.jpg", pie: "Vaciado de cemento en el molde de madera." },
        { tipo: "texto", titulo: "El desmolde difícil", valor: "El cemento quedó muy adherido a la madera. Hubo que usar una sierra de banda para reducir el material de madera y retirarlo poco a poco." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/09-desmolde-cemento.jpg", pie: "Retirando el cemento con ayuda de la sierra de banda." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/10-pieza-retirada.jpg", pie: "La pieza, ya fuera del molde." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/11-pieza-cemento.jpg", pie: "La pieza final en cemento, con pigmento amarillo para un acabado amarillo natural." },
        { tipo: "texto", titulo: "Método B: molde impreso en 3D y yeso", valor: "Aquí los moldes se imprimen directamente desde el modelo de Rhino. Se vacía yeso en el molde impreso, se retira el primer molde y se extrae la pieza. El proceso es más directo." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/12-moldes-3d.jpg", pie: "Los moldes impresos en 3D." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/13-vaciado-yeso.jpg", pie: "Vaciado de yeso dentro del molde impreso." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/14-retiro-molde.jpg", pie: "Retiro del primer molde." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/15-pieza-extraida.jpg", pie: "La pieza, extraída." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/16-pieza-yeso-1.jpg", pie: "La pieza final en yeso." },
        { tipo: "imagen", valor: "assets/img/proyectos/molde-cnc-yeso/17-pieza-yeso-2.jpg", pie: "La pieza final en yeso, otra vista." },
        { tipo: "texto", titulo: "Qué comparar", valor: "El método A, con CNC y cemento, exige más herramientas y tiene un desmolde complicado. El método B, con impresión 3D y yeso, es más directo." },
        { tipo: "enlaces", titulo: "Descargas", valor: [
          { texto: "Lámina explicativa del proceso (PDF)", fuente: "Los dos métodos, paso a paso", url: "assets/files/lamina-proceso-molde.pdf" },
          { texto: "Modelo 3D de la pieza (Rhinoceros, .3dm)", fuente: "Para abrir en Rhino y fabricar la pieza", url: "assets/files/molde-rhino.3dm" }
        ] }
      ]
    },
    {
      id: "roco-cobot",
      titulo: "Roco: un robot compañero que escucha",
      sello: "Entrega de curso, Magíster UAI",
      org: "magister-uai",
      cliente: "",
      participacion: "Diseño, electrónica, programación, entrenamiento del modelo y fabricación digital",
      anio: "2026",
      tags: ["Electrónica", "ESP32", "Inteligencia artificial", "Edge Impulse", "Impresión 3D", "Robótica educativa"],
      resumen:
        "Primer prototipo de un robot compañero para aprender electrónica jugando con mi hermana de 8 años: escucha la palabra \"Hola Roco\" con un modelo entrenado en la nube y responde en una pantalla OLED y con un servomotor.",
      img: "assets/img/proyectos/roco-cobot/02-carcasa.jpg",
      bloques: [
        { tipo: "lista", titulo: "Ficha", valor: ["Examen del curso Electrónica e Interactividad (FAB 1), sección 1, 2026/1", "Magíster en Ciencias del Diseño, Universidad Adolfo Ibáñez", "Profesora: Francisca Meza Pavanati", "Trabajo individual"] },
        { tipo: "texto", titulo: "Qué es", valor: "Roco es el producto mínimo viable de un robot compañero pensado para conectar con mi hermana chica, de 8 años. La idea es aprender juntos de electrónica y tecnología, y acercarnos al mundo maker desde el juego y la curiosidad compartida." },
        { tipo: "youtube", titulo: "El proyecto en video", valor: "3cfjTB-TDm8", pie: "Presentación del proyecto: concepto, circuito, entrenamiento del modelo y prueba con Roco." },
        { tipo: "texto", titulo: "Cómo se definió su forma", valor: "Antes de dibujar nada armé moodboards de robots: tiernos, educativos, retro, de Arduino. De ahí salió una conclusión clara: Roco tenía que ser pequeño, tierno, gordito y torpe, para que una niña de 8 años lo sintiera cercano y no como un aparato. Es una decisión de diseño emocional, el enfoque que Donald Norman desarrolla en Emotional Design." },
        { tipo: "imagen", valor: "assets/img/proyectos/roco-cobot/01-moodboard.jpg", pie: "Moodboard de exploración formal. Imágenes de referencia reunidas en Pinterest, de sus respectivos autores.", credito: "Pinterest, autores varios" },
        { tipo: "texto", titulo: "El sistema", valor: "El prototipo se arma sobre tres protoboards: un ESP32-WROOM como cerebro, un micrófono INMP441 que escucha, una pantalla OLED de 0,96 pulgadas que habla, y un servomotor con mecanismo impreso en 3D que se mueve. Todo conectado con cables Dupont, sin soldar." },
        { tipo: "imagen", valor: "assets/img/proyectos/roco-cobot/03-circuito.jpg", pie: "El sistema completo: ESP32, micrófono, pantalla OLED y servomotor con su soporte impreso." },
        { tipo: "imagen", valor: "assets/img/proyectos/roco-cobot/04-arranque.jpg", pie: "Al encender, Roco muestra su nombre e \"Iniciando...\" mientras carga el modelo." },
        { tipo: "texto", titulo: "Programación e IA", valor: "Roco escucha con un modelo de clasificación de voz entrenado en Edge Impulse Studio y programado desde Arduino IDE. El audio se transforma con MFCC (coeficientes cepstrales en las frecuencias de Mel) en un espectrograma, una imagen de sus frecuencias en el tiempo. Así la red neuronal aprende los rasgos de la palabra de activación y la distingue de otras palabras y del ruido de fondo." },
        { tipo: "imagen", valor: "assets/img/proyectos/roco-cobot/05-edge-impulse-impulso.jpg", pie: "El impulso en Edge Impulse: audio de 1 segundo, bloque MFCC y clasificación en tres clases (Hola Roco, ruido y desconocido)." },
        { tipo: "imagen", valor: "assets/img/proyectos/roco-cobot/06-edge-impulse-resultado.jpg", pie: "Resultado de una corrida de entrenamiento con 100 ciclos y modelo cuantizado (int8). En esa corrida, 60 % de exactitud general y 87,5 % de aciertos para \"Hola Roco\"." },
        { tipo: "texto", titulo: "Prueba de inferencia", valor: "Al detectar \"Hola Roco\" con una confianza de al menos 80 %, Roco responde en la pantalla OLED con \"¡HOLA ROCO!\" y mueve el servo. Para que no se active en cadena, espera tres segundos entre una activación y la siguiente, y el servo se suelta mientras escucha para que no vibre." },
        { tipo: "imagen", valor: "assets/img/proyectos/roco-cobot/07-hola-roco.jpg", pie: "Roco detecta la palabra y responde en pantalla." },
        { tipo: "imagen", valor: "assets/img/proyectos/roco-cobot/08-roco-oled.jpg", pie: "La pantalla OLED con el nombre del robot." },
        { tipo: "texto", titulo: "Fabricación digital", valor: "Diseñé e imprimí en 3D las piezas de la carcasa, con calces y encajes propios que permiten montar todo el hardware sin soldadura ni pegamento. Es un diseño completamente desmontable, pensado para abrir, ajustar y volver a armar el prototipo con facilidad." },
        { tipo: "imagen", valor: "assets/img/proyectos/roco-cobot/02-carcasa.jpg", pie: "La carcasa impresa en 3D: prueba de forma en amarillo y estructura interior en verde." },
        { tipo: "texto", titulo: "Próximos pasos", valor: "El siguiente hito es la unificación física: meter la electrónica ya validada dentro de la carcasa definitiva. Después, probar nuevas palabras de activación para ampliar el vocabulario que Roco reconoce, de modo que el juego con mi hermana sea cada vez más rico y variado. También falta mejorar el modelo, con más muestras de voz y de ruido, porque el conjunto de datos actual es pequeño y la exactitud todavía es baja." },
        { tipo: "enlaces", titulo: "Descargas", valor: [
          { texto: "Lámina del proyecto (PDF)", fuente: "Concepto, componentes, programación y registro del proceso", url: "assets/files/roco-cobot-lamina.pdf" },
          { texto: "Código de Roco (Arduino, .ino)", fuente: "ESP32 + INMP441 + Edge Impulse + servo + OLED", url: "assets/files/hola_roco.ino" }
        ] }
      ]
    },
    {
      id: "diseno-editorial",
      titulo: "Plan Nacional RAM",
      estudio: "Converso",
      cliente: "para el Ministerio de Salud",
      participacion: "Diseño editorial de la publicación completa, como jefe de diseño",
      anio: "2021",
      tags: ["Editorial", "Diseño gráfico", "Salud pública", "Infografía"],
      resumen:
        "Diseño editorial del Plan Nacional contra la Resistencia a los Antimicrobianos 2021-2025 del Ministerio de Salud, como jefe de diseño de Converso. Se imprimieron 500 copias.",
      img: "assets/img/proyectos/diseno-editorial/01-portada.jpg",
      bloques: [
        { tipo: "lista", titulo: "Mi rol", valor: ["Jefe de Diseño Gráfico en Converso", "Diagramación de la publicación completa", "Infografías y sistema de color"] },
        { tipo: "texto", valor: "Diseño editorial del Chilean National Plan on Antimicrobial Resistance 2021-2025. Un documento de política pública tiene un problema de diseño particular: el contenido es técnico y extenso, pero el lector al que hay que convencer no siempre es técnico. La diagramación tiene que dejar entrar por la infografía a quien no va a leer las setenta páginas." },
        { tipo: "texto", valor: "Converso era un emprendimiento que trabajaba como equipo externo para el Ministerio de Salud. Como jefe de diseño, diseñé editorialmente el librillo completo, que se imprimió en 500 copias." },
        { tipo: "imagen", valor: "assets/img/proyectos/diseno-editorial/02-interior.jpg", pie: "Doble página interior: texto a dos columnas con fotografía de apoyo." },
        { tipo: "imagen", valor: "assets/img/proyectos/diseno-editorial/03-infografia.jpg", pie: "El plan de acción global resumido en una infografía." },
        { tipo: "imagen", valor: "assets/img/proyectos/diseno-editorial/04-doble-pagina.jpg", pie: "Sistema de color por sección, aplicado al pie de cada página." }
      ]
    },
    {
      id: "congreso-futuro",
      titulo: "Congreso Futuro en tu comuna",
      estudio: "Ideo Maker",
      cliente: "",
      participacion: "Ferias maker y talleres de Bicho-bot",
      anio: "2024",
      tags: ["Divulgación", "Robótica", "Educación", "Prensa"],
      resumen:
        "Ferias maker y talleres de robótica en liceos y hospitales, cuatro veces al año. La jornada del Hospital de Niños Dr. Luis Calvo Mackenna tuvo cobertura nacional.",
      img: "assets/img/proyectos/congreso-futuro/01-adprensa.jpg",
      bloques: [
        { tipo: "texto", valor: "Congreso Futuro en tu comuna abrió su temporada 2024 en el hall del Servicio de Atención a las Personas del Hospital de Niños Dr. Luis Calvo Mackenna. Niñas y niños de atención ambulatoria participaron de una feria de ciencia con tres estaciones: Astronomía del Instituto Milenio de Astrofísica MAS, el Festival de Matemáticas de la Sociedad Matemática de Chile, y el stand de robótica de Ideo Maker." },
        { tipo: "texto", valor: "Esa jornada es una de muchas. Ideo Maker participa en Congreso Futuro en tu comuna año tras año, con cuatro actividades por temporada en liceos y hospitales. Cada una combina una feria maker con un taller de Bicho-bot, el robot de MDF que también está en este catálogo." },
        { tipo: "texto", valor: "Llevar una actividad maker a un hospital cambia las restricciones. Los participantes llegan desde atención ambulatoria, los tiempos no se controlan y el espacio no es un aula. La actividad tiene que funcionar en sesiones cortas, entrar y salir sin montaje pesado, y sostenerse con lo que haya sobre una mesa." },
        { tipo: "cita", valor: "Este tipo de actividades le alegra el corazón a todos: a nuestros niños, a sus familias, a funcionarios y a toda la comunidad. El compromiso es que permanezca en el tiempo." },
        { tipo: "texto", valor: "La cita es de Michel Royer, director del Hospital de Niños Dr. Luis Calvo Mackenna." },
        { tipo: "texto", titulo: "Cobertura", valor: "La jornada fue cubierta por el Senado de Chile, Canal 13, El Mostrador, Radio Agricultura, Cooperativa y AdPrensa, entre otros." },
        { tipo: "enlaces", titulo: "En la prensa", valor: [
          { texto: "Congreso Futuro en tu comuna comenzó temporada 2024 en hospital Calvo Mackenna", fuente: "Senado de Chile · mayo de 2024", url: "https://www.senado.cl/comunicaciones/noticias/congreso-futuro-en-tu-comuna-comenzo-temporada-2024-en-hospital-calvo" },
          { texto: "Ciencia interactiva de Congreso Futuro en tu comuna sorprendió a niños del hospital Calvo Mackenna", fuente: "El Mostrador · 16 de mayo de 2024", url: "https://www.elmostrador.cl/cultura/ciencia-cultura/2024/05/16/ciencia-interactiva-de-congreso-futuro-en-tu-comuna-sorprendio-a-ninos-del-hospital-calvo-mackenna/" },
          { texto: "Innovadora apuesta de Congreso Futuro en tu comuna", fuente: "Canal 13 · mayo de 2024", url: "https://www.13.cl/programas/congreso-futuro/noticias/innovadora-apuesta-de-congreso-futuro-en-tu-comuna-llevo-la" },
          { texto: "La ciencia se tomó los pasillos del Hospital Calvo Mackenna", fuente: "El Desconcierto · 10 de mayo de 2025, tercer año consecutivo", url: "https://eldesconcierto.cl/2025/05/10/la-ciencia-se-tomo-los-pasillos-del-hospital-calvo-mackenna-con-talleres-didacticos-para-ninos-pacientes" }
        ] },
        { tipo: "imagen", valor: "assets/img/proyectos/congreso-futuro/02-agricultura.jpg", pie: "Radio Agricultura." },
        { tipo: "imagen", valor: "assets/img/proyectos/congreso-futuro/03-cooperativa.jpg", pie: "Cooperativa.cl." },
        { tipo: "texto", titulo: "Sobre las imágenes", valor: "Esta página muestra solo los titulares de la cobertura. Las fotografías que acompañaban esas notas son de niñas y niños en un hospital, y no se publican acá." }
      ]
    },
    {
      id: "kits-educativos",
      titulo: "Kits educativos Bicho-bot",
      estudio: "Ideo Maker",
      cliente: "",
      participacion: "Diseño de producto y gráficas del kit",
      anio: "2022 — 2023",
      tags: ["Producto", "STEAM", "Fabricación digital", "Robótica"],
      resumen:
        "Un robot pedagógico que nació para los talleres de Lo Barnechea y se convirtió en un kit de MDF, diseñado para fabricarse y calzar en su caja.",
      img: "assets/img/proyectos/kits-educativos/02-primera-version.jpg",
      bloques: [
        { tipo: "texto", valor: "Bicho-bot nació en julio de 2022 como robot pedagógico para los talleres de la Corporación Cultural de Lo Barnechea, para niñas y niños de 6 a 12 años. Fue mi primer proyecto dentro de Ideo Maker." },
        { tipo: "texto", valor: "En 2023 lo transformamos en un kit de Ideo Maker, para venderse. Se mejoró y se actualizó, y se diseñaron las piezas y la gráfica para que se pudiera fabricar en serie y calzara en la caja." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Diseño de producto", "Calces y fabricación digital: piezas en MDF que calzan en la caja", "Diseño de gráficas para la versión kit, junto a Patricia Ramírez"] },
        { tipo: "texto", valor: "Desde entonces es el taller que Ideo Maker lleva a cada actividad de Congreso Futuro en tu comuna, en liceos y hospitales." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/02-primera-version.jpg", pie: "La primera versión, de MDF, en 2022." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/03-despiece.jpg", pie: "El despiece del robot, en el modelo 3D." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/04-piezas-mdf.jpg", pie: "Las piezas del kit, cortadas en MDF." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/05-bicho-bot.jpg", pie: "Bicho-bot armado." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/06-robot-sobre-caja.jpg", pie: "El robot sobre su caja." },
        { tipo: "texto", titulo: "Las gráficas del kit", valor: "Las gráficas de la versión kit, la caja, el instructivo y las fichas, las diseñamos entre Patricia Ramírez y yo." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/07-grafica-caja.jpg", pie: "La gráfica de la caja: Bicho Bot, Aprender creando." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/08-instructivo.jpg", pie: "El instructivo que viene dentro del kit." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/09-ficha-actividad.jpg", pie: "La ficha de actividad, impresa en tabloide." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/10-tutorial-qr.jpg", pie: "La tarjeta con el código QR al video tutorial." },
        { tipo: "imagen", valor: "assets/img/proyectos/kits-educativos/01-caja.jpg", pie: "La caja del kit: cartón kraft con el sello Kit Maker impreso en serigrafía." }
      ]
    },
    {
      id: "mk-bot",
      titulo: "MK-BOT",
      estudio: "Ideo Maker",
      cliente: "",
      participacion: "Proceso de diseño, gráficas del kit y talleres",
      anio: "2024 — 2026",
      tags: ["Producto", "Robótica", "STEAM", "Fabricación digital", "Educación"],
      resumen:
        "Un kit de robótica modular con Arduino, pensado para armarse rápido y llegar pronto a lo importante: aprender a programar.",
      img: "assets/img/proyectos/mk-bot/01-mkbot.jpg",
      bloques: [
        { tipo: "texto", valor: "MK-BOT es el kit de robótica educativa de Ideo Maker, con Arduino UNO, sensores y piezas en MDF e impresión 3D. Es modular y está pensado para que se arme rápido, de modo que la clase llegue pronto a lo importante: aprender a programar. Primero en bloques, con Tinkercad, y después en texto, con Arduino IDE. En el camino se trabaja el diseño de piezas nuevas en Tinkercad, el pensamiento de diseño, las metodologías ágiles y el pensamiento lógico matemático." },
        { tipo: "lista", titulo: "Mi rol", valor: ["Parte del proceso de diseño, en las reuniones de mejora del kit", "Conceptos clave para el brief de diseño", "Gráficas del kit y primera versión de la pista de obstáculos", "Mejoras al puente H propio de Ideo Maker, para hacerlo más intuitivo", "Docencia con MK-BOT en talleres y cursos"] },
        { tipo: "texto", titulo: "Un kit que se sigue mejorando", valor: "MK-BOT lleva varias versiones. Después del primer diseño llegaron practicantes que mejoraron el kit; Elvis Andrade armó una plataforma para ensamblarlo y Diego López hizo el modelado y la impresión 3D de las piezas, a partir de las observaciones del equipo. En el camino, el puente H comercial se reemplazó por uno diseñado por Ideo Maker, más específico, que hizo Nelson Mora y que después modifiqué para que fuera más fácil de entender. Cada actividad en que lo usamos deja algo que mejorar o adaptar." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/02-piezas.jpg", pie: "Las piezas del kit, listas para armar." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/03-kits-preparados.jpg", pie: "Kits preparados antes de un taller." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/04-sensor-ultrasonido.jpg", pie: "MK-BOT con su sensor de ultrasonido." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/05-en-pista.jpg", pie: "MK-BOT siguiendo una línea en la pista." },
        { tipo: "texto", titulo: "En el aula", valor: "En 2025 hice con MK-BOT, junto a Nelson Mora, el taller de robótica de Ideo Maker en la Escuela Francisco Bilbao de Recoleta, de la Corporación Santa Cruz: dos cursos de seis meses cada uno. El kit también es la base de los bootcamps y de las capacitaciones docentes de las Aulas Impulsa." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/06-programacion.jpg", pie: "El robot junto al computador, en una clase de programación." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/07-programando.jpg", pie: "Programando MK-BOT desde el computador." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/08-ficha-tinkercad.jpg", pie: "La ficha de trabajo con Tinkercad, junto al robot." },
        { tipo: "texto", titulo: "La gráfica", valor: "La gráfica del kit incluye la caja, en dos tamaños, la lista ilustrada de materiales y las láminas de la pista de obstáculos, donde el robot recorre una plaza, un parque o una ciudad. Hice la primera versión de la pista, y el equipo la fue mejorando." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/09-grafica-caja.jpg", pie: "La gráfica de la caja, en sus dos tamaños." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/10-materiales.jpg", pie: "La lista ilustrada de materiales del kit." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/11-pista-plaza.jpg", pie: "Una de las láminas de la pista de obstáculos." },
        { tipo: "imagen", valor: "assets/img/proyectos/mk-bot/12-pista-animales.jpg", pie: "Los personajes de la pista." },
      ]
    },
    {
      id: "eloisa",
      titulo: "Eloísa",
      sello: "Proyecto universitario UDP",
      org: "faad-udp",
      cliente: "CESFAM",
      anio: "2018",
      tags: ["Diseño de servicios", "Salud pública", "Diseño de información", "Migración"],
      resumen:
        "Sistema de traducción español-créole para mujeres haitianas en el CESFAM: acceso a salud sexual y métodos anticonceptivos cuando el idioma es la primera barrera.",
      img: "assets/img/proyectos/eloisa/01-marca.jpg",
      bloques: [
        { tipo: "texto", valor: "Eloísa, o Èd Jinekolojik, es un sistema de traducción español-créole haitiano para la atención en salud de la población haitiana en Chile. Está pensado específicamente para mujeres y para el momento en que la barrera del idioma decide qué información recibe una paciente sobre su propia salud sexual." },
        { tipo: "texto", titulo: "El problema", valor: "En una consulta de salud sexual, no entender el idioma no significa entender menos: significa quedarse fuera de la decisión. Una mujer que no puede preguntar cómo se toma un anticonceptivo, qué efectos tiene o cada cuánto se repite, no está eligiendo un método, está recibiendo uno. Eso es lo que el proyecto intenta corregir, y por eso el material está en créole con el español en segundo plano, no al revés." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/02-pastillas.jpg", pie: "Grenn kontraseptif, pastillas anticonceptivas: una al día a la misma hora, con sus ventajas y desventajas explicadas por separado." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/03-inyectable-trimestral.jpg", pie: "Piki chak trimès, inyectable trimestral." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/04-inyectable-mensual.jpg", pie: "Piki chak mwa, inyectable mensual." },
        { tipo: "texto", titulo: "Cómo está resuelto", valor: "Cada método anticonceptivo tiene su ficha, y todas siguen la misma estructura: el nombre en créole con la traducción al español bajo el título, la frecuencia de uso destacada, y dos columnas enfrentadas con ventajas y desventajas. La ilustración es literal a propósito: el blíster con las pastillas marcadas, la jeringa, el gesto de la inyección. Cuando el texto falla, el dibujo todavía funciona." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/05-fichas.jpg", pie: "Ficha de información personal y de antecedentes gineco-obstétricos, bilingüe y con casillas para completar durante la consulta." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/06-ficha-obstetrica.jpg", pie: "El historial ginecológico traducido: menarquia, ciclo, antecedentes y síntomas, con apoyo gráfico para lo que cuesta nombrar." },
        { tipo: "texto", valor: "Junto a las fichas de métodos hay formularios de registro traducidos, que el profesional completa con la paciente. No son un folleto para llevarse: son la herramienta de la consulta misma. Eso obliga a que el material aguante el uso sobre el escritorio, con lápiz encima, y no solo la lectura." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/07-uso-1.jpg", pie: "El material en uso durante una atención." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/08-uso-2.jpg", pie: "Las fichas están pensadas para revisarse en mano, no para quedarse en un mesón." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/09-en-la-consulta.jpg", pie: "El sistema completo sobre el escritorio de la consulta, con el formulario en uso." },
        { tipo: "imagen", valor: "assets/img/proyectos/eloisa/10-profesional.jpg", pie: "La matrona explicando la ficha de pastillas anticonceptivas durante una atención." },
        { tipo: "texto", titulo: "Probado en consulta", valor: "El material no se quedó en la maqueta: se usó en atenciones reales, con la profesional explicando y la paciente siguiendo la ficha. Ahí se ve si funciona o no. Una ficha que hay que sostener con las dos manos, o que se dobla justo donde está el dato importante, falla en la consulta aunque se vea bien impresa." }
      ]
    }
  ],

  /* ---------- Cursos ----------
     Cada curso es una tarjeta en cursos.html y una página propia
     en curso.html?id=<id>.

     destacados  recuadros que se muestran bajo la descripción
     temario     una entrada por sesión, "detalle" es opcional
     galeria     tipo: "imagen" | "video" | "youtube"
     ---------------------------------------------------------- */
  cursos: [
    /* ============================================ 1 */
    {
      id: "tecnologia-futurista",
      nombre: "Tecnología Futurista",
      subtitulo: "Diseñando la tecnología de tu idea de futuro con impresión 3D",
      etiqueta: "Curso semestral",
      anio: "2023",
      periodo: "Segundo semestre 2023",
      cargo: "Profesor titular y creador del curso",
      institucion: "PENTA UC",
      nivel: "7º y 8º básico",
      duracion: "12 sesiones",
      equipo: "Ayudante: Felipe Rivera, psicólogo educacional",
      resumen: "Imaginar cómo será la vida en el año 2100 y construir, con impresión 3D y electrónica básica, la tecnología que esa humanidad necesitaría para resolver sus problemas cotidianos.",
      portada: "assets/img/cursos/portada-afiche-tecnologia-futurista.jpg",
      descripcion: [
        "El curso parte de una pregunta que a los estudiantes de 7º y 8º les resulta irresistible: ¿cómo será vivir en el año 2100? En vez de responderla con una redacción, la respondimos construyendo. Cada equipo definió un futuro posible para la humanidad, identificó un problema cotidiano dentro de ese futuro y diseñó el objeto que lo resolvería.",
        "La columna vertebral es el Design Thinking en sus cinco etapas, pero aterrizado a herramientas que un estudiante de 13 años puede dominar en un semestre: diseño especulativo y referentes de ciencia ficción para empatizar, árbol de problemas para definir, Tinkercad y electrónica básica para idear, impresión 3D y materiales reutilizados para prototipar, y una feria de aprendizajes abierta al público para testear.",
        "El resultado fue un conjunto de objetos que funciona como un kit de lo que existiría en el futuro: prototipos que encienden luces, activan motores e incorporan piezas impresas en 3D diseñadas por los propios estudiantes."
      ],
      destacados: [
        {
          titulo: "Curso de creación propia",
          texto: "Diseñé la propuesta educativa completa: el concepto, los objetivos, la secuencia de doce sesiones, los instrumentos de evaluación y el material de clase. Fue mi primer curso en PENTA UC."
        }
      ],
      temario: [
        { titulo: "Presentación y primer prototipado", detalle: "Metodología del curso, formación de equipos y ejercicio de prototipado rápido como rompehielos." },
        { titulo: "Futuros posibles", detalle: "Referentes de cine y literatura, collage del futuro y primera demostración de impresión 3D." },
        { titulo: "Personajes y espacios del futuro", detalle: "Mapa de empatía por equipos y primeros modelados en Tinkercad." },
        { titulo: "Definir el problema", detalle: "Árbol de problemas e impresión 3D de los avances de la sesión anterior." },
        { titulo: "Idear soluciones", detalle: "Lluvia de ideas en equipo y primeros circuitos: encender un LED." },
        { titulo: "Evaluación intermedia", detalle: "Modelo 3D individual de la solución ideada, exportado a STL y preparado en Cura." },
        { titulo: "Primer prototipo", detalle: "Prototipado con materiales reutilizados junto a las piezas ya impresas." },
        { titulo: "Dominar la impresión 3D", detalle: "Parámetros de impresión y comprobación de los circuitos del proyecto." },
        { titulo: "Presentación de avances", detalle: "Exposición por equipos y retroalimentación entre pares." },
        { titulo: "Revisión con experto invitado", detalle: "Un profesional externo revisa los prototipos y conversa con los equipos." },
        { titulo: "Preparación de la feria", detalle: "Bitácora final del proyecto y prototipado definitivo." },
        { titulo: "Feria de aprendizajes", detalle: "Evaluación final: exposición abierta de los prototipos terminados." }
      ],
      galeria: [
        { tipo: "imagen", src: "assets/img/cursos/afiche-tecnologia-futurista.jpg", pie: "Afiche del curso." },
        { tipo: "imagen", src: "assets/img/cursos/tecnologia-futurista-04.jpg", pie: "La impresora 3D trabajando en vivo durante la feria, junto a los prototipos terminados." },
        { tipo: "imagen", src: "assets/img/cursos/tecnologia-futurista-01.jpg", pie: "El puesto del curso, con el cartel del desafío: traer un control roto y llevarse una impresión 3D." },
        { tipo: "imagen", src: "assets/img/cursos/tecnologia-futurista-05.jpg", pie: "La mesa de exposición con los objetos del futuro construidos por los equipos." },
        { tipo: "imagen", src: "assets/img/cursos/tecnologia-futurista-03.jpg", pie: "Prototipo de un dispositivo de alimentación del futuro." },
        { tipo: "imagen", src: "assets/img/cursos/tecnologia-futurista-02.jpg", pie: "Interior de un prototipo: protoboard, motores y portapilas montados dentro de una carcasa de cartón." },
        { tipo: "imagen", src: "assets/img/cursos/tecnologia-futurista-06.jpg", pie: "El panel de cartón con el proceso completo del curso, montado para la feria." }
      ]
    },

    /* ============================================ 2 */
    {
      id: "sostenibilidad-en-accion",
      nombre: "Sostenibilidad en acción",
      subtitulo: "Líderes del cambio para un mundo más verde",
      etiqueta: "Curso de verano",
      anio: "2024",
      periodo: "Temporada Académica de Verano, enero 2024",
      cargo: "Profesor titular y creador del curso",
      institucion: "PENTA UC",
      nivel: "I y II medio",
      duracion: "9 sesiones, lunes a viernes",
      equipo: "Ayudante: Belén Rebolledo, magíster en Territorio y Paisaje",
      resumen: "Desarmar objetos tecnológicos descartados para entender de qué están hechos, y rediseñarlos con electrónica básica para darles una segunda vida.",
      portada: "assets/img/cursos/portada-afiche-sostenibilidad-en-accion.jpg",
      descripcion: [
        "La pregunta de entrada era concreta: ¿de qué está hecho lo que botamos? El curso empieza literalmente desarmando: controles de consola que dejaron de funcionar, abiertos con destornillador sobre la mesa hasta dejar cada componente a la vista y catalogado en una materioteca.",
        "Desde ahí el trabajo se vuelve proyectual. Con los Objetivos de Desarrollo Sostenible de la ONU y los principios de la economía circular como marco, cada equipo eligió un objeto cotidiano y lo rediseñó para reducir la cantidad de residuos que genera. La electrónica básica fue la herramienta que permitió que esos rediseños encendieran, se movieran y funcionaran de verdad.",
        "Al ser un curso de verano, la intensidad es otra: nueve sesiones seguidas de lunes a viernes, lo que obliga a un ritmo de proyecto mucho más comprimido que un semestre."
      ],
      destacados: [
        {
          titulo: "Curso de creación propia",
          texto: "Propuesta, programa, metodología y material diseñados por mí para la Temporada Académica de Verano de PENTA UC."
        }
      ],
      temario: [
        { titulo: "Residuos y objetos cotidianos", detalle: "Reconocer las problemáticas de la gestión de residuos y la sostenibilidad de los objetos artificiales." },
        { titulo: "Conceptos clave", detalle: "Economía circular, Objetivos de Desarrollo Sostenible y sociedad de consumo." },
        { titulo: "Desarmar para entender", detalle: "Desarme de objetos tecnológicos y construcción de una materioteca con los componentes." },
        { titulo: "Definir la problemática", detalle: "Selección del objeto a rediseñar y definición del usuario." },
        { titulo: "Prototipar", detalle: "Electrónica básica aplicada al rediseño del objeto elegido." },
        { titulo: "Presentación de avances", detalle: "Primeras versiones frente al curso." },
        { titulo: "Correcciones", detalle: "Ajustes a partir de la retroalimentación entre pares." },
        { titulo: "Evaluación final", detalle: "Exposición de los objetos rediseñados a un público específico." },
        { titulo: "Cierre", detalle: "Retroalimentación y reflexión sobre el proceso completo." }
      ],
      galeria: [
        { tipo: "imagen", src: "assets/img/cursos/afiche-sostenibilidad-en-accion.jpg", pie: "Afiche del curso." },
        { tipo: "imagen", src: "assets/img/cursos/sostenibilidad-01.jpg", pie: "Nueve controles desarmados y ordenados pieza por pieza: el punto de partida del curso." },
        { tipo: "imagen", src: "assets/img/cursos/sostenibilidad-02.jpg", pie: "Desarme de un control de consola, el primer ejercicio." },
        { tipo: "imagen", src: "assets/img/cursos/sostenibilidad-03.jpg", pie: "Materioteca: cada componente catalogado y dispuesto para su análisis." },
        { tipo: "imagen", src: "assets/img/cursos/sostenibilidad-04.jpg", pie: "Botones, gatillos y placas separados uno a uno." },
        { tipo: "imagen", src: "assets/img/cursos/sostenibilidad-05.jpg", pie: "Rediseño funcional con iluminación LED integrada." },
        { tipo: "imagen", src: "assets/img/cursos/sostenibilidad-06.jpg", pie: "Prototipo terminado: carcasa intervenida sobre electrónica recuperada." },
        { tipo: "imagen", src: "assets/img/cursos/sostenibilidad-07.jpg", pie: "Mapeo de materiales en la etapa de definición." }
      ]
    },

    /* ============================================ 3 */
    {
      id: "maquinas-fabulosas",
      nombre: "Máquinas fabulosas",
      subtitulo: "Diseño de juegos con mecanismos",
      etiqueta: "Curso semestral",
      anio: "2024",
      periodo: "Primer semestre 2024",
      cargo: "Profesor titular y creador del curso",
      institucion: "PENTA UC",
      nivel: "III y IV medio",
      duracion: "12 sesiones",
      equipo: "",
      resumen: "Palancas, poleas y engranajes llevados al diseño de juegos: mecanismos impresos en 3D que se convierten en experiencias lúdicas para un usuario real.",
      portada: "assets/img/cursos/portada-afiche-maquinas-fabulosas.jpg",
      descripcion: [
        "Este curso toma los mecanismos simples, un contenido que suele quedarse en la pizarra, y lo empuja hasta un producto jugable. Durante la primera mitad del semestre los estudiantes entienden y aplican palancas, poleas y engranajes, aprendiendo a modelarlos en Tinkercad y a imprimirlos en 3D con las tolerancias correctas para que encajen y giren.",
        "La segunda mitad cambia de registro: ya no se trata de que el mecanismo funcione, sino de que le sirva a alguien. Cada equipo construyó un perfil de usuario, definió una necesidad y transformó su mecanismo en una experiencia de juego diseñada para esa persona.",
        "Al ser III y IV medio, el nivel de exigencia técnica es el más alto de todos mis cursos: engranajes complejos modelados desde cero, sistemas de transmisión que combinan varias etapas y prototipos que tienen que resistir el uso repetido de quien juega."
      ],
      destacados: [
        {
          titulo: "Curso de creación propia",
          texto: "Diseñé el curso completo, incluida la progresión técnica que lleva de un mecanismo básico a un sistema de transmisión modelado e impreso por los propios estudiantes."
        }
      ],
      temario: [
        { titulo: "Presentación y formación de equipos", detalle: "Reglas, programa y planificación del trabajo del semestre." },
        { titulo: "Electrónica básica y palancas", detalle: "Primeros circuitos y el más simple de los mecanismos." },
        { titulo: "Tinkercad y poleas", detalle: "Modelado 3D aplicado a sistemas de transmisión por correa." },
        { titulo: "Engranajes", detalle: "Relaciones de transmisión, módulo y número de dientes." },
        { titulo: "Impresión 3D y creación de juegos", detalle: "Materializar los mecanismos y empezar a pensarlos como juego." },
        { titulo: "Evaluación intermedia", detalle: "Cada equipo presenta el mecanismo que llevará al proyecto final." },
        { titulo: "Etapas del proyecto final", detalle: "La metodología de diseño aplicada al trabajo que viene." },
        { titulo: "Definir usuario y problemática", detalle: "Qué necesidad resuelve el juego y para quién está pensado." },
        { titulo: "Idear y prototipar", detalle: "Primeras versiones jugables del proyecto." },
        { titulo: "Avances y retroalimentación", detalle: "Presentación al curso y crítica entre pares." },
        { titulo: "Mejorar y terminar", detalle: "Últimos ajustes mecánicos y de experiencia de juego." },
        { titulo: "Feria de aprendizajes", detalle: "Presentación del proyecto final para evaluación." }
      ],
      galeria: [
        { tipo: "imagen", src: "assets/img/cursos/afiche-maquinas-fabulosas.jpg", pie: "Afiche del curso." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-01.jpg", pie: "Engranajes impresos en 3D por los equipos: distintos módulos y relaciones de transmisión." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-02.jpg", pie: "Mecanismo de engranajes con manivela: la transmisión completa en una pieza ensamblada." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-03.jpg", pie: "Sistema de poleas construido con materiales simples para probar el principio antes de imprimirlo." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-07.jpg", pie: "Engranajes internos alojados en una carcasa impresa." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-06.jpg", pie: "Prueba de encaje sobre una base de cartón perforada." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-13.jpg", pie: "Construcción de la estructura del juego con cartón y silicona caliente." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-11.jpg", pie: "Presentación de un mecanismo de palancas ante el curso." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-14.jpg", pie: "Papelógrafo del proyecto junto al mecanismo terminado." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-09.jpg", pie: "Trabajo sobre el papelógrafo: perfil de usuario, referentes y decisiones de diseño." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-10.jpg", pie: "Documentación de un equipo: perfil del usuario, referentes y el mecanismo de engranajes elegido." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-05.jpg", pie: "Diagrama de un equipo: manivela, cinta transportadora y patas de soporte." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-04.jpg", pie: "Tablero de juego pintado a mano sobre el que corre el mecanismo." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-12.jpg", pie: "Demostración del juego terminado en la presentación final." },
        { tipo: "imagen", src: "assets/img/cursos/maquinas-fabulosas-08.jpg", pie: "Juego de mesa terminado, con piezas impresas en 3D." }
      ]
    },

    /* ============================================ 4 */
    {
      id: "robots-makers-en-accion",
      nombre: "Robots Makers en Acción",
      subtitulo: "Crea tu primer robot explorador",
      etiqueta: "Curso semestral",
      anio: "2024",
      periodo: "Segundo semestre 2024",
      cargo: "Profesor titular y creador del curso",
      institucion: "PENTA UC",
      nivel: "1º y 2º medio",
      duracion: "14 sesiones",
      equipo: "Ayudante: Elvis Andrade Torres",
      resumen: "El curso donde nació el robot educativo: un explorador construido desde cero, programado en Arduino y controlado por Wi-Fi, con piezas impresas en 3D por los propios estudiantes.",
      portada: "assets/img/cursos/portada-afiche-robots-makers-en-accion.jpg",
      descripcion: [
        "Este es el curso que cambió los tres siguientes. Para poder enseñar robótica sin depender de kits comerciales caros y cerrados, junto a Elvis Andrade diseñamos y construimos un robot educativo propio: chasis, electrónica, puente H para el control de motores y firmware con control por Wi-Fi desde el navegador.",
        "Con esa base, los estudiantes no arman un kit siguiendo instrucciones: construyen su robot desde cero, lo programan en la IDE de Arduino y diseñan en Tinkercad las piezas que necesitan (brazos, pinzas, soportes) para que su explorador resuelva la misión que ellos mismos definieron.",
        "La primera mitad del semestre mantiene la estructura de futuros posibles y problemas cotidianos; la segunda se vuelca completamente al robot, la programación y el prototipado, hasta la feria de aprendizajes final que reúne a todos los cursos del programa."
      ],
      destacados: [
        {
          titulo: "Curso de creación propia",
          texto: "Propuesta, programa, metodología y material diseñados por mí."
        },
        {
          titulo: "Robot educativo desarrollado para este curso",
          texto: "Junto a Elvis Andrade creamos un robot educativo propio para poder dictar este curso: estructura, electrónica, control por Wi-Fi y piezas imprimibles. El mismo robot se convirtió después en la base de Misión Espacial y Robot Espacial."
        }
      ],
      temario: [
        { titulo: "Presentación y formación de equipos", detalle: "Programa, reglas y planificación del semestre." },
        { titulo: "Futuros posibles de la humanidad", detalle: "Diseño especulativo como punto de partida." },
        { titulo: "Problemas cotidianos del futuro", detalle: "Definición de la problemática que resolverá cada robot." },
        { titulo: "Programación básica e impresión 3D", detalle: "Primeros pasos en la IDE de Arduino y en el modelado de piezas." },
        { titulo: "Principios de impresión 3D", detalle: "Aplicarlos a las piezas que llevará el prototipo." },
        { titulo: "Primer robot", detalle: "Evaluación intermedia: robot funcional, papelógrafo y demostración en vivo." },
        { titulo: "Prototipar las soluciones", detalle: "Desarrollo de las propuestas presentadas en la evaluación intermedia." },
        { titulo: "Presentación de avances", detalle: "Estado del robot y de la solución frente al curso." },
        { titulo: "Mejora de la propuesta", detalle: "Ajustes mecánicos, electrónicos y de programación." },
        { titulo: "Retroalimentación entre pares", detalle: "Cada equipo evalúa el trabajo de los demás." },
        { titulo: "Segunda ronda de mejoras", detalle: "Últimas correcciones antes del cierre." },
        { titulo: "Preparación de la exposición", detalle: "Discurso, material gráfico y demostración." },
        { titulo: "Cierre del proyecto", detalle: "Presentación del proyecto final para evaluación." },
        { titulo: "Feria de aprendizajes", detalle: "Muestra conjunta con todos los cursos del programa." }
      ],
      galeria: [
        { tipo: "imagen", src: "assets/img/cursos/afiche-robots-makers-en-accion.jpg", pie: "Afiche del curso." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-01.jpg", pie: "El robot educativo en su versión de trabajo: chasis, motores, puente H y microcontrolador con Wi-Fi." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-08.jpg", pie: "Clase sobre el puente H y el control de motores, la pieza clave del robot." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-02.jpg", pie: "Primeras pruebas de desplazamiento sobre la mesa." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-03.jpg", pie: "Robot con pinza y accesorios diseñados e impresos por el equipo para cumplir su misión." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-04.jpg", pie: "Mesa de trabajo durante la preparación de los kits: motores reductores, herramientas y cableado." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-05.jpg", pie: "Placas y componentes preparados para el armado." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-09.jpg", pie: "Carrera de robots en el suelo de la sala durante la evaluación." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-06.jpg", pie: "Varios robots en desarrollo, cada uno con su propia carcasa y accesorios." },
        { tipo: "imagen", src: "assets/img/cursos/robots-makers-07.jpg", pie: "Prueba de desplazamiento con la carcasa montada." }
      ]
    },

    /* ============================================ 5 */
    {
      id: "mision-espacial",
      nombre: "Misión Espacial",
      subtitulo: "Robótica y exploración: construir robots que conquistan nuevos mundos",
      etiqueta: "Curso de verano",
      anio: "2025",
      periodo: "CREA UC, enero 2025",
      cargo: "Profesor titular y creador del curso",
      institucion: "CREA UC · PENTA UC",
      nivel: "8 y 9 años",
      duracion: "6 días, lunes a sábado",
      equipo: "",
      resumen: "La versión para niños y niñas de 8 y 9 años: una misión espacial distinta cada día, construyendo y programando robots exploradores con materiales cotidianos y piezas impresas en 3D.",
      portada: "assets/img/cursos/portada-afiche-mision-espacial.jpg",
      descripcion: [
        "Adaptar robótica real a estudiantes de 8 y 9 años obliga a cambiar todo el andamiaje sin bajar el nivel técnico. La solución fue estructurar el curso como una serie de misiones espaciales: cada día plantea un desafío concreto (navegar, aterrizar, desplazarse, personalizar) y el robot va creciendo misión a misión.",
        "El robot educativo desarrollado el semestre anterior hizo posible este curso. Al tener una base propia y confiable, pude entregar a niños de esa edad un robot que de verdad se mueve y se controla, en lugar de una maqueta que solo lo aparenta.",
        "La evaluación de cada misión tiene tres niveles: básico, medio y avanzado. Eso permite que un grupo con ritmos muy distintos avance junto sin que nadie quede fuera. El curso cierra con una muestra, un discurso preparado por cada equipo y entrega de diplomas."
      ],
      destacados: [
        {
          titulo: "Curso de creación propia",
          texto: "Diseñé la propuesta completa para CREA UC, incluida la adaptación de contenidos de robótica a un rango etario de 8 y 9 años."
        },
        {
          titulo: "Sobre el robot educativo",
          texto: "Este curso se apoya en el robot educativo que creamos con Elvis Andrade para Robots Makers en Acción."
        }
      ],
      temario: [
        { titulo: "Empatizar: ¿qué es un robot?", detalle: "Tipos, usos y rol de los robots en la exploración espacial. Actividad de integración." },
        { titulo: "Definir: electrónica básica", detalle: "Misión 2: diseñar un sistema para navegar el espacio y sortear los desafíos identificados." },
        { titulo: "Idear: sistema de aterrizaje", detalle: "Misión 3: prototipo de aterrizaje con materiales simples y simulación con pesos." },
        { titulo: "Prototipar: el vehículo", detalle: "Conexión de motores al control remoto, ensamblaje y optimización del vehículo." },
        { titulo: "Testear: personalización y discurso", detalle: "Terminar los prototipos, preparar la maqueta y el discurso de presentación." },
        { titulo: "Muestra final", detalle: "Ensayo general, presentación de cada equipo y entrega de diplomas." }
      ],
      galeria: [
        { tipo: "imagen", src: "assets/img/cursos/afiche-mision-espacial.jpg", pie: "Afiche del curso." },
        { tipo: "imagen", src: "assets/img/cursos/mision-espacial-01.jpg", pie: "La flota de robots durante la preparación del curso." },
        { tipo: "imagen", src: "assets/img/cursos/mision-espacial-02.jpg", pie: "Robots y notebooks listos para la sesión del día." },
        { tipo: "imagen", src: "assets/img/cursos/mision-espacial-03.jpg", pie: "Los robots dispuestos en la sala antes de empezar la misión." },
        { tipo: "imagen", src: "assets/img/cursos/mision-espacial-07.jpg", pie: "Primer circuito: encender un LED en la protoboard." },
        { tipo: "imagen", src: "assets/img/cursos/mision-espacial-05.jpg", pie: "Robot con la estructura y los personajes de la misión montados encima." },
        { tipo: "imagen", src: "assets/img/cursos/mision-espacial-06.jpg", pie: "Robot personalizado por su equipo al cierre del curso." },
        { tipo: "imagen", src: "assets/img/cursos/mision-espacial-04.jpg", pie: "El terreno de la misión, dibujado y construido por los equipos." }
      ]
    },

    /* ============================================ 6 */
    {
      id: "robot-espacial",
      nombre: "Robot Espacial",
      subtitulo: "Crea y controla tu robot explorador",
      etiqueta: "Curso semestral",
      anio: "2025",
      periodo: "Primer semestre 2025",
      cargo: "Profesor titular y creador del curso",
      institucion: "PENTA UC",
      nivel: "7º y 8º básico",
      duracion: "12 sesiones",
      equipo: "",
      resumen: "Un semestre completo de exploración espacial: del primer circuito al robot controlado remotamente por Wi-Fi, con piezas propias modeladas en Tinkercad.",
      portada: "assets/img/cursos/portada-afiche-robot-espacial.jpg",
      descripcion: [
        "Robot Espacial lleva la lógica de las misiones a un formato semestral, con más tiempo para profundizar en cada capa técnica. Los estudiantes empiezan por entender las problemáticas reales de los viajes espaciales y terminan con un robot explorador que programan y controlan de forma remota a través de Wi-Fi.",
        "La progresión es deliberada: primero la metodología de diseño para abordar problemas complejos, después electrónica, después programación, y solo entonces el modelado 3D de las piezas que cada robot necesita. Cada capa se evalúa antes de montar la siguiente.",
        "El curso usa el mismo robot educativo de base, lo que permite dedicar el tiempo de clase a diseñar y resolver en vez de a pelear con hardware que no funciona."
      ],
      destacados: [
        {
          titulo: "Curso de creación propia",
          texto: "Propuesta, programa, metodología y material diseñados por mí."
        },
        {
          titulo: "Sobre el robot educativo",
          texto: "Tercer curso construido sobre el robot que creamos con Elvis Andrade para Robots Makers en Acción."
        }
      ],
      temario: [
        { titulo: "Introducción a la exploración espacial", detalle: "Problemáticas reales de los viajes espaciales como punto de partida." },
        { titulo: "Metodología de diseño", detalle: "Cómo abordar problemas complejos desde la creación de prototipos." },
        { titulo: "Fundamentos de electrónica básica", detalle: "Circuitos, componentes y primeras conexiones." },
        { titulo: "Introducción a la programación", detalle: "Estructura del código y control de los primeros movimientos." },
        { titulo: "Preparación de la evaluación intermedia", detalle: "Instrucciones, rúbrica y organización de los equipos." },
        { titulo: "Evaluación intermedia", detalle: "Propuestas frente a las problemáticas de los viajes espaciales." },
        { titulo: "Introducción al modelado 3D", detalle: "Tinkercad aplicado a las piezas que necesita cada robot." },
        { titulo: "Programación del robot", detalle: "Control de motores y comunicación por Wi-Fi." },
        { titulo: "Pruebas finales y optimización", detalle: "Ajuste del comportamiento del robot en recorridos de prueba." },
        { titulo: "Preparación de la evaluación final", detalle: "Material de presentación y ensayo." },
        { titulo: "Evaluación final y feria de aprendizajes", detalle: "Muestra de los robots terminados." },
        { titulo: "Retroalimentación final", detalle: "Cierre y reflexión sobre el proceso del semestre." }
      ],
      galeria: [
        { tipo: "imagen", src: "assets/img/cursos/afiche-robot-espacial.jpg", pie: "Afiche del curso." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-01.jpg", pie: "Motores, ruedas y controladores preparados para el armado." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-05.jpg", pie: "Preparación de los kits antes de la sesión." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-07.jpg", pie: "Clase de modelado 3D: cada estudiante trabajando su pieza en Tinkercad." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-06.jpg", pie: "Pieza personalizada modelada en Tinkercad antes de imprimirla." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-08.jpg", pie: "Modelado de una carcasa a medida para el robot." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-11.jpg", pie: "La interfaz de control del robot, programada por los estudiantes en HTML." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-12.jpg", pie: "Control LED Galáctico: una de las interfaces desarrolladas por un equipo." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-13.jpg", pie: "Código e interfaz lado a lado durante el desarrollo." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-02.jpg", pie: "Prototipo de estructura construido con materiales simples antes del montaje electrónico." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-03.jpg", pie: "Carcasa de cartón montada sobre el chasis, con la electrónica y las baterías alojadas dentro." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-14.jpg", pie: "Robot terminado con carcasa de cartón diseñada por su equipo." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-10.jpg", pie: "Robot con carcasa impresa en 3D, listo para la evaluación." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-09.jpg", pie: "Terreno de la misión construido para la evaluación final." },
        { tipo: "imagen", src: "assets/img/cursos/robot-espacial-04.jpg", pie: "Prueba de recorrido sobre un terreno construido en la sala." }
      ]
    },

    /* ============================================ 7 */
    {
      id: "robots-y-juegos",
      nombre: "Al tablero y Robots",
      subtitulo: "Robots y juegos inteligentes",
      etiqueta: "Curso semestral",
      anio: "2025",
      periodo: "Segundo semestre 2025",
      cargo: "Profesor titular y creador del curso",
      institucion: "PENTA UC",
      nivel: "IV medio",
      duracion: "12 sesiones",
      equipo: "",
      resumen: "Robots que juegan: programación por bloques y código, diseño centrado en el usuario y tableros construidos por los propios equipos para poner a prueba cada máquina.",
      portada: "assets/img/cursos/portada-afiche-robots-y-juegos.jpg",
      descripcion: [
        "El curso más reciente cruza las dos líneas que venía trabajando por separado: la robótica de los cursos espaciales y el diseño de juegos de Máquinas fabulosas. Los equipos ensamblan un robot, lo programan primero por bloques y después modificando el código directamente, y construyen el tablero o terreno sobre el que ese robot tiene que desempeñarse.",
        "La etapa de empatía es explícita: cada equipo elige un tipo de usuario (niños pequeños, adultos mayores, alguien con una necesidad específica) y define cómo debe comportarse el robot para esa persona. El diseño de interacción deja de ser un accesorio y pasa a determinar la mecánica del juego."
      ],
      destacados: [
        {
          titulo: "Curso de creación propia",
          texto: "Propuesta, programa, metodología y material diseñados por mí."
        }
      ],
      temario: [
        { titulo: "Introducción y desafío de prototipado", detalle: "Pensamiento de diseño y trabajo en equipo: primer prototipo con materiales reciclados." },
        { titulo: "Exploración del kit y prototipo físico", detalle: "Componentes del robot, instalación de la IDE y planificación en papel antes de construir en cartón." },
        { titulo: "Programación básica y diseño 3D", detalle: "Carga de código, control por Wi-Fi desde el navegador y modelado de herramientas en Tinkercad." },
        { titulo: "Profundización en programación", detalle: "Estructuras condicionales y de repetición, y revisión de la rúbrica del desafío intermedio." },
        { titulo: "Integración de programación y prototipo", detalle: "Coordinar electrónica, código y estructura física en un único sistema funcional." },
        { titulo: "Evaluación intermedia", detalle: "Robot funcional capaz de resolver el desafío definido, con presentación y bitácora." }
      ],
      galeria: [
        { tipo: "imagen", src: "assets/img/cursos/afiche-robots-y-juegos.jpg", pie: "Afiche del curso." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-08.jpg", pie: "Tablero terminado de un equipo: el recorrido dibujado a mano y el microcontrolador montado sobre el mapa." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-09.jpg", pie: "El robot controlado desde el teléfono mientras recorre el tablero." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-01.jpg", pie: "Robot sobre el mapa de papel durante una partida de prueba." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-02.jpg", pie: "Recorrido completo del tablero, con las zonas dibujadas por el equipo." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-03.jpg", pie: "Tablero de juego diseñado por un equipo, con piezas impresas en 3D." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-10.jpg", pie: "Arena de cartón con cuadrícula y arcos: otro formato de desafío para el mismo robot." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-11.jpg", pie: "El mazo de cartas del juego: Concepto, Objeto y Restricción, las tres variables con las que juegan los equipos." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-15.jpg", pie: "Electrónica y cartas dispuestas para una sesión de prueba." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-16.jpg", pie: "Pantalla LCD y protoboard: la interfaz física del juego." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-04.jpg", pie: "Mesa de trabajo durante el diseño de la mecánica del juego." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-05.jpg", pie: "Cartas, fichas y componentes del juego en desarrollo." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-12.jpg", pie: "Panel de storyboard: cada viñeta es un momento de la partida." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-13.jpg", pie: "Plano del recorrido dibujado a mano antes de construirlo." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-14.jpg", pie: "Bocetos de mecánica de juego sobre la mesa de trabajo." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-17.jpg", pie: "Partida de prueba sobre el terreno con relieve." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-06.jpg", pie: "Prueba del robot sobre un terreno con relieve." },
        { tipo: "imagen", src: "assets/img/cursos/robots-juegos-07.jpg", pie: "Primeras pruebas de recorrido sobre el mapa de papel." }
      ]
    }
  ],

  /* ---------- Proyectos hechos con IA ----------
     Aparecen en el Catálogo junto a proyectos y cursos.
     Las fichas largas viven en "proyectos IA/<id>/proyecto.md";
     este bloque se genera desde ahí, no se escribe a mano.

     tipo         lo que sale como etiqueta en la tarjeta
     herramienta  con qué IA se construyó
     etiquetas    vocabulario cerrado, para el buscador futuro
     ---------------------------------------------------------- */
  apps: [
    {
      id: "carta-astral",
      titulo: "Carta Astral Interactiva",
      tipo: "Aplicación",
      herramienta: "Claude Code",
      anio: "2026",
      fecha: "2026-12",
      estado: "en desarrollo",
      dominio: "Educación",
      link: "https://fewiyo.github.io/carta-astral/",
      repo: "https://github.com/Fewiyo/carta-astral",
      repoPublico: true,
      resumen: "Una carta astral que se mira en vez de leerse: los planetas en su lugar exacto el día y la hora en que naciste, sobre la rueda del zodiaco y sobre el sistema solar.",
      portada: "assets/img/ia/carta-astral/00-portada.png",
      etiquetas: ["Aplicación", "Educación", "JavaScript", "API pública", "Programado con IA", "Investigación con IA"],
      descripcion: [
        "Las calculadoras de carta astral más visitadas piden la fecha, la hora y el país, y devuelven un informe de texto. Esta parte del mismo dato y lo muestra: la rueda del zodiaco con las casas, los aspectos entre planetas y una vista del sistema solar desde arriba, con una línea de tiempo que deja ver cómo se movía el cielo un año antes y un año después del nacimiento.",
        "Las posiciones salen de efemérides astronómicas reales (astronomy-engine) y las casas se calculan con el sistema Placidus. La ciudad se busca por nombre y de ahí salen las coordenadas y la zona horaria, que es donde suelen fallar estas herramientas: la hora local de 1990 en Santiago no es la de hoy.",
        "Encima de eso hay interpretación: un mensaje semanal armado con los tránsitos reales de la semana, los grandes tránsitos de los próximos doce meses, compatibilidad de pareja por sinastría y los signos de otras culturas (chino con su Año Nuevo lunar, védico sideral con nakshatra, nawal maya y árbol celta). Cada sistema dice qué convención usa, y la página lo presenta como lo que es: una tradición cultural, no una predicción.",
      ],
      bitacora: [
        { fecha: "2026-12-01", titulo: "Publicado", texto: "Sitio estático en GitHub Pages, con la librería de efemérides incluida para no depender de un CDN." },
        { fecha: "2026-12-01", titulo: "Otras culturas", texto: "Horóscopo chino con Año Nuevo lunar calculado, astrología védica con ayanamsa Lahiri, Tzolk'in maya (correlación 584283) y árbol celta." },
        { fecha: "2026-12-01", titulo: "Pareja, futuro y mensaje semanal", texto: "Sinastría con los contactos clave, tránsitos de planetas lentos a doce meses y un mensaje que cambia cada lunes." },
        { fecha: "2026-12-01", titulo: "Primera versión", texto: "Rueda zodiacal, vista del sistema solar, casas Placidus e interpretaciones por planeta, signo y casa." },
      ],
      galeria: [
        { src: "assets/img/ia/carta-astral/01-sistema-solar.png", pie: "La vista del sistema solar: los planetas donde estaban el día del nacimiento, y la línea de la Tierra al Sol que define el signo solar." },
      ]
    },
    {
      id: "mirada-activa",
      titulo: "Mirada Activa",
      tipo: "Aplicación",
      herramienta: "Claude Code",
      anio: "2026",
      fecha: "2026-11",
      estado: "en desarrollo",
      dominio: "Educación, Salud",
      link: "https://japortafolio.com/demos/mirada-activa/",
      resumen: "Un juego de causa y efecto para niños con altas necesidades de apoyo: mueven la cabeza frente a la cámara y una luz en la pantalla los sigue.",
      portada: "assets/img/ia/mirada-activa/00-portada.png",
      etiquetas: ["Aplicación", "Educación", "Salud", "MediaPipe", "IA en el producto", "JavaScript", "Programado con IA", "Claude Code"],
      descripcion: [
        "Mirada Activa es un juego web pensado para niños que no pueden usar un mouse ni una pantalla táctil, pero sí mover la cabeza. La cámara del computador sigue la nariz del niño y la convierte en una luz cálida que recorre la pantalla. Cada movimiento tiene una respuesta inmediata en imagen y sonido, que es la base de los juegos de causa y efecto.",
        "Tiene cuatro niveles que van de lo más simple a lo más exigente. En Mover, cualquier movimiento suelta burbujas y notas. En Seguir, la luz deja una estela detrás de la cabeza. En Objetivo, hay que llevar la luz a un círculo y quedarse ahí un segundo. En Unir puntos, se unen los números en orden hasta que aparece un dibujo: una casa, una estrella, un corazón, un pez o un barco.",
        "El adulto que acompaña tiene un panel propio para elegir el nivel, ajustar la sensibilidad para que un movimiento pequeño del cuello recorra toda la pantalla, agrandar el objetivo, apagar el sonido u ocultar la imagen de la cámara. Con la tecla C se recentra si el niño cambió de postura. Si no hay cámara, se juega con el mouse.",
        "Las decisiones de diseño apuntan a no sobreestimular: fondo nocturno tranquilo, sin parpadeos, sonidos suaves en escala pentatónica y celebraciones breves. La detección de cara usa MediaPipe y corre entera en el navegador: la imagen de la cámara no sale del computador. Todo el juego es un solo archivo HTML.",
      ],
      bitacora: [
        { fecha: "2026-12-01", titulo: "Publicado en el portafolio", texto: "El juego queda jugable en línea, en el mismo archivo que se probó." },
        { fecha: "2026-11-25", titulo: "Primera versión", texto: "Cuatro niveles, panel del adulto y seguimiento de cara con MediaPipe en el navegador, en un solo archivo HTML." },
      ],
      galeria: [
        { src: "assets/img/ia/mirada-activa/00-unir-puntos.png", pie: "El nivel Unir puntos, a medio camino de la casa. A la izquierda, el panel del adulto." },
      ]
    },
    {
      id: "plataforma-grasshopper",
      titulo: "Plataforma desde Grasshopper",
      tipo: "Plataforma web",
      herramienta: "Claude",
      anio: "2026",
      fecha: "2026-11",
      estado: "en desarrollo",
      dominio: "Diseño paramétrico, Fabricación digital",
      link: "https://japortafolio.com/demos/plataforma-grasshopper/",
      resumen: "Subes una definición de Grasshopper y sus sliders y toggles se convierten en una plataforma web donde cambias los parámetros y la pieza se redibuja en 3D al instante.",
      portada: "assets/img/ia/plataforma-grasshopper/00-plataforma.png",
      etiquetas: ["Plataforma web", "Diseño paramétrico", "Fabricación digital", "JavaScript", "Programado con IA"],
      descripcion: [
        "Una plataforma web que toma un archivo de Grasshopper y lo convierte en una interfaz: lee los sliders y toggles de la definición, con su rango y su valor, y los muestra como controles. Es la idea de ShapeDiver, pero corriendo entera en el navegador, sin servidor y sin Rhino.",
        "Lee el formato .gh directamente, que es el mismo contenido que el .ghx guardado con compresión, y también abre .ghx. Cada parámetro se puede renombrar, se puede deshacer con Ctrl+Z y volver a los valores del archivo, y la plataforma puede devolver el archivo con los valores elegidos para abrirlo de nuevo en Grasshopper.",
        "Una limitación asumida: una página web no puede ejecutar Grasshopper. Por eso el visor dibuja una pieza de referencia, un agarre de escalada, y cada parámetro del archivo se vincula a una de sus medidas. Calcular la geometría exacta de cualquier definición requiere un servidor como Rhino Compute o ShapeDiver.",
      ],
      bitacora: [
        { fecha: "2026-11-27", titulo: "Lectura de archivos .gh", texto: "Se descifra el formato binario de Grasshopper a partir de un archivo propio. La plataforma abre .gh y .ghx y lee sliders y toggles." },
        { fecha: "2026-11-27", titulo: "Arranca el proyecto", texto: "Primer visor de agarres de escalada paramétricos, con sliders que redibujan la pieza en tiempo real y exportan un archivo STL." },
      ],
      galeria: [
        { src: "assets/img/ia/plataforma-grasshopper/00-plataforma.png", pie: "La plataforma con su pieza de referencia: cada parámetro del archivo se vincula a una de sus medidas." },
      ]
    },
    {
      id: "nesting-laser",
      titulo: "Nesting para corte láser",
      tipo: "Plataforma web",
      herramienta: "Claude Code",
      anio: "2026",
      fecha: "2026-12",
      estado: "en desarrollo",
      dominio: "Fabricación digital",
      link: "https://japortafolio.com/demos/nesting-laser/",
      repo: "https://github.com/Fewiyo/nesting-laser",
      repoPublico: true,
      resumen: "Subes piezas en SVG o DXF y la plataforma las acomoda en la plancha para gastar el menor material posible; después las mueves a mano y descargas el archivo de corte.",
      portada: "assets/img/ia/nesting-laser/00-nesting.png",
      etiquetas: ["Plataforma web", "Fabricación digital", "JavaScript", "Programado con IA", "Claude Code"],
      descripcion: [
        "Una herramienta de nesting que corre entera en el navegador: recibe piezas en SVG o DXF, convierte sus medidas a milímetros, reconoce los agujeros de cada pieza y las acomoda en una plancha de 400×800 mm, o del tamaño que se indique, respetando la separación entre piezas y el margen al borde.",
        "El acomodo prueba rotaciones cada 90°, 45° o 15° y abre planchas nuevas cuando no cabe todo. Luego cada pieza se puede arrastrar, rotar o quitar, y la plataforma marca en rojo las que se cruzan o se salen de la plancha. El resultado se descarga en SVG en milímetros y en DXF R12, listos para la cortadora.",
        "Una limitación asumida: no anida piezas chicas dentro de los agujeros de las grandes, y las curvas se exportan como polilíneas finas.",
      ],
      bitacora: [
        { fecha: "2026-12-02", titulo: "Arranca el proyecto", texto: "Primera versión: importación SVG y DXF, nesting automático, edición a mano con detección de choques y exportación SVG y DXF." },
      ],
      galeria: [
        { src: "assets/img/ia/nesting-laser/00-nesting.png", pie: "Piezas de una lámpara acomodadas en una plancha de 400×800 mm." },
      ]
    },
    {
      id: "sku",
      /* Escondido del catalogo hasta que existan las capturas.
         Ponlo en false, o borra la linea, y vuelve a aparecer. */
      oculto: true,
      titulo: "SKU",
      tipo: "Aplicación",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "en desarrollo",
      dominio: "Comercio",
      link: "",
      repo: "https://github.com/Fewiyo/sku",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "De una planilla de Excel a un inventario con etiquetas QR imprimibles y una página por producto.",
      portada: "",
      etiquetas: ["Aplicación", "Comercio", "Next.js", "Supabase", "Vercel", "Programado con IA", "Codex", "Claude Code"],
      descripcion: [
        "SKU toma una planilla de Excel de productos y la convierte en tres cosas de una pasada: un código único por producto, una etiqueta imprimible con su código QR, y un inventario consultable. Cada producto queda además con su propia página web, de modo que escanear la etiqueta pegada en la caja lleva directo a la ficha de lo que hay adentro.",
        "Es el proyecto más reciente del conjunto y el que más se parece a una herramienta de trabajo y no a un experimento: resuelve un problema de bodega concreto, no una pregunta técnica.",
        "No se quedó en la idea. Cada establecimiento ve solo su inventario, detrás de un login. Las etiquetas salen en 20×50 mm en las dos orientaciones, con un diseño que las cuadra en la hoja sin desperdicio. Y hay un comando para probar la conexión a la base sin redesplegar: eso último es de alguien que ya se cansó de depurar a ciegas.",
      ],
      bitacora: [
        { fecha: "2026-07-29", titulo: "Etiquetas que cuadran en la hoja", texto: "Etiquetas de 20×50 mm en las dos orientaciones, con un diseño de página que las calza sin desperdiciar papel." },
        { fecha: "2026-07-29", titulo: "Un local no ve el inventario de otro", texto: "Entra el aislamiento por establecimiento en la base de datos, detrás de un login. Las rutas de datos pasan a responder con un error claro en vez de mandar a la pantalla de inicio de sesión, que es lo correcto cuando quien llama es un programa y no una persona." },
        { fecha: "2026-07-27", titulo: "Arranca el proyecto", texto: "Generación de códigos, etiquetas QR imprimibles, inventario desde planilla y una página por producto." },
      ],
      galeria: [
      ]
    },
    {
      id: "ansiosos",
      titulo: "AnsioSOS",
      tipo: "Aplicación",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "en desarrollo",
      dominio: "Salud, Educación",
      link: "https://ansiosos.vercel.app",
      repo: "https://github.com/Fewiyo/ansiosos",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "La memoria de título de 2021 convertida en una plataforma real para manejar la ansiedad universitaria.",
      portada: "assets/img/ia/ansiosos/00-web.png",
      etiquetas: ["Aplicación", "Salud", "Educación", "React", "PWA", "Vercel", "Programado con IA", "Investigación con IA", "Codex", "Claude Code"],
      descripcion: [
        "AnsioSOS es una plataforma psicoeducativa para que estudiantes universitarios manejen la ansiedad: contenido, ejercicios y un plan de seguridad personal. Es la reformulación funcional de mi memoria de título de Diseño Industrial (UDP, 2021, aprobada con distinción), que hasta ahora solo existía como prototipo navegable en Adobe XD. Pasó de ser una maqueta a diecisiete componentes y catorce pantallas que de verdad funcionan.",
        "La parte más seria del proyecto no es el código, es el modelo de privacidad. Los datos están clasificados en tres niveles según qué tan sensibles son, con una línea que no se cruza: los pensamientos, el chat y la ideación nunca salen del dispositivo. El principio para el panel institucional es que la institución ve el bosque y nunca los árboles: solo agregados, y solo por sobre un umbral de diez personas. Durante el desarrollo se detectó y corrigió un error ético de diseño: una versión del panel dejaba leer datos individuales.",
        "La decisión de no poner un modelo de lenguaje en el chat también está fundamentada, no es pereza: para este caso de uso la evidencia disponible no muestra diferencia práctica frente a un sistema de reglas, y un modelo agrega riesgo clínico y de privacidad que no compensa. El contenido clínico se filtró con el mismo criterio: respiración diafragmática sí, algunas técnicas populares no, y un suplemento descartado por hepatotóxico.",
      ],
      bitacora: [
        { fecha: "2026-07-29", titulo: "Deja de estar escondida", texto: "Se desactiva la protección de despliegue del hosting, que tenía la dirección buena detrás de un login y dejaba como única URL funcional un nombre autogenerado, impresentable para enlazar una memoria de título. Un interruptor tuvo escondido dos meses el proyecto con mejor historia del conjunto." },
        { fecha: "2026-07-20", titulo: "Protección de claves antes de necesitarlas", texto: "Se cierra el .gitignore para archivos de entorno. Hoy el proyecto no tiene secretos, pero la fase con backend va a necesitarlos y el primero se habría commiteado en silencio." },
        { fecha: "2026-07-02", titulo: "El bug ético", texto: "Se detecta que el panel institucional permitía leer datos individuales. Se corrige y se fija el umbral de diez personas para cualquier dato agregado." },
        { fecha: "2026-07-02", titulo: "La taxonomía de datos", texto: "Se clasifica todo el contenido en tres niveles de sensibilidad y se fija la regla innegociable: pensamientos, chat e ideación no salen del dispositivo." },
        { fecha: "2026-07-02", titulo: "De prototipo a plataforma", texto: "La memoria de título de 2021 deja de ser una maqueta: 70 archivos, 17 componentes, 14 pantallas funcionando." },
      ],
      galeria: [
        { src: "assets/img/ia/ansiosos/00-web.png", pie: "Así se ve AnsioSOS en el navegador." },
        { src: "assets/img/ia/ansiosos/01-portada.png", pie: "El inicio con los ejercicios para disminuir la ansiedad." },
        { src: "assets/img/ia/ansiosos/02-ejercicios.png", pie: "El catálogo de ejercicios." },
        { src: "assets/img/ia/ansiosos/03-plan.png", pie: "El plan de seguridad personal (sin datos, recién inicializado)." },
        { src: "assets/img/ia/ansiosos/04-panel.png", pie: "El panel institucional: \"solo conteo, nunca quién\"." },
      ]
    },
    {
      id: "app-escalada",
      titulo: "App Escalada",
      tipo: "Aplicación",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-10",
      estado: "en desarrollo",
      dominio: "Deporte, Datos",
      link: "https://escalada-xi.vercel.app",
      /* Sitio con la propuesta para gimnasios, fundaciones y marcas. */
      sitioWeb: "https://fewiyo.github.io/escalada-plataforma/",
      repo: "https://github.com/Fewiyo/escalada",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "App para registrar boulder y roca, acompañada por Mono, y su sitio web para gimnasios, fundaciones y marcas que quieren sumarse a una plataforma colaborativa.",
      portada: "assets/img/ia/app-escalada/00-sitio-web.png",
      etiquetas: ["Aplicación", "Deporte", "Datos", "Diseño de servicios", "React", "MediaPipe", "PWA", "Vercel", "IA en el producto", "Programado con IA", "Codex", "Claude Code"],
      descripcion: [
        "Toda la información del proyecto está en su sitio web, fewiyo.github.io/escalada-plataforma: qué es la app, qué puede hacer cada gimnasio, fundación o marca y qué no, cómo se cuida la privacidad, los planes, la hoja de ruta, cómo instalarla y el contacto directo por WhatsApp. Es la puerta de entrada para quien quiera sumarse, y se lanzó en un evento con 17 gimnasios de escalada.",
        "Empezó como una app personal para entrenar escalada y hoy es una app instalable donde se anota cada día de escalada: boulder por colores, como se gradúa en los gimnasios, y roca con la escala francesa. La acompaña Mono, un personaje que da la bienvenida, celebra los avances y da los avisos. Se entra directo con las dos disciplinas activas y cada persona apaga la que no usa desde su perfil.",
        "La decisión de fondo es que todo funcione sin conexión y sin cuentas: los datos se guardan en el teléfono y nadie más los ve. El módulo de técnica analiza un video de la propia escalada con estimación de pose sobre 33 puntos del cuerpo, también dentro del teléfono. Para medir el uso hay solo estadísticas anónimas, sin cookies, y una política de privacidad escrita pensando en la Ley 21.719 de protección de datos de Chile, que entra en vigencia en diciembre de 2026.",
        "En octubre de 2026 el proyecto dio un salto de producto: una propuesta para que gimnasios, fundaciones de roca y marcas tengan su propio espacio en la app, presentada en un evento con 17 gimnasios. Se construyó un simulador con perfiles y paneles para cada uno, un módulo de salud con botón de urgencia y perfiles de enfermeros y paramédicos que escalan, y un panel de administración. Hay un sitio de venta con contacto directo por WhatsApp y un kit impreso con QR.",
        "Dos decisiones de diseño que vale la pena contar. Nada es competitivo: no hay rankings ni comparaciones entre personas, solo metas de toda la comunidad. Y la privacidad viene apagada por defecto: cada escalador decide, gimnasio por gimnasio, si aporta sus rutas, y se comparten anónimas. La racha también es semanal y no diaria, porque una racha diaria empuja a entrenar lesionado.",
      ],
      bitacora: [
        { fecha: "2026-10-25", titulo: "Entrar directo y privacidad", texto: "Se quita la pregunta inicial de boulder o roca: se entra con la app completa. Nuevo icono de muro para boulder, estadísticas anónimas sin cookies y página de privacidad en la app y en el sitio." },
        { fecha: "2026-10-25", titulo: "Salud y panel admin", texto: "En el simulador: botón SOS, aviso a profesionales de salud cercanos, primeros auxilios y perfiles para que enfermeros y paramédicos publiquen. Un panel admin para aprobar competencias, verificar perfiles, suspender cuentas y editar todos los datos." },
        { fecha: "2026-10-25", titulo: "Sitio de venta y kit", texto: "Sitio público para gimnasios, fundaciones y marcas, con contacto por WhatsApp en vez de formulario. Kit con afiche, volantes, presentación y QR para el evento." },
        { fecha: "2026-10-24", titulo: "Propuesta para gimnasios", texto: "Simulador de la plataforma con perfiles de los 17 gimnasios del evento y paneles para gimnasio, fundación y marca. Todo colaborativo y con privacidad opt-in." },
        { fecha: "2026-10-24", titulo: "Rediseño con Mono", texto: "Personaje propio, iconos rellenos con carita e ícono de app. Se suma la pestaña Competencia con el programa y los resultados oficiales del World Climbing Series Santiago 2026." },
        { fecha: "2026-09-30", titulo: "Boulder y roca", texto: "Rediseño en ocho fases: se quita la nutrición, se registra Día → Lugar → Rutas, llegan Lugares con sectores de roca y una pestaña de Seguridad para escalar con cuerda. La migración conserva los datos de quienes ya la usaban." },
        { fecha: "2026-08-20", titulo: "Rutas por día y compartir logros", texto: "Contador de rutas por día y la posibilidad de compartir los logros en redes." },
        { fecha: "2026-07-01", titulo: "Publicada", texto: "Sale en línea con rutinas, metas por color, técnica por video y racha semanal. Del arranque a la versión publicada pasaron once horas." },
      ],
      galeria: [
        { src: "assets/img/ia/app-escalada/00-sitio-web.png", pie: "El sitio web del proyecto: la portada, con la descarga de la app y el contacto por WhatsApp." },
        { src: "assets/img/ia/app-escalada/00-sitio-gimnasios.png", pie: "El sitio explica, por público, qué puede y qué no puede hacer cada uno. Aquí, la sección para gimnasios." },
        { src: "assets/img/ia/app-escalada/05-entrar-directo.png", pie: "Inicio con Mono y el perfil con boulder y roca activos." },
        { src: "assets/img/ia/app-escalada/06-gimnasios.png", pie: "Los gimnasios en Lugares y el perfil de un gimnasio, en el simulador." },
        { src: "assets/img/ia/app-escalada/07-salud-admin.png", pie: "Salud y urgencias, y el panel admin, en el simulador." },
        { src: "assets/img/ia/app-escalada/02-tecnica.png", pie: "El módulo de técnica: todo se procesa en el teléfono." },
        { src: "assets/img/ia/app-escalada/01-portada.png", pie: "La primera versión, de julio de 2026." },
      ]
    },
    {
      id: "granada-tareas-del-hogar",
      titulo: "Granada",
      tipo: "Aplicación",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "en desarrollo",
      dominio: "Hogar",
      link: "",
      repo: "https://github.com/Fewiyo/granada",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "Repartir las tareas de una casa entre tres personas sin que nadie tenga que llevar la cuenta.",
      portada: "assets/img/ia/granada-tareas-del-hogar/00-web.png",
      etiquetas: ["Aplicación", "Hogar", "JavaScript", "Supabase", "PWA", "Vercel", "Programado con IA", "Codex", "Claude Code"],
      descripcion: [
        "Granada es una aplicación web instalable que reparte y sincroniza las tareas domésticas de un hogar de tres personas. Cada quien ve lo que le toca, marca lo que hizo, y el resto lo ve al instante desde su propio teléfono. Es el único de estos proyectos con usuarios reales y uso sostenido: no es un prototipo que se enseña, es algo que se usa todos los días.",
        "Casi todo lo interesante está en las decisiones de producto, no en el código. El color identifica a la persona, nunca la urgencia de la tarea: un sistema de colores por prioridad convierte la casa en un tablero de reproches. No hay chat interno, porque el hogar ya conversa por WhatsApp y una segunda bandeja de entrada solo agrega un lugar más donde no responder. Y el balance se muestra en positivo y sin ranking: se ve lo que cada persona aportó, no quién va ganando. Meter competencia entre convivientes era la forma más rápida de que la aplicación durara una semana.",
        "Técnicamente es deliberadamente simple: un solo archivo HTML autocontenido con JavaScript sin framework y un service worker propio, contra una base de datos con sincronización en tiempo real. Es el proyecto más iterado de todos (doce versiones a lo largo de casi un mes) y el único que recibió la segunda semana de trabajo que al resto le faltó.",
      ],
      bitacora: [
        { fecha: "2026-07-29", titulo: "Hoy es hoy", texto: "La pantalla principal pasa a mostrar solo el día actual; lo vencido se va a su propia vista. Se suman turnos por persona en el formulario y se alinea la grilla del mes. Es la iteración que la hizo usable de verdad, no solo funcional." },
        { fecha: "2026-07-29", titulo: "Sin login", texto: "Corre la migración que saca el inicio de sesión: la aplicación entra como usuario anónimo. Menos fricción para tres personas que ya viven juntas, y una decisión de privacidad que conviene tener presente antes de publicar el link." },
        { fecha: "2026-07-20", titulo: "Fuera las credenciales del HTML público", texto: "Se eliminan el correo, la contraseña y la llamada de autenticación que viajaban en texto plano dentro del archivo que sirve el sitio. La causa raíz estaba en la propia guía de instalación, que mandaba a incrustarlas: también corregida. Verificado contra el sitio en vivo, no contra el commit." },
        { fecha: "2026-07-11", titulo: "Tareas que se repiten", texto: "Entra la recurrencia por intervalos con horizonte de seis meses, y la carga masiva desde planilla que expande cada tarea repetida y la reparte entre los responsables." },
        { fecha: "2026-07-06", titulo: "Backend compartido y tiempo real", texto: "Lo que marca una persona aparece en el teléfono de las otras dos sin recargar. Antes de esto cada quien veía su propia versión de la verdad." },
        { fecha: "2026-07-06", titulo: "Arranca el proyecto", texto: "Primera versión: aplicación instalable, sin backend, todo en el dispositivo." },
      ],
      galeria: [
        { src: "assets/img/ia/granada-tareas-del-hogar/00-web.png", pie: "Granada en el celular: Hoy, Tareas y Mes." },
        { src: "assets/img/ia/granada-tareas-del-hogar/01-portada.png", pie: "La selección de perfil: Sofía, Matías y Renata." },
        { src: "assets/img/ia/granada-tareas-del-hogar/02-hoy.png", pie: "Hoy, con el resumen de ayer y las tareas del día." },
        { src: "assets/img/ia/granada-tareas-del-hogar/03-tareas.png", pie: "La lista completa de tareas." },
        { src: "assets/img/ia/granada-tareas-del-hogar/04-mes.png", pie: "La grilla del mes." },
        { src: "assets/img/ia/granada-tareas-del-hogar/05-yo.png", pie: "El balance personal y el aporte de la casa, sin ranking." },
      ]
    },
    {
      id: "maker-lab",
      titulo: "Maker Lab",
      tipo: "Aplicación",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "en desarrollo",
      dominio: "Educación, Fabricación digital",
      link: "https://maker-lab-ja18.vercel.app",
      repo: "https://github.com/Fewiyo/maker-lab",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "Un juego de laboratorio maker donde programar con bloques exporta código Arduino que funciona de verdad.",
      portada: "assets/img/ia/maker-lab/00-web.png",
      etiquetas: ["Aplicación", "Educación", "Fabricación digital", "React", "Blockly", "Arduino", "Programado con IA", "Codex", "Claude Code"],
      descripcion: [
        "Un juego web de laboratorio maker escolar: el estudiante recolecta materiales, fabrica piezas, monta estaciones de trabajo y programa hardware con bloques. La diferencia con un juego de programación por bloques cualquiera es que el código que sale de esos bloques es Arduino real, listo para cargar en un microcontrolador. El puente entre el juego y el taller físico es el punto entero. Trece nodos de conocimiento, cinco estaciones, veintitrés recetas de fabricación y cinco prototipos como meta.",
        "El generador de código Arduino está escrito a mano. Las bibliotecas que hacen esto ya existen, pero todas están abandonadas: la más conocida no se toca desde 2018 y otra ni siquiera tiene licencia clara. Reescribirlo fue más barato que heredar un problema.",
        "Y el juego no se queda en recolectar y fabricar: al estudiar un nodo aparece un reto práctico real. El primero pide armar un circuito (pila, resistencia, LED, retorno a tierra) en el orden correcto y recién después programarlo. O sea, el error de electrónica se comete en pantalla antes de cometerse con componentes de verdad, que es exactamente para lo que sirve un simulador en un aula.",
        "El taller de programación no es decorativo: los bloques se ejecutan contra un ESP32 simulado en pantalla (con sus pines reales, GPIO2 y compañía) y el mismo programa se puede ver como código Arduino o bajar como archivo .ino para cargarlo en una placa física. Ese es el puente completo, de bloque a placa, sin salir del navegador.",
        "Lo más inusual del proyecto no es el juego, es cómo se verifica. Hay dos pruebas generativas: un solver que recorre todo el árbol de progresión y detecta contenido inalcanzable o dependencias circulares antes de que nadie juegue, y un bot que juega la partida completa contra la lógica real del juego. Se comprobó rompiendo a propósito un desbloqueo. Falta el sistema de energía y guardar la partida: hoy el progreso se pierde al recargar, que en una sala de clases es fatal.",
      ],
      bitacora: [
        { fecha: "2026-07-29", titulo: "Destapado", texto: "Estaba desplegado desde hacía días, pero detrás del login del hosting: la URL existía y no la podía abrir nadie. Se desactiva la protección de despliegue y el juego queda accesible. No hubo que publicarlo, hubo que destaparlo." },
        { fecha: "2026-07-21", titulo: "Las pruebas que juegan solas", texto: "El solver de alcanzabilidad del árbol de contenidos y el bot que juega una partida entera contra la lógica real. Verificado por mutación: romper a propósito un desbloqueo tumba las pruebas." },
        { fecha: "2026-07-19", titulo: "Generador de Arduino propio", texto: "Se descarta usar bibliotecas existentes de bloques a Arduino, todas sin mantenimiento, y se escribe el generador desde cero." },
        { fecha: "2026-07-19", titulo: "Arranca el proyecto", texto: "Se define la economía del juego: 13 nodos de conocimiento, 5 estaciones, 23 recetas, 5 prototipos objetivo." },
      ],
      galeria: [
        { src: "assets/img/ia/maker-lab/00-web.png", pie: "Así se ve Maker Lab en el navegador." },
        { src: "assets/img/ia/maker-lab/01-portada.png", pie: "El laboratorio: recolectar, estaciones y árbol STEAM de 13 nodos." },
        { src: "assets/img/ia/maker-lab/02-bloques.png", pie: "El taller de programación con el ESP32 simulado y la descarga del archivo .ino." },
        { src: "assets/img/ia/maker-lab/03-reto.png", pie: "Partida avanzada: inventario, pieza fabricada y el reto de armar el circuito." },
      ]
    },
    {
      id: "esdiseno-malla-del-diseno",
      titulo: "esdiseño: La Malla del Diseño",
      tipo: "Plataforma web",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "en desarrollo",
      dominio: "Educación, Diseño",
      link: "https://esdiseno.vercel.app",
      repo: "https://github.com/Fewiyo/esdiseno",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "La formación del diseñador chileno convertida en una malla navegable de eras, cursos y roles.",
      portada: "assets/img/ia/esdiseno-malla-del-diseno/00-web.png",
      etiquetas: ["Plataforma web", "Educación", "Diseño", "React", "Supabase", "Vercel", "Programado con IA", "Codex", "Claude Code"],
      descripcion: [
        "Una plataforma de aprendizaje que estructura la formación de un diseñador como una malla curricular recorrible: cuatro eras, veintidós cursos, sesenta y seis clases y siete roles profesionales hacia los que se puede derivar. En vez de una lista de cursos sueltos, el mapa muestra de dónde viene cada cosa y hacia dónde lleva.",
        "La decisión de arquitectura que la sostiene es que la aplicación funciona completa sin cuenta. Todo el contenido y la navegación andan en modo invitado, guardando el avance en el propio navegador; la base de datos solo agrega cuentas y progreso sincronizado entre dispositivos. Si el backend se cae o alguien no quiere registrarse, la plataforma sigue siendo usable en vez de mostrar una pantalla de error.",
        "Lo que el prototipo ya muestra, y que no es menor: cada curso tiene su ruta de aprendizaje con clase de intro gratis y el resto desbloqueable por $24.990, con certificación en algunos y enlaces a la herramienta real que se enseña (AutoCAD, Fusion 360). Y los siete roles de salida no son etiquetas: cada uno declara de qué habilidades se alimenta y su sueldo referencial en Chile, de $700 mil a $4 millones mensuales según el rol. Eso convierte la malla en algo que se puede usar para decidir, no solo para mirar.",
        "Lo que falta no es técnico: es el contenido de las clases, grabar los videos de intro, conectar el dominio propio y el inicio de sesión con cuenta. La propia plataforma declara su hoja de ruta en tres fases (el mapa navegable, la plataforma de cursos, y datos y comunidad) y hoy está en la primera.",
      ],
      bitacora: [
        { fecha: "2026-07-04", titulo: "En línea, sin dominio propio", texto: "Queda desplegada y accesible. El dominio esdiseño.cl está comprado y el plan de conexión escrito, pero sin ejecutar: por ahora vive en una dirección provisoria." },
        { fecha: "2026-07-04", titulo: "Modo invitado primero", texto: "Se decide que la plataforma sea 100% usable sin backend y que la base de datos solo sume cuentas y progreso. El esquema y los datos iniciales quedan escritos, pendientes de cargar." },
        { fecha: "2026-07-04", titulo: "Arranca el proyecto", texto: "Se define la estructura: 4 eras, 22 cursos, 66 clases, 7 roles." },
      ],
      galeria: [
        { src: "assets/img/ia/esdiseno-malla-del-diseno/00-web.png", pie: "Así se ve esdiseño: La Malla del Diseño en el navegador." },
        { src: "assets/img/ia/esdiseno-malla-del-diseno/01-portada.png", pie: "La malla por revoluciones industriales, con los cursos que nacen en cada una." },
        { src: "assets/img/ia/esdiseno-malla-del-diseno/02-curso.png", pie: "La ficha de un curso: ruta de aprendizaje, clase gratis y clases bloqueadas." },
        { src: "assets/img/ia/esdiseno-malla-del-diseno/03-roles.png", pie: "Los siete roles de salida con su sueldo referencial." },
      ]
    },
    {
      id: "mercado-publico",
      titulo: "Buscador Mercado Público",
      tipo: "Plataforma web",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "en desarrollo",
      dominio: "Datos, Comercio, Fabricación digital",
      link: "",
      repo: "https://github.com/Fewiyo/mercado-publico",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "Encontrar en las licitaciones del Estado las que sí tienen que ver con salas maker y fabricación digital.",
      portada: "assets/img/ia/mercado-publico/00-web.png",
      etiquetas: ["Plataforma web", "Datos", "Comercio", "Fabricación digital", "React", "Vercel", "API pública", "Programado con IA", "Codex", "Claude Code"],
      descripcion: [
        "Un buscador sobre los datos abiertos de compras públicas de Chile, filtrado a lo que de verdad importa en este oficio: aulas maker, laboratorios de fabricación, impresión 3D, corte láser y robótica educativa. El problema que resuelve es concreto y personal: el portal oficial publica cientos de licitaciones al día y las que sirven se pierden entre las que no.",
        "Tiene una decisión técnica que vale la pena anotar. La interfaz no habla directo con la API oficial, porque esa API no permite consultas desde el navegador; en medio hay una pequeña función de servidor que actúa de puente y además guarda las respuestas quince minutos, para no repetir la misma consulta. Eso resuelve dos cosas de una: el bloqueo del navegador y el gasto de llamadas. La clave de acceso a la API vive solo en el servidor, nunca en el código que llega al usuario.",
        "El proyecto trae su propio modo de demostración, y está bien resuelto: con la variable de ejemplo activada carga cinco licitaciones de muestra y muestra en pantalla un aviso diciendo que son datos de ejemplo. No hay forma de confundir la demo con datos reales, ni para quien la ve ni para quien la programó tres meses después.",
        "Lo que falta es desplegarlo para que consulte la API de verdad: pedir el ticket gratuito, configurarlo en el panel del hosting y validar contra el servicio. Una tarde, y es lo único que separa este proyecto de estar terminado.",
      ],
      bitacora: [
        { fecha: "2026-07-02", titulo: "La clave nunca viaja al navegador", texto: "Se separa la variable de desarrollo de la de producción, para que la credencial de la API no termine dentro del archivo que descarga el usuario." },
        { fecha: "2026-07-02", titulo: "El puente de servidor", texto: "La API oficial no acepta consultas desde el navegador. Se escribe una función intermedia con caché de quince minutos." },
        { fecha: "2026-07-02", titulo: "Arranca el proyecto", texto: "Se definen los términos de búsqueda del filtro maker." },
      ],
      galeria: [
        { src: "assets/img/ia/mercado-publico/00-web.png", pie: "Así se ve Buscador Mercado Público en el navegador." },
        { src: "assets/img/ia/mercado-publico/01-portada.png", pie: "Cinco licitaciones de ejemplo, con el aviso de datos de muestra." },
        { src: "assets/img/ia/mercado-publico/02-filtros.png", pie: "El filtrado por categoría." },
      ]
    },
    {
      id: "estudiar-futuro",
      titulo: "Estudiar Futuro",
      tipo: "Plataforma web",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "en desarrollo",
      dominio: "Educación, Datos",
      link: "",
      repo: "https://github.com/Fewiyo/estudiar-futuro",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "Comparar becas y magísters de Chile y el extranjero según lo que uno realmente quiere estudiar.",
      portada: "assets/img/ia/estudiar-futuro/00-web.png",
      etiquetas: ["Plataforma web", "Educación", "Datos", "React", "Programado con IA", "Codex", "Claude Code"],
      descripcion: [
        "Un tablero para decidir un postgrado: compara programas de magíster y becas disponibles en Chile y fuera, y los cruza con el área de interés de quien consulta. La pregunta que intenta contestar no es \"qué programas existen\" sino \"cuál me conviene a mí\".",
        "Hoy tiene nueve becas reales cargadas a mano (Beca Chile, ANID, Chevening, Fulbright, DAAD y otras), con su cobertura desglosada en matrícula, manutención, pasajes y seguro, los requisitos de cada una y el mes de convocatoria. Se filtra por ocho áreas y por país de destino, y se puede armar una lista corta. Para ser un proyecto de un día, la interfaz está más terminada de lo que sugiere llamarlo mínimo funcional.",
        "Lo que le falta es justamente lo que la haría útil: la capa de mercado y sueldos. Sin saber qué paga cada camino, la comparación se queda en la mitad: compara costos y requisitos, pero no retornos. Es el único proyecto del conjunto sin documentación de ningún tipo, y eso también hay que arreglarlo antes de mostrarlo.",
      ],
      bitacora: [
        { fecha: "2026-07-04", titulo: "Mínimo funcional", texto: "Queda la comparación andando con datos cargados a mano: ~9 becas y ~10 programas. Pendiente la capa de mercado y sueldos." },
        { fecha: "2026-07-04", titulo: "Arranca el proyecto", texto: "" },
      ],
      galeria: [
        { src: "assets/img/ia/estudiar-futuro/00-web.png", pie: "Así se ve Estudiar Futuro en el navegador." },
        { src: "assets/img/ia/estudiar-futuro/01-portada.png", pie: "Las nueve becas con su cobertura desglosada y los filtros por área." },
        { src: "assets/img/ia/estudiar-futuro/02-magisters.png", pie: "La pestaña de magísters." },
      ]
    },
    {
      id: "reporte-web-diseno",
      titulo: "Diseño industrial en Chile",
      tipo: "Plataforma web",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "terminado",
      dominio: "Datos, Diseño, Educación",
      link: "",
      repo: "https://github.com/Fewiyo/reporte-web-diseno",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "Nueve pilares de datos sobre el estado real del diseño industrial en Chile, en un solo tablero.",
      portada: "assets/img/ia/reporte-web-diseno/00-web.png",
      etiquetas: ["Plataforma web", "Datos", "Diseño", "Educación", "React", "Programado con IA", "Investigación con IA", "Codex", "Claude Code"],
      descripcion: [
        "Un tablero que reúne en nueve pilares lo que se puede saber con datos sobre el diseño industrial en Chile: mercado y sueldos por cargo, historia del oficio, formación (diez escuelas comparadas, diseño contra ingeniería, dónde quedó la matemática), herramientas e IA, referentes, trayectorias, concursos abiertos, y dos pilares que dan vuelta el ejercicio hacia quien lee: «tu perfil» y «qué hacer». 410 titulados al año, 23 profesores con proyecto propio, 16 proyectos influyentes, 17 concursos.",
        "Lo que lo separa de un informe es el test de posición: trece ramas del oficio entre las que uno se ubica, y a partir de ahí el panel deja de describir el mercado y empieza a responder dónde estás parado tú. Compara sueldos por cargo con filtros por demanda, y muestra hacia dónde migran los diseñadores.",
        "No nació como proyecto de portafolio: nació porque necesitaba decidir mi propia carrera con datos y no con impresiones. Es el sustento de las decisiones que vinieron después: a qué postgrado postular, qué posicionamiento sostener, qué servicios ofrecer. Que después sirva de portafolio es una consecuencia.",
        "Es el proyecto con más código propio de todo el conjunto y, al mismo tiempo, uno que nunca se desplegó. Técnicamente no le falta nada: le falta la decisión de publicarlo.",
      ],
      bitacora: [
        { fecha: "2026-07-04", titulo: "Terminado, sin publicar", texto: "Queda construido y verificado. No se despliega. Es, de todos, el que más código tiene y el único de ese tamaño que nunca salió a internet." },
        { fecha: "2026-07-04", titulo: "Los nueve pilares", texto: "Se cierra la estructura: mercado, mallas, empleabilidad, distribución regional y el resto de los ejes, con la base de datos embebida en la propia aplicación." },
        { fecha: "2026-07-04", titulo: "Arranca el proyecto", texto: "" },
      ],
      galeria: [
        { src: "assets/img/ia/reporte-web-diseno/00-web.png", pie: "Así se ve Diseño industrial en Chile en el navegador." },
        { src: "assets/img/ia/reporte-web-diseno/01-portada.png", pie: "La portada con los nueve pilares y las cifras de cabecera." },
        { src: "assets/img/ia/reporte-web-diseno/02-mercado.png", pie: "El pilar de mercado: filtro de sueldos y cargos." },
        { src: "assets/img/ia/reporte-web-diseno/03-trayectorias.png", pie: "Trayectorias: hacia dónde migran los diseñadores." },
        { src: "assets/img/ia/reporte-web-diseno/04-formacion.png", pie: "Formación: las diez escuelas comparadas." },
      ]
    },
    {
      id: "proyecto-iot-01",
      /* Escondido del catalogo hasta que existan las capturas.
         Ponlo en false, o borra la linea, y vuelve a aparecer. */
      oculto: true,
      titulo: "Proyecto IOT 01",
      tipo: "Hardware",
      herramienta: "Codex y Claude Code",
      anio: "2026",
      fecha: "2026-07",
      estado: "en desarrollo",
      dominio: "Fabricación digital",
      link: "",
      repo: "https://github.com/Fewiyo/proyecto-iot-01",
      /* Ponlo en true cuando hagas publico el repositorio y el enlace aparece solo. */
      repoPublico: false,
      resumen: "Diez microcontroladores distintos hablando un mismo idioma, para que sumar uno nuevo no rompa nada.",
      portada: "",
      etiquetas: ["Hardware", "Fabricación digital", "ESP32", "MQTT", "Arduino", "Programado con IA", "Codex", "Claude Code"],
      descripcion: [
        "Una flota de diez microcontroladores con roles distintos: relés, servos, motores, tiras de luces, sensores: controlados desde un tablero central. Es la base de electrónica sobre la que se montan las estaciones de un taller maker.",
        "El valor del proyecto no está en los aparatos, está en el contrato. En vez de inventar un formato de mensaje por cada tipo de dispositivo, todos hablan un modelo común de capacidades (interruptor, rango, color, sensor) y un comando es siempre la misma estructura de dos campos. La consecuencia práctica es que agregar un dispositivo nuevo no obliga a tocar el tablero ni a los demás: el aparato se anuncia solo al conectarse y el sistema aprende qué sabe hacer. Ese documento de contrato es la mejor decisión de arquitectura de todo el conjunto y sirve mucho más allá de este proyecto.",
        "Hay uno de los diez funcionando de punta a punta. Los roles de los últimos seis ni siquiera están definidos. En desarrollo, con todo lo que eso significa.",
      ],
      bitacora: [
        { fecha: "2026-07-29", titulo: "Se cierra el servidor de mensajes", texto: "Las reglas de firewall del puerto pasan a perfil de red privada. Hasta ese día el servidor aceptaba conexiones anónimas desde cualquier red a la que estuviera conectado el computador." },
        { fecha: "2026-07-14", titulo: "Uno de diez", texto: "El primer nodo funciona completo: comando desde el tablero, acción en el dispositivo, confirmación de vuelta. Los otros nueve están pendientes." },
        { fecha: "2026-07-14", titulo: "El contrato de mensajes", texto: "Se define el modelo de capacidades común y el mecanismo por el que cada dispositivo se describe solo al conectarse, además del aviso automático cuando uno se desconecta." },
        { fecha: "2026-07-14", titulo: "Arranca el proyecto", texto: "" },
      ],
      galeria: [
      ]
    }
  ],

  /* ---------- Página Historia ---------- */
  historia: {
    titular: "Diseño experiencias a la medida del usuario.",
    retrato: "assets/img/retrato.jpg",
    parrafos: [
      "Estudié diseño industrial en la Universidad Diego Portales y hoy curso el Magíster en Ciencias del Diseño en la Universidad Adolfo Ibáñez. Empecé diseñando objetos y terminé especializándome en los lugares donde se aprende haciendo: laboratorios maker, programas de curso y kits que un profesor puede usar sin que yo esté al lado.",
      "Desde 2022 soy director de investigación, desarrollo e innovación en Ideo Maker. Ahí formo parte del equipo que diseña, instala y pone en marcha aulas maker para Fundación Chile en Antofagasta y Atacama, y para Fundación País Digital en Sierra Gorda. Mi parte va del levantamiento con la comunidad y el modelo 3D a la capacitación de los docentes. También diseñé Bicho-bot y participo en el desarrollo de MK-BOT, dos kits educativos de Ideo Maker. Entre 2022 y 2025 creé y dicté siete cursos en el Programa PENTA UC de la Universidad Católica, sobre robótica, diseño de juegos y tecnología, todos de creación propia.",
      "Lo que me interesa es la parte que nadie fotografía. Que el FabLab siga funcionando tres años después de la inauguración. Que el protocolo de seguridad esté escrito. Que el profesor pueda dar la clase sin mí. Un espacio maker que depende de quien lo instaló no es un espacio maker, es una demostración.",
      "Antes de eso fui jefe de diseño en Converso, diseñador gráfico en el INFAS de la Universidad Alberto Hurtado y fotógrafo para la CEPAL y la Organización Panamericana de la Salud. Hoy sumo a todo eso la ciencia de datos y el desarrollo de aplicaciones y plataformas web, casi siempre a partir de un problema concreto: un entrenamiento que quería medir, un inventario que se llevaba en papel, una barrera de idioma en una consulta médica. Busco proyectos donde el diseño tenga que quedar operando, y no solamente entregado."
    ],
    /* Trayectoria: [años, cargo, organización] */
    trayectoria: [
      ["2022 – hoy",  "Director de Investigación, Desarrollo e Innovación", "Ideo Maker"],
      ["2026",        "Capacitador en talleres",                            "Ideo Maker, para Anglo American"],
      ["2022 – 2025", "Docente, siete cursos de creación propia",           "PENTA UC, Pontificia Universidad Católica de Chile"],
      ["2025",        "Profesional de apoyo, Taller de Exploración Tecnológica y Prototipado", "Universidad del Desarrollo"],
      ["2025",        "Docente, Exploración Espacial y Robótica",           "Programa CREA UC"],
      ["2025",        "Profesor del taller de robótica, con MK-BOT",        "Escuela Francisco Bilbao, Recoleta"],
      ["2024",        "Diseñador de Investigación y Desarrollo",            "Atacama Biomaterials"],
      ["2024",        "Docente, Robótica y Design Thinking",                "Colegio Andrés Bello"],
      ["2023",        "Consultor de Diseño Instruccional",                  "TICAL"],
      ["2023",        "Fotógrafo",                                          "CEPAL y Organización Panamericana de la Salud"],
      ["2022 – 2023", "Docente de robótica",                                "Corporación Cultural de Lo Barnechea"],
      ["2021",        "Jefe de Diseño",                                     "Converso"],
      ["2021",        "Diseñador gráfico",                                  "INFAS, Universidad Alberto Hurtado"],
      ["2020",        "Práctica profesional",                               "Laboratorio de Exploración Gráfica, UDP"],
      ["2020",        "Práctica profesional",                               "Amercanda, museografía"],
      ["2019 – 2021", "Integrante de la Mesa de Salud Mental",              "Universidad Diego Portales"],
      ["2019",        "Voluntario",                                         "The Heart of London Living, Londres"],
      ["2018",        "Equipo Solar UDP, auto solar Haalur",                "Carrera Solar Atacama"],
      ["2017",        "Vicepresidente del Centro de Estudiantes de Diseño", "Universidad Diego Portales"]
    ],
    /* Formación: [años, programa, institución] */
    formacion: [
      ["2026 – hoy",  "Magíster en Ciencias del Diseño",                    "Universidad Adolfo Ibáñez"],
      ["2025 – 2026", "Ciencia de Datos",                                   "Desafío Latam"],
      ["2015 – 2021", "Diseño Industrial, aprobado con distinción",         "Universidad Diego Portales"],
      ["2024",        "Métricas de Impacto: ESG + Innovación para Startups","COLAB, Centro de Innovación UC"],
      ["2022",        "Unreal Engine 5 para Realidad Aumentada y Virtual",  "Núcleo Escuela"],
      ["2021 – 2022", "Semi-Intensive English Program",                     "International Language Institute, Washington DC"],
      ["2019",        "Intensive English, Callan Method",                   "English Express, Londres"],
      ["2017",        "Intensivo de actuación",                             "Pontificia Universidad Católica de Chile"]
    ],
    /* Herramientas: [grupo, [programas]] */
    herramientas: [
      ["3D y fabricación", ["Rhinoceros 3D", "Fusion 360", "Blender", "Unreal Engine", "AutoCAD", "V-Ray", "Tinkercad", "Arduino"]],
      ["Gráfica, video e interacción", ["Illustrator", "Photoshop", "InDesign", "Figma", "Adobe XD", "Canva", "Midjourney", "After Effects", "Premiere Pro", "TouchDesigner"]],
      ["Datos", ["Python", "Jupyter Notebook", "Google Colab", "Tableau Public", "Google Analytics", "Excel"]],
      ["Desarrollo con IA", ["Claude Code", "Codex", "Visual Studio Code", "cPanel", "WordPress"]],
      ["Educación y trabajo", ["Moodle", "Articulate 360", "Miro", "Notion", "Obsidian", "Slack", "Discord", "Google Workspace", "Office 365"]]
    ],
    reconocimientos: [
      ["2021", "Proyecto de título AnsioSOS, aprobado con distinción", "Universidad Diego Portales"],
      ["2018", "Primer lugar, Carrera Solar Atacama, categoría Cruiser", "Equipo Solar UDP, auto solar Haalur"]
    ],
    idiomas: ["Español nativo", "Inglés B2"],
    colaboraciones: [
      "Ideo Maker", "Fundación Chile", "Fundación País Digital", "Fundación Mustakis",
      "Congreso Futuro en tu comuna", "Anglo American", "Ministerio de Salud",
      "PENTA UC", "CREA UC", "Universidad del Desarrollo", "Universidad Diego Portales",
      "Universidad Adolfo Ibáñez", "Universidad Alberto Hurtado", "Atacama Biomaterials",
      "CEPAL", "OPS/PAHO", "Colegio Andrés Bello", "Corporación Santa Cruz",
      "Corporación Cultural de Lo Barnechea", "TICAL", "Converso", "LH&A London"
    ]
  },

  /* ---------- Licencias ----------
     Cada proyecto abierto declara dos cosas: la licencia de lo que se lee
     y se ve (instrucciones, diseños, fotos, video) y, si lleva programa,
     la de su código. Creative Commons desaconseja sus propias licencias
     para software, por eso el código va aparte.
     Referente: Instructables y Printables muestran la licencia en cada
     proyecto. Criterio: creativecommons.org/faq (software y hardware). */
  licencias: {
    "cc-by": {
      nombre: "CC BY 4.0",
      url: "https://creativecommons.org/licenses/by/4.0/deed.es",
      para: "Instrucciones, diseños, fotos y videos",
      resumen: "Puedes copiar, compartir y adaptar este proyecto, incluso para vender lo que hagas con él. La única condición es que me menciones.",
      permite: ["Copiar y compartir el proyecto", "Adaptarlo y mejorarlo", "Usarlo en clases, talleres o con fines comerciales"],
      pide: ["Mencionarme como autor: Vicente Cáceres Farías", "Enlazar la licencia", "Avisar si cambiaste algo"]
    },
    "mit": {
      nombre: "MIT",
      url: "https://opensource.org/license/mit",
      para: "Código del proyecto",
      resumen: "Puedes usar, copiar y modificar el código sin pedirme permiso. Solo debes conservar el aviso con mi nombre.",
      permite: ["Usar el código en cualquier proyecto", "Modificarlo y compartirlo"],
      pide: ["Conservar el aviso de copyright con mi nombre"]
    }
  },

  /* ---------- Blog: proyectos abiertos ----------
     Proyectos maker propios y abiertos. Cada uno nace de un video (YouTube,
     Short, Reel o TikTok) y se puede replicar en Instructables, Tinkercad o
     MakerWorld con un enlace de vuelta a esta pagina, que es el origen.
     La pestaña "Blog" del menu se activa sola cuando hay al menos uno
     visible (sin "oculto: true"); mientras tanto sigue apuntando a blog.url.

     Estructura de una ficha, tomada de las notas de Maggie Appleton
     (maggieappleton.com/ai-enlightenment) y ampliada con video:

     Datos de consulta
       titulo, resumen    lo que sale en la tarjeta y bajo el titular
       etapa              Semilla (idea), Brote (en construccion) o Maduro (terminado)
       fecha              cuando lo plante; "actualizado" cuando lo retome
       serie              "IA en el taller", "Hecho en un minuto"...
       tipo, nivel, tiempo, herramienta
       licencia           id de "licencias" para instrucciones y diseños
       licenciaCodigo     id de "licencias" para el codigo (opcional)
       paraQuien          una linea: a quien le sirve
       formatos           donde ver el video: [{ nombre, url }] (YouTube, Short, Reel, TikTok)
       publicado          donde mas esta: [{ nombre, url }] (Instructables, Tinkercad, MakerWorld)
       relacionados       ids de otras fichas
       posdata            lo que falló, lo que falta, creditos
     Cuerpo: "bloques", en el orden en que se cuenta. Cada bloque con
     "titulo" entra al indice de contenido de la ficha.
       { tipo: "texto",    titulo, valor: ["parrafo", ...] }
       { tipo: "video",    titulo, formato: "horizontal" | "vertical", src: "ID_YOUTUBE", pie }
       { tipo: "imagen",   src, pie }
       { tipo: "lista",    titulo, valor: ["...", ...] }
       { tipo: "pasos",    titulo, valor: [{ titulo, texto }] }
       { tipo: "archivos", titulo, valor: [{ texto, url }] }
       { tipo: "cita",     valor }
       { tipo: "nota",     valor }   va al margen, junto al bloque anterior
     "ejemplo: true" marca una ficha de muestra: sale con la etiqueta
     Ejemplo. Borrala cuando la ficha sea real.
     ---------------------------------------------------------- */
  abiertos: [
    {
      id: "ejemplo-robot-seguidor-de-linea",
      ejemplo: true,
      titulo: "Robot seguidor de línea con Arduino",
      resumen: "Un robot de cartón y motores baratos que sigue una línea negra. Sirve para enseñar sensores y control en clases.",
      etapa: "Maduro",
      fecha: "2026-10-03",
      actualizado: "2026-10-20",
      serie: "Robots en el taller",
      tipo: "Robótica",
      nivel: "Principiante",
      tiempo: "3 horas",
      herramienta: "",
      anio: "2026",
      portada: "",
      etiquetas: ["Robótica", "Arduino", "Principiante", "Robots en el taller"],
      licencia: "cc-by",
      licenciaCodigo: "mit",
      paraQuien: "Docentes y estudiantes que arman su primer robot y quieren entender cómo funciona un sensor, no solo copiar un esquema.",
      formatos: [
        { nombre: "YouTube", url: "https://www.youtube.com/@japortafolio" },
        { nombre: "YouTube Shorts", url: "https://www.youtube.com/@japortafolio" }
      ],
      publicado: [
        { nombre: "Instructables", url: "https://www.instructables.com/" },
        { nombre: "Tinkercad", url: "https://www.tinkercad.com/" }
      ],
      relacionados: ["ejemplo-medidor-de-humedad-con-ia", "ejemplo-soporte-de-celular-laser"],
      bloques: [
        { tipo: "texto", titulo: "Por qué lo armé", valor: [
          "Texto de ejemplo. Aquí cuento de dónde sale la idea: un taller, una pregunta de un estudiante o un problema que quise resolver.",
          "Segundo párrafo de ejemplo. Cada párrafo trata una sola idea, y lo más importante va primero."
        ] },
        { tipo: "nota", valor: "Nota al margen de ejemplo: un dato extra, una fuente o una aclaración que no corta el relato." },
        { tipo: "video", titulo: "El video completo", formato: "horizontal", src: "", pie: "Video principal, de 6 a 8 minutos, hablando a cámara en el taller." },
        { tipo: "lista", titulo: "Materiales", valor: ["Arduino Nano", "Dos motores con ruedas", "Sensor infrarrojo de línea", "Cartón o MDF", "Batería de 9 V"] },
        { tipo: "pasos", titulo: "Armado paso a paso", valor: [
          { titulo: "Montar el chasis", texto: "Texto de ejemplo del primer paso." },
          { titulo: "Conectar los motores", texto: "Texto de ejemplo del segundo paso." },
          { titulo: "Calibrar el sensor", texto: "Texto de ejemplo del tercer paso." },
          { titulo: "Cargar el código y probar", texto: "Texto de ejemplo del cuarto paso." }
        ] },
        { tipo: "imagen", src: "", pie: "Foto de ejemplo: el robot terminado sobre la pista." },
        { tipo: "cita", valor: "Cita o frase de ejemplo: lo que dijo un estudiante al verlo andar." },
        { tipo: "texto", titulo: "Qué falló y cómo lo arreglé", valor: [
          "Texto de ejemplo. Contar los errores es lo que vuelve útil el proyecto: quien lo copie evita los mismos tropiezos."
        ] },
        { tipo: "archivos", titulo: "Descargas", valor: [
          { texto: "Código en GitHub", url: "https://github.com/Fewiyo" },
          { texto: "Esquema de conexión (PDF)", url: "https://github.com/Fewiyo" }
        ] }
      ],
      posdata: "Posdata de ejemplo: lo que no alcancé a probar, a quién agradezco y qué cambiaría en una segunda versión."
    },
    {
      id: "ejemplo-soporte-de-celular-laser",
      ejemplo: true,
      titulo: "Soporte de celular en corte láser",
      resumen: "Un soporte plegable que se corta de una sola plancha de MDF en menos de un minuto de láser.",
      etapa: "Brote",
      fecha: "2026-10-12",
      serie: "Hecho en un minuto",
      tipo: "Corte láser",
      nivel: "Principiante",
      tiempo: "30 minutos",
      herramienta: "",
      anio: "2026",
      portada: "",
      etiquetas: ["Corte láser", "Principiante", "Hecho en un minuto"],
      licencia: "cc-by",
      paraQuien: "Quien tiene acceso a una cortadora láser, en un colegio o en un fablab, y quiere un proyecto rápido para una primera clase.",
      formatos: [
        { nombre: "YouTube Shorts", url: "https://www.youtube.com/@japortafolio" },
        { nombre: "Instagram", url: "https://www.instagram.com/proyectoja.cl/" },
        { nombre: "TikTok", url: "https://www.tiktok.com/" }
      ],
      publicado: [],
      relacionados: ["ejemplo-robot-seguidor-de-linea"],
      bloques: [
        { tipo: "video", formato: "vertical", src: "", pie: "Versión corta, vertical, de menos de un minuto. Es la misma que va a Reels y TikTok." },
        { tipo: "texto", titulo: "La idea", valor: [
          "Texto de ejemplo. En los proyectos cortos el video cuenta casi todo, y esta página guarda los datos que no caben en 60 segundos."
        ] },
        { tipo: "nota", valor: "Nota al margen de ejemplo: ajustes de potencia y velocidad según la máquina." },
        { tipo: "lista", titulo: "Materiales", valor: ["Plancha de MDF de 3 mm", "Archivo de corte (SVG)"] },
        { tipo: "pasos", titulo: "Pasos", valor: [
          { titulo: "Abrir el archivo en la cortadora", texto: "Texto de ejemplo." },
          { titulo: "Cortar y retirar las piezas", texto: "Texto de ejemplo." },
          { titulo: "Plegar y encajar", texto: "Texto de ejemplo." }
        ] },
        { tipo: "archivos", titulo: "Descargas", valor: [{ texto: "Archivo SVG de corte", url: "https://github.com/Fewiyo" }] }
      ],
      posdata: "Posdata de ejemplo: falta probarlo con acrílico y con otros grosores."
    },
    {
      id: "ejemplo-medidor-de-humedad-con-ia",
      ejemplo: true,
      titulo: "Medidor de humedad con ESP32 programado con IA",
      resumen: "Un sensor de humedad de suelo con ESP32 que avisa al celular. El código lo escribí con ayuda de una IA, y aquí cuento qué hizo ella y qué hice yo.",
      etapa: "Brote",
      fecha: "2026-10-15",
      serie: "IA en el taller",
      tipo: "Electrónica",
      nivel: "Intermedio",
      tiempo: "4 horas",
      herramienta: "Claude Code, octubre de 2026",
      anio: "2026",
      portada: "",
      etiquetas: ["Electrónica", "ESP32", "Intermedio", "IA en el taller"],
      licencia: "cc-by",
      licenciaCodigo: "mit",
      paraQuien: "Quien arma proyectos maker y quiere saber, con un caso real, hasta dónde sirve una IA para programar la electrónica.",
      formatos: [
        { nombre: "YouTube", url: "https://www.youtube.com/@japortafolio" },
        { nombre: "YouTube Shorts", url: "https://www.youtube.com/@japortafolio" },
        { nombre: "TikTok", url: "https://www.tiktok.com/" }
      ],
      publicado: [{ nombre: "Instructables", url: "https://www.instructables.com/" }],
      relacionados: ["ejemplo-robot-seguidor-de-linea"],
      bloques: [
        { tipo: "texto", titulo: "La pregunta", valor: [
          "Texto de ejemplo. Qué quise saber: si una IA puede llevarme de una idea a un circuito que funciona, y dónde necesito saber yo."
        ] },
        { tipo: "video", titulo: "El video", formato: "horizontal", src: "", pie: "Video de la serie IA en el taller. Va con la herramienta y la fecha, porque lo que hoy funciona cambia en meses." },
        { tipo: "cita", valor: "Ejemplo de la instrucción que le di a la IA, escrita tal cual." },
        { tipo: "lista", titulo: "Qué hizo la IA", valor: ["Escribió la primera versión del código", "Propuso la conexión de los pines", "Explicó los errores del monitor serie"] },
        { tipo: "lista", titulo: "Qué hice yo", valor: ["Elegí los componentes", "Revisé cada línea antes de cargarla", "Probé el sensor con tierra seca y húmeda"] },
        { tipo: "nota", valor: "Nota al margen de ejemplo: versión y fecha de la herramienta usada." },
        { tipo: "texto", titulo: "Lo que no funcionó", valor: [
          "Texto de ejemplo. Aquí va el error de la IA que habría quemado un componente si no lo hubiera revisado."
        ] },
        { tipo: "archivos", titulo: "Descargas", valor: [{ texto: "Código en GitHub", url: "https://github.com/Fewiyo" }] }
      ],
      posdata: "Posdata de ejemplo: la herramienta y su versión cambian rápido, así que esta ficha lleva fecha y se actualiza."
    },
    {
      id: "ejemplo-lampara-parametrica",
      ejemplo: true,
      titulo: "Lámpara paramétrica impresa en 3D",
      resumen: "Una lámpara cuya forma cambia con tres números. Todavía es una idea y falta imprimir la primera prueba.",
      etapa: "Semilla",
      fecha: "2026-10-28",
      tipo: "Impresión 3D",
      nivel: "Intermedio",
      tiempo: "Por definir",
      herramienta: "",
      anio: "2026",
      portada: "",
      etiquetas: ["Impresión 3D", "Intermedio", "Diseño paramétrico"],
      licencia: "cc-by",
      paraQuien: "Quien imprime en 3D y quiere ver cómo se documenta un proyecto desde la idea, antes de que funcione.",
      formatos: [{ nombre: "Instagram", url: "https://www.instagram.com/proyectoja.cl/" }],
      publicado: [
        { nombre: "MakerWorld", url: "https://makerworld.com/" },
        { nombre: "Tinkercad", url: "https://www.tinkercad.com/" }
      ],
      relacionados: [],
      bloques: [
        { tipo: "texto", titulo: "La idea", valor: [
          "Texto de ejemplo. Una ficha en etapa de semilla muestra poco: la idea, un boceto y lo que falta."
        ] },
        { tipo: "imagen", src: "", pie: "Boceto de ejemplo." },
        { tipo: "lista", titulo: "Lo que falta probar", valor: ["Primera impresión de prueba", "Grosor mínimo de pared", "Tipo de filamento translúcido"] },
        { tipo: "nota", valor: "Nota al margen de ejemplo: referencias que inspiraron la idea." }
      ],
      posdata: "Posdata de ejemplo: esta ficha se irá completando a medida que avance el proyecto."
    }
  ],

  footer: "Actualmente abierto a colaboraciones"
};
